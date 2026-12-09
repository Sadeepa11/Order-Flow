import { OrderStatus, UserRole } from "./types";

export const ORDER_STATUSES: OrderStatus[] = [
  "NEW",
  "CONFIRMED",
  "PACKED",
  "DISPATCHED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "DELIVERY_FAILED",
  "RETURNED",
  "CANCELLED",
];

export const TERMINAL_STATUSES: OrderStatus[] = [
  "DELIVERED",
  "RETURNED",
  "CANCELLED",
];

export const STATUS_META: Record<
  OrderStatus,
  { label: string; color: string; bg: string; dot: string }
> = {
  NEW: {
    label: "New",
    color: "#9A6700",
    bg: "#FEF3C7",
    dot: "#D97706",
  },
  CONFIRMED: {
    label: "Confirmed",
    color: "#1D4ED8",
    bg: "#DBEAFE",
    dot: "#2563EB",
  },
  PACKED: {
    label: "Packed",
    color: "#6D28D9",
    bg: "#EDE9FE",
    dot: "#7C3AED",
  },
  DISPATCHED: {
    label: "Dispatched",
    color: "#0F766E",
    bg: "#CCFBF1",
    dot: "#0D9488",
  },
  OUT_FOR_DELIVERY: {
    label: "Out for Delivery",
    color: "#0F766E",
    bg: "#CCFBF1",
    dot: "#14B8A6",
  },
  DELIVERED: {
    label: "Delivered",
    color: "#15803D",
    bg: "#DCFCE7",
    dot: "#16A34A",
  },
  DELIVERY_FAILED: {
    label: "Delivery Failed",
    color: "#B45309",
    bg: "#FFEDD5",
    dot: "#EA580C",
  },
  RETURNED: {
    label: "Returned",
    color: "#B91C1C",
    bg: "#FEE2E2",
    dot: "#DC2626",
  },
  CANCELLED: {
    label: "Cancelled",
    color: "#4B5563",
    bg: "#F3F4F6",
    dot: "#6B7280",
  },
};

export const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  NEW: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PACKED", "CANCELLED"],
  PACKED: ["DISPATCHED", "CANCELLED"],
  DISPATCHED: ["OUT_FOR_DELIVERY", "DELIVERED", "RETURNED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "DELIVERY_FAILED", "RETURNED"],
  DELIVERY_FAILED: ["OUT_FOR_DELIVERY", "DELIVERED", "RETURNED"],
  DELIVERED: [],
  RETURNED: [],
  CANCELLED: [],
};

const ROLE_ALLOWED_TARGETS: Record<UserRole, OrderStatus[]> = {
  OWNER: ORDER_STATUSES,
  MANAGER: ORDER_STATUSES,
  AGENT: ["CONFIRMED", "CANCELLED"],
  WAREHOUSE: ["PACKED"],
  DISPATCHER: [
    "PACKED",
    "DISPATCHED",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "DELIVERY_FAILED",
    "RETURNED",
  ],
  RIDER: ["DISPATCHED", "OUT_FOR_DELIVERY", "DELIVERED", "DELIVERY_FAILED"],
};

export function canTransition(
  from: OrderStatus,
  to: OrderStatus,
  actorRole: UserRole
): boolean {
  if (!ALLOWED_TRANSITIONS[from]?.includes(to)) return false;
  return ROLE_ALLOWED_TARGETS[actorRole]?.includes(to) ?? false;
}
