export type OrderStatus =
  | "NEW"
  | "CONFIRMED"
  | "PACKED"
  | "DISPATCHED"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "DELIVERY_FAILED"
  | "RETURNED"
  | "CANCELLED";

export type OrderSource =
  | "MANUAL"
  | "META"
  | "GOOGLE"
  | "TIKTOK"
  | "WHATSAPP"
  | "INSTAGRAM"
  | "WEBSITE";

export type DeliveryMethod = "OWN_RIDER" | "COURIER" | "PICKUP";

export type PaymentMethod = "COD" | "BANK_TRANSFER" | "ONLINE_LINK";

export type UserRole =
  | "OWNER"
  | "MANAGER"
  | "AGENT"
  | "WAREHOUSE"
  | "DISPATCHER"
  | "RIDER";

export interface OrderItem {
  id: string;
  productId: string;
  sku: string;
  name: string;
  unitPrice: number; // LKR cents or rupees; we store whole rupees here for display simplicity
  qty: number;
}

export interface OrderEvent {
  id: string;
  from: OrderStatus | null;
  to: OrderStatus;
  actorName: string;
  source: "STAFF" | "RIDER" | "COURIER_WEBHOOK" | "SYSTEM";
  note?: string;
  smsSent?: string;
  createdAt: string;
}

export interface DeliveryInfo {
  method: DeliveryMethod;
  riderId?: string;
  riderName?: string;
  riderPhone?: string;
  courierId?: string;
  courierName?: string;
  waybillNo?: string;
  trackingToken: string;
  attempts: number;
  codAmount: number;
  codStatus: "PENDING" | "COLLECTED" | "SETTLED";
  eta?: string;
}

export interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  source: OrderSource;
  campaign?: string;
  adSet?: string;
  leadId?: string;
  costPerLead?: number;
  customerId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  city: string;
  district: string;
  zone: string;
  paymentMethod: PaymentMethod;
  paymentStatus: "PENDING" | "PAID";
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  items: OrderItem[];
  delivery: DeliveryInfo;
  events: OrderEvent[];
  notes: { id: string; author: string; text: string; time: string }[];
  createdAt: string;
  createdAgo: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  source: OrderSource;
  campaign: string;
  message: string;
  status: "NEW" | "CONTACTED" | "CONVERTED" | "SPAM";
  assignedTo?: string;
  city?: string;
  address?: string;
  receivedAgo: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  firstChannel: OrderSource;
  ordersCount: number;
  lifetimeValue: number;
  returnsCount: number;
  lastOrderAgo: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  onHand: number;
  reserved: number;
  reorderLevel: number;
  sold30d: number;
}

export interface Rider {
  id: string;
  name: string;
  phone: string;
  zone: string;
  activeJobs: number;
  deliveredToday: number;
  codHeld: number;
  status: "ACTIVE" | "BUSY" | "OFFLINE";
  successRate30d: number;
}

export interface CourierPartner {
  id: string;
  key: string;
  name: string;
  state: "CONNECTED" | "PAUSED" | "NOT_CONNECTED";
  coverage: string;
  remittance: string;
  baseRate: string;
  activeParcels: number;
  successRate30d: number;
  avgDays: number;
  codCollected: number;
  description: string;
}

export interface NotificationRule {
  id: string;
  trigger: OrderStatus | "ABANDONED_LEAD";
  label: string;
  channel: "SMS" | "WHATSAPP" | "SMS + WhatsApp";
  timing: string;
  template: string;
  sent30d: number;
  active: boolean;
}
