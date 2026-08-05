export type PlatformPreset = "tiktok" | "youtube" | "instagram" | "facebook" | "whatsapp";
export type AspectRatio = "9:16" | "16:9" | "1:1";
export type ExportFormat = "mp4" | "mov";
export type ExportResolution = "720p" | "1080p" | "4K";
export type UserPlan = "free" | "pro" | "master_admin";
export type PaymentMethod = "mpesa" | "emola" | "mkesh" | "visa" | "paypal";
export type DeviceView = "web" | "ios" | "android";
export type AppTheme = "dark" | "light";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  plan: UserPlan;
  credits: number;
  twoFactorEnabled: boolean;
  createdAt: string;
  status: "active" | "blocked";
  role: "user" | "admin_master";
}

export interface VideoScene {
  id: string;
  timestamp: string;
  narrationText: string;
  visualPrompt: string;
  imageUrl?: string;
  videoUrl?: string;
  cameraAngle: string;
  durationSeconds: number;
  transition?: "fade" | "dissolve" | "zoom" | "glitch" | "whip_pan";
  filter?: "none" | "cinematic" | "vintage" | "neon" | "bw" | "warm";
}

export interface VideoProject {
  id: string;
  title: string;
  description: string;
  aspectRatio: AspectRatio;
  platform: PlatformPreset;
  resolution: ExportResolution;
  fps: number;
  createdAt: string;
  updatedAt: string;
  thumbnailUrl: string;
  durationSeconds: number;
  scenes: VideoScene[];
  audioTrack?: {
    title: string;
    url: string;
    volume: number;
    isAiGenerated?: boolean;
    voiceName?: string;
  };
  watermarkEnabled: boolean;
  status: "draft" | "rendering" | "completed";
}

export interface SoundTrack {
  id: string;
  title: string;
  genre: string;
  duration: string;
  bpm: number;
  url: string;
  isRoyaltyFree: boolean;
}

export interface AiVoice {
  id: string;
  name: string;
  language: string;
  gender: "male" | "female";
  sampleText: string;
  avatar: string;
  accent: string;
}

export interface SystemStats {
  totalUsers: number;
  activeUsersToday: number;
  totalVideosGenerated: number;
  revenueMZN: number;
  revenueUSD: number;
  serverLoadCpu: number;
  activeRenderQueue: number;
  storageUsedGb: number;
  geminiApiRequests: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMZN: number;
  priceUSD: number;
  billingCycle: "diario" | "semanal" | "mensal" | "anual";
  credits: number;
  maxResolution: ExportResolution;
  watermarkFree: boolean;
  aiVoicesUnlocked: boolean;
  featured?: boolean;
  features: string[];
}

export interface PromoCoupon {
  code: string;
  discountPercentage: number;
  maxUses: number;
  currentUses: number;
  active: boolean;
  expiresAt: string;
}

export interface PaymentTransaction {
  id: string;
  userId: string;
  userName: string;
  method: PaymentMethod;
  amountMZN: number;
  amountUSD: number;
  status: "completed" | "pending" | "failed";
  timestamp: string;
  planName: string;
  phoneNumber?: string;
}

export interface SecurityLog {
  id: string;
  timestamp: string;
  eventType: "LOGIN" | "2FA_VERIFIED" | "PLAN_UPGRADE" | "ADMIN_ACTION" | "API_CALL";
  userId: string;
  ipAddress: string;
  details: string;
}
