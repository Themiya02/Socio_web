import { useState } from "react";
import {
  CreditCard,
  Lock,
  ShieldCheck,
  Banknote,
  Landmark,
  Copy,
  Check,
  UploadCloud,
  FileCheck,
} from "lucide-react";
import kokoLogo from "../../../assets/icons/koko-logo.webp";

function InstallmentBreakdown({ brandLabel, brandBadgeClass, totalAmount, accentNote }) {
  const part = Math.floor((totalAmount / 3) * 100) / 100;
  const thirdPart = +(totalAmount - part * 2).toFixed(2);

  const fmt = (num) =>
    num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`px-2 py-0.5 rounded text-[11px] font-extrabold lowercase ${brandBadgeClass}`}
          >
            {brandLabel}
          </span>
          <span className="text-xs font-bold text-slate-800">
            Pay in 3 Easy Installments
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-600">
          Total:{" "}
          <strong className="text-blue-600">LKR {fmt(totalAmount)}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50/40 p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">
              1st Today
            </span>
            <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[9px] font-bold">
              PAY NOW
            </span>
          </div>
          <p className="mt-1.5 text-sm font-extrabold text-emerald-700">
            LKR {fmt(part)}
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Due immediately on order
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">
              2nd Installment
            </span>
            <span className="text-[10px] text-slate-400">In 30 Days</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-slate-900">
            LKR {fmt(part)}
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Auto-debited after 1 month
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">
              3rd Installment
            </span>
            <span className="text-[10px] text-slate-400">In 60 Days</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-slate-900">
            LKR {fmt(thirdPart)}
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Final auto-debited payment
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 pt-1">
        <span>{accentNote}</span>
        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-semibold text-[10px]">
          0% Interest • Instant SMS
        </span>
      </div>
    </div>
  );
}

export default function PaymentMethodCard({
  selectedMethod,
  onSelectMethod,
  cardData,
  cardErrors,
  onCardChange,
  totalAmount,
  bankSlip,
  onBankSlipChange,
  bankError,
}) {
  const [copiedAcc, setCopiedAcc] = useState(false);

  const handleCopyAccount = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText("101001027914");
    setCopiedAcc(true);
    setTimeout(() => setCopiedAcc(false), 1800);
  };

  const optionWrapper = (id, activeBorder = "border-blue-500 bg-blue-50/20") =>
    `rounded-2xl border p-4 transition-all cursor-pointer ${
      selectedMethod === id
        ? `${activeBorder} shadow-2xs`
        : "border-slate-200/80 bg-white hover:border-slate-300"
    }`;

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
            3
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Select payment method
            </h2>
            <p className="text-xs text-slate-500">
              Choose your preferred domestic or digital payment option
            </p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[11px] font-semibold text-blue-600 shrink-0">
          Active Step
        </span>
      </div>

      <div className="space-y-3.5">
        {/* 1. Visa / Master / Amex */}
        <div
          onClick={() => onSelectMethod("card")}
          className={optionWrapper("card")}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                checked={selectedMethod === "card"}
                onChange={() => onSelectMethod("card")}
                className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
              />
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Visa / Master / Amex
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Pay securely using your Debit or Credit Card via Genie Business / WebxPay
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="px-2 py-0.5 rounded bg-[#1A1F71] text-white text-[10px] font-extrabold">
                VISA
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-400 text-[10px] font-extrabold">
                MC
              </span>
              <span className="px-2 py-0.5 rounded bg-[#006FCF] text-white text-[10px] font-extrabold">
                AMEX
              </span>
            </div>
          </div>

          {selectedMethod === "card" && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 pt-4 border-t border-slate-100 space-y-3 cursor-default"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Card Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <CreditCard
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    name="cardNumber"
                    maxLength={19}
                    value={cardData.cardNumber}
                    onChange={onCardChange}
                    placeholder="0000 0000 0000 0000"
                    className={`w-full rounded-xl border bg-white pl-10 pr-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                      cardErrors.cardNumber
                        ? "border-rose-400"
                        : "border-slate-200 focus:border-blue-500"
                    }`}
                  />
                </div>
                {cardErrors.cardNumber && (
                  <p className="mt-1 text-[11px] text-rose-500">
                    {cardErrors.cardNumber}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cardholder Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="cardName"
                  value={cardData.cardName}
                  onChange={onCardChange}
                  placeholder="Name on card"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                    cardErrors.cardName
                      ? "border-rose-400"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />
                {cardErrors.cardName && (
                  <p className="mt-1 text-[11px] text-rose-500">
                    {cardErrors.cardName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Expiry Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="expiry"
                    maxLength={5}
                    value={cardData.expiry}
                    onChange={onCardChange}
                    placeholder="MM/YY"
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                      cardErrors.expiry
                        ? "border-rose-400"
                        : "border-slate-200 focus:border-blue-500"
                    }`}
                  />
                  {cardErrors.expiry && (
                    <p className="mt-1 text-[11px] text-rose-500">
                      {cardErrors.expiry}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CVC / CVV <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      name="cvc"
                      maxLength={4}
                      value={cardData.cvc}
                      onChange={onCardChange}
                      placeholder="CVC"
                      className={`w-full rounded-xl border bg-white px-3.5 pr-9 py-2.5 text-base sm:text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                        cardErrors.cvc
                          ? "border-rose-400"
                          : "border-slate-200 focus:border-blue-500"
                      }`}
                    />
                    <Lock
                      size={14}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                  {cardErrors.cvc && (
                    <p className="mt-1 text-[11px] text-rose-500">
                      {cardErrors.cvc}
                    </p>
                  )}
                </div>
              </div>

              <p className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-medium pt-1">
                <ShieldCheck size={14} />
                256-Bit SSL Encrypted &amp; Instant 3D Secure Verification
              </p>
            </div>
          )}
        </div>

        {/* 2. Credit Card Installments */}
        <div
          onClick={() => onSelectMethod("installments")}
          className={optionWrapper("installments")}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                checked={selectedMethod === "installments"}
                onChange={() => onSelectMethod("installments")}
                className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
              />
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Credit Card Installments
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Up to 60 Months with Commercial, Sampath, HNB, Seylan via WebxPay
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600 shrink-0">
              0% Plans
            </span>
          </div>
        </div>

        {/* 3. Koko BNPL */}
        <div
          onClick={() => onSelectMethod("koko")}
          className={optionWrapper("koko")}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                checked={selectedMethod === "koko"}
                onChange={() => onSelectMethod("koko")}
                className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
              />
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Koko: Buy Now Pay Later (3 Interest-Free Installments)
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Split into 3 interest-free monthly payments with any debit or credit card
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 shrink-0">
              <img
                src={kokoLogo}
                alt="KOKO"
                className="h-3.5 w-auto object-contain"
              />
              <span className="text-[10px] font-extrabold text-blue-600">
                3X
              </span>
            </div>
          </div>

          {selectedMethod === "koko" && (
            <div onClick={(e) => e.stopPropagation()} className="cursor-default">
              <InstallmentBreakdown
                brandLabel="koko"
                brandBadgeClass="bg-slate-900 text-white"
                totalAmount={totalAmount}
                accentNote="✓ No Hidden Fees • Debit or Credit Cards Accepted"
              />
            </div>
          )}
        </div>

        {/* 4. Mintpay */}
        <div
          onClick={() => onSelectMethod("mintpay")}
          className={optionWrapper("mintpay")}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                checked={selectedMethod === "mintpay"}
                onChange={() => onSelectMethod("mintpay")}
                className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
              />
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Mintpay: Pay in 3 or Earn Cashback
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Split into 3 monthly installments or pay in full with debit/credit card
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-extrabold shrink-0">
              mintpay 3X
            </span>
          </div>

          {selectedMethod === "mintpay" && (
            <div onClick={(e) => e.stopPropagation()} className="cursor-default">
              <InstallmentBreakdown
                brandLabel="mintpay"
                brandBadgeClass="bg-slate-900 text-white"
                totalAmount={totalAmount}
                accentNote="Earn up to 1% Cashback when paying with Mintpay!"
              />
            </div>
          )}
        </div>

        {/* 5. Cash on Delivery */}
        <div
          onClick={() => onSelectMethod("cod")}
          className={optionWrapper("cod")}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                checked={selectedMethod === "cod"}
                onChange={() => onSelectMethod("cod")}
                className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
              />
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Cash on Delivery (COD)
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Pay safely upon delivery inspection to the courier partner
                </p>
              </div>
            </div>
            <Banknote size={18} className="text-slate-400 shrink-0" />
          </div>
        </div>

        {/* 6. Direct Bank Transfer (10% Promo) */}
        <div
          onClick={() => onSelectMethod("bank")}
          className={optionWrapper("bank")}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="paymentMethod"
                checked={selectedMethod === "bank"}
                onChange={() => onSelectMethod("bank")}
                className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
              />
              <div className="flex flex-wrap items-center gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                      Direct Bank Transfer
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                      10% off product sale price
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Manual domestic online banking or cash deposit directly to our official company account
                  </p>
                </div>
              </div>
            </div>
            <Landmark size={18} className="text-slate-500 shrink-0" />
          </div>

          {selectedMethod === "bank" && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 pt-4 border-t border-slate-100 space-y-4 cursor-default"
            >
              {/* Beneficiary Details Box */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs space-y-2">
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200/70">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    Beneficiary Account Details
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Verified Corporate Account
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2">
                  <span className="text-slate-500">Bank Name</span>
                  <span className="sm:col-span-2 font-bold text-slate-900">
                    NDB Bank (National Development Bank)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2">
                  <span className="text-slate-500">Account Name</span>
                  <span className="sm:col-span-2 font-bold text-slate-900">
                    SOCIO PVT LTD
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 items-center">
                  <span className="text-slate-500">Account Number</span>
                  <div className="sm:col-span-2 flex items-center gap-2">
                    <span className="font-extrabold text-blue-600">
                      101001027914
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-700 hover:border-blue-400 cursor-pointer"
                    >
                      {copiedAcc ? (
                        <>
                          <Check size={11} className="text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={11} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2">
                  <span className="text-slate-500">Branch</span>
                  <span className="sm:col-span-2 font-bold text-slate-900">
                    Pettah Branch
                  </span>
                </div>
              </div>

              {/* Upload Payment Slip Dropzone */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Upload payment slip <span className="text-rose-500">*</span>
                </label>

                <label
                  className={`block rounded-xl border-2 border-dashed p-5 text-center transition-colors cursor-pointer ${
                    bankError
                      ? "border-rose-400 bg-rose-50/40"
                      : "border-blue-200 bg-blue-50/30 hover:bg-blue-50/60"
                  }`}
                >
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,.pdf"
                    onChange={(e) => onBankSlipChange(e.target.files?.[0] || null)}
                    className="hidden"
                  />

                  {bankSlip ? (
                    <div className="flex flex-col items-center gap-1 text-emerald-700">
                      <FileCheck size={24} />
                      <p className="text-xs font-bold">{bankSlip.name}</p>
                      <p className="text-[10px] text-slate-500">
                        Click to replace receipt file
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                        <UploadCloud size={18} />
                      </div>
                      <p className="text-xs font-bold text-slate-800">
                        Click to upload receipt or drag &amp; drop slip here
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Supports JPG, PNG, WEBP, PDF (Max size: 8MB)
                      </p>
                      <span className="mt-1 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-medium text-emerald-700">
                        ✓ Order reference number will auto-attach
                      </span>
                    </div>
                  )}
                </label>

                {bankError && (
                  <p className="mt-1 text-[11px] text-rose-500 font-medium">
                    {bankError}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}