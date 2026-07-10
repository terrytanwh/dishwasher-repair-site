export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    coverage: string;
    whyUs: string;
    contact: string;
    callNow: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    whatsapp: string;
    call: string;
    bullets: string[];
  };
  equipment: {
    heading: string;
    subheading: string;
    items: { title: string; description: string }[];
  };
  services: {
    heading: string;
    subheading: string;
    items: { title: string; description: string }[];
  };
  coverage: {
    heading: string;
    subheading: string;
    peninsularTitle: string;
    peninsularStates: string[];
    eastTitle: string;
    eastCities: string[];
    eastNote: string;
  };
  whyUs: {
    heading: string;
    items: { title: string; description: string }[];
  };
  contact: {
    heading: string;
    subheading: string;
    whatsapp: string;
    call: string;
  };
  footer: {
    rights: string;
  };
}

const en: Dictionary = {
  meta: {
    title: "Opensea Equipment Sdn Bhd | Commercial Dishwasher Repair Malaysia",
    description:
      "Nationwide commercial dishwasher repair, servicing and maintenance across Malaysia, including Kuching and Kota Kinabalu. Fast response, experienced technicians. Call or WhatsApp +6011-21912813.",
  },
  nav: {
    services: "Services",
    coverage: "Coverage Area",
    whyUs: "Why Us",
    contact: "Contact",
    callNow: "Call Now",
  },
  hero: {
    badge: "Nationwide Malaysia · Fast Response",
    title: "Commercial Dishwasher Repair You Can Rely On",
    subtitle:
      "Opensea Equipment Sdn Bhd keeps restaurants, hotels, cafes and central kitchens running with fast, reliable repair and maintenance for commercial dishwashers — across Peninsular and East Malaysia.",
    whatsapp: "WhatsApp Us",
    call: "Call",
    bullets: [
      "Breakdown & emergency repair",
      "Scheduled preventive maintenance",
      "Installation & commissioning",
      "Genuine spare parts sourcing",
    ],
  },
  equipment: {
    heading: "Equipment We Service",
    subheading:
      "Repair and maintenance across all major types of commercial dishwashing equipment.",
    items: [
      {
        title: "Undercounter Dishwashers",
        description:
          "Compact wash units built for tight kitchen spaces and lower-volume operations.",
      },
      {
        title: "Hood-Type Dishwashers",
        description:
          "Pass-through hood machines for mid-volume restaurants, cafes and hotels.",
      },
      {
        title: "Rack Conveyor / Flight-Type",
        description:
          "High-volume conveyor systems for central kitchens and large-scale F&B operations.",
      },
    ],
  },
  services: {
    heading: "Our Services",
    subheading:
      "Full lifecycle support for commercial dishwashing equipment, from installation to breakdown repair.",
    items: [
      {
        title: "Breakdown Repair",
        description:
          "Rapid diagnosis and repair for commercial dishwashers that have broken down, minimizing downtime in your kitchen.",
      },
      {
        title: "Preventive Maintenance",
        description:
          "Scheduled servicing plans to catch issues early, extend equipment life, and avoid costly emergency call-outs.",
      },
      {
        title: "Installation & Commissioning",
        description:
          "Professional installation and commissioning of new commercial dishwashing equipment, done right the first time.",
      },
      {
        title: "Spare Parts Sourcing",
        description:
          "Access to genuine and compatible spare parts for major commercial dishwasher brands used across Malaysia.",
      },
      {
        title: "Descaling & Deep Cleaning",
        description:
          "Descaling and deep cleaning services to keep wash performance high and meet hygiene standards.",
      },
      {
        title: "Maintenance Contracts",
        description:
          "Ongoing service agreements for restaurants, hotels, and central kitchens that need dependable, priority support.",
      },
    ],
  },
  coverage: {
    heading: "Coverage Area",
    subheading:
      "We serve commercial kitchens nationwide across Malaysia, including East Malaysia.",
    peninsularTitle: "Peninsular Malaysia",
    peninsularStates: [
      "Kuala Lumpur",
      "Selangor",
      "Penang",
      "Johor",
      "Perak",
      "Negeri Sembilan",
      "Malacca",
      "Kedah",
      "Pahang",
      "Terengganu",
      "Kelantan",
      "Perlis",
    ],
    eastTitle: "East Malaysia",
    eastCities: ["Kuching, Sarawak", "Kota Kinabalu, Sabah"],
    eastNote:
      "Currently servicing Kuching and Kota Kinabalu, with coverage expanding across East Malaysia.",
  },
  whyUs: {
    heading: "Why Choose Us",
    items: [
      {
        title: "Nationwide Reach",
        description:
          "From Kuala Lumpur to Kuching and Kota Kinabalu, we support commercial kitchens across Malaysia.",
      },
      {
        title: "Experienced Technicians",
        description:
          "Our team is trained on major commercial dishwasher brands and troubleshoots issues fast.",
      },
      {
        title: "Minimal Downtime",
        description:
          "We know a broken dishwasher stops service. We prioritize quick response and same-visit fixes where possible.",
      },
      {
        title: "Transparent Pricing",
        description:
          "Clear quotes before work begins, with no hidden charges on parts or labour.",
      },
    ],
  },
  contact: {
    heading: "Need Your Dishwasher Repaired?",
    subheading:
      "Reach out by phone or WhatsApp for a fast response, nationwide across Malaysia.",
    whatsapp: "WhatsApp",
    call: "Call",
  },
  footer: {
    rights: "All rights reserved.",
  },
};

const zh: Dictionary = {
  meta: {
    title: "Opensea Equipment Sdn Bhd | 马来西亚商用洗碗机维修",
    description:
      "提供全马来西亚商用洗碗机维修与保养服务，服务范围涵盖古晋与亚庇。快速响应，技师经验丰富。致电或 WhatsApp +6011-21912813。",
  },
  nav: {
    services: "服务项目",
    coverage: "服务范围",
    whyUs: "为什么选择我们",
    contact: "联系我们",
    callNow: "立即致电",
  },
  hero: {
    badge: "全马来西亚 · 快速响应",
    title: "值得信赖的商用洗碗机维修服务",
    subtitle:
      "Opensea Equipment Sdn Bhd 为餐厅、酒店、咖啡馆及中央厨房提供快速可靠的商用洗碗机维修与保养服务，服务范围涵盖西马与东马。",
    whatsapp: "WhatsApp 联系我们",
    call: "致电",
    bullets: [
      "故障与紧急维修",
      "定期预防性保养",
      "安装与调试",
      "原厂零件供应",
    ],
  },
  equipment: {
    heading: "我们维修的设备类型",
    subheading: "涵盖各类主要商用洗碗设备的维修与保养服务。",
    items: [
      {
        title: "台下型洗碗机",
        description: "适合厨房空间有限、洗涤量较低的紧凑型洗碗设备。",
      },
      {
        title: "掀门式洗碗机",
        description: "适合中等洗涤量的餐厅、咖啡馆与酒店使用。",
      },
      {
        title: "输送带式洗碗机",
        description: "适合中央厨房与大型餐饮业务的高产能连续洗涤系统。",
      },
    ],
  },
  services: {
    heading: "我们的服务",
    subheading: "从安装到故障维修，为商用洗碗设备提供全方位支持。",
    items: [
      {
        title: "故障维修",
        description: "快速诊断并维修故障的商用洗碗机，将厨房停机时间降到最低。",
      },
      {
        title: "预防性保养",
        description:
          "定期保养计划，及早发现问题，延长设备使用寿命，避免高额的紧急维修费用。",
      },
      {
        title: "安装与调试",
        description: "专业安装与调试全新商用洗碗设备，一次到位。",
      },
      {
        title: "零件供应",
        description: "提供全马各大商用洗碗机品牌的原厂及兼容零件。",
      },
      {
        title: "除垢与深层清洁",
        description: "除垢与深层清洁服务，保持洗涤效果并符合卫生标准。",
      },
      {
        title: "保养合约",
        description: "为餐厅、酒店与中央厨房提供长期服务合约，享有优先支援。",
      },
    ],
  },
  coverage: {
    heading: "服务范围",
    subheading: "我们服务全马来西亚的商用厨房，包括东马地区。",
    peninsularTitle: "西马半岛",
    peninsularStates: [
      "吉隆坡",
      "雪兰莪",
      "槟城",
      "柔佛",
      "霹雳",
      "森美兰",
      "马六甲",
      "吉打",
      "彭亨",
      "登嘉楼",
      "吉兰丹",
      "玻璃市",
    ],
    eastTitle: "东马",
    eastCities: ["古晋，砂拉越", "亚庇，沙巴"],
    eastNote: "目前服务古晋与亚庇，服务范围持续扩展至东马其他地区。",
  },
  whyUs: {
    heading: "为什么选择我们",
    items: [
      {
        title: "全马覆盖",
        description: "从吉隆坡到古晋与亚庇，我们支持全马来西亚的商用厨房。",
      },
      {
        title: "经验丰富的技师",
        description: "我们的团队熟悉各大商用洗碗机品牌，能够快速排除故障。",
      },
      {
        title: "减少停机时间",
        description:
          "我们深知洗碗机故障会影响营运，因此优先提供快速响应，并尽量一次到访即完成维修。",
      },
      {
        title: "收费透明",
        description: "施工前提供清晰报价，零件与人工费用绝无隐藏收费。",
      },
    ],
  },
  contact: {
    heading: "洗碗机需要维修？",
    subheading: "致电或 WhatsApp 联系我们，享有全马来西亚的快速响应服务。",
    whatsapp: "WhatsApp",
    call: "致电",
  },
  footer: {
    rights: "版权所有。",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, zh };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
