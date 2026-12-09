import { canTransition } from "../orders/state-machine";
import {
  CourierPartner,
  Customer,
  DeliveryMethod,
  Lead,
  NotificationRule,
  Order,
  OrderSource,
  OrderStatus,
  PaymentMethod,
  Product,
  Rider,
  UserRole,
} from "../orders/types";

const initialOrders: Order[] = [
  {
    id: "ord-10482",
    number: "#OF-10482",
    status: "OUT_FOR_DELIVERY",
    source: "META",
    campaign: "Watch-Retarget-Nov",
    adSet: "LAL 3% — 25-44 M",
    leadId: "fb_lead_90217744",
    costPerLead: 162,
    customerId: "cust-1",
    customerName: "Kasun Silva",
    customerPhone: "077 123 4567",
    address: "No. 142/3, Havelock Road, Colombo 05",
    city: "Colombo 05",
    district: "Colombo",
    zone: "Colombo 05",
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    subtotal: 7450,
    deliveryFee: 350,
    discount: 350,
    total: 7450,
    items: [
      {
        id: "it-1",
        productId: "prod-1",
        sku: "SM-X2-BLK",
        name: "Smart Watch X2 — Black",
        unitPrice: 5900,
        qty: 1,
      },
      {
        id: "it-2",
        productId: "prod-2",
        sku: "SM-STRP-02",
        name: "Silicone Strap (extra)",
        unitPrice: 950,
        qty: 1,
      },
      {
        id: "it-3",
        productId: "prod-3",
        sku: "SM-SP-01",
        name: "Screen Protector",
        unitPrice: 600,
        qty: 1,
      },
    ],
    delivery: {
      method: "COURIER",
      courierId: "cour-1",
      courierName: "Koombiyo Express",
      waybillNo: "KMB-884213",
      trackingToken: "k3f9Qa7Lp2",
      attempts: 1,
      codAmount: 7450,
      codStatus: "PENDING",
      eta: "Today, before 6:00 PM",
    },
    events: [
      {
        id: "ev-1",
        from: null,
        to: "NEW",
        actorName: "Meta Ads Lead Form",
        source: "SYSTEM",
        note: 'Campaign "Watch-Retarget-Nov"',
        createdAt: "Today 09:12",
      },
      {
        id: "ev-2",
        from: "NEW",
        to: "CONFIRMED",
        actorName: "Sanduni R.",
        source: "STAFF",
        note: "COD confirmed",
        smsSent:
          "Hi Kasun, your OrderFlow order #OF-10482 is confirmed. Total Rs 7,450 (COD).",
        createdAt: "Today 09:41",
      },
      {
        id: "ev-3",
        from: "CONFIRMED",
        to: "PACKED",
        actorName: "Warehouse: Colombo Main",
        source: "STAFF",
        note: "3 items packed & invoice printed",
        createdAt: "Today 11:05",
      },
      {
        id: "ev-4",
        from: "PACKED",
        to: "DISPATCHED",
        actorName: "Koombiyo API",
        source: "COURIER_WEBHOOK",
        note: "Waybill KMB-884213 created",
        smsSent:
          "Your parcel is on the way. Track it here: ofl.lk/t/k3f9Qa7Lp2",
        createdAt: "Today 13:30",
      },
      {
        id: "ev-5",
        from: "DISPATCHED",
        to: "OUT_FOR_DELIVERY",
        actorName: "Koombiyo agent",
        source: "COURIER_WEBHOOK",
        note: "Colombo 05 route",
        smsSent:
          "Out for delivery today. Please keep Rs 7,450 ready.",
        createdAt: "Today 15:48",
      },
    ],
    notes: [
      {
        id: "n-1",
        author: "Sanduni R.",
        text: "Customer asked for delivery after 4 PM. Noted on the waybill.",
        time: "09:44",
      },
    ],
    createdAt: "2026-12-09T09:12:00Z",
    createdAgo: "32m ago",
  },
  {
    id: "ord-10481",
    number: "#OF-10481",
    status: "PACKED",
    source: "WHATSAPP",
    customerId: "cust-2",
    customerName: "Dilani Fernando",
    customerPhone: "071 884 2210",
    address: "14/A, Station Rd, Nugegoda",
    city: "Nugegoda",
    district: "Colombo",
    zone: "Nugegoda",
    paymentMethod: "BANK_TRANSFER",
    paymentStatus: "PAID",
    subtotal: 3200,
    deliveryFee: 0,
    discount: 0,
    total: 3200,
    items: [
      {
        id: "it-4",
        productId: "prod-4",
        sku: "HS-060",
        name: "Hair Serum 60ml",
        unitPrice: 1600,
        qty: 2,
      },
    ],
    delivery: {
      method: "OWN_RIDER",
      riderId: "rid-2",
      riderName: "Pradeep S.",
      riderPhone: "071 445 7781",
      trackingToken: "m8p2Wx4Nq1",
      attempts: 0,
      codAmount: 0,
      codStatus: "SETTLED",
      eta: "Today, 4:00 PM - 6:00 PM",
    },
    events: [
      {
        id: "ev-6",
        from: null,
        to: "NEW",
        actorName: "WhatsApp Cloud API",
        source: "SYSTEM",
        createdAt: "Today 10:15",
      },
      {
        id: "ev-7",
        from: "NEW",
        to: "CONFIRMED",
        actorName: "Sanduni R.",
        source: "STAFF",
        createdAt: "Today 10:30",
      },
      {
        id: "ev-8",
        from: "CONFIRMED",
        to: "PACKED",
        actorName: "Kamal J.",
        source: "STAFF",
        createdAt: "Today 11:20",
      },
    ],
    notes: [],
    createdAt: "2026-12-09T10:15:00Z",
    createdAgo: "48m ago",
  },
  {
    id: "ord-10480",
    number: "#OF-10480",
    status: "CONFIRMED",
    source: "TIKTOK",
    campaign: "TikTok-LED-Dec",
    customerId: "cust-3",
    customerName: "Ruwan Jayasuriya",
    customerPhone: "076 552 1189",
    address: "28, Wakwella Road, Galle",
    city: "Galle",
    district: "Galle",
    zone: "Outstation",
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    subtotal: 12900,
    deliveryFee: 450,
    discount: 450,
    total: 12900,
    items: [
      {
        id: "it-5",
        productId: "prod-5",
        sku: "LED-5M",
        name: "LED Strip 5m RGB",
        unitPrice: 4300,
        qty: 3,
      },
    ],
    delivery: {
      method: "COURIER",
      trackingToken: "t9r4Yz2Km7",
      attempts: 0,
      codAmount: 12900,
      codStatus: "PENDING",
    },
    events: [
      {
        id: "ev-9",
        from: null,
        to: "NEW",
        actorName: "TikTok Instant Form",
        source: "SYSTEM",
        createdAt: "Today 11:00",
      },
      {
        id: "ev-10",
        from: "NEW",
        to: "CONFIRMED",
        actorName: "Sanduni R.",
        source: "STAFF",
        createdAt: "Today 11:18",
      },
    ],
    notes: [],
    createdAt: "2026-12-09T11:00:00Z",
    createdAgo: "1h ago",
  },
  {
    id: "ord-10479",
    number: "#OF-10479",
    status: "DELIVERED",
    source: "GOOGLE",
    customerId: "cust-4",
    customerName: "Hashini Perera",
    customerPhone: "070 441 7788",
    address: "45, Main Street, Negombo",
    city: "Negombo",
    district: "Gampaha",
    zone: "Gampaha",
    paymentMethod: "COD",
    paymentStatus: "PAID",
    subtotal: 5600,
    deliveryFee: 400,
    discount: 400,
    total: 5600,
    items: [
      {
        id: "it-6",
        productId: "prod-6",
        sku: "BL-3IN1",
        name: "Blender 3-in-1",
        unitPrice: 5600,
        qty: 1,
      },
    ],
    delivery: {
      method: "COURIER",
      courierId: "cour-2",
      courierName: "Domex",
      waybillNo: "DMX-55120",
      trackingToken: "d2v8Nb6Pq4",
      attempts: 1,
      codAmount: 5600,
      codStatus: "COLLECTED",
    },
    events: [
      {
        id: "ev-11",
        from: "OUT_FOR_DELIVERY",
        to: "DELIVERED",
        actorName: "Domex Webhook",
        source: "COURIER_WEBHOOK",
        createdAt: "Today 11:05",
      },
    ],
    notes: [],
    createdAt: "2026-12-09T08:10:00Z",
    createdAgo: "2h ago",
  },
  {
    id: "ord-10478",
    number: "#OF-10478",
    status: "NEW",
    source: "MANUAL",
    customerId: "cust-5",
    customerName: "Sahan Wickrama",
    customerPhone: "075 229 3341",
    address: "No. 88, Temple Road, Maharagama",
    city: "Maharagama",
    district: "Colombo",
    zone: "Maharagama",
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    subtotal: 1750,
    deliveryFee: 400,
    discount: 0,
    total: 2150,
    items: [
      {
        id: "it-7",
        productId: "prod-7",
        sku: "FW-CMB-03",
        name: "Face Wash combo (3 pcs)",
        unitPrice: 1750,
        qty: 1,
      },
    ],
    delivery: {
      method: "OWN_RIDER",
      trackingToken: "s5k1Lm9Rt3",
      attempts: 0,
      codAmount: 2150,
      codStatus: "PENDING",
    },
    events: [
      {
        id: "ev-12",
        from: null,
        to: "NEW",
        actorName: "Nuwan Perera",
        source: "STAFF",
        createdAt: "Today 10:02",
      },
    ],
    notes: [],
    createdAt: "2026-12-09T10:02:00Z",
    createdAgo: "2h ago",
  },
  {
    id: "ord-10477",
    number: "#OF-10477",
    status: "RETURNED",
    source: "META",
    customerId: "cust-6",
    customerName: "Nimali Gunawardena",
    customerPhone: "078 776 1820",
    address: "12, Beach Road, Matara",
    city: "Matara",
    district: "Matara",
    zone: "Outstation",
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    subtotal: 9800,
    deliveryFee: 450,
    discount: 450,
    total: 9800,
    items: [
      {
        id: "it-8",
        productId: "prod-8",
        sku: "AF-45",
        name: "Air Fryer 4.5L",
        unitPrice: 9800,
        qty: 1,
      },
    ],
    delivery: {
      method: "COURIER",
      courierId: "cour-1",
      courierName: "Koombiyo Express",
      waybillNo: "KMB-884001",
      trackingToken: "n7q3Xp5Vb8",
      attempts: 3,
      codAmount: 9800,
      codStatus: "PENDING",
    },
    events: [
      {
        id: "ev-13",
        from: "DELIVERY_FAILED",
        to: "RETURNED",
        actorName: "Koombiyo RTO",
        source: "COURIER_WEBHOOK",
        note: "3 failed attempts — auto RTO",
        createdAt: "Today 09:00",
      },
    ],
    notes: [],
    createdAt: "2026-12-08T14:20:00Z",
    createdAgo: "3h ago",
  },
  {
    id: "ord-10486",
    number: "#OF-10486",
    status: "DISPATCHED",
    source: "META",
    customerId: "cust-7",
    customerName: "Shanika Mendis",
    customerPhone: "077 312 8890",
    address: "No. 21, Flower Road, Colombo 07",
    city: "Colombo 07",
    district: "Colombo",
    zone: "Colombo 03-07",
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    subtotal: 2850,
    deliveryFee: 0,
    discount: 0,
    total: 2850,
    items: [
      {
        id: "it-9",
        productId: "prod-4",
        sku: "HS-060",
        name: "Hair Serum 60ml",
        unitPrice: 1600,
        qty: 1,
      },
      {
        id: "it-10",
        productId: "prod-2",
        sku: "SM-STRP-02",
        name: "Silicone Strap",
        unitPrice: 1250,
        qty: 1,
      },
    ],
    delivery: {
      method: "OWN_RIDER",
      riderId: "rid-1",
      riderName: "Mahesh Kumara",
      riderPhone: "077 991 2210",
      trackingToken: "r4m8Tn2Kp9",
      attempts: 0,
      codAmount: 2850,
      codStatus: "PENDING",
      eta: "Today before 5:30 PM",
    },
    events: [
      {
        id: "ev-14",
        from: "PACKED",
        to: "DISPATCHED",
        actorName: "Mahesh Kumara",
        source: "RIDER",
        createdAt: "Today 12:15",
      },
    ],
    notes: [],
    createdAt: "2026-12-09T09:50:00Z",
    createdAgo: "1h ago",
  },
];

const initialLeads: Lead[] = [
  {
    id: "lead-1",
    name: "Chamara Dias",
    phone: "077 123 4567",
    source: "META",
    campaign: "Smart Watch X2",
    message: "Smart Watch X2 — 'Price eka kiyanna'",
    status: "NEW",
    city: "Colombo 05",
    address: "No. 142/3, Havelock Road, Colombo 05",
    receivedAgo: "4m ago",
  },
  {
    id: "lead-2",
    name: "Ayesha Nawoda",
    phone: "071 884 2210",
    source: "WHATSAPP",
    campaign: "Direct Chat",
    message: "Wants 2x Hair Serum, Kandy delivery",
    status: "NEW",
    city: "Kandy",
    receivedAgo: "11m ago",
  },
  {
    id: "lead-3",
    name: "Lahiru Madushanka",
    phone: "076 552 1109",
    source: "TIKTOK",
    campaign: "LED Strip 5m",
    message: "Comment lead: LED Strip 5m",
    status: "CONTACTED",
    city: "Gampaha",
    receivedAgo: "26m ago",
  },
  {
    id: "lead-4",
    name: "Thilini Rajapaksa",
    phone: "070 441 7788",
    source: "GOOGLE",
    campaign: "Blender Search",
    message: "Form fill — Blender 3-in-1",
    status: "NEW",
    city: "Negombo",
    receivedAgo: "38m ago",
  },
  {
    id: "lead-5",
    name: "Kavindu Perera",
    phone: "075 229 3341",
    source: "INSTAGRAM",
    campaign: "IG Story",
    message: "DM: size chart request",
    status: "NEW",
    city: "Maharagama",
    receivedAgo: "52m ago",
  },
  {
    id: "lead-6",
    name: "Nadeesha Silva",
    phone: "078 776 1020",
    source: "META",
    campaign: "Beauty Combo",
    message: "Lead form — Face Wash combo",
    status: "CONTACTED",
    city: "Dehiwala",
    receivedAgo: "1h ago",
  },
];

const initialCustomers: Customer[] = [
  {
    id: "cust-1",
    name: "Kasun Silva",
    phone: "077 123 4567",
    email: "kasun.s@gmail.com",
    city: "Colombo 05",
    firstChannel: "META",
    ordersCount: 12,
    lifetimeValue: 68400,
    returnsCount: 1,
    lastOrderAgo: "2 days ago",
  },
  {
    id: "cust-2",
    name: "Dilani Fernando",
    phone: "071 884 2210",
    city: "Kandy",
    firstChannel: "WHATSAPP",
    ordersCount: 8,
    lifetimeValue: 41250,
    returnsCount: 0,
    lastOrderAgo: "Today",
  },
  {
    id: "cust-3",
    name: "Ruwan Jayasuriya",
    phone: "076 552 1189",
    city: "Galle",
    firstChannel: "TIKTOK",
    ordersCount: 3,
    lifetimeValue: 22700,
    returnsCount: 0,
    lastOrderAgo: "Today",
  },
  {
    id: "cust-4",
    name: "Hashini Perera",
    phone: "070 441 7788",
    city: "Negombo",
    firstChannel: "GOOGLE",
    ordersCount: 6,
    lifetimeValue: 31900,
    returnsCount: 0,
    lastOrderAgo: "1 week ago",
  },
  {
    id: "cust-6",
    name: "Nimali Gunawardena",
    phone: "078 776 1820",
    city: "Matara",
    firstChannel: "META",
    ordersCount: 2,
    lifetimeValue: 14100,
    returnsCount: 3,
    lastOrderAgo: "3 days ago",
  },
  {
    id: "cust-8",
    name: "Roshan Bandara",
    phone: "072 318 9955",
    city: "Kurunegala",
    firstChannel: "WHATSAPP",
    ordersCount: 15,
    lifetimeValue: 92600,
    returnsCount: 0,
    lastOrderAgo: "Yesterday",
  },
];

const initialProducts: Product[] = [
  {
    id: "prod-1",
    sku: "SM-X2-BLK",
    name: "Smart Watch X2 — Black",
    category: "Electronics",
    price: 5900,
    onHand: 48,
    reserved: 6,
    reorderLevel: 15,
    sold30d: 86,
  },
  {
    id: "prod-4",
    sku: "HS-060",
    name: "Hair Serum 60ml",
    category: "Beauty",
    price: 1600,
    onHand: 12,
    reserved: 3,
    reorderLevel: 20,
    sold30d: 22,
  },
  {
    id: "prod-5",
    sku: "LED-5M",
    name: "LED Strip 5m RGB",
    category: "Home",
    price: 4300,
    onHand: 0,
    reserved: 0,
    reorderLevel: 10,
    sold30d: 0,
  },
  {
    id: "prod-6",
    sku: "BL-3IN1",
    name: "Blender 3-in-1",
    category: "Kitchen",
    price: 5600,
    onHand: 31,
    reserved: 2,
    reorderLevel: 10,
    sold30d: 64,
  },
  {
    id: "prod-8",
    sku: "AF-45",
    name: "Air Fryer 4.5L",
    category: "Kitchen",
    price: 9800,
    onHand: 19,
    reserved: 1,
    reorderLevel: 8,
    sold30d: 71,
  },
  {
    id: "prod-7",
    sku: "FW-CMB-03",
    name: "Face Wash combo (3 pcs)",
    category: "Beauty",
    price: 1750,
    onHand: 140,
    reserved: 4,
    reorderLevel: 25,
    sold30d: 93,
  },
];

const initialRiders: Rider[] = [
  {
    id: "rid-1",
    name: "Mahesh Kumara",
    phone: "077 991 2210",
    zone: "Colombo 03-07",
    activeJobs: 7,
    deliveredToday: 2,
    codHeld: 38400,
    status: "ACTIVE",
    successRate30d: 92,
  },
  {
    id: "rid-2",
    name: "Pradeep Senanayake",
    phone: "071 445 7781",
    zone: "Nugegoda / Kotte",
    activeJobs: 5,
    deliveredToday: 4,
    codHeld: 21800,
    status: "ACTIVE",
    successRate30d: 88,
  },
  {
    id: "rid-3",
    name: "Tharindu Ariyarathna",
    phone: "076 220 1143",
    zone: "Dehiwala / Mt. Lavinia",
    activeJobs: 4,
    deliveredToday: 1,
    codHeld: 17250,
    status: "BUSY",
    successRate30d: 81,
  },
  {
    id: "rid-4",
    name: "Isuru Bandara",
    phone: "075 338 6612",
    zone: "Maharagama / Kottawa",
    activeJobs: 0,
    deliveredToday: 0,
    codHeld: 0,
    status: "OFFLINE",
    successRate30d: 76,
  },
  {
    id: "rid-5",
    name: "Nuwan Silva",
    phone: "078 112 4409",
    zone: "Wattala / Ja-Ela",
    activeJobs: 6,
    deliveredToday: 3,
    codHeld: 28100,
    status: "ACTIVE",
    successRate30d: 90,
  },
];

const initialCouriers: CourierPartner[] = [
  {
    id: "cour-1",
    key: "koombiyo",
    name: "Koombiyo Express",
    state: "CONNECTED",
    coverage: "All 25 districts",
    remittance: "Weekly, every Tuesday",
    baseRate: "Rs 380 + Rs 40/kg",
    activeParcels: 11,
    successRate30d: 94,
    avgDays: 2.1,
    codCollected: 412000,
    description:
      "Island-wide COD courier. Waybills are created the moment an order is marked Packed.",
  },
  {
    id: "cour-2",
    key: "domex",
    name: "Domex",
    state: "CONNECTED",
    coverage: "18 districts",
    remittance: "Fortnightly",
    baseRate: "Rs 420 flat",
    activeParcels: 6,
    successRate30d: 91,
    avgDays: 2.8,
    codCollected: 198300,
    description:
      "Used for Kandy, Matale and the hill country where delivery attempts are higher.",
  },
  {
    id: "cour-3",
    key: "promptxpress",
    name: "PromptXpress",
    state: "CONNECTED",
    coverage: "North & East",
    remittance: "Weekly, every Friday",
    baseRate: "Rs 450 + fuel",
    activeParcels: 4,
    successRate30d: 88,
    avgDays: 3.4,
    codCollected: 96100,
    description:
      "Fast lane for Jaffna and the north; 2-day guaranteed delivery window.",
  },
  {
    id: "cour-4",
    key: "curfox",
    name: "Curfox Network",
    state: "NOT_CONNECTED",
    coverage: "Island-wide",
    remittance: "Weekly",
    baseRate: "Negotiated",
    activeParcels: 0,
    successRate30d: 0,
    avgDays: 0,
    codCollected: 0,
    description: "Aggregator covering several last-mile partners under one API key.",
  },
];

const initialRules: NotificationRule[] = [
  {
    id: "rule-1",
    trigger: "CONFIRMED",
    label: "Order confirmed",
    channel: "SMS",
    timing: "Immediately",
    template:
      "Hi {name}, your order {order_id} is confirmed. Total {amount} ({payment}). We will update you when it ships. — {shop}",
    sent30d: 412,
    active: true,
  },
  {
    id: "rule-2",
    trigger: "PACKED",
    label: "Packed",
    channel: "SMS",
    timing: "Immediately",
    template:
      "Good news {name}! Order {order_id} is packed and leaving our warehouse today.",
    sent30d: 388,
    active: true,
  },
  {
    id: "rule-3",
    trigger: "DISPATCHED",
    label: "Dispatched",
    channel: "SMS + WhatsApp",
    timing: "Immediately",
    template:
      "Your parcel is on the way with {carrier}. Track it live: {tracking_url}",
    sent30d: 371,
    active: true,
  },
  {
    id: "rule-4",
    trigger: "OUT_FOR_DELIVERY",
    label: "Out for delivery",
    channel: "SMS",
    timing: "Immediately",
    template:
      "{name}, your parcel arrives {eta}. Please keep {amount} ready. Rider: {rider_phone}",
    sent30d: 344,
    active: true,
  },
  {
    id: "rule-5",
    trigger: "DELIVERED",
    label: "Delivered",
    channel: "SMS",
    timing: "Immediately",
    template:
      "Delivered! Thanks for shopping with {shop}. Rate your experience: {review_url}",
    sent30d: 329,
    active: true,
  },
  {
    id: "rule-6",
    trigger: "DELIVERY_FAILED",
    label: "Failed attempt",
    channel: "SMS",
    timing: "Immediately",
    template:
      "We could not reach you today. We will try again tomorrow. Reply R to reschedule.",
    sent30d: 46,
    active: true,
  },
];

// Global store singleton for dev/demo persistence across Next.js route handlers
const globalForStore = globalThis as unknown as {
  __orderflowStore?: {
    orders: Order[];
    leads: Lead[];
    customers: Customer[];
    products: Product[];
    riders: Rider[];
    couriers: CourierPartner[];
    rules: NotificationRule[];
  };
};

function getStore() {
  if (!globalForStore.__orderflowStore) {
    globalForStore.__orderflowStore = {
      orders: structuredClone(initialOrders),
      leads: structuredClone(initialLeads),
      customers: structuredClone(initialCustomers),
      products: structuredClone(initialProducts),
      riders: structuredClone(initialRiders),
      couriers: structuredClone(initialCouriers),
      rules: structuredClone(initialRules),
    };
  }
  return globalForStore.__orderflowStore;
}

export function listOrders() {
  return getStore().orders;
}

export function getOrderById(idOrNumber: string) {
  const normalized = decodeURIComponent(idOrNumber);
  return getStore().orders.find(
    (o) => o.id === normalized || o.number === normalized || o.number === `#${normalized}`
  );
}

export function getOrderByTrackingToken(token: string) {
  return getStore().orders.find((o) => o.delivery.trackingToken === token);
}

export function listLeads() {
  return getStore().leads;
}

export function listCustomers() {
  return getStore().customers;
}

export function listProducts() {
  return getStore().products;
}

export function listRiders() {
  return getStore().riders;
}

export function listCouriers() {
  return getStore().couriers;
}

export function listNotificationRules() {
  return getStore().rules;
}

export function changeOrderStatus(params: {
  orderId: string;
  to: OrderStatus;
  actorName?: string;
  actorRole?: UserRole;
  source?: "STAFF" | "RIDER" | "COURIER_WEBHOOK" | "SYSTEM";
  note?: string;
}) {
  const store = getStore();
  const order = store.orders.find((o) => o.id === params.orderId);
  if (!order) throw new Error("Order not found");

  const role = params.actorRole ?? "OWNER";
  if (!canTransition(order.status, params.to, role)) {
    throw new Error(`Transition from ${order.status} to ${params.to} is not allowed`);
  }

  const from = order.status;
  order.status = params.to;

  if (params.to === "DELIVERED" && order.paymentMethod === "COD") {
    order.paymentStatus = "PAID";
    order.delivery.codStatus = "COLLECTED";
  }
  if (params.to === "DELIVERY_FAILED") {
    order.delivery.attempts += 1;
  }

  const rule = store.rules.find((r) => r.trigger === params.to && r.active);
  const smsSent = rule
    ? rule.template
        .replace("{name}", order.customerName.split(" ")[0])
        .replace("{order_id}", order.number)
        .replace("{amount}", `Rs ${order.total.toLocaleString()}`)
        .replace("{payment}", order.paymentMethod)
        .replace(
          "{carrier}",
          order.delivery.courierName ?? order.delivery.riderName ?? "our rider"
        )
        .replace("{tracking_url}", `ofl.lk/t/${order.delivery.trackingToken}`)
        .replace("{rider_phone}", order.delivery.riderPhone ?? "077 991 2210")
        .replace("{eta}", order.delivery.eta ?? "today")
        .replace("{shop}", "OrderFlow")
        .replace("{review_url}", `ofl.lk/r/${order.delivery.trackingToken}`)
    : undefined;

  order.events.push({
    id: `ev-${Date.now()}`,
    from,
    to: params.to,
    actorName: params.actorName ?? "Nuwan Perera",
    source: params.source ?? "STAFF",
    note: params.note,
    smsSent,
    createdAt: "Just now",
  });

  return order;
}

export function createOrder(input: {
  customerName: string;
  customerPhone: string;
  address: string;
  city: string;
  district: string;
  source: OrderSource;
  paymentMethod: PaymentMethod;
  deliveryMethod: DeliveryMethod;
  productId: string;
  qty: number;
  courierName?: string;
  riderId?: string;
}) {
  const store = getStore();
  const product = store.products.find((p) => p.id === input.productId) ?? store.products[0];
  const nextNum = 10487 + store.orders.length;
  const subtotal = product.price * input.qty;
  const deliveryFee = input.deliveryMethod === "PICKUP" ? 0 : 350;
  const total = subtotal + deliveryFee;
  const rider = input.riderId
    ? store.riders.find((r) => r.id === input.riderId)
    : store.riders[0];
  const token = Math.random().toString(36).slice(2, 12);

  const newOrder: Order = {
    id: `ord-${nextNum}`,
    number: `#OF-${nextNum}`,
    status: "NEW",
    source: input.source,
    customerId: `cust-${Date.now()}`,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    address: input.address,
    city: input.city,
    district: input.district,
    zone: input.city,
    paymentMethod: input.paymentMethod,
    paymentStatus: input.paymentMethod === "COD" ? "PENDING" : "PAID",
    subtotal,
    deliveryFee,
    discount: 0,
    total,
    items: [
      {
        id: `it-${Date.now()}`,
        productId: product.id,
        sku: product.sku,
        name: product.name,
        unitPrice: product.price,
        qty: input.qty,
      },
    ],
    delivery: {
      method: input.deliveryMethod,
      riderId: input.deliveryMethod === "OWN_RIDER" ? rider?.id : undefined,
      riderName: input.deliveryMethod === "OWN_RIDER" ? rider?.name : undefined,
      riderPhone: input.deliveryMethod === "OWN_RIDER" ? rider?.phone : undefined,
      courierName:
        input.deliveryMethod === "COURIER"
          ? input.courierName ?? "Koombiyo Express"
          : undefined,
      trackingToken: token,
      attempts: 0,
      codAmount: input.paymentMethod === "COD" ? total : 0,
      codStatus: "PENDING",
    },
    events: [
      {
        id: `ev-${Date.now()}`,
        from: null,
        to: "NEW",
        actorName: "Nuwan Perera",
        source: "STAFF",
        smsSent: `Hi ${input.customerName.split(" ")[0]}, we received your order #OF-${nextNum}. We will call you shortly to confirm.`,
        createdAt: "Just now",
      },
    ],
    notes: [],
    createdAt: new Date().toISOString(),
    createdAgo: "Just now",
  };

  store.orders.unshift(newOrder);
  return newOrder;
}

export function convertLeadToOrder(leadId: string) {
  const store = getStore();
  const lead = store.leads.find((l) => l.id === leadId);
  if (!lead) throw new Error("Lead not found");
  lead.status = "CONVERTED";

  return createOrder({
    customerName: lead.name,
    customerPhone: lead.phone,
    address: lead.address ?? `${lead.city ?? "Colombo"}`,
    city: lead.city ?? "Colombo",
    district: "Colombo",
    source: lead.source,
    paymentMethod: "COD",
    deliveryMethod: "COURIER",
    productId: "prod-1",
    qty: 1,
    courierName: "Koombiyo Express",
  });
}

export function assignDelivery(
  orderId: string,
  method: DeliveryMethod,
  partnerName: string
) {
  const store = getStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) throw new Error("Order not found");
  order.delivery.method = method;
  if (method === "OWN_RIDER") {
    const rider = store.riders.find((r) => r.name.includes(partnerName)) ?? store.riders[0];
    order.delivery.riderId = rider.id;
    order.delivery.riderName = rider.name;
    order.delivery.riderPhone = rider.phone;
    order.delivery.courierName = undefined;
  } else {
    order.delivery.courierName = partnerName;
    order.delivery.riderId = undefined;
    order.delivery.riderName = undefined;
    if (!order.delivery.waybillNo) {
      order.delivery.waybillNo = `KMB-${Math.floor(880000 + Math.random() * 9999)}`;
    }
  }
  return order;
}

export function toggleNotificationRule(ruleId: string) {
  const store = getStore();
  const rule = store.rules.find((r) => r.id === ruleId);
  if (rule) rule.active = !rule.active;
  return rule;
}

export function getRiderJobs(riderId = "rid-1") {
  const store = getStore();
  const rider = store.riders.find((r) => r.id === riderId) ?? store.riders[0];
  const jobs = store.orders.filter(
    (o) =>
      o.delivery.method === "OWN_RIDER" &&
      (o.delivery.riderId === rider.id || !o.delivery.riderId) &&
      ["PACKED", "DISPATCHED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(o.status)
  );
  return { rider, jobs };
}
