import type { Product } from "./types";

export interface TelemetrySpecCard {
  id: string;
  code: string;
  title: string;
  metric: string;
  unit: string;
  secondaryMetric: string;
  description: string;
  matrixPattern: number[];
}

export interface GalleryView {
  id: "front" | "profile" | "deck";
  label: string;
  src: string;
  altSuffix: string;
}

export interface SaxnuProduct extends Product {
  formattedPrice: string;
  subtitle: string;
  flagship?: boolean;
  scaleFactor: number;
  deliveryEstimate: string;
  customDeliveryEstimate: string;
  highlights: string[];
  telemetry: {
    chassis: string;
    thermals: string;
    ports: string;
    memoryBandwidth: string;
  };
}

export const GALLERY_VIEWS: GalleryView[] = [
  {
    id: "front",
    label: "Front Studio",
    src: "/images/front-studio.webp",
    altSuffix: "front studio elevation",
  },
  {
    id: "profile",
    label: "Side Profile",
    src: "/images/side-profile.webp",
    altSuffix: "ultra-thin anodized side profile",
  },
  {
    id: "deck",
    label: "CNC Deck",
    src: "/images/keyboard-deck.webp",
    altSuffix: "top-down anodized unibody keyboard deck",
  },
];

export const PRODUCTS: SaxnuProduct[] = [
  {
    slug: "air-13",
    name: "SAXNU Air 13",
    tag: "ULTRALIGHT VELOCITY",
    subtitle: "Featherweight daily engineering rig milled to 11.2mm.",
    image: "/images/front-studio.webp",
    basePrice: 99900,
    formattedPrice: "₹99,900",
    flagship: false,
    scaleFactor: 0.86,
    deliveryEstimate: "Ships in 2–3 business days",
    customDeliveryEstimate: "Custom build · Ships in 4–6 business days",
    colors: [
      { id: "graphite", label: "Obsidian Graphite", delta: 0 },
      { id: "silver", label: "Anodized Silver", delta: 0 },
    ],
    memory: [
      { id: "16", label: "16GB Unified", delta: 0 },
      { id: "32", label: "32GB Unified", delta: 16000 },
      { id: "64", label: "64GB Unified", delta: 36000 },
    ],
    storage: [
      { id: "512", label: "512GB NVMe", delta: 0 },
      { id: "1024", label: "1TB NVMe", delta: 12000 },
      { id: "2048", label: "2TB NVMe", delta: 28000 },
    ],
    specs: {
      weight: "1.18 kg",
      battery: "22H Battery",
      processor: "12-Core Matrix",
      display: '13.6" OLED',
    },
    highlights: ["12-Core Matrix", "22H Battery", "1.18 kg", '13.6" OLED'],
    telemetry: {
      chassis: "11.2mm CNC AL-7075",
      thermals: "Fanless Vapor Matrix (0dB)",
      ports: "2x Thunderbolt 5 · MagCharge",
      memoryBandwidth: "200 GB/s Unified",
    },
  },
  {
    slug: "pro-14",
    name: "SAXNU Pro 14",
    tag: "FLAGSHIP WORKSTATION",
    subtitle: "Balanced flagship power with sustained zero-throttle clocks.",
    image: "/images/front-studio.webp",
    basePrice: 149900,
    formattedPrice: "₹1,49,900",
    flagship: true,
    scaleFactor: 0.96,
    deliveryEstimate: "In stock · Ships in 48 hours",
    customDeliveryEstimate: "Custom build · Ships in 3–5 business days",
    colors: [
      { id: "graphite", label: "Obsidian Graphite", delta: 0 },
      { id: "silver", label: "Anodized Silver", delta: 0 },
    ],
    memory: [
      { id: "16", label: "16GB Unified", delta: 0 },
      { id: "32", label: "32GB Unified", delta: 18000 },
      { id: "64", label: "64GB Unified", delta: 38000 },
    ],
    storage: [
      { id: "512", label: "512GB NVMe", delta: 0 },
      { id: "1024", label: "1TB NVMe", delta: 12000 },
      { id: "2048", label: "2TB NVMe", delta: 30000 },
    ],
    specs: {
      weight: "1.45 kg",
      battery: "20H Battery",
      processor: "16-Core Matrix",
      display: '14.2" 120Hz OLED',
    },
    highlights: [
      "16-Core Matrix",
      "20H Battery",
      "1.45 kg",
      '14.2" 120Hz OLED',
    ],
    telemetry: {
      chassis: "11.4mm CNC AL-7075",
      thermals: "Dual-Phase Vapor Chamber",
      ports: "3x Thunderbolt 5 · HDMI 2.1 · SD UHS-II",
      memoryBandwidth: "400 GB/s Unified",
    },
  },
  {
    slug: "studio-16",
    name: "SAXNU Studio 16",
    tag: "EXTREME COMPUTE",
    subtitle: "Desktop-class neural and 8K rendering rig in a 16-inch unibody.",
    image: "/images/front-studio.webp",
    basePrice: 219900,
    formattedPrice: "₹2,19,900",
    flagship: false,
    scaleFactor: 1.07,
    deliveryEstimate: "Ships in 3–4 business days",
    customDeliveryEstimate: "Custom build · Ships in 5–7 business days",
    colors: [
      { id: "graphite", label: "Obsidian Graphite", delta: 0 },
      { id: "silver", label: "Anodized Silver", delta: 0 },
    ],
    memory: [
      { id: "16", label: "16GB Unified", delta: 0 },
      { id: "32", label: "32GB Unified", delta: 20000 },
      { id: "64", label: "64GB Unified", delta: 44000 },
    ],
    storage: [
      { id: "512", label: "512GB NVMe", delta: 0 },
      { id: "1024", label: "1TB NVMe", delta: 14000 },
      { id: "2048", label: "2TB NVMe", delta: 32000 },
    ],
    specs: {
      weight: "1.88 kg",
      battery: "18H Battery",
      processor: "24-Core Matrix Max",
      display: '16.2" 120Hz Mini-LED',
    },
    highlights: [
      "24-Core Matrix Max",
      "18H Battery",
      "1.88 kg",
      '16.2" 120Hz Mini-LED',
    ],
    telemetry: {
      chassis: "13.8mm CNC AL-7075",
      thermals: "Quad-Channel Cryo Vapor Array",
      ports: "4x Thunderbolt 5 · HDMI 2.1 · SD UHS-III",
      memoryBandwidth: "800 GB/s Unified",
    },
  },
];

export const HERO_TELEMETRY_CARDS: TelemetrySpecCard[] = [
  {
    id: "battery",
    code: "SYS.PWR // 01",
    title: "22H BATTERY",
    metric: "22H",
    unit: "UNPLUGGED RUNTIME",
    secondaryMetric: "99.6 Wh · 140W FAST CHARGE",
    description:
      "High-density silicon-anode cell architecture delivers full-day compilation and 8K playback on a single charge.",
    matrixPattern: [
      2, 2, 1, 1, 1, 1, 1, 0,
      2, 2, 1, 1, 1, 1, 1, 1,
      2, 2, 1, 1, 1, 1, 0, 0,
    ],
  },
  {
    id: "matrix",
    code: "SYS.CPU // 02",
    title: "16-CORE MATRIX",
    metric: "16-CORE",
    unit: "4.8 GHz SUSTAINED",
    secondaryMetric: "400 GB/S · 0dB ACOUSTIC FLOOR",
    description:
      "12 performance + 4 efficiency cores bonded to a vacuum-sealed vapor chamber. Zero thermal throttling under sustained load.",
    matrixPattern: [
      2, 2, 2, 2, 1, 1, 1, 1,
      2, 2, 2, 2, 1, 1, 1, 1,
      1, 1, 1, 1, 0, 0, 0, 0,
    ],
  },
  {
    id: "display",
    code: "SYS.DSP // 03",
    title: "120HZ OLED",
    metric: "120HZ",
    unit: "OBSIDIAN TANDEM OLED",
    secondaryMetric: "1,000,000:1 · DELTA E < 0.8",
    description:
      "Dual-stack emissive OLED panel with 1,600 nits peak HDR brightness, 0.2ms response time, and factory-calibrated P3 gamut.",
    matrixPattern: [
      1, 2, 1, 2, 1, 2, 1, 2,
      2, 1, 2, 1, 2, 1, 2, 1,
      1, 1, 1, 1, 1, 1, 0, 0,
    ],
  },
];

export const DEFAULT_PRODUCT = PRODUCTS[1];

export function getProductBySlug(slug: string): SaxnuProduct | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
