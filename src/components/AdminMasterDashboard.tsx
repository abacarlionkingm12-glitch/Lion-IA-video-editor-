import React, { useState } from "react";
import {
  UserProfile,
  VideoProject,
  SystemStats,
  PromoCoupon,
  PaymentTransaction,
  SecurityLog,
} from "../types";
import {
  MOCK_TRANSACTIONS,
  MOCK_COUPONS,
  INITIAL_STATS,
  MOCK_SECURITY_LOGS,
} from "../data/mockData";
import {
  Crown,
  Users,
  CreditCard,
  DollarSign,
  TrendingUp,
  Cpu,
  Database,
  Key,
  Lock,
  Shield,
  Tag,
  Plus,
  Ban,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Download,
  Settings,
  Eye,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";

interface AdminMasterDashboardProps {
  user: UserProfile;
  projects: VideoProject[];
}

export const AdminMasterDashboard: React.FC<AdminMasterDashboardProps> = ({ user, projects }) => {
  const [stats, setStats] = useState<SystemStats>(INITIAL_STATS);
  const [coupons, setCoupons] = useState<PromoCoupon[]>(MOCK_COUPONS);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>(MOCK_TRANSACTIONS);
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>(MOCK_SECURITY_LOGS);

  const [activeSubTab, setActiveSubTab] = useState<"users" | "revenue" | "coupons" | "apis" | "backups" | "settings">("users");

  // User management mock state
  const [usersList, setUsersList] = useState<UserProfile[]>([
    user,
    {
      id: "usr_lion_002",
      name: "Mateus Silva (Maputo)",
      email: "mateus.silva@gmail.com",
      phone: "+258 84 987 6543",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
      plan: "pro",
      credits: 450,
      twoFactorEnabled: true,
      createdAt: "2026-02-10",
      status: "active",
      role: "user",
    },
    {
      id: "usr_lion_003",
      name: "Amina Kassam (Beira)",
      email: "amina.k@yahoo.com",
      phone: "+258 86 456 7890",
      avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&auto=format&fit=crop&q=80",
      plan: "free",
      credits: 12,
      twoFactorEnabled: false,
      createdAt: "2026-03-01",
      status: "active",
      role: "user",
    },
    {
      id: "usr_lion_004",
      name: "Carlos Nhamusse",
      email: "carlos.spam@mail.ru",
      phone: "+258 87 111 2222",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
      plan: "free",
      credits: 0,
      twoFactorEnabled: false,
      createdAt: "2026-04-12",
      status: "blocked",
      role: "user",
    },
  ]);

  // New Coupon Form state
  const [newCouponCode, setNewCouponCode] = useState("");
  const [newCouponDiscount, setNewCouponDiscount] = useState(20);
  const [newCouponMaxUses, setNewCouponMaxUses] = useState(100);

  // Backup message state
  const [backupStatus, setBackupStatus] = useState("");

  // Feature Toggles
  const [features, setFeatures] = useState({
    geminiVeoEngine: true,
    mozambiqueMpesaPayments: true,
    mozambiqueEmolaPayments: true,
    lipSyncAi: true,
    export4kResolution: true,
    watermarkRemovalAllowed: true,
  });

  const handleToggleBlockUser = (id: string) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === "active" ? "blocked" : "active" } : u))
    );
  };

  const handleDeleteUser = (id: string) => {
    if (confirm("Tem certeza que deseja eliminar este utilizador do sistema?")) {
      setUsersList((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const handleAddCredits = (id: string) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === id ? { ...u, credits: u.credits + 100 } : u))
    );
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    const newC: PromoCoupon = {
      code: newCouponCode.toUpperCase().trim(),
      discountPercentage: Number(newCouponDiscount),
      maxUses: Number(newCouponMaxUses),
      currentUses: 0,
      active: true,
      expiresAt: "2026-12-31",
    };
    setCoupons([newC, ...coupons]);
    setNewCouponCode("");
  };

  const handleCreateBackup = () => {
    setBackupStatus("A criar backup encriptado da base de dados e projetos...");
    setTimeout(() => {
      setBackupStatus("Backup criado com sucesso! Snapshot gravado em Cloud Storage seguro.");
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Master Admin Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-red-950 via-slate-900 to-slate-900 border border-red-800/80 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-red-600/40 ring-2 ring-red-400">
            👑
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">Painel Admin Master</h2>
              <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-red-600 text-white uppercase tracking-wider">
                Exclusivo Proprietário
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Controlo total do sistema, utilizadores, pagamentos M-Pesa/Visa, modelos de IA e backups.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCreateBackup}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition flex items-center space-x-1.5"
          >
            <Database className="w-3.5 h-3.5 text-amber-400" />
            <span>Fazer Backup Nuvem</span>
          </button>
        </div>
      </div>

      {backupStatus && (
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center justify-between">
          <span>{backupStatus}</span>
          <button onClick={() => setBackupStatus("")} className="underline text-[10px]">
            Fechar
          </button>
        </div>
      )}

      {/* Real-Time Platform Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-medium">Receita M-Pesa / Visa</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-black text-emerald-400">{stats.revenueMZN.toLocaleString()} MT</div>
          <span className="text-[10px] text-slate-400">($ {stats.revenueUSD.toLocaleString()} USD)</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-medium">Utilizadores Totais</span>
            <Users className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-lg font-black text-white">{stats.totalUsers.toLocaleString()}</div>
          <span className="text-[10px] text-emerald-400 font-semibold">+{stats.activeUsersToday} ativos hoje</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-medium">Vídeos Gerados IA</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg font-black text-amber-400">{stats.totalVideosGenerated.toLocaleString()}</div>
          <span className="text-[10px] text-slate-400">{stats.activeRenderQueue} na fila de renderização</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-medium">Carga Servidores / GPU</span>
            <Cpu className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-lg font-black text-purple-300">{stats.serverLoadCpu}% CPU</div>
          <span className="text-[10px] text-slate-400">{stats.storageUsedGb} GB em uso</span>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="flex space-x-1 p-1 bg-slate-900 rounded-2xl border border-slate-800 overflow-x-auto text-xs font-bold">
        {[
          { id: "users", label: "Gestão Utilizadores", icon: Users },
          { id: "revenue", label: "Pagamentos M-Pesa/Visa", icon: CreditCard },
          { id: "coupons", label: "Cupões de Desconto", icon: Tag },
          { id: "apis", label: "Modelos & Chaves API", icon: Key },
          { id: "backups", label: "Backups & Segurança", icon: Shield },
          { id: "settings", label: "Configurações Master", icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl transition shrink-0 ${
                isActive ? "bg-red-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: User Management */}
      {activeSubTab === "users" && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">Lista de Utilizadores Cadastrados</h3>
            <span className="text-xs text-slate-400">Total: {usersList.length} contas</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-bold">
                <tr>
                  <th className="p-3 rounded-l-xl">Utilizador</th>
                  <th className="p-3">Contacto / Telemóvel</th>
                  <th className="p-3">Plano</th>
                  <th className="p-3">Créditos</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-r-xl text-right">Ações Admin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/50 transition">
                    <td className="p-3">
                      <div className="flex items-center space-x-2.5">
                        <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <div className="font-bold text-white">{u.name}</div>
                          <div className="text-[10px] text-slate-400">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-300">{u.phone}</td>
                    <td className="p-3">
                      <span className="capitalize font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">
                        {u.plan}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-amber-400">{u.credits} MT/Cr</td>
                    <td className="p-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          u.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {u.status === "active" ? "Ativo" : "Bloqueado"}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1">
                      <button
                        onClick={() => handleAddCredits(u.id)}
                        className="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold text-[10px]"
                        title="Adicionar +100 Créditos"
                      >
                        +100 Cr
                      </button>
                      <button
                        onClick={() => handleToggleBlockUser(u.id)}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
                        title={u.status === "active" ? "Bloquear Utilizador" : "Desbloquear"}
                      >
                        <Ban className="w-3.5 h-3.5 text-amber-400" />
                      </button>
                      {u.role !== "admin_master" && (
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="p-1 rounded bg-red-950 hover:bg-red-900 text-red-400 text-[10px]"
                          title="Eliminar Utilizador"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Payments & Revenue */}
      {activeSubTab === "revenue" && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Histórico de Transações e Subscrições</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-bold">
                <tr>
                  <th className="p-3 rounded-l-xl">ID Transação</th>
                  <th className="p-3">Utilizador</th>
                  <th className="p-3">Método</th>
                  <th className="p-3">Plano</th>
                  <th className="p-3">Valor (MZN / USD)</th>
                  <th className="p-3">Data</th>
                  <th className="p-3 rounded-r-xl">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/50 transition">
                    <td className="p-3 font-mono text-[11px] text-amber-400">{t.id}</td>
                    <td className="p-3 font-semibold text-white">{t.userName}</td>
                    <td className="p-3 uppercase font-bold text-[10px] text-sky-400">{t.method}</td>
                    <td className="p-3 font-bold text-slate-200">{t.planName}</td>
                    <td className="p-3 font-bold text-emerald-400">
                      {t.amountMZN} MT ({t.amountUSD} USD)
                    </td>
                    <td className="p-3 text-slate-400 text-[11px]">{t.timestamp}</td>
                    <td className="p-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                        Concluído
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Coupons */}
      {activeSubTab === "coupons" && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Gerador de Cupões de Desconto</h3>

          <form onSubmit={handleCreateCoupon} className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Código Promocional</label>
              <input
                type="text"
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value)}
                placeholder="EX: LION100"
                className="w-full text-xs p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 font-bold uppercase"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Desconto (%)</label>
              <input
                type="number"
                value={newCouponDiscount}
                onChange={(e) => setNewCouponDiscount(Number(e.target.value))}
                className="w-full text-xs p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Limite de Utilizações</label>
              <input
                type="number"
                value={newCouponMaxUses}
                onChange={(e) => setNewCouponMaxUses(Number(e.target.value))}
                className="w-full text-xs p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white font-bold"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow"
              >
                + Criar Cupão
              </button>
            </div>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {coupons.map((c) => (
              <div key={c.code} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-amber-400 text-sm tracking-wide">{c.code}</div>
                  <div className="text-xs text-slate-300 font-bold mt-0.5">{c.discountPercentage}% DE DESCONTO</div>
                  <div className="text-[10px] text-slate-500 mt-1">Usos: {c.currentUses} / {c.maxUses}</div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">Ativo</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: APIs & AI Models */}
      {activeSubTab === "apis" && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Monitor de Integração de Modelos de IA</h3>

          <div className="space-y-3">
            {[
              { name: "Google Gemini 3.6 Flash & Veo 3.1", status: "Conectado & Operacional", badge: "GEMINI API" },
              { name: "Sintetizador TTS Gemini Audio", status: "Conectado", badge: "TTS AUDIO" },
              { name: "Vodacom M-Pesa API Moçambique", status: "Conectado Sandbox & Produção", badge: "M-PESA" },
              { name: "Movitel e-Mola Payment Gateway", status: "Conectado Sandbox & Produção", badge: "E-MOLA" },
              { name: "Visa / Mastercard Gateway", status: "Conectado Internacional", badge: "STRIPE/VISA" },
            ].map((api, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white">{api.name}</div>
                    <div className="text-[10px] text-emerald-400">{api.status}</div>
                  </div>
                </div>
                <span className="text-[10px] font-black px-2.5 py-1 rounded bg-slate-800 text-amber-300 border border-slate-700">
                  {api.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Backups & Security */}
      {activeSubTab === "backups" && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Auditoria de Segurança & Backups do Sistema</h3>

          <div className="space-y-2">
            {securityLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 mr-2">
                    {log.eventType}
                  </span>
                  <span className="text-slate-200 font-medium">{log.details}</span>
                </div>
                <div className="text-right text-[10px] text-slate-500">
                  <div>IP: {log.ipAddress}</div>
                  <div>{log.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Master Settings */}
      {activeSubTab === "settings" && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Alternar Funcionalidades da Plataforma</h3>

          <div className="space-y-3">
            {Object.entries(features).map(([key, val]) => (
              <div key={key} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200 capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                <button
                  onClick={() => setFeatures({ ...features, [key]: !val })}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                    val ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {val ? "Ativado" : "Desativado"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
