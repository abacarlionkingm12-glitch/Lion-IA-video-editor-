import React from "react";
import { UserProfile } from "../types";
import {
  Wand2,
  Film,
  Mic,
  Sparkles,
  CreditCard,
  Crown,
  ShieldCheck,
  FileVideo,
  Video,
  Layers,
  Zap,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, user }) => {
  const navItems = [
    {
      id: "studio",
      label: "Estúdio Criar Vídeo",
      desc: "Text-to-Video, Imagem & Roteiro",
      icon: Wand2,
      badge: "IA VEO",
      color: "text-amber-400",
    },
    {
      id: "projects",
      label: "Meus Projetos & Timeline",
      desc: "Histórico & Edição Multifaixa",
      icon: Film,
      color: "text-yellow-300",
    },
    {
      id: "audio",
      label: "Áudio & Voz IA",
      desc: "TTS Moçambique & Lip Sync",
      icon: Mic,
      color: "text-emerald-400",
    },
    {
      id: "advanced",
      label: "IA Avançada & 4K",
      desc: "Upscale, Fundo, Ruído & Cenas",
      icon: Sparkles,
      badge: "4K",
      color: "text-purple-400",
    },
    {
      id: "plans",
      label: "Planos & M-Pesa",
      desc: "M-Pesa, e-Mola, Visa & Créditos",
      icon: CreditCard,
      color: "text-sky-400",
    },
    {
      id: "security",
      label: "Segurança & 2FA",
      desc: "Encriptação & Proteção de Conta",
      icon: ShieldCheck,
      color: "text-teal-400",
    },
  ];

  if (user.role === "admin_master") {
    navItems.push({
      id: "admin",
      label: "Painel Admin Master",
      desc: "Controlo Total do Proprietário",
      icon: Crown,
      badge: "MASTER",
      color: "text-red-400",
    });
  }

  return (
    <aside className="w-full md:w-64 lg:w-72 bg-slate-900/95 border-r border-slate-800 p-3 shrink-0 flex flex-col justify-between">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          Menu Principal
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left p-3 rounded-xl transition flex items-start space-x-3 group relative ${
                isActive
                  ? "bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent border border-amber-500/30 text-white shadow-md"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white border border-transparent"
              }`}
            >
              <div
                className={`p-2 rounded-lg bg-slate-800 border border-slate-700/60 group-hover:scale-105 transition ${
                  isActive ? "bg-amber-500/20 text-amber-300 border-amber-500/40" : item.color
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold truncate ${isActive ? "text-amber-300" : ""}`}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">{item.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mozambique Local Payments Card */}
      <div className="mt-4 p-3 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-950 border border-amber-500/20 text-slate-200">
        <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 mb-1">
          <Zap className="w-3.5 h-3.5" />
          <span>Pagamentos em Moçambique</span>
        </div>
        <p className="text-[10px] text-slate-400 leading-relaxed mb-2">
          Subscrições e créditos rápidos via <strong>M-Pesa</strong>, <strong>e-Mola</strong>,{" "}
          <strong>mKesh</strong> e <strong>Visa</strong>.
        </p>
        <button
          onClick={() => setActiveTab("plans")}
          className="w-full py-1.5 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition text-center block shadow"
        >
          Ver Planos de Recarga
        </button>
      </div>
    </aside>
  );
};
