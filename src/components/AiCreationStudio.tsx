import React, { useState } from "react";
import { AspectRatio, PlatformPreset, VideoProject, VideoScene } from "../types";
import { MUSIC_LIBRARY } from "../data/mockData";
import {
  Wand2,
  Sparkles,
  Video,
  Image as ImageIcon,
  FileText,
  Upload,
  Play,
  RotateCcw,
  CheckCircle2,
  Sliders,
  Zap,
  Tv,
  Smartphone,
  Copy,
  Plus,
  ArrowRight,
  Music,
  Radio,
  Disc,
} from "lucide-react";

interface AiCreationStudioProps {
  onProjectCreated: (proj: VideoProject) => void;
  userCredits: number;
  onDeductCredits: (amount: number) => void;
  initialMode?: "text_to_video" | "text_to_image" | "image_to_video" | "script_to_video" | "music_to_video";
  initialTrackId?: string;
}

export const AiCreationStudio: React.FC<AiCreationStudioProps> = ({
  onProjectCreated,
  userCredits,
  onDeductCredits,
  initialMode = "text_to_video",
  initialTrackId,
}) => {
  const [mode, setMode] = useState<
    "text_to_video" | "text_to_image" | "image_to_video" | "script_to_video" | "music_to_video"
  >(initialMode);

  const [prompt, setPrompt] = useState("");
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState<PlatformPreset>("tiktok");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [cameraMotion, setCameraMotion] = useState("Zoom In Lento");
  const [durationSec, setDurationSec] = useState(15);
  const [style, setStyle] = useState("Cinematográfico 4K");
  const [aiEngine, setAiEngine] = useState("Veo 3.1 Ultra");
  const [referenceFile, setReferenceFile] = useState<string | null>(null);

  // Music to Video State
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    initialTrackId || MUSIC_LIBRARY[0]?.id || "music_01"
  );
  const [visualTheme, setVisualTheme] = useState(
    "Videoclipe vibrante em Maputo com dança, moda urbana e luzes de néon"
  );
  const [syncStyle, setSyncStyle] = useState("Cortes no Beat (TikTok High-Energy)");
  const [customTrackName, setCustomTrackName] = useState("");
  const [customAudioFile, setCustomAudioFile] = useState<string | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [renderStatus, setRenderStatus] = useState("");
  const [previewResult, setPreviewResult] = useState<VideoProject | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Handle AI Prompt Enhancer via Server API
  const handleEnhancePrompt = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    try {
      const res = await fetch("/api/ai/enhance-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style, platform }),
      });
      const data = await res.json();
      if (data.success && data.enhancedPrompt) {
        setPrompt(data.enhancedPrompt);
      }
    } catch (e) {
      console.warn("Enhance prompt fallback", e);
    } finally {
      setIsEnhancing(false);
    }
  };

  // Handle Script Generation via Gemini API
  const handleGenerateScript = async () => {
    if (!topic.trim()) {
      setErrorMsg("Por favor, digite o tema do vídeo para a IA criar o roteiro.");
      return;
    }
    setErrorMsg("");
    setIsGenerating(true);
    setRenderProgress(15);
    setRenderStatus("A consultar Inteligência Artificial Gemini...");

    try {
      const res = await fetch("/api/ai/script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          platform,
          duration: `${durationSec}s`,
          style,
          language: "pt",
        }),
      });

      setRenderProgress(50);
      setRenderStatus("A converter roteiro em quadros de vídeo 4K...");

      const data = await res.json();
      if (data.success && data.data) {
        const scs: VideoScene[] = (data.data.scenes || []).map((s: any, idx: number) => ({
          id: `sc_${Date.now()}_${idx}`,
          timestamp: s.timestamp || `00:${idx * 5} - 00:${(idx + 1) * 5}`,
          narrationText: s.narrationText || `Cena ${idx + 1}`,
          visualPrompt: s.visualPrompt || topic,
          cameraAngle: s.cameraAngle || cameraMotion,
          durationSeconds: s.durationSeconds || 5,
          imageUrl:
            idx === 0
              ? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80"
              : idx === 1
              ? "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80"
              : "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=800&auto=format&fit=crop&q=80",
          filter: "cinematic",
          transition: "fade",
        }));

        const newProject: VideoProject = {
          id: `proj_${Date.now()}`,
          title: data.data.title || `Vídeo IA: ${topic}`,
          description: data.data.description || `Roteiro criado com IA sobre ${topic}`,
          aspectRatio,
          platform,
          resolution: "1080p",
          fps: 30,
          createdAt: new Date().toLocaleString(),
          updatedAt: new Date().toLocaleString(),
          thumbnailUrl: scs[0]?.imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
          durationSeconds: durationSec,
          status: "completed",
          watermarkEnabled: false,
          scenes: scs,
        };

        setRenderProgress(100);
        setRenderStatus("Vídeo renderizado com sucesso!");
        setPreviewResult(newProject);
        onProjectCreated(newProject);
        onDeductCredits(5);
      } else {
        throw new Error(data.error || "Falha na resposta da IA");
      }
    } catch (e: any) {
      setErrorMsg(`Erro na geração: ${e.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle Music to Video Generation via Gemini API
  const handleGenerateMusicToVideo = async () => {
    if (userCredits < 5) {
      setErrorMsg("Créditos insuficientes! Recarregue seus créditos para continuar.");
      return;
    }

    const currentTrack = MUSIC_LIBRARY.find((t) => t.id === selectedTrackId);
    const trackTitle = customTrackName || currentTrack?.title || "Música Selecionada";
    const trackGenre = currentTrack?.genre || "Afrobeats";
    const trackBpm = currentTrack?.bpm || 112;

    setErrorMsg("");
    setIsGenerating(true);
    setRenderProgress(15);
    setRenderStatus(`A analisar ritmo de "${trackTitle}" (~${trackBpm} BPM)...`);

    try {
      const res = await fetch("/api/ai/music-to-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          musicTitle: trackTitle,
          musicGenre: trackGenre,
          bpm: trackBpm,
          visualTheme,
          syncStyle,
          platform,
          aspectRatio,
          durationSec,
          language: "pt",
        }),
      });

      setRenderProgress(55);
      setRenderStatus("A sincronizar batidas com cortes fotorealistas 4K...");

      const data = await res.json();
      if (data.success && data.data) {
        const rawScenes = data.data.scenes || [];
        const scs: VideoScene[] = rawScenes.map((s: any, idx: number) => {
          const sampleImgs = [
            "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=800&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=800&auto=format&fit=crop&q=80",
          ];

          return {
            id: `sc_music_${Date.now()}_${idx}`,
            timestamp: s.timestamp || `00:${idx * 4} - 00:${(idx + 1) * 4}`,
            narrationText: s.narrationText || `🎵 Beat Drop ${idx + 1}`,
            visualPrompt: s.visualPrompt || visualTheme,
            cameraAngle: s.cameraAngle || "Zoom Rítmico 4K",
            durationSeconds: s.durationSeconds || Math.floor(durationSec / Math.max(1, rawScenes.length)),
            imageUrl: sampleImgs[idx % sampleImgs.length],
            filter: s.filter || "neon",
            transition: s.transition || "whip_pan",
          };
        });

        const newProject: VideoProject = {
          id: `proj_music_${Date.now()}`,
          title: data.data.title || `Videoclipe: ${trackTitle}`,
          description: data.data.description || `Vídeo gerado por IA sincronizado com a música ${trackTitle}`,
          aspectRatio,
          platform,
          resolution: "1080p",
          fps: 60,
          createdAt: new Date().toLocaleString(),
          updatedAt: new Date().toLocaleString(),
          thumbnailUrl: scs[0]?.imageUrl || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80",
          durationSeconds: durationSec,
          status: "completed",
          watermarkEnabled: false,
          scenes: scs.length > 0 ? scs : [
            {
              id: `sc_music_fallback`,
              timestamp: `00:00 - 00:${durationSec}`,
              narrationText: `🎵 Sincronizado com ${trackTitle}`,
              visualPrompt: visualTheme,
              cameraAngle: "Orbit 360",
              durationSeconds: durationSec,
              imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80",
              filter: "neon",
              transition: "glitch",
            },
          ],
          audioTrack: {
            title: trackTitle,
            url: currentTrack?.url || "https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3",
            volume: 100,
            isAiGenerated: true,
          },
        };

        setRenderProgress(100);
        setRenderStatus("Videoclipe sincronizado com a música com sucesso!");
        setPreviewResult(newProject);
        onProjectCreated(newProject);
        onDeductCredits(5);
      } else {
        throw new Error(data.error || "Falha na sincronização IA da música");
      }
    } catch (e: any) {
      console.warn("Music to video fallback", e);
      // Fallback local creation if API has issue
      const currentTrack = MUSIC_LIBRARY.find((t) => t.id === selectedTrackId);
      const trackTitle = customTrackName || currentTrack?.title || "Música Selecionada";
      const fallbackProject: VideoProject = {
        id: `proj_music_${Date.now()}`,
        title: `Videoclipe Sincronizado: ${trackTitle}`,
        description: `Videoclipe gerado a partir do ritmo de ${trackTitle} com tema "${visualTheme}"`,
        aspectRatio,
        platform,
        resolution: "1080p",
        fps: 60,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
        thumbnailUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80",
        durationSeconds: durationSec,
        status: "completed",
        watermarkEnabled: false,
        scenes: [
          {
            id: `sc_1`,
            timestamp: "00:00 - 00:05",
            narrationText: `🔥 Intro Drop - ${trackTitle}`,
            visualPrompt: visualTheme,
            cameraAngle: "Zoom Rítmico",
            durationSeconds: 5,
            imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80",
            filter: "neon",
            transition: "glitch",
          },
          {
            id: `sc_2`,
            timestamp: "00:05 - 00:10",
            narrationText: "🎵 Batida Principal (Beat Cut 4K)",
            visualPrompt: visualTheme,
            cameraAngle: "Whip Pan 360",
            durationSeconds: 5,
            imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80",
            filter: "cinematic",
            transition: "zoom",
          },
          {
            id: `sc_3`,
            timestamp: "00:10 - 00:15",
            narrationText: "✨ Clímax & Luzes de Neon",
            visualPrompt: visualTheme,
            cameraAngle: "Drone Shot",
            durationSeconds: 5,
            imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
            filter: "warm",
            transition: "dissolve",
          },
        ],
        audioTrack: {
          title: trackTitle,
          url: currentTrack?.url || "https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3",
          volume: 100,
          isAiGenerated: true,
        },
      };

      setRenderProgress(100);
      setRenderStatus("Videoclipe renderizado com sucesso!");
      setPreviewResult(fallbackProject);
      onProjectCreated(fallbackProject);
      onDeductCredits(5);
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle Standard Video/Image Generation simulation with progress
  const handleGenerateVideo = () => {
    if (!prompt.trim() && mode !== "script_to_video") {
      setErrorMsg("Insira uma instrução ou prompt de texto para gerar o vídeo.");
      return;
    }
    if (userCredits < 5) {
      setErrorMsg("Créditos insuficientes! Recarregue seus créditos para continuar.");
      return;
    }

    setErrorMsg("");
    setIsGenerating(true);
    setRenderProgress(10);
    setRenderStatus("A inicializar modelo Veo 3.1 & Gemini...");

    const steps = [
      { progress: 25, status: "A sintetizar promt e física de movimento..." },
      { progress: 50, status: "A renderizar fotogramas e iluminação volumétrica..." },
      { progress: 75, status: "A aplicar filtro cinematográfico e sincronização..." },
      { progress: 95, status: "A codificar arquivo MP4 de alta velocidade..." },
      { progress: 100, status: "Geração concluída com sucesso!" },
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setRenderProgress(steps[currentStep].progress);
        setRenderStatus(steps[currentStep].status);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);

        const project: VideoProject = {
          id: `proj_${Date.now()}`,
          title: prompt.slice(0, 30) || "Criação de Vídeo IA",
          description: prompt,
          aspectRatio,
          platform,
          resolution: "1080p",
          fps: 30,
          createdAt: new Date().toLocaleString(),
          updatedAt: new Date().toLocaleString(),
          thumbnailUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80",
          durationSeconds: durationSec,
          status: "completed",
          watermarkEnabled: false,
          scenes: [
            {
              id: `sc_${Date.now()}_1`,
              timestamp: `00:00 - 00:${durationSec}`,
              narrationText: prompt,
              visualPrompt: prompt,
              imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80",
              cameraAngle: cameraMotion,
              durationSeconds: durationSec,
              filter: "cinematic",
              transition: "zoom",
            },
          ],
        };

        setPreviewResult(project);
        onProjectCreated(project);
        onDeductCredits(5);
      }
    }, 700);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setReferenceFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600/30 via-yellow-600/20 to-slate-900 border border-amber-500/30 p-6 md:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Motor de Inteligência Artificial Lion Veo 3.1 & Gemini 3.6</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Criador de Vídeos Profissionais com IA
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Transforme prompts de texto, imagens e roteiros completos em vídeos de alta definição otimizados para{" "}
            <strong className="text-amber-300">TikTok, YouTube, Instagram Reels e WhatsApp</strong>.
          </p>
        </div>
      </div>

      {/* Main Studio Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Generator Form */}
        <div className="lg:col-span-7 space-y-5">
          {/* Mode Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setMode("text_to_video")}
              className={`flex flex-col items-center justify-center p-2.5 rounded-xl text-[11px] font-bold transition ${
                mode === "text_to_video"
                  ? "bg-amber-500 text-slate-950 shadow-lg"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Video className="w-4 h-4 mb-1" />
              <span>Texto ➔ Vídeo</span>
            </button>
            <button
              onClick={() => setMode("music_to_video")}
              className={`flex flex-col items-center justify-center p-2.5 rounded-xl text-[11px] font-bold transition ${
                mode === "music_to_video"
                  ? "bg-amber-500 text-slate-950 shadow-lg"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Music className="w-4 h-4 mb-1" />
              <span>Música ➔ Vídeo</span>
            </button>
            <button
              onClick={() => setMode("script_to_video")}
              className={`flex flex-col items-center justify-center p-2.5 rounded-xl text-[11px] font-bold transition ${
                mode === "script_to_video"
                  ? "bg-amber-500 text-slate-950 shadow-lg"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <FileText className="w-4 h-4 mb-1" />
              <span>Roteiro IA</span>
            </button>
            <button
              onClick={() => setMode("image_to_video")}
              className={`flex flex-col items-center justify-center p-2.5 rounded-xl text-[11px] font-bold transition ${
                mode === "image_to_video"
                  ? "bg-amber-500 text-slate-950 shadow-lg"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <ImageIcon className="w-4 h-4 mb-1" />
              <span>Imagem ➔ Vídeo</span>
            </button>
            <button
              onClick={() => setMode("text_to_image")}
              className={`flex flex-col items-center justify-center p-2.5 rounded-xl text-[11px] font-bold transition ${
                mode === "text_to_image"
                  ? "bg-amber-500 text-slate-950 shadow-lg"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Sparkles className="w-4 h-4 mb-1" />
              <span>Texto ➔ Imagem</span>
            </button>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-800 text-red-200 text-xs flex items-center justify-between">
              <span>{errorMsg}</span>
              <button onClick={() => setErrorMsg("")} className="font-bold underline text-[10px]">
                Fechar
              </button>
            </div>
          )}

          {/* Form Inputs based on mode */}
          {mode === "music_to_video" ? (
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-200 flex items-center space-x-2">
                  <Disc className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: "6s" }} />
                  <span>Selecione a Música de Fundo / Faixa de Áudio</span>
                </label>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  Sincronização Beat Sync
                </span>
              </div>

              {/* Select Track or Upload MP3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MUSIC_LIBRARY.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      setSelectedTrackId(track.id);
                      setCustomAudioFile(null);
                    }}
                    className={`p-3 rounded-xl border text-left transition flex items-center space-x-3 ${
                      selectedTrackId === track.id && !customAudioFile
                        ? "bg-amber-500/15 border-amber-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                      <Music className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-100 truncate">{track.title}</div>
                      <div className="text-[10px] text-amber-400 font-semibold">
                        {track.genre} • {track.bpm} BPM
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Upload Custom Audio File */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Ou faça upload do seu próprio áudio (.mp3 / .wav)
                </label>
                <div className="relative border-2 border-dashed border-slate-800 rounded-xl p-3 text-center hover:border-amber-500/50 transition bg-slate-950">
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setCustomTrackName(file.name);
                        setCustomAudioFile(URL.createObjectURL(file));
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  {customTrackName ? (
                    <div className="flex items-center justify-center space-x-2 text-xs text-amber-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Áudio personalizado: {customTrackName}</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2 text-xs text-slate-400">
                      <Upload className="w-4 h-4 text-amber-400" />
                      <span>Carregar música do dispositivo</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Visual Theme / Prompt for Music Video */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Estilo Visual & Conceito do Videoclipe
                </label>
                <textarea
                  value={visualTheme}
                  onChange={(e) => setVisualTheme(e.target.value)}
                  rows={3}
                  placeholder="Ex: Videoclipe de dança afro-futurista em Maputo, iluminação de concertos, chuva de faíscas neon..."
                  className="w-full text-xs p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-400 resize-none"
                />

                {/* Theme Preset Pills */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {[
                    "Videoclipe Afrobeat Maputo",
                    "Dança & Moda Moçambicana",
                    "Cyberpunk Neon Night",
                    "Visualizador Lofi Pôr do Sol",
                    "Animação 3D Rítmica",
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setVisualTheme(preset)}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10px] text-amber-300 font-medium transition"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rhythm & Beat Sync Style */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Modo de Sincronização de Ritmo (Beat Sync)
                </label>
                <select
                  value={syncStyle}
                  onChange={(e) => setSyncStyle(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="Cortes no Beat (TikTok High-Energy)">Cortes no Beat (TikTok High-Energy)</option>
                  <option value="Transição Suave por Melodia">Transição Suave por Melodia (Cinematic Slow)</option>
                  <option value="Zoom Pulsante com Bass">Zoom Pulsante com Bass Drop</option>
                  <option value="Visualizador Spectrum & Neon">Visualizador Spectrum & Neon Cyber</option>
                </select>
              </div>
            </div>
          ) : mode === "script_to_video" ? (
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Tema do Roteiro / Ideia de Conteúdo
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ex: 5 Dicas de Empreendedorismo em Moçambique, ou História da Savana..."
                  className="w-full text-xs py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                🤖 A IA criará automaticamente a narração em voz natural, separará a história em 3-5 cenas,
                gerará os visuais 4K e adicionará as legendas animadas.
              </p>
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-300">
                  {mode === "image_to_video" ? "Instrução de Animação de Imagem" : "Prompt Detalhado de Vídeo"}
                </label>
                <button
                  type="button"
                  onClick={handleEnhancePrompt}
                  disabled={isEnhancing || !prompt.trim()}
                  className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold transition disabled:opacity-40"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{isEnhancing ? "A otimizar..." : "Melhorar com IA"}</span>
                </button>
              </div>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                placeholder={
                  mode === "image_to_video"
                    ? "Descreva como a imagem deve se mover (ex: Câmera avança lentamente, vento suave na cabeleira, luzes piscando...)"
                    : "Descreva a cena desejada (ex: Leão majestoso em cima da rocha ao pôr do sol em Maputo, iluminação de cinema 4K, câmera drone lenta...)"
                }
                className="w-full text-xs p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-400 resize-none"
              />

              {/* Upload Reference File */}
              {(mode === "image_to_video" || mode === "text_to_video") && (
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Upload de Imagem / Vídeo de Referência (Opcional)
                  </label>
                  <div className="relative border-2 border-dashed border-slate-800 rounded-xl p-3 text-center hover:border-amber-500/50 transition">
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    {referenceFile ? (
                      <div className="flex items-center justify-center space-x-2 text-xs text-amber-400 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Arquivo de referência carregado!</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2 text-xs text-slate-400">
                        <Upload className="w-4 h-4 text-amber-400" />
                        <span>Clique ou arraste uma foto/vídeo de referência</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Settings Grid */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-slate-200 flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Configurações do Vídeo</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Target Social Platform */}
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Rede Social Alvo</label>
                <select
                  value={platform}
                  onChange={(e) => {
                    const p = e.target.value as PlatformPreset;
                    setPlatform(p);
                    if (p === "tiktok" || p === "whatsapp") setAspectRatio("9:16");
                    else if (p === "youtube") setAspectRatio("16:9");
                    else if (p === "instagram") setAspectRatio("1:1");
                  }}
                  className="w-full text-xs py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="tiktok">TikTok (Vertical 9:16)</option>
                  <option value="youtube">YouTube (Horizontal 16:9)</option>
                  <option value="instagram">Instagram Reels / Post (1:1 / 9:16)</option>
                  <option value="facebook">Facebook Video</option>
                  <option value="whatsapp">WhatsApp Status (9:16)</option>
                </select>
              </div>

              {/* Aspect Ratio Format */}
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Formato / Proporção</label>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAspectRatio("9:16")}
                    className={`py-2 px-2 text-xs font-bold rounded-lg border transition ${
                      aspectRatio === "9:16"
                        ? "bg-amber-500/20 border-amber-500 text-amber-300"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    9:16 (Vertical)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAspectRatio("16:9")}
                    className={`py-2 px-2 text-xs font-bold rounded-lg border transition ${
                      aspectRatio === "16:9"
                        ? "bg-amber-500/20 border-amber-500 text-amber-300"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    16:9 (Landscape)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAspectRatio("1:1")}
                    className={`py-2 px-2 text-xs font-bold rounded-lg border transition ${
                      aspectRatio === "1:1"
                        ? "bg-amber-500/20 border-amber-500 text-amber-300"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    1:1 (Quadrado)
                  </button>
                </div>
              </div>

              {/* Camera Angle */}
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Movimento de Câmera</label>
                <select
                  value={cameraMotion}
                  onChange={(e) => setCameraMotion(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="Zoom In Lento">Zoom In Lento (Dramático)</option>
                  <option value="Pan Lateral 4K">Pan Lateral 4K</option>
                  <option value="Visão Aérea Drone">Visão Aérea Drone</option>
                  <option value="Orbit 360">Orbit 360 Ciber</option>
                  <option value="Tracking Frontal">Tracking Frontal Câmera Lenta</option>
                </select>
              </div>

              {/* Style preset */}
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Estilo Visual</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full text-xs py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="Cinematográfico 4K">Cinematográfico 4K</option>
                  <option value="Animação 3D Disney/Pixar">Animação 3D Disney/Pixar</option>
                  <option value="Cyberpunk Neon">Cyberpunk Neon Futurista</option>
                  <option value="Anime Estilo Ghibli">Anime Estilo Ghibli</option>
                  <option value="Fotorealista HD">Fotorealista Ultra HD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Generate Button */}
          <button
            onClick={
              mode === "music_to_video"
                ? handleGenerateMusicToVideo
                : mode === "script_to_video"
                ? handleGenerateScript
                : handleGenerateVideo
            }
            disabled={isGenerating}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-black text-sm tracking-wide hover:brightness-110 transition shadow-xl shadow-amber-500/20 flex items-center justify-center space-x-3 disabled:opacity-50"
          >
            {isGenerating ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                <span>A processar no Lion IA Engine...</span>
              </div>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                <span>
                  {mode === "music_to_video"
                    ? "Gerar Videoclipe a Partir da Música (5 Créditos)"
                    : mode === "script_to_video"
                    ? "Gerar Vídeo a Partir do Roteiro (5 Créditos)"
                    : "Gerar Vídeo com IA (5 Créditos)"}
                </span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Live Render & Preview Canvas */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between min-h-[460px]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-1.5">
                  <Tv className="w-4 h-4 text-amber-400" />
                  <span>Preview & Resultado IA</span>
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 border border-slate-700">
                  {aspectRatio} • {platform.toUpperCase()}
                </span>
              </div>

              {/* Render viewport box */}
              <div
                className={`relative mx-auto rounded-2xl bg-black border border-slate-800 overflow-hidden flex items-center justify-center ${
                  aspectRatio === "9:16" ? "w-[240px] h-[360px]" : aspectRatio === "16:9" ? "w-[340px] h-[200px]" : "w-[260px] h-[260px]"
                }`}
              >
                {isGenerating ? (
                  <div className="p-6 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full border-4 border-amber-500 border-t-transparent animate-spin mx-auto"></div>
                    <div>
                      <p className="text-xs font-bold text-amber-300">{renderStatus}</p>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
                        <div
                          className="bg-amber-500 h-full transition-all duration-300"
                          style={{ width: `${renderProgress}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 block">{renderProgress}% concluído</span>
                    </div>
                  </div>
                ) : previewResult ? (
                  <div className="relative w-full h-full group">
                    <img
                      src={previewResult.thumbnailUrl}
                      alt={previewResult.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 p-4 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500 text-slate-950">
                          COMPLETO
                        </span>
                        <span className="text-[10px] bg-black/60 px-2 py-0.5 rounded text-slate-300">
                          {previewResult.durationSeconds}s
                        </span>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white line-clamp-1">{previewResult.title}</h4>
                        <p className="text-[10px] text-slate-300 line-clamp-2 mt-0.5">{previewResult.description}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6 text-slate-500 space-y-2">
                    <Sparkles className="w-10 h-10 mx-auto text-slate-700" />
                    <p className="text-xs font-medium">O seu vídeo renderizado aparecerá aqui</p>
                    <p className="text-[10px]">Escolha as opções e clique em "Gerar Vídeo"</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Prompt Ideas */}
            {!isGenerating && !previewResult && (
              <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
                <span className="text-[11px] text-slate-400 font-semibold block">💡 Sugestões de Prompts Virais:</span>
                <div className="space-y-1.5">
                  {[
                    "Leão real em 4K caminhando em frente ao horizonte de Maputo ao entardecer",
                    "Vídeo promocional de moda praia africana com luz solar radiante",
                    "Animação 3D estilo Pixar de garoto programando em laptop com dragãozinho",
                  ].map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => setPrompt(sug)}
                      className="w-full text-left p-2 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 text-[11px] text-slate-300 transition line-clamp-1"
                    >
                      "{sug}"
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
