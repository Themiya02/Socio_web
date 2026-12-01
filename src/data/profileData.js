import avatarKasun from "../assets/images/avatar-kasun.webp";
import ankerImg from "../assets/images/product-anker-charger.webp";
import accessoriesImg from "../assets/images/cat-accessories.webp";

export const SRI_LANKA_PROVINCES = [
  "Sabaragamuwa Province",
  "Western Province",
  "Central Province",
  "Southern Province",
  "North Western Province",
  "North Central Province",
  "Uva Province",
  "Eastern Province",
  "Northern Province",
];

export const DISTRICT_CITIES = [
  "Ratnapura (Hub Zone 04)",
  "Colombo 03 (Kollupitiya)",
  "Colombo 09 (Dematagoda)",
  "Kandy (Central Hub)",
  "Galle (Southern Hub)",
  "Kurunegala",
  "Negombo",
];

export const INITIAL_USER_PROFILE = {
  firstName: "Themiya",
  lastName: "Bandara",
  email: "themiya.bandara@example.lk",
  phone: "77 234 5678",
  province: "Sabaragamuwa Province",
  city: "Main Street, Ratnapura",
  avatar: avatarKasun,
};

export const INITIAL_ADDRESSES = [
  {
    id: "addr-1",
    tag: "Home",
    fullName: "Themiya Bandara",
    phone: "+94 77 234 5678",
    street: "No. 42, Main Street",
    landmark: "Near Clock Tower, Front desk / Security pickup available",
    province: "Sabaragamuwa Province",
    city: "Ratnapura (Hub Zone 04)",
    notes: "Please call before arrival. Deliver between 9:00 AM - 5:30 PM on weekdays.",
    isDefault: true,
    noteBadge: "Front desk / Security pickup available",
  },
  {
    id: "addr-2",
    tag: "Office / Tech",
    titleLabel: "Office / Tech Studio",
    fullName: "Themiya Bandara (Tech Operations)",
    phone: "+94 71 889 9012",
    street: "Level 4, Orion City, Dr. Danister De Silva Mawatha",
    landmark: "Colombo 09, Western Province",
    province: "Western Province",
    city: "Colombo 09 (Dematagoda)",
    notes: "Mon - Fri, 9:00 AM - 6:00 PM only",
    isDefault: false,
    noteBadge: "Mon - Fri, 9:00 AM - 6:00 PM only",
  },
  {
    id: "addr-3",
    tag: "Family",
    titleLabel: "Family Residence",
    fullName: "Dilshan Bandara",
    phone: "+94 81 223 4567",
    street: "No. 18/B, Circular Road",
    landmark: "Kandy, Central Province",
    province: "Central Province",
    city: "Kandy (Central Hub)",
    notes: "Verified household member",
    isDefault: false,
    noteBadge: "Verified household member",
  },
];

export const RECENT_ORDERS = [
  {
    id: "#SOC-9823",
    waybill: "Waybill: LK-EXP-9021",
    date: "Feb 27, 2025",
    time: "02:45 PM",
    title: "UGREEN Nexode 100W 4-Port GaN Desktop",
    specs: "Qty: 1 • Metallic Grey • 1-Yr Official Warranty",
    total: 16900,
    payment: "Paid via Mintpay 3X",
    status: "In Transit",
    statusNote: "Est. Arrival Tomorrow",
    image: accessoriesImg,
    actionType: "track",
  },
  {
    id: "#SOC-9452",
    waybill: "Waybill: LK-EXP-8199",
    date: "Feb 14, 2025",
    time: "10:12 AM",
    title: "Anker 735 Nano II 65W GaN Charger",
    specs: "Qty: 1 • Phantom Black • Serial Registered",
    total: 12500,
    payment: "Paid via LankaQR",
    status: "Delivered",
    statusNote: "Signed by Customer",
    image: ankerImg,
    actionType: "invoice",
  },
  {
    id: "#SOC-9118",
    waybill: "Waybill: LK-EXP-7840",
    date: "Jan 28, 2025",
    time: "04:05 PM",
    title: "Anker 735 Nano II 65W GaN Charger",
    specs: "Qty: 1 • Phantom Black • Serial Registered",
    total: 12500,
    payment: "Paid via LankaQR",
    status: "Delivered",
    statusNote: "Signed by Customer",
    image: ankerImg,
    actionType: "invoice",
  },
];