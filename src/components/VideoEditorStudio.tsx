import React, { useState } from "react";
import { VideoProject, VideoScene, ExportFormat, ExportResolution } from "../types";
import {
  Play,
  Pause,
  Scissors,
  Plus,
  Trash2,
  Download,
  Volume2,
  Type,
  Palette,
  Sparkles,
  SlidersHorizontal,
  Layers,
  CheckCircle2,
  Share2,
  Eye,
  Film,
  RotateCcw,
} from "lucide-react";

interface VideoEditorStudioProps {
  projects: VideoProject[];
  activeProjectId?: string;
  onUpdateProject: (proj: VideoProject) => void;
}

export const VideoEditorStudio: React.FC<VideoEditorStudioProps> = ({
  projects,
  activeProjectId,
  onUpdateProject,
}) => {
  const currentProject =
    projects.find((p) => p.id === activeProjectId) || projects[0] || null;

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"scenes" | "subtitles" | "filters" | "export">("scenes");

  // Export options state
  const [exportFormat, setExportFormat] = useState<ExportFormat>("mp4");
  const [exportResolution, setExportResolution] = useState<ExportResolution>("1080p");
  const [exportFps, setExportFps] = useState<number>(30);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportedSuccess, setExportedSuccess] = useState(false);

  // Scene editing state
  const activeScene = currentProject?.scenes[activeSceneIndex] || null;

  if (!currentProject) {
    return (
      <div className="p-12 text-center text-slate-400 bg-slate-900 rounded-3xl border border-slate-800">
        <Film className="w-12 h-12 mx-auto mb-3 text-slate-600" />
        <h3 className="text-base font-bold text-slate-200">Nenhum projeto encontrado</h3>
        <p className="text-xs mt-1">Crie um novo vídeo no Estúdio IA para começar a editar na timeline.</p>
      </div>
    );
  }

  const handleUpdateSceneText = (newText: string) => {
    if (!activeScene) return;
    const updatedScenes = [...currentProject.scenes];
    updatedScenes[activeSceneIndex] = {
      ...activeScene,
      narrationText: newText,
    };
    onUpdateProject({
      ...currentProject,
      scenes: updatedScenes,
      updatedAt: new Date().toLocaleString(),
    });
  };

  const handleUpdateSceneFilter = (filter: any) => {
    if (!activeScene) return;
    const updatedScenes = [...currentProject.scenes];
    updatedScenes[activeSceneIndex] = {
      ...activeScene,
      filter,
    };
    onUpdateProject({
      ...currentProject,
      scenes: updatedScenes,
    });
  };

  const handleUpdateSceneTransition = (transition: any) => {
    if (!activeScene) return;
    const updatedScenes = [...currentProject.scenes];
    updatedScenes[activeSceneIndex] = {
      ...activeScene,
      transition,
    };
    onUpdateProject({
      ...currentProject,
      scenes: updatedScenes,
    });
  };

  const handleToggleWatermark = () => {
    onUpdateProject({
      ...currentProject,
      watermarkEnabled: !currentProject.watermarkEnabled,
    });
  };

  const handleStartExport = () => {
    setIsExporting(true);
    setExportProgress(10);
    setExportedSuccess(false);

    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setExportedSuccess(true);
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Top Project Control Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-base font-extrabold text-white">{currentProject.title}</h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {currentProject.aspectRatio}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5 truncate max-w-lg">{currentProject.description}</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleToggleWatermark}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
              currentProject.watermarkEnabled
                ? "bg-slate-800 border-slate-700 text-slate-300"
                : "bg-amber-500/20 border-amber-500/40 text-amber-300"
            }`}
          >
            {currentProject.watermarkEnabled ? "Marca de Água: Ativada" : "Marca de Água: Removida ✨"}
          </button>
          <button
            onClick={() => setActiveTab("export")}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 text-xs font-black hover:brightness-110 transition shadow flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Exportar Vídeo</span>
          </button>
        </div>
      </div>

      {/* Editor Layout: Preview Player & Control Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Video Preview Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col items-center">
            {/* Viewport Box */}
            <div
              className={`relative rounded-2xl bg-black border border-slate-800 overflow-hidden flex items-center justify-center ${
                currentProject.aspectRatio === "9:16"
                  ? "w-[240px] h-[360px]"
                  : currentProject.aspectRatio === "16:9"
                  ? "w-[100%] max-w-[500px] h-[280px]"
                  : "w-[280px] h-[280px]"
              }`}
            >
              {activeScene ? (
                <div className="relative w-full h-full">
                  <img
                    src={activeScene.imageUrl}
                    alt={`Cena ${activeSceneIndex + 1}`}
                    className={`w-full h-full object-cover transition-all duration-300 ${
                      activeScene.filter === "cinematic"
                        ? "contrast-110 saturate-125"
                        : activeScene.filter === "vintage"
                        ? "sepia-30 contrast-90"
                        : activeScene.filter === "neon"
                        ? "hue-rotate-30 saturate-150 contrast-125"
                        : activeScene.filter === "bw"
                        ? "grayscale"
                        : ""
                    }`}
                  />

                  {/* Subtitle / Karaoke Caption Overlay */}
                  <div className="absolute bottom-6 inset-x-4 text-center">
                    <span className="inline-block px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-sm text-amber-300 font-extrabold text-xs sm:text-sm shadow-xl border border-amber-500/30">
                      {activeScene.narrationText}
                    </span>
                  </div>

                  {/* Watermark Overlay */}
                  {currentProject.watermarkEnabled && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[9px] font-bold text-amber-400 border border-amber-400/30 flex items-center space-x-1">
                      <span>🦁 Lion IA Video Editor</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-slate-500 text-xs">Selecione uma cena</div>
              )}
            </div>

            {/* Transport Playback Controls */}
            <div className="w-full mt-4 flex items-center justify-between px-2 text-xs text-slate-300">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center hover:bg-amber-400 transition shadow"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <span className="font-mono text-xs font-semibold">
                  00:0{activeSceneIndex * 6} / 00:{currentProject.durationSeconds}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-slate-400">Cena {activeSceneIndex + 1} de {currentProject.scenes.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editing Controls (Tabs: Scenes, Subtitles, Filters, Export) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            {/* Control Tabs */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-bold">
              <button
                onClick={() => setActiveTab("scenes")}
                className={`py-2 rounded-lg transition ${
                  activeTab === "scenes" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Cenas
              </button>
              <button
                onClick={() => setActiveTab("subtitles")}
                className={`py-2 rounded-lg transition ${
                  activeTab === "subtitles" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Legendas
              </button>
              <button
                onClick={() => setActiveTab("filters")}
                className={`py-2 rounded-lg transition ${
                  activeTab === "filters" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Filtros
              </button>
              <button
                onClick={() => setActiveTab("export")}
                className={`py-2 rounded-lg transition ${
                  activeTab === "export" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Exportar
              </button>
            </div>

            {/* Tab 1: Scenes List */}
            {activeTab === "scenes" && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Cenas da Timeline</h4>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {currentProject.scenes.map((scene, idx) => (
                    <div
                      key={scene.id}
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`p-3 rounded-2xl border transition cursor-pointer flex items-center space-x-3 ${
                        activeSceneIndex === idx
                          ? "bg-amber-500/10 border-amber-500 text-white"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      <img
                        src={scene.imageUrl}
                        alt={`Cena ${idx + 1}`}
                        className="w-12 h-12 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                          <span>Cena {idx + 1}</span>
                          <span className="text-[10px] text-amber-400">{scene.durationSeconds}s</span>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">{scene.narrationText}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Subtitles & Text Editor */}
            {activeTab === "subtitles" && activeScene && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Editar Legenda da Cena</h4>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Texto de Narração & Legenda</label>
                  <textarea
                    value={activeScene.narrationText}
                    onChange={(e) => handleUpdateSceneText(e.target.value)}
                    rows={3}
                    className="w-full text-xs p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Estilo de Legenda Animada</label>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <button className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/40 text-amber-300 text-left">
                      🌟 Karaoke Neon
                    </button>
                    <button className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-left">
                      📜 Tipografia Limpa
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Filters & Transitions */}
            {activeTab === "filters" && activeScene && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Filtros de Cor</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "none", name: "Normal" },
                      { id: "cinematic", name: "Cinematic" },
                      { id: "vintage", name: "Vintage" },
                      { id: "neon", name: "Cyber Neon" },
                      { id: "bw", name: "B&W Drama" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => handleUpdateSceneFilter(f.id)}
                        className={`p-2 rounded-xl text-xs font-bold border transition ${
                          activeScene.filter === f.id
                            ? "bg-amber-500/20 border-amber-500 text-amber-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Efeito de Transição</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "fade", name: "Suave Fade" },
                      { id: "dissolve", name: "Dissolve" },
                      { id: "zoom", name: "Zoom Blast" },
                      { id: "glitch", name: "Glitch IA" },
                      { id: "whip_pan", name: "Whip Pan" },
                    ].map((tr) => (
                      <button
                        key={tr.id}
                        onClick={() => handleUpdateSceneTransition(tr.id)}
                        className={`p-2 rounded-xl text-xs font-bold border transition ${
                          activeScene.transition === tr.id
                            ? "bg-amber-500/20 border-amber-500 text-amber-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        {tr.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Export Options */}
            {activeTab === "export" && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Exportar Vídeo Final</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Formato</label>
                    <select
                      value={exportFormat}
                      onChange={(e) => setExportFormat(e.target.value as ExportFormat)}
                      className="w-full text-xs p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                    >
                      <option value="mp4">MP4 (Recomendado)</option>
                      <option value="mov">MOV (Qualidade Apple)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Resolução</label>
                    <select
                      value={exportResolution}
                      onChange={(e) => setExportResolution(e.target.value as ExportResolution)}
                      className="w-full text-xs p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                    >
                      <option value="720p">720p HD</option>
                      <option value="1080p">1080p Full HD</option>
                      <option value="4K">4K Ultra HD</option>
                    </select>
                  </div>
                </div>

                {isExporting ? (
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-2">
                    <p className="text-xs font-bold text-amber-300">A compilar vídeo em {exportResolution}...</p>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full transition-all duration-300" style={{ width: `${exportProgress}%` }}></div>
                    </div>
                  </div>
                ) : exportedSuccess ? (
                  <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <p className="text-xs font-bold text-emerald-300">Vídeo Renderizado e Pronto para Download!</p>
                    <button
                      onClick={() => alert("O download do arquivo MP4 4K foi iniciado!")}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition"
                    >
                      Baixar {currentProject.title}.mp4
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleStartExport}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-bold text-xs hover:brightness-110 transition shadow flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Renderizar & Baixar Vídeo ({exportResolution})</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
