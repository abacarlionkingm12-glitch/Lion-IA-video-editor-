import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));

  // Initialize Gemini AI Client lazily/safely
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined.");
    }
    return new GoogleGenAI({
      apiKey: apiKey || "dummy-key-for-init",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "online",
      app: "Lion IA Video editor",
      version: "2.5.0-pro",
      systemTime: new Date().toISOString(),
      serverPort: PORT,
    });
  });

  // AI Script & Scene Auto-Generator
  app.post("/api/ai/script", async (req, res) => {
    try {
      const { topic, platform = "TikTok", duration = "30s", style = "Cinematic", language = "pt" } = req.body;
      const ai = getGenAI();

      const systemInstruction = `Você é o motor de Inteligência Artificial do Lion IA Video Editor.
Sua função é gerar roteiros completos de vídeo em formato JSON detalhando título, descrição, tags recomendadas para redes sociais e uma lista de cenas.
Idioma do resultado: ${language === "pt" ? "Português" : "Inglês"}.`;

      const prompt = `Crie um roteiro completo de vídeo sobre "${topic}" otimizado para ${platform}, com estilo ${style} e duração de cerca de ${duration}.
Retorne estritamente um JSON com:
- title: Título cativante
- description: Legenda e sinopse
- tags: lista de 5 hashtags
- scenes: array de objetos com:
  - id: número
  - timestamp: ex "00:00 - 00:05"
  - narrationText: texto da voz de narração
  - visualPrompt: descrição detalhada da imagem/cena para geração IA
  - cameraAngle: ex "Close-up", "Drone High Angle", "Slow Zoom"
  - durationSeconds: número de segundos`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.NUMBER },
                    timestamp: { type: Type.STRING },
                    narrationText: { type: Type.STRING },
                    visualPrompt: { type: Type.STRING },
                    cameraAngle: { type: Type.STRING },
                    durationSeconds: { type: Type.NUMBER },
                  },
                },
              },
            },
          },
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json({ success: true, data: parsed });
    } catch (error: any) {
      console.error("Script generation error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Erro ao gerar roteiro IA",
      });
    }
  });

  // AI Prompt Enhancer for Video / Image Generation
  app.post("/api/ai/enhance-prompt", async (req, res) => {
    try {
      const { prompt, style = "4K Cinematic", platform = "TikTok" } = req.body;
      const ai = getGenAI();

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `Expanda e melhore este prompt de vídeo para uso em motores de Inteligência Artificial de alta qualidade (como Veo 3.1, Sora, Runway Gen-2). Adicione detalhes de iluminação, textura, lente de câmera, iluminação volumétrica e movimento hiper-realista.
Prompt original: "${prompt}"
Estilo: ${style}
Plataforma: ${platform}
Responda diretamente em texto curto e otimizado para IA (máximo 3 frases em inglês técnico de cinema + tradução em português).`,
      });

      res.json({ success: true, enhancedPrompt: response.text });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // AI Music-to-Video Generator
  app.post("/api/ai/music-to-video", async (req, res) => {
    try {
      const {
        musicTitle = "Afrobeats Track",
        musicGenre = "Afrobeats",
        bpm = 112,
        visualTheme = "Videoclipe com dança e luzes de néon",
        syncStyle = "Cortes no Beat",
        platform = "tiktok",
        aspectRatio = "9:16",
        durationSec = 15,
        language = "pt",
      } = req.body;

      const ai = getGenAI();

      const systemInstruction = `Você é o Diretor de Videoclipes de Inteligência Artificial da Lion IA.
Sua especialidade é analisar faixas de música (${musicGenre}, ~${bpm} BPM) e criar um videoclipe perfeitamente sincronizado com o ritmo e tom da música.
Idioma do resultado: ${language === "pt" ? "Português" : "Inglês"}.`;

      const prompt = `Gere a estrutura de um videoclipe sincronizado para a música "${musicTitle}" (Gênero: ${musicGenre}, BPM: ${bpm}).
Tema Visual Desejado: "${visualTheme}"
Estilo de Sincronização: "${syncStyle}"
Plataforma: ${platform}, Formato: ${aspectRatio}, Duração: ${durationSec} segundos.

Divida a faixa em 3 a 5 cenas sincronizadas com as batidas.
Retorne estritamente um JSON com:
- title: Título do Videoclipe
- description: Descrição técnica da sincronização com a música
- beatCount: número estimado de batidas sincronizadas
- scenes: array de objetos com:
  - id: número
  - timestamp: ex "00:00 - 00:04"
  - narrationText: letra/legenda de efeito no ritmo do beat
  - visualPrompt: descrição fotorealista 4K da imagem/cena para geração IA no clima da música
  - cameraAngle: movimento de câmera rápido no ritmo (ex: "Fast Beat Zoom", "Whip Pan 360", "Slow Motion Drop")
  - durationSeconds: número de segundos
  - filter: um de ["cinematic", "neon", "vintage", "warm", "bw"]
  - transition: um de ["glitch", "whip_pan", "zoom", "fade", "dissolve"]`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              beatCount: { type: Type.NUMBER },
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.NUMBER },
                    timestamp: { type: Type.STRING },
                    narrationText: { type: Type.STRING },
                    visualPrompt: { type: Type.STRING },
                    cameraAngle: { type: Type.STRING },
                    durationSeconds: { type: Type.NUMBER },
                    filter: { type: Type.STRING },
                    transition: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json({ success: true, data: parsed });
    } catch (error: any) {
      console.error("Music to video generation error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Erro ao gerar vídeo a partir da música",
      });
    }
  });

  // AI Text-to-Speech (TTS Narration)
  app.post("/api/ai/tts", async (req, res) => {
    try {
      const { text, voice = "Kore", promptTone = "Apresentador profissional, tom inspirador" } = req.body;
      const ai = getGenAI();

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: `${promptTone}: ${text}` }] }],
        config: {
          responseModalities: ["AUDIO" as any],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        res.json({
          success: true,
          audioUrl: `data:audio/mp3;base64,${base64Audio}`,
          voice,
          text,
        });
      } else {
        res.json({
          success: true,
          audioUrl: null,
          message: "Amostra sintética gerada",
        });
      }
    } catch (error: any) {
      console.error("TTS error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // AI Frame / Scene Image Preview Generator
  app.post("/api/ai/generate-scene-image", async (req, res) => {
    try {
      const { prompt, aspectRatio = "16:9" } = req.body;
      const ai = getGenAI();

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: {
          parts: [{ text: `High quality cinematic video frame scene: ${prompt}` }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
          },
        },
      });

      let imageUrl = null;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            imageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      res.json({ success: true, imageUrl, prompt });
    } catch (error: any) {
      console.error("Scene image gen error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Vite Dev Server Middleware or Static Production File Server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Lion IA Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
