import React from "react";
import { UserProfile, DeviceView, AppTheme } from "../types";
import {
  Sparkles,
  ShieldAlert,
  Crown,
  Smartphone,
  Tablet,
  Monitor,
  Moon,
  Sun,
  Coins,
  CreditCard,
  UserCheck,
  Globe,
  Lock,
} from "lucide-react";

interface NavbarProps {
  user: UserProfile;
  deviceView: DeviceView;
  setDeviceView: (v: DeviceView) => void;
  theme: AppTheme;
  setTheme: (t: AppTheme) => void;
  currency: "MZN" | "USD";
  setCurrency: (c: "MZN" | "USD") => void;
  language: "pt" | "en";
  setLanguage: (l: "pt" | "en") => void;
  onOpenAuth: () => void;
  onOpenPlans: () => void;
  onOpenAdmin: () => void;
  activeTab: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  deviceView,
  setDeviceView,
  theme,
  setTheme,
  currency,
  setCurrency,
  language,
  setLanguage,
  onOpenAuth,
  onOpenPlans,
  onOpenAdmin,
  activeTab,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-900/90 border-b border-slate-800/80 px-4 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-amber-500/25 ring-2 ring-amber-400/30">
            🦁
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                Lion IA
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold tracking-wide">
                Video Editor v2.5
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">
              Estúdio de Inteligência Artificial para Web, Android & iOS
            </p>
          </div>
        </div>

        {/* Device Mode Switcher (Web / iOS / Android mockup preview) */}
        <div className="hidden md:flex items-center p-1 bg-slate-800/90 rounded-xl border border-slate-700/80 space-x-1">
          <button
            onClick={() => setDeviceView("web")}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              deviceView === "web"
                ? "bg-amber-500 text-slate-950 font-bold shadow"
                : "text-slate-400 hover:text-white"
            }`}
            title="Visualização Web Desktop"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Web</span>
          </button>
          <button
            onClick={() => setDeviceView("android")}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              deviceView === "android"
                ? "bg-amber-500 text-slate-950 font-bold shadow"
                : "text-slate-400 hover:text-white"
            }`}
            title="Simular aplicativo Android"
          >
            <Smartphone className="w-3.5 h-3.5 text-green-400" />
            <span>Android</span>
          </button>
          <button
            onClick={() => setDeviceView("ios")}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              deviceView === "ios"
                ? "bg-amber-500 text-slate-950 font-bold shadow"
                : "text-slate-400 hover:text-white"
            }`}
            title="Simular aplicativo iPhone / iOS"
          >
            <Tablet className="w-3.5 h-3.5 text-sky-400" />
            <span>iOS</span>
          </button>
        </div>

        {/* Right Tools & User Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Currency Toggle */}
          <button
            onClick={() => setCurrency(currency === "MZN" ? "USD" : "MZN")}
            className="hidden sm:flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold transition"
            title="Alternar moeda M-Pesa Meticais (MT) / Dólares ($)"
          >
            <span>{currency === "MZN" ? "🇲🇿 MZN (MT)" : "🇺🇸 USD ($)"}</span>
          </button>

          {/* Credits Badge */}
          <button
            onClick={onOpenPlans}
            className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-xs font-bold transition shadow-sm"
          >
            <Coins className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>{user.credits} Créditos</span>
            <span className="text-[10px] text-amber-400/80 bg-amber-400/10 px-1 rounded">
              +Recarregar
            </span>
          </button>

          {/* Admin Master Button */}
          {user.role === "admin_master" && (
            <button
              onClick={onOpenAdmin}
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition ${
                activeTab === "admin"
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/30 ring-2 ring-red-400"
                  : "bg-red-950/60 border border-red-800/80 text-red-300 hover:bg-red-900/80"
              }`}
              title="Painel de Controlo Total Admin Master"
            >
              <Crown className="w-3.5 h-3.5 text-yellow-300" />
              <span className="hidden sm:inline">Admin Master</span>
            </button>
          )}

          {/* User Profile / Auth Toggle */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
            <button
              onClick={onOpenAuth}
              className="flex items-center space-x-2 p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs transition"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-lg object-cover ring-2 ring-amber-400/50"
              />
              <div className="hidden lg:block text-left pr-1">
                <div className="font-semibold text-slate-100 text-xs truncate max-w-[110px]">
                  {user.name}
                </div>
                <div className="text-[10px] text-amber-400 capitalize font-medium flex items-center space-x-1">
                  {user.role === "admin_master" ? (
                    <span className="text-red-400 font-bold">Admin Master 👑</span>
                  ) : (
                    <span>Plano {user.plan}</span>
                  )}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
