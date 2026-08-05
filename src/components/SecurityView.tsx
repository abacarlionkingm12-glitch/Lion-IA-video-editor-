import React, { useState } from "react";
import { UserProfile } from "../types";
import { ShieldCheck, Lock, Smartphone, Key, CheckCircle2, Server, Eye, AlertCircle } from "lucide-react";

interface SecurityViewProps {
  user: UserProfile;
  onUpdate2FA: (enabled: boolean) => void;
}

export const SecurityView: React.FC<SecurityViewProps> = ({ user, onUpdate2FA }) => {
  const [twoFa, setTwoFa] = useState(user.twoFactorEnabled);
  const [msg, setMsg] = useState("");

  const handleToggle2FA = () => {
    const next = !twoFa;
    setTwoFa(next);
    onUpdate2FA(next);
    setMsg(next ? "Autenticação de dois fatores (2FA) ATIVADA!" : "2FA Desativada.");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-950 via-slate-900 to-slate-900 border border-teal-500/30 p-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-300 text-xs font-bold mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Proteção Avançada de Dados & Encriptação</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-white">Segurança & Privacidade da Conta</h2>
        <p className="text-xs text-slate-300 mt-1">
          Monitorize a encriptação de dados, ative a autenticação 2FA e garanta o armazenamento seguro dos seus projetos em nuvem.
        </p>
      </div>

      {msg && (
        <div className="p-3.5 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold flex items-center justify-between">
          <span>{msg}</span>
          <button onClick={() => setMsg("")} className="underline text-[10px]">
            Fechar
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2FA Panel */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Verificação em Duas Etapas (2FA)</h3>
              <p className="text-[11px] text-slate-400">Proteja a sua conta contra acessos não autorizados.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-slate-200">Status 2FA</span>
              <span className="text-[10px] text-slate-400 block">
                {twoFa ? "Código enviado via SMS/Email a cada login" : "Apenas palavra-passe exigida"}
              </span>
            </div>
            <button
              onClick={handleToggle2FA}
              className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition ${
                twoFa ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {twoFa ? "ATIVADO ✓" : "Ativar 2FA"}
            </button>
          </div>
        </div>

        {/* Data Encryption & Cloud Storage Status */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-teal-500/20 text-teal-400 border border-teal-500/30">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Armazenamento em Nuvem Seguro</h3>
              <p className="text-[11px] text-slate-400">Encriptação de ponta a ponta (AES-256).</p>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-300 font-medium">Encriptação de Projetos</span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                AES-256 SSL
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-300 font-medium">Backup Automático Diário</span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                Ativado
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
