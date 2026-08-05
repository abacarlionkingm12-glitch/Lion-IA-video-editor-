import React, { useState } from "react";
import { PRICING_PLANS } from "../data/mockData";
import { PricingPlan, PaymentMethod, UserProfile } from "../types";
import {
  Check,
  Zap,
  CreditCard,
  Phone,
  ShieldCheck,
  Sparkles,
  Tag,
  ArrowRight,
  Smartphone,
  CheckCircle2,
  Lock,
} from "lucide-react";

interface PlansViewProps {
  user: UserProfile;
  currency: "MZN" | "USD";
  onUpgradePlan: (planName: string, creditsToAdd: number) => void;
}

export const PlansView: React.FC<PlansViewProps> = ({ user, currency, onUpgradePlan }) => {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(PRICING_PLANS[2]); // Default Pro
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mpesa");
  const [phoneNumber, setPhoneNumber] = useState(user.phone || "+258 84 123 4567");
  const [couponInput, setCouponInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  // Payment simulation state
  const [isProcessingPay, setIsProcessingPay] = useState(false);
  const [showMpesaPrompt, setShowMpesaPrompt] = useState(false);
  const [mpesaPin, setMpesaPin] = useState("");
  const [paySuccess, setPaySuccess] = useState(false);

  const handleApplyCoupon = () => {
    if (couponInput.trim().toUpperCase() === "LIONMOZ2026") {
      setDiscountPercent(25);
      setCouponMsg("Cupão de 25% aplicado com sucesso! 🎉");
    } else if (couponInput.trim().toUpperCase() === "VIP100") {
      setDiscountPercent(100);
      setCouponMsg("Cupão VIP de 100% de desconto ativado! 👑");
    } else {
      setCouponMsg("Cupão inválido ou expirado.");
    }
  };

  const calculateFinalPrice = () => {
    const rawPrice = currency === "MZN" ? selectedPlan.priceMZN : selectedPlan.priceUSD;
    if (discountPercent > 0) {
      return (rawPrice * (1 - discountPercent / 100)).toFixed(0);
    }
    return rawPrice;
  };

  const handleInitiatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPay(true);

    if (paymentMethod === "mpesa" || paymentMethod === "emola" || paymentMethod === "mkesh") {
      setTimeout(() => {
        setIsProcessingPay(false);
        setShowMpesaPrompt(true);
      }, 1000);
    } else {
      setTimeout(() => {
        setIsProcessingPay(false);
        setPaySuccess(true);
        onUpgradePlan(selectedPlan.name, selectedPlan.credits);
      }, 1500);
    }
  };

  const handleConfirmMpesaPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (mpesaPin.length < 4) return;

    setIsProcessingPay(true);
    setTimeout(() => {
      setIsProcessingPay(false);
      setShowMpesaPrompt(false);
      setPaySuccess(true);
      onUpgradePlan(selectedPlan.name, selectedPlan.credits);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-600/30 via-slate-900 to-slate-900 border border-amber-500/30 p-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-2 border border-amber-500/30">
          <Zap className="w-3.5 h-3.5" />
          <span>Planos Flexíveis Diários, Mensais e Créditos</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">Escolha o seu Plano Lion IA Pro</h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Pagamentos fáceis em Moçambique via <strong>M-Pesa, e-Mola e mKesh</strong>, ou cartões <strong>Visa e PayPal</strong> internacionais.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRICING_PLANS.map((plan) => {
          const isSelected = selectedPlan.id === plan.id;
          const displayPrice = currency === "MZN" ? `${plan.priceMZN} MT` : `$ ${plan.priceUSD} USD`;
          return (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan)}
              className={`p-5 rounded-3xl border transition cursor-pointer flex flex-col justify-between relative ${
                isSelected
                  ? "bg-gradient-to-b from-amber-500/20 to-slate-900 border-amber-400 ring-2 ring-amber-400/50 shadow-2xl"
                  : "bg-slate-900 border-slate-800 hover:border-slate-700"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] tracking-widest uppercase shadow">
                  MAIS POPULAR MOÇAMBIQUE
                </div>
              )}

              <div>
                <h3 className="text-base font-extrabold text-white mt-1">{plan.name}</h3>
                <div className="mt-2 mb-4">
                  <span className="text-2xl font-black text-amber-400">{displayPrice}</span>
                  <span className="text-xs text-slate-400 font-normal"> / {plan.billingCycle}</span>
                </div>

                <ul className="space-y-2 text-xs text-slate-300">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`w-full mt-6 py-2.5 px-4 rounded-xl text-xs font-extrabold transition ${
                  isSelected
                    ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
                    : "bg-slate-800 text-slate-300 hover:text-white"
                }`}
              >
                {isSelected ? "Plano Selecionado" : "Selecionar Plano"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Checkout Section */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 max-w-3xl mx-auto space-y-5">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
          Finalizar Subscrição: {selectedPlan.name}
        </h3>

        {paySuccess ? (
          <div className="p-6 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-black text-white">Pagamento Confirmado com Sucesso! 🎉</h4>
            <p className="text-xs text-emerald-200">
              O seu plano foi atualizado para <strong>{selectedPlan.name}</strong> e{" "}
              <strong>+{selectedPlan.credits} Créditos</strong> já foram adicionados à sua conta.
            </p>
            <button
              onClick={() => setPaySuccess(false)}
              className="py-2.5 px-6 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
            >
              Voltar ao Estúdio
            </button>
          </div>
        ) : (
          <form onSubmit={handleInitiatePayment} className="space-y-4">
            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">
                Método de Pagamento:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("mpesa")}
                  className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center justify-center space-y-1 ${
                    paymentMethod === "mpesa"
                      ? "bg-red-600/20 border-red-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-red-400" />
                  <span>M-Pesa</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("emola")}
                  className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center justify-center space-y-1 ${
                    paymentMethod === "emola"
                      ? "bg-yellow-600/20 border-yellow-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-yellow-400" />
                  <span>e-Mola</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("mkesh")}
                  className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center justify-center space-y-1 ${
                    paymentMethod === "mkesh"
                      ? "bg-amber-600/20 border-amber-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-amber-400" />
                  <span>mKesh</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("visa")}
                  className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center justify-center space-y-1 ${
                    paymentMethod === "visa"
                      ? "bg-sky-600/20 border-sky-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-sky-400" />
                  <span>Visa/Master</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("paypal")}
                  className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center justify-center space-y-1 ${
                    paymentMethod === "paypal"
                      ? "bg-blue-600/20 border-blue-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-blue-400" />
                  <span>PayPal</span>
                </button>
              </div>
            </div>

            {/* Phone input for M-Pesa / e-Mola / mKesh */}
            {(paymentMethod === "mpesa" || paymentMethod === "emola" || paymentMethod === "mkesh") && (
              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1">
                  Número de Telemóvel para Pagamento {paymentMethod.toUpperCase()} (+258)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+258 84 123 4567"
                    className="w-full text-xs py-2.5 pl-9 pr-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>
            )}

            {/* Coupon Code Input */}
            <div>
              <label className="block text-xs text-slate-300 font-semibold mb-1">Cupão de Desconto</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Insira o código (ex: LIONMOZ2026)"
                  className="w-full text-xs p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-400 font-bold uppercase"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition shrink-0"
                >
                  Aplicar
                </button>
              </div>
              {couponMsg && <p className="text-[11px] text-amber-400 font-semibold mt-1">{couponMsg}</p>}
            </div>

            {/* Price Summary */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400">Total a Pagar ({currency}):</span>
                {discountPercent > 0 && <span className="text-[10px] text-emerald-400 block font-bold">-{discountPercent}% Cupão Aplicado</span>}
              </div>
              <div className="text-xl font-black text-amber-400">
                {calculateFinalPrice()} {currency === "MZN" ? "MT" : "USD"}
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessingPay}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs hover:brightness-110 transition shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isProcessingPay ? (
                <span>A enviar notificação de pagamento...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Pagar com {paymentMethod.toUpperCase()}</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* M-Pesa / e-Mola USSD Prompt Modal Simulation */}
      {showMpesaPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-amber-500/50 p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center mx-auto text-xl font-black">
              📱
            </div>
            <h3 className="text-base font-black text-white">Confirmação {paymentMethod.toUpperCase()}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Enviámos um pedido de pagamento de <strong>{calculateFinalPrice()} MT</strong> para o seu número{" "}
              <strong>{phoneNumber}</strong>.
            </p>

            <form onSubmit={handleConfirmMpesaPin} className="space-y-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Simular PIN M-Pesa (4 dígitos)</label>
                <input
                  type="password"
                  maxLength={4}
                  value={mpesaPin}
                  onChange={(e) => setMpesaPin(e.target.value)}
                  placeholder="••••"
                  className="w-full text-center text-xl tracking-[0.5em] font-mono py-2.5 px-4 rounded-xl bg-slate-950 border border-slate-800 text-amber-400"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
              >
                Autorizar Transferência
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
