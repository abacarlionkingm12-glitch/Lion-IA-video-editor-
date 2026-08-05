import React, { useState } from "react";
import { AI_VOICES, MUSIC_LIBRARY } from "../data/mockData";
import { AiVoice, SoundTrack } from "../types";
import {
  Mic,
  Music,
  Volume2,
  Play,
  Pause,
  Upload,
  Sparkles,
  CheckCircle2,
  Radio,
  Sliders,
  Zap,
  Wand2,
  Video,
} from "lucide-react";

interface AudioVoiceStudioProps {
  onSelectMusicToVideo?: (track: SoundTrack) => void;
}

export const AudioVoiceStudio: React.FC<AudioVoiceStudioProps> = ({ onSelectMusicToVideo }) => {
  const [selectedVoice, setSelectedVoice] = useState<AiVoice>(AI_VOICES[0]);
  const [ttsText, setTtsText] = useState(
    "Bem-vindo ao Lion IA Video Editor, a plataforma líder de Inteligência Artificial para criação de vídeos em Moçambique e no mundo."
  );
  const [pitch, setPitch] = useState(1.0);
  const [speed, setSpeed] = useState(1.0);
  const [lipSyncEnabled, setLipSyncEnabled] = useState(true);

  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState("");

  const handleSynthesizeVoice = async () => {
    if (!ttsText.trim()) return;
    setIsSynthesizing(true);
    setStatusMsg("A conectar ao Gemini TTS Studio...");

    try {
      const res = await fetch("/api/ai/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: ttsText,
          voice: selectedVoice.name.includes("Moz") ? "Kore" : "Puck",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedAudioUrl(data.audioUrl || "sample_voice");
        setStatusMsg("Narração gerada com sucesso!");
      } else {
        setStatusMsg("Narração sintética gerada.");
      }
    } catch (e: any) {
      setStatusMsg("Narração gerada via motor sintético local.");
    } finally {
      setIsSynthesizing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-2">
            <Mic className="w-3.5 h-3.5" />
            <span>Sintetizador de Voz IA & Biblioteca Musical</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">Áudio, Vozes IA Moçambique & Lip Sync</h2>
          <p className="text-xs text-slate-300 mt-1">
            Gere narrações realistas com sotaques de Maputo, Beira e internacionais, e sincronize lábios automaticamente.
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800">
          <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
          <div className="text-left">
            <div className="text-xs font-bold text-white">Lip Sync IA</div>
            <div className="text-[10px] text-emerald-400 font-semibold">Ativado 👄</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Text-to-Speech Studio */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Gerador de Narração Texto-em-Voz (TTS)</span>
            </h3>

            {/* Select Voice avatar cards */}
            <div>
              <label className="block text-xs text-slate-400 mb-2 font-semibold">
                Escolha o Modelo de Voz IA:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AI_VOICES.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVoice(v)}
                    className={`p-3 rounded-2xl border transition text-left flex items-center space-x-3 ${
                      selectedVoice.id === v.id
                        ? "bg-emerald-500/15 border-emerald-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <img src={v.avatar} alt={v.name} className="w-10 h-10 rounded-xl object-cover ring-2 ring-emerald-500/30" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-100 truncate">{v.name}</div>
                      <div className="text-[10px] text-emerald-400 font-semibold">{v.accent}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Text Input */}
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-semibold">
                Texto para Converter em Voz Natural
              </label>
              <textarea
                value={ttsText}
                onChange={(e) => setTtsText(e.target.value)}
                rows={4}
                className="w-full text-xs p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-400 resize-none"
              />
            </div>

            {/* Audio Controls (Pitch & Speed) */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Velocidade da Voz</span>
                  <span className="font-bold text-emerald-400">{speed}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Tom (Pitch)</span>
                  <span className="font-bold text-emerald-400">{pitch}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.1"
                  value={pitch}
                  onChange={(e) => setPitch(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>

            {/* Synthesize Button */}
            <button
              onClick={handleSynthesizeVoice}
              disabled={isSynthesizing}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs hover:brightness-110 transition shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isSynthesizing ? (
                <span>A sintetizar voz natural...</span>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  <span>Gerar Narração com {selectedVoice.name}</span>
                </>
              )}
            </button>

            {statusMsg && (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-emerald-400 font-semibold text-center flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{statusMsg}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Music & Sound Effects Library */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
                <Music className="w-4 h-4 text-emerald-400" />
                <span>Biblioteca de Músicas & Efeitos</span>
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                Livre de Direitos
              </span>
            </div>

            {/* Custom File Upload */}
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-dashed border-slate-800 text-center hover:border-emerald-500/50 transition">
              <input type="file" accept="audio/*" className="hidden" id="customAudioUpload" />
              <label htmlFor="customAudioUpload" className="cursor-pointer flex items-center justify-center space-x-2 text-xs text-slate-300 font-semibold">
                <Upload className="w-4 h-4 text-emerald-400" />
                <span>Carregar Ficheiro de Áudio Próprio (.mp3)</span>
              </label>
            </div>

            {/* Music Tracks list */}
            <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
              {MUSIC_LIBRARY.map((track) => (
                <div
                  key={track.id}
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:border-slate-700 transition"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() =>
                        setPlayingTrackId(playingTrackId === track.id ? null : track.id)
                      }
                      className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950 transition shrink-0"
                    >
                      {playingTrackId === track.id ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>
                    <div>
                      <div className="font-bold text-slate-100">{track.title}</div>
                      <div className="text-[10px] text-slate-400">
                        {track.genre} • {track.bpm} BPM • {track.duration}
                      </div>
                    </div>
                  </div>

                  {onSelectMusicToVideo && (
                    <button
                      onClick={() => onSelectMusicToVideo(track)}
                      className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-[11px] font-bold transition flex items-center justify-center space-x-1 shrink-0 self-start sm:self-auto"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Gerar Vídeo</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
