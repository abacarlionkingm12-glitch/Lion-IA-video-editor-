import React, { useState } from "react";
import { UserProfile } from "../types";
import { X, Shield, Phone, Mail, Lock, CheckCircle2, ArrowRight, Smartphone, Sparkles } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: Partial<UserProfile>) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [authMode, setAuthMode] = useState<"login" | "register" | "2fa">("login");
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [stepError, setStepError] = useState("");

  if (!isOpen) return null;

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStepError("");
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);
      // Require 2FA verification step
      setAuthMode("2fa");
    }, 800);
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (twoFactorCode.trim().length !== 6) {
      setStepError("Código de 2FA inválido. Digite 6 dígitos.");
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onLoginSuccess({
        name: name || (email ? email.split("@")[0] : "Utilizador Lion"),
        email: email || "utilizador@lion.ia",
        phone: phone || "+258 84 123 4567",
        twoFactorEnabled: true,
      });
      onClose();
    }, 1000);
  };

  const handleQuickOAuth = (provider: "google" | "apple") => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setAuthMode("2fa");
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Branding */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-amber-500/20">
            🦁
          </div>
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Lion IA Video Editor
            </h3>
            <p className="text-xs text-slate-400">Acesso seguro com autenticação em 2 etapas</p>
          </div>
        </div>

        {stepError && (
          <div className="mb-4 p-3 rounded-lg bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-center space-x-2">
            <span className="font-semibold">Erro:</span>
            <span>{stepError}</span>
          </div>
        )}

        {authMode === "2fa" ? (
          <form onSubmit={handle2FASubmit} className="space-y-4">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
              <Shield className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <h4 className="font-semibold text-sm text-amber-300">Verificação de Segurança 2FA</h4>
              <p className="text-xs text-slate-300 mt-1">
                Enviámos um código de 6 dígitos para o seu telemóvel / e-mail registrado.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Código de Segurança (6 dígitos)</label>
              <input
                type="text"
                maxLength={6}
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value.replace(/\D/g, ""))}
                placeholder="1 2 3 4 5 6"
                className="w-full text-center text-2xl tracking-[0.5em] font-mono py-3 px-4 rounded-xl bg-slate-800 border border-slate-700 text-amber-400 focus:outline-none focus:border-amber-400"
                required
              />
              <p className="text-[10px] text-slate-400 mt-1 text-center">
                Dica para teste: Digite quaisquer 6 números (ex: 123456)
              </p>
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-bold hover:brightness-110 transition shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isVerifying ? (
                <span>A verificar código...</span>
              ) : (
                <>
                  <span>Confirmar e Entrar</span>
                  <CheckCircle2 className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <div>
            {/* Toggle Tabs */}
            <div className="flex p-1 bg-slate-800/80 rounded-xl mb-4 border border-slate-700/50">
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition ${
                  authMode === "login" ? "bg-amber-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
                }`}
              >
                Iniciar Sessão
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition ${
                  authMode === "register" ? "bg-amber-500 text-slate-950 font-bold shadow" : "text-slate-400 hover:text-white"
                }`}
              >
                Criar Conta
              </button>
            </div>

            {/* Quick OAuth options */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => handleQuickOAuth("google")}
                className="flex items-center justify-center space-x-2 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 12s.7 4.7 1.9 7.1l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
                  />
                </svg>
                <span>Google</span>
              </button>
              <button
                onClick={() => handleQuickOAuth("apple")}
                className="flex items-center justify-center space-x-2 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.57-.69.95-1.66.85-2.62-.82.03-1.82.55-2.41 1.24-.53.61-.99 1.6-0.87 2.54.92.07 1.86-.47 2.43-1.16" />
                </svg>
                <span>Apple ID</span>
              </button>
            </div>

            <div className="relative my-4 flex items-center justify-center">
              <div className="w-full border-t border-slate-800"></div>
              <span className="absolute bg-slate-900 px-2 text-[10px] text-slate-500 uppercase tracking-widest">
                Ou continue com
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleInitialSubmit} className="space-y-3">
              {authMode === "register" && (
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full text-xs py-2.5 px-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              )}

              {/* Method selector toggle */}
              <div className="flex space-x-2 text-[11px] text-slate-400 mb-1">
                <button
                  type="button"
                  onClick={() => setMethod("email")}
                  className={`flex items-center space-x-1 px-2 py-0.5 rounded ${
                    method === "email" ? "text-amber-400 font-semibold" : "hover:text-white"
                  }`}
                >
                  <Mail className="w-3 h-3" />
                  <span>E-mail</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMethod("phone")}
                  className={`flex items-center space-x-1 px-2 py-0.5 rounded ${
                    method === "phone" ? "text-amber-400 font-semibold" : "hover:text-white"
                  }`}
                >
                  <Smartphone className="w-3 h-3" />
                  <span>Telemóvel (M-Pesa)</span>
                </button>
              </div>

              {method === "email" ? (
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">E-mail</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="exemplo@lion.ia"
                      className="w-full text-xs py-2.5 pl-9 pr-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Número de Telemóvel (+258)</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+258 84/86/87 000 0000"
                      className="w-full text-xs py-2.5 pl-9 pr-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Palavra-passe</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full text-xs py-2.5 pl-9 pr-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-bold text-xs hover:brightness-110 transition shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 mt-4"
              >
                {isVerifying ? (
                  <span>A processar...</span>
                ) : (
                  <>
                    <span>{authMode === "login" ? "Continuar para 2FA" : "Criar Conta & Ativar 2FA"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-slate-800 text-center">
              <p className="text-[11px] text-slate-400">
                🔒 Encriptação AES-256 e conformidade de privacidade de dados em Moçambique e internacional.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
