export interface FunnelStep {
  id: string;
  name: string;
  visitorCount: number;
  dropoffCount: number;
  dropoffRate: number; // percentage (0 - 100)
  averageTime: number; // in seconds
  frictionScore: number; // score from 0 to 10
  primaryReason: string;
}

export interface FrictionPoint {
  id: string;
  stepId: string;
  name: string;
  description: string;
  risk: 'critical' | 'medium' | 'low';
  financialImpact: number; // USD / BRL lost per month
  affectedUsersCount: number;
  recommendedFix: string;
}

export interface SimulatorSettings {
  trafficVolume: number; // monthly visitors
  behaviorType: 'balanced' | 'high_shipping_cart' | 'form_validation_issues' | 'slow_performance' | 'mobile_friction';
  averageTicket: number; // average purchase value in BRL/USD
}

export interface LiveSessionLog {
  id: string;
  timestamp: string;
  stepName: string;
  device: 'Mobile' | 'Desktop';
  status: 'converted' | 'dropped' | 'navigating';
  description: string;
}

export interface AISessionAnalysis {
  insights: string;
  loading: boolean;
  error?: string;
}

export interface SiteConfig {
  storeName: string;
  storeUrl: string;
  platform: 'shopify' | 'woocommerce' | 'vtex' | 'nuvemshop' | 'custom';
  status: 'pending' | 'connected';
}

