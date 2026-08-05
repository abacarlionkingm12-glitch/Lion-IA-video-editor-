import React, { useState } from "react";
import {
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  Maximize2,
  VolumeX,
  History,
  Layers,
  Wand2,
  FileCode,
  ArrowRight,
} from "lucide-react";

export const AdvancedAiTools: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<"upscale" | "noise" | "restore" | "bg_remove" | "auto_scenes">("upscale");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedResult, setProcessedResult] = useState<string | null>(null);

  const tools = [
    {
      id: "upscale",
      title: "Upscale & Melhoria 4K",
      desc: "Aumente a resolução de vídeo ou imagem para 4K Ultra HD com nitidez extrema de IA.",
      icon: Maximize2,
      badge: "4K ULTRA",
    },
    {
      id: "noise",
      title: "Remover Ruído & Chiado",
      desc: "Elimine ruídos de fundo e aperfeiçoe o áudio e fotogramas de vídeos noturnos.",
      icon: VolumeX,
      badge: "AUDIO & VIDEO",
    },
    {
      id: "restore",
      title: "Restaurar Vídeo Antigo",
      desc: "Restaure gravações de arquivo antigas ou desfocadas para cores vivas e alta definição.",
      icon: History,
      badge: "RESTORATION",
    },
    {
      id: "bg_remove",
      title: "Remover & Substituir Fundo",
      desc: "Remova fundos sem necessidade de tela verde (Chroma Key) e substitua por cenários IA.",
      icon: Layers,
      badge: "1-CLICK CHROMA",
    },
    {
      id: "auto_scenes",
      title: "Criação Automática por Roteiro",
      desc: "Insira um texto ou roteiro e a IA gerará automaticamente todas as cenas em sequência.",
      icon: Wand2,
      badge: "AUTO STORYBOARD",
    },
  ];

  const handleRunTool = () => {
    setIsProcessing(true);
    setProcessedResult(null);

    setTimeout(() => {
      setIsProcessing(false);
      setProcessedResult("Processamento concluído com sucesso!");
    }, 1800);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border border-purple-500/30 p-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Suíte de Ferramentas IA de Alta Performance</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-white">Inteligência Artificial Avançada</h2>
        <p className="text-xs text-slate-300 mt-1">
          Melhoria de resolução até 4K, remoção de fundo sem Chroma Key e restauração automática de mídia.
        </p>
      </div>

      {/* Tools Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((t) => {
          const Icon = t.icon;
          const isSelected = selectedTool === t.id;
          return (
            <div
              key={t.id}
              onClick={() => {
                setSelectedTool(t.id as any);
                setProcessedResult(null);
              }}
              className={`p-5 rounded-3xl border transition cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-gradient-to-br from-purple-900/30 to-slate-900 border-purple-500 text-white ring-2 ring-purple-500/40 shadow-xl"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-2xl ${isSelected ? "bg-purple-500 text-slate-950" : "bg-slate-800 text-purple-400"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {t.badge}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-100">{t.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{t.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Tool Runner Box */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-200">
          Executar: {tools.find((t) => t.id === selectedTool)?.title}
        </h3>

        <div className="p-6 rounded-2xl bg-slate-950 border border-dashed border-slate-800 text-center">
          <p className="text-xs text-slate-400 mb-2">Selecione o arquivo de vídeo ou imagem para aplicar a IA</p>
          <input type="file" id="advAiToolInput" className="hidden" />
          <label
            htmlFor="advAiToolInput"
            className="inline-flex items-center space-x-2 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white font-bold cursor-pointer transition border border-slate-700"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Escolher Arquivo do Computador / Telemóvel</span>
          </label>
        </div>

        <button
          onClick={handleRunTool}
          disabled={isProcessing}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-black text-xs hover:brightness-110 transition shadow-lg shadow-purple-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isProcessing ? (
            <span>A processar com algoritmo de IA...</span>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Processar com Inteligência Artificial</span>
            </>
          )}
        </button>

        {processedResult && (
          <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-bold text-center flex items-center justify-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{processedResult} Ficheiro otimizado em alta definição!</span>
          </div>
        )}
      </div>
    </div>
  );
};
