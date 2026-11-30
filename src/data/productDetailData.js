import ankerImg from "../assets/images/product-anker-charger.webp";
import catAccessoriesImg from "../assets/images/cat-accessories.webp";
import heroBannerImg from "../assets/images/hero-banner.webp";
import catPhonesImg from "../assets/images/cat-smartphones.webp";

export const DEFAULT_PRODUCT_DETAIL = {
  id: 1,
  brand: "ANKER",
  brandStoreLabel: "ANKER | Official Store Sri Lanka",
  sku: "ANK-735-BLK",
  title: "Anker 735 Nano II 65W GaN Fast Charger (3-Port)",
  rating: 4.8,
  reviews: 120,
  soldLabel: "1,450+ Units Sold in Sri Lanka",
  price: 12500,
  originalPrice: 16500,
  saveAmount: 4000,
  discountPercent: 24,
  installment: "4,166",
  techBadge: "Powered by GaN II Tech",
  plugSpec: "UK 3-Pin / Sri Lanka Official Spec (Type G)",
  stockWarning:
    "Only 5 items left in stock! Order within 2h 14m for Same-Day Dispatch.",
  gallery: [
    { id: "thumb-1", image: ankerImg, alt: "Anker 735 Nano II Front View" },
    { id: "thumb-2", image: catAccessoriesImg, alt: "Anker GaN Compact Size" },
    { id: "thumb-3", image: heroBannerImg, alt: "Desk Charging Setup" },
    { id: "thumb-4", image: catPhonesImg, alt: "Multi-Device Compatibility" },
  ],
  quickSpecs: [
    { id: "output", label: "Output", value: "65W Max PD" },
    { id: "arch", label: "Architecture", value: "GaN II Tech" },
    { id: "ports", label: "Ports", value: "3 (2x C + 1x A)" },
    { id: "form", label: "Form Factor", value: "53% Smaller" },
  ],
  colors: [
    { name: "Phantom Black", hex: "#0F172A" },
    { name: "Arctic Silver", hex: "#CBD5E1" },
    { name: "Cobalt Blue", hex: "#1E40AF" },
  ],
  highlights: [
    "High-speed GaN II Fast Charging Technology",
    "Simultaneously Charges 3 Devices (2x USB-C + 1x USB-A)",
    "65W Max Power Output suitable for Laptops, MacBooks & Smartphones",
    "Compact & Travel-Friendly Foldable Plug (53% Smaller Size)",
    "Built-in ActiveShield 2.0 Temperature Protection & Safety Features",
  ],
  specTable: [
    {
      id: "power",
      spec: "Output Power",
      details: "65W Max Power Delivery",
      features: "High-speed laptop & phone charging",
      remarks: "Single port USB-C up to 65W",
    },
    {
      id: "ports",
      spec: "Port Configuration",
      details: "2x USB-C + 1x USB-A",
      features: "Charge 3 devices simultaneously",
      remarks: "Intelligent Dynamic Power Distribution",
    },
    {
      id: "semi",
      spec: "Semiconductor",
      details: "GaN II (Gallium Nitride)",
      features: "100% higher frequency architecture",
      remarks: "Operates 30% cooler than standard bricks",
    },
    {
      id: "dims",
      spec: "Dimensions & Weight",
      details: "38.2 × 29.1 × 66.1 mm (130g)",
      features: "53% smaller than original 60W MacBook charger",
      remarks: "Ultra-portable travel size",
    },
    {
      id: "safety",
      spec: "Safety & Protection",
      details: "ActiveShield™ 2.0",
      features: "Continuous temperature sensors & current tuning",
      remarks: "Safeguards connected battery health",
    },
    {
      id: "compat",
      spec: "Device Compatibility",
      details: "Universal Multi-Device",
      features: "iPhone 16/15/14, Galaxy S25/S24, MacBook Air/Pro, iPads",
      remarks: "TRCSL & CE safety compliant",
    },
  ],
};