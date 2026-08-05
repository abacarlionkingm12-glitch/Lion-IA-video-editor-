/**
 * Lion IA Video Editor - Commercial Professional Application
 * Licensed under Apache-2.0
 */

import React, { useState } from "react";
import { UserProfile, VideoProject, DeviceView, AppTheme } from "./types";
import { INITIAL_USER, MOCK_PROJECTS } from "./data/mockData";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { DeviceFrame } from "./components/DeviceFrame";
import { AiCreationStudio } from "./components/AiCreationStudio";
import { VideoEditorStudio } from "./components/VideoEditorStudio";
import { AudioVoiceStudio } from "./components/AudioVoiceStudio";
import { AdvancedAiTools } from "./components/AdvancedAiTools";
import { AdminMasterDashboard } from "./components/AdminMasterDashboard";
import { PlansView } from "./components/PlansView";
import { SecurityView } from "./components/SecurityView";
import { ProjectsList } from "./components/ProjectsList";
import { AuthModal } from "./components/AuthModal";

export default function App() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [projects, setProjects] = useState<VideoProject[]>(MOCK_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>(MOCK_PROJECTS[0].id);
  const [activeTab, setActiveTab] = useState<string>("studio");
  const [selectedTrackForVideoId, setSelectedTrackForVideoId] = useState<string | undefined>(undefined);
  const [studioInitialMode, setStudioInitialMode] = useState<
    "text_to_video" | "text_to_image" | "image_to_video" | "script_to_video" | "music_to_video"
  >("text_to_video");

  // Multi-Device Preview Viewport: Web / Android / iOS Frame
  const [deviceView, setDeviceView] = useState<DeviceView>("web");
  const [theme, setTheme] = useState<AppTheme>("dark");
  const [currency, setCurrency] = useState<"MZN" | "USD">("MZN");
  const [language, setLanguage] = useState<"pt" | "en">("pt");

  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const handleLoginSuccess = (updatedUser: Partial<UserProfile>) => {
    setUser((prev) => ({
      ...prev,
      ...updatedUser,
    }));
  };

  const handleProjectCreated = (newProj: VideoProject) => {
    setProjects([newProj, ...projects]);
    setActiveProjectId(newProj.id);
  };

  const handleUpdateProject = (updatedProj: VideoProject) => {
    setProjects(projects.map((p) => (p.id === updatedProj.id ? updatedProj : p)));
  };

  const handleDeleteProject = (projId: string) => {
    setProjects(projects.filter((p) => p.id !== projId));
  };

  const handleDeductCredits = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      credits: Math.max(0, prev.credits - amount),
    }));
  };

  const handleUpgradePlan = (planName: string, creditsToAdd: number) => {
    setUser((prev) => ({
      ...prev,
      plan: planName.toLowerCase().includes("pro") ? "pro" : "free",
      credits: prev.credits + creditsToAdd,
    }));
  };

  const handleUpdate2FA = (enabled: boolean) => {
    setUser((prev) => ({
      ...prev,
      twoFactorEnabled: enabled,
    }));
  };

  return (
    <DeviceFrame deviceView={deviceView}>
      <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
        theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
      }`}>
        {/* Top Header Navbar */}
        <Navbar
          user={user}
          deviceView={deviceView}
          setDeviceView={setDeviceView}
          theme={theme}
          setTheme={setTheme}
          currency={currency}
          setCurrency={setCurrency}
          language={language}
          setLanguage={setLanguage}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenPlans={() => setActiveTab("plans")}
          onOpenAdmin={() => setActiveTab("admin")}
          activeTab={activeTab}
        />

        {/* Main Body Layout with Sidebar and Content Studio */}
        <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />

          <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
            {activeTab === "studio" && (
              <AiCreationStudio
                onProjectCreated={(proj) => {
                  handleProjectCreated(proj);
                  setActiveTab("editor");
                }}
                userCredits={user.credits}
                onDeductCredits={handleDeductCredits}
                initialMode={studioInitialMode}
                initialTrackId={selectedTrackForVideoId}
              />
            )}

            {activeTab === "projects" && (
              <ProjectsList
                projects={projects}
                onOpenProject={(id) => {
                  setActiveProjectId(id);
                  setActiveTab("editor");
                }}
                onDeleteProject={handleDeleteProject}
                onCreateNew={() => {
                  setStudioInitialMode("text_to_video");
                  setActiveTab("studio");
                }}
              />
            )}

            {activeTab === "editor" && (
              <VideoEditorStudio
                projects={projects}
                activeProjectId={activeProjectId}
                onUpdateProject={handleUpdateProject}
              />
            )}

            {activeTab === "audio" && (
              <AudioVoiceStudio
                onSelectMusicToVideo={(track) => {
                  setSelectedTrackForVideoId(track.id);
                  setStudioInitialMode("music_to_video");
                  setActiveTab("studio");
                }}
              />
            )}

            {activeTab === "advanced" && <AdvancedAiTools />}

            {activeTab === "plans" && (
              <PlansView
                user={user}
                currency={currency}
                onUpgradePlan={handleUpgradePlan}
              />
            )}

            {activeTab === "admin" && user.role === "admin_master" && (
              <AdminMasterDashboard user={user} projects={projects} />
            )}

            {activeTab === "security" && (
              <SecurityView user={user} onUpdate2FA={handleUpdate2FA} />
            )}
          </main>
        </div>

        {/* Auth & 2FA Modal */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    </DeviceFrame>
  );
}
