import { useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import TopBanner from "../../components/layout/TopBanner";
import AuthNavbar from "../../components/layout/AuthNavbar";
import Container from "../../components/common/Container";
import BillingShippingCard from "../../components/checkout/BillingShippingCard";
import CheckoutProductsCard from "../../components/checkout/CheckoutProductsCard";
import PaymentMethodCard from "../../components/checkout/PaymentMethodCard";
import ShippingMethodCard, {
  SHIPPING_OPTIONS,
} from "../../components/checkout/ShippingMethodCard";
import CheckoutSummaryCard from "../../components/checkout/CheckoutSummaryCard";
import OrderSuccessModal from "../../components/checkout/OrderSuccessModal";
import Footer from "../../components/layout/Footer";
import { INITIAL_CART_ITEMS } from "../../data/mockData";

const PAYMENT_LABELS = {
  card: "Paid via Visa / Mastercard",
  installments: "Credit Card Installments",
  koko: "Paid via Koko 3X",
  mintpay: "Paid via Mintpay 3X",
  cod: "Cash on Delivery (COD)",
  bank: "Direct Bank Transfer",
};

const SHIPPING_ETAS = {
  standard: "Estimated Delivery: 3–5 Business Days (Insured Courier)",
  express: "Estimated Delivery: Within 24–48 Hours (Express Courier)",
  pickup: "Ready for Pickup in 2 Hours (Colombo 03 / Thimbirigasyaya)",
};

export default function CheckoutPage() {
  const location = useLocation();
  const passedItems = location.state?.cartItems;
  const passedPromo = location.state?.appliedPromo;

  const checkoutItems =
    passedItems && passedItems.length > 0 ? passedItems : INITIAL_CART_ITEMS;

  const [billing, setBilling] = useState({
    firstName: "Ruwan",
    lastName: "Perera",
    email: "ruwan.perera@example.lk",
    phone: "77 123 4567",
    street: "No. 45/2, Alfred House Gardens, Galle Road",
    apartment: "Tower B, Level 4, Apt 402",
    district: "Colombo District",
    city: "Colombo 03 (Kollupitiya)",
  });
  const [billingErrors, setBillingErrors] = useState({});

  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvc: "",
  });
  const [cardErrors, setCardErrors] = useState({});
  const [bankSlip, setBankSlip] = useState(null);
  const [bankError, setBankError] = useState("");

  const [shippingMethod, setShippingMethod] = useState("standard");
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [termsError, setTermsError] = useState("");

  const [successOpen, setSuccessOpen] = useState(false);
  const [orderId, setOrderId] = useState("#SOCIO-9842");

  const validateBillingField = (name, value) => {
    const trimmed = value.trim();
    if (name === "firstName" && trimmed.length < 2) return "First name is required.";
    if (name === "lastName" && trimmed.length < 2) return "Last name is required.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Enter a valid email address.";
    }
    if (name === "phone" && !/^(0?7[0-9]{8})$/.test(trimmed.replace(/\s+/g, ""))) {
      return "Enter a valid Sri Lankan mobile number (e.g. 77 123 4567).";
    }
    if (name === "street" && trimmed.length < 5) {
      return "Street address is required.";
    }
    return "";
  };

  const handleBillingChange = (e) => {
    const { name, value } = e.target;
    setBilling((prev) => ({ ...prev, [name]: value }));
    if (billingErrors[name]) {
      setBillingErrors((prev) => ({
        ...prev,
        [name]: validateBillingField(name, value),
      }));
    }
  };

  const handleBillingBlur = (e) => {
    const { name, value } = e.target;
    setBillingErrors((prev) => ({
      ...prev,
      [name]: validateBillingField(name, value),
    }));
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formatted = value;

    if (name === "cardNumber") {
      const digits = value.replace(/\D/g, "").slice(0, 16);
      formatted = digits.replace(/(.{4})/g, "$1 ").trim();
    } else if (name === "expiry") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      formatted =
        digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    } else if (name === "cvc") {
      formatted = value.replace(/\D/g, "").slice(0, 4);
    }

    setCardData((prev) => ({ ...prev, [name]: formatted }));
    if (cardErrors[name]) {
      setCardErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const isBillingComplete = useMemo(() => {
    return (
      !validateBillingField("firstName", billing.firstName) &&
      !validateBillingField("lastName", billing.lastName) &&
      !validateBillingField("email", billing.email) &&
      !validateBillingField("phone", billing.phone) &&
      !validateBillingField("street", billing.street)
    );
  }, [billing]);

  const subtotal = useMemo(
    () =>
      checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [checkoutItems]
  );

  const selectedShippingOption =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingMethod) ||
    SHIPPING_OPTIONS[0];
  const shippingFee = selectedShippingOption.fee;

  const isBankDiscount = paymentMethod === "bank";
  const discountRate = isBankDiscount
    ? 0.1
    : passedPromo?.rate
    ? passedPromo.rate
    : 0;
  const discountLabel = isBankDiscount
    ? "% 10% Payment Discount"
    : passedPromo?.code
    ? `Promo (${passedPromo.code})`
    : "";
  const discount = Math.round(subtotal * discountRate);

  const finalTotal = Math.max(0, subtotal - discount + shippingFee);
  const totalCartQty = checkoutItems.reduce((sum, i) => sum + i.quantity, 0);

  const handlePlaceOrder = () => {
    // 1. Validate Billing
    const newBillingErrors = {
      firstName: validateBillingField("firstName", billing.firstName),
      lastName: validateBillingField("lastName", billing.lastName),
      email: validateBillingField("email", billing.email),
      phone: validateBillingField("phone", billing.phone),
      street: validateBillingField("street", billing.street),
    };
    const activeBillingErrors = Object.fromEntries(
      Object.entries(newBillingErrors).filter(([, val]) => val !== "")
    );
    setBillingErrors(activeBillingErrors);

    // 2. Validate Card if card method selected
    const newCardErrors = {};
    if (paymentMethod === "card") {
      if (cardData.cardNumber.replace(/\s/g, "").length < 16) {
        newCardErrors.cardNumber = "Enter a valid 16-digit card number.";
      }
      if (cardData.cardName.trim().length < 2) {
        newCardErrors.cardName = "Cardholder name is required.";
      }
      if (!/^\d{2}\/\d{2}$/.test(cardData.expiry)) {
        newCardErrors.expiry = "Enter MM/YY.";
      }
      if (cardData.cvc.length < 3) {
        newCardErrors.cvc = "Enter valid CVC.";
      }
    }
    setCardErrors(newCardErrors);

    // 3. Validate Bank Slip if bank transfer selected
    let slipInvalid = false;
    if (paymentMethod === "bank" && !bankSlip) {
      setBankError("Please upload your bank transfer receipt before placing order.");
      slipInvalid = true;
    } else {
      setBankError("");
    }

    // 4. Validate Terms
    if (!agreedTerms) {
      setTermsError("Please agree to the Terms and Conditions to continue.");
    } else {
      setTermsError("");
    }

    if (
      Object.keys(activeBillingErrors).length > 0 ||
      Object.keys(newCardErrors).length > 0 ||
      slipInvalid ||
      !agreedTerms
    ) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderId(`#SOCIO-${randomCode}`);
    setSuccessOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50/50 text-slate-900 flex flex-col">
      <TopBanner />
      <AuthNavbar cartCount={totalCartQty} />

      <main className="flex-1 py-6 sm:py-10 pb-14">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Main Steps (1 to 4) */}
            <div className="lg:col-span-8 space-y-6 min-w-0">
              <BillingShippingCard
                billing={billing}
                errors={billingErrors}
                onChange={handleBillingChange}
                onBlur={handleBillingBlur}
                isComplete={isBillingComplete}
              />

              <CheckoutProductsCard items={checkoutItems} />

              <PaymentMethodCard
                selectedMethod={paymentMethod}
                onSelectMethod={(method) => {
                  setPaymentMethod(method);
                  setBankError("");
                }}
                cardData={cardData}
                cardErrors={cardErrors}
                onCardChange={handleCardChange}
                totalAmount={finalTotal}
                bankSlip={bankSlip}
                onBankSlipChange={(file) => {
                  setBankSlip(file);
                  if (file) setBankError("");
                }}
                bankError={bankError}
              />

              <ShippingMethodCard
                selectedShipping={shippingMethod}
                onSelectShipping={setShippingMethod}
              />
            </div>

            {/* Right Sticky Summary (Step 5) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0">
              <CheckoutSummaryCard
                subtotal={subtotal}
                discount={discount}
                discountLabel={discountLabel}
                shippingFee={shippingFee}
                shippingLabel={selectedShippingOption.title.split(" ")[0]}
                finalTotal={finalTotal}
                agreedTerms={agreedTerms}
                onToggleTerms={(checked) => {
                  setAgreedTerms(checked);
                  if (checked) setTermsError("");
                }}
                termsError={termsError}
                onPlaceOrder={handlePlaceOrder}
              />
            </aside>
          </div>
        </Container>
      </main>

      <Footer />

      <OrderSuccessModal
        isOpen={successOpen}
        onClose={() => setSuccessOpen(false)}
        orderId={orderId}
        finalTotal={finalTotal}
        paymentLabel={PAYMENT_LABELS[paymentMethod]}
        items={checkoutItems}
        customerName={`${billing.firstName} ${billing.lastName}`}
        fullAddress={`${billing.street}${billing.city ? `, ${billing.city}` : ""}`}
        shippingEta={SHIPPING_ETAS[shippingMethod]}
      />
    </div>
  );
}