"use client";

import {
  ArrowLeftRight,
  ArrowRight,
  ChevronRight,
  Clock,
  Loader2,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Link, useRouter } from "@/src/i18n/navigation";
import {
  useCreatePublicTransferBookingMutation,
  usePublicFromLocationsQuery,
  usePublicToLocationsQuery,
  usePublicTransferCountriesQuery,
  usePublicTransferPreviewQuery,
} from "@/src/features/transfer/api/public-transfer";
import { TransferHero } from "./transfer-hero";

function StepBadge({ number }: { number: number }) {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#087D89] text-xs font-extrabold text-white">
      {number}
    </span>
  );
}

function formatPrice(amount: number, currency: string) {
  const symbol = currency === "USD" ? "$" : currency === "EUR" ? "€" : "";
  const formatted = amount.toFixed(2);
  return symbol ? `${symbol}${formatted}` : `${formatted} ${currency}`;
}

export function TransferPage() {
  const t = useTranslations("TransferPage");
  const locale = useLocale();
  const router = useRouter();

  const fromQuery = usePublicFromLocationsQuery();
  const toQuery = usePublicToLocationsQuery();
  const countriesQuery = usePublicTransferCountriesQuery();

  const fromLocations = useMemo(
    () => fromQuery.data ?? [],
    [fromQuery.data],
  );
  const toLocations = useMemo(() => toQuery.data ?? [], [toQuery.data]);
  const countries = useMemo(
    () => countriesQuery.data ?? [],
    [countriesQuery.data],
  );

  const [fromLocationId, setFromLocationId] = useState("");
  const [toLocationId, setToLocationId] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [tripType, setTripType] = useState<1 | 2>(1);
  const [additionalHours, setAdditionalHours] = useState(0);
  const [tripDate, setTripDate] = useState("");
  const [tripTime, setTripTime] = useState("14:30");
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [communicationMethod, setCommunicationMethod] = useState(0);
  const [countryTransferId, setCountryTransferId] = useState("");
  const [luggageCount, setLuggageCount] = useState(2);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");

  const hasRoute = Boolean(fromLocationId && toLocationId);

  const previewParams = hasRoute
    ? {
        fromLocationId,
        toLocationId,
        adults: Math.max(1, adults),
        children: Math.max(0, children),
        tripType,
        additionalHours: tripType === 2 ? additionalHours : 0,
      }
    : null;

  const previewQuery = usePublicTransferPreviewQuery(previewParams, "USD");
  const createBookingMutation = useCreatePublicTransferBookingMutation("USD");

  const preview = previewQuery.data;
  const pricing = preview?.pricing;

  const selectedFromName =
    fromLocations.find((l) => l.id === fromLocationId)?.name ?? "—";
  const selectedToName =
    toLocations.find((l) => l.id === toLocationId)?.name ?? "—";

  const canSwap = useMemo(() => {
    if (!fromLocationId || !toLocationId) return false;
    const fromName = fromLocations.find((l) => l.id === fromLocationId)?.name;
    const toName = toLocations.find((l) => l.id === toLocationId)?.name;
    if (!fromName || !toName) return false;
    return (
      fromLocations.some((l) => l.name === toName) &&
      toLocations.some((l) => l.name === fromName)
    );
  }, [fromLocationId, toLocationId, fromLocations, toLocations]);

  function handleSwap() {
    if (!canSwap) return;
    const fromName = fromLocations.find((l) => l.id === fromLocationId)?.name;
    const toName = toLocations.find((l) => l.id === toLocationId)?.name;
    const matchToInFrom = fromLocations.find((l) => l.name === toName);
    const matchFromInTo = toLocations.find((l) => l.name === fromName);
    if (matchToInFrom && matchFromInTo) {
      setFromLocationId(matchToInFrom.id);
      setToLocationId(matchFromInTo.id);
    }
  }

  function handleTripTypeChange(nextType: 1 | 2) {
    setTripType(nextType);
    if (nextType === 1) {
      setAdditionalHours(0);
    }
  }

  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);

  const formattedPickup = tripDate
    ? `${new Date(`${tripDate}T${tripTime || "00:00"}`).toLocaleDateString(
      locale,
      { month: "short", day: "numeric", year: "numeric" },
    )} · ${tripTime}`
    : "—";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");

    if (!fromLocationId || !toLocationId) {
      setFormError(t("summary.missingRoute"));
      return;
    }

    if (!countryTransferId) {
      setFormError(t("summary.missingCountry"));
      return;
    }

    const effectiveTime = tripTime || "10:00";

    createBookingMutation.mutate(
      {
        fromLocationId,
        toLocationId,
        adults: Math.max(1, adults),
        children: Math.max(0, children),
        tripType,
        tripDate: new Date(`${tripDate}T${effectiveTime}:00`).toISOString(),
        tripTime: effectiveTime,
        customerName: customerName.trim(),
        countryTransferId: Number(countryTransferId),
        email: email.trim(),
        communicationMethod,
        phoneNumber: phoneNumber.trim(),
        luggageCount: Math.max(0, luggageCount),
        notes: notes.trim(),
      },
      {
        onSuccess: () => {
          router.push("/checkout/success");
        },
        onError: (err) => {
          setFormError(
            err instanceof Error ? err.message : "Unable to submit booking.",
          );
        },
      },
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F3] text-[#075664]">
      <TransferHero />

      <main className="mx-auto w-full max-w-[1392px] px-5 pb-16 pt-6 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label={t("breadcrumb.ariaLabel")}
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#888888] sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-[#075664]">
            {t("breadcrumb.home")}
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="font-semibold text-[#075664]">
            {t("breadcrumb.transfer")}
          </span>
        </nav>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_390px]"
        >
          {/* Left Column: 5 Step Cards + Trust Strip */}
          <div className="space-y-5">
            {/* Card 1: Booking Form */}
            <section className="rounded-[20px] border border-[#e0ece9] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.04)] sm:p-7">
              <div className="flex items-start gap-3">
                <StepBadge number={1} />
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#075664] sm:text-xl">
                    {t("step1.title")}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#888888] sm:text-sm">
                    {t("step1.subtitle")}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="transfer-from"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step1.fromLabel")}
                  </label>
                  <div className="relative">
                    <select
                      id="transfer-from"
                      required
                      value={fromLocationId}
                      onChange={(e) => setFromLocationId(e.target.value)}
                      className="h-12 w-full appearance-none rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] pl-4 pr-10 text-sm font-medium text-[#075664] outline-none transition focus:border-[#087D89] focus:bg-white"
                    >
                      <option value="">{t("step1.fromPlaceholder")}</option>
                      {fromLocations.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                    <MapPin
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#087D89]"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="transfer-to"
                      className="block text-xs font-bold text-[#075664]"
                    >
                      {t("step1.toLabel")}
                    </label>
                    <button
                      type="button"
                      onClick={handleSwap}
                      disabled={!canSwap}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#087D89] transition hover:text-[#075664] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowLeftRight size={12} aria-hidden="true" />
                      <span>{t("step1.swap")}</span>
                    </button>
                  </div>
                  <div className="relative">
                    <select
                      id="transfer-to"
                      required
                      value={toLocationId}
                      onChange={(e) => setToLocationId(e.target.value)}
                      className="h-12 w-full appearance-none rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] pl-4 pr-10 text-sm font-medium text-[#075664] outline-none transition focus:border-[#087D89] focus:bg-white"
                    >
                      <option value="">{t("step1.toPlaceholder")}</option>
                      {toLocations.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                    <MapPin
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#087D89]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1fr_1.45fr]">
                {/* Adults Stepper */}
                <div>
                  <span className="mb-1.5 block text-xs font-bold text-[#075664]">
                    {t("step1.adultsLabel")}
                  </span>
                  <div className="flex h-12 items-center justify-between rounded-[12px] border border-[#8ED5D6] bg-white px-2">
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      className="grid size-8 place-items-center rounded-full border border-[#087D89] text-[#087D89] transition"
                      aria-label="Decrease adults"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold tabular-nums text-[#075664]">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((v) => v + 1)}
                      className="grid size-8 place-items-center rounded-full border border-[#087D89] text-[#087D89] transition"
                      aria-label="Increase adults"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Children Stepper */}
                <div>
                  <span className="mb-1.5 block text-xs font-bold text-[#075664]">
                    {t("step1.childrenLabel")}
                  </span>
                  <div className="flex h-12 items-center justify-between rounded-[12px] border border-[#8ED5D6] bg-white px-2">
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.max(0, v - 1))}
                      className="grid size-8 place-items-center rounded-full border border-[#087D89] text-[#087D89] transition"
                      aria-label="Decrease children"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold tabular-nums text-[#075664]">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((v) => v + 1)}
                      className="grid size-8 place-items-center rounded-full border border-[#087D89] text-[#087D89] transition"
                      aria-label="Increase children"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Trip Type Toggle */}
                <div>
                  <span className="mb-1.5 block text-xs font-bold text-[#075664]">
                    {t("step1.tripTypeLabel")}
                  </span>
                  <div className="grid h-12 grid-cols-2 rounded-full border border-[#dce8e6] bg-[#F6F7F3] p-1">
                    <button
                      type="button"
                      onClick={() => handleTripTypeChange(2)}
                      className={`rounded-full text-xs font-bold transition sm:text-sm ${tripType === 2
                        ? "bg-[#087D89] text-white shadow-sm"
                        : "text-[#075664] hover:text-[#087D89]"
                        }`}
                    >
                      {t("step1.roundTrip")}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTripTypeChange(1)}
                      className={`rounded-full text-xs font-bold transition sm:text-sm ${tripType === 1
                        ? "bg-[#087D89] text-white shadow-sm"
                        : "text-[#075664] hover:text-[#087D89]"
                        }`}
                    >
                      {t("step1.oneWay")}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Card 2: Available Fleet & Matched Vehicle */}
            <section className="rounded-[20px] border border-[#e0ece9] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.04)] sm:p-7">
              <div className="flex items-start gap-3">
                <StepBadge number={2} />
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#075664] sm:text-xl">
                    {t("step2.title")}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#888888] sm:text-sm">
                    {t("step2.subtitle")}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                {!previewParams ? (
                  <div className="rounded-[16px] border border-dashed border-[#c7dcda] bg-[#F6F7F3] px-5 py-8 text-center text-sm text-[#5c7072]">
                    {t("step2.emptyPrompt")}
                  </div>
                ) : previewQuery.isLoading || previewQuery.isFetching ? (
                  <div className="flex items-center justify-center gap-2.5 rounded-[16px] border border-[#dce8e6] bg-[#F6F7F3] px-5 py-8 text-sm font-medium text-[#075664]">
                    <Loader2 className="size-5 animate-spin text-[#087D89]" />
                    <span>{t("step2.loading")}</span>
                  </div>
                ) : previewQuery.error ? (
                  <div className="rounded-[16px] border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
                    {previewQuery.error instanceof Error
                      ? previewQuery.error.message
                      : "Unable to match a vehicle for this route."}
                  </div>
                ) : preview && pricing ? (
                  <div className="flex flex-col justify-between gap-4 rounded-[16px] border-2 border-[#087D89] bg-white p-5 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-heading text-xl font-extrabold text-[#075664]">
                          {preview.vehicleName}
                        </h3>
                        <span className="rounded-full bg-[#F2B632] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#075664]">
                          {t("step2.badge")}
                        </span>
                      </div>

                      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#dce8e6] bg-[#F6F7F3] px-3 py-1 text-xs font-semibold text-[#075664]">
                        <Users size={13} aria-hidden="true" />
                        <span>
                          {t("step2.passengers", {
                            from: preview.fromPerson,
                            to: preview.toPerson,
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#888888]">
                        {tripType === 2
                          ? t("step2.priceRoundTrip")
                          : t("step2.priceOneWay")}
                      </span>
                      <p className="font-heading mt-0.5 text-3xl font-extrabold text-[#087D89]">
                        {formatPrice(pricing.finalPrice, pricing.currency)}
                      </p>
                      <span className="text-xs text-[#888888]">
                        {t("step2.perVehicle")}
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>
            </section>

            {/* Card 3: Trip Schedule */}
            <section className="rounded-[20px] border border-[#e0ece9] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.04)] sm:p-7">
              <div className="flex items-start gap-3">
                <StepBadge number={3} />
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#075664] sm:text-xl">
                    {t("step3.title")}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#888888] sm:text-sm">
                    {t("step3.subtitle")}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="transfer-date"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step3.dateLabel")}
                  </label>
                  <input
                    id="transfer-date"
                    type="date"
                    min={todayStr}
                    required
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm font-medium text-[#075664] outline-none transition focus:border-[#087D89] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="transfer-time"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step3.timeLabel")}
                  </label>
                  <input
                    id="transfer-time"
                    type="time"
                    required
                    value={tripTime}
                    onChange={(e) => setTripTime(e.target.value)}
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm font-medium text-[#075664] outline-none transition focus:border-[#087D89] focus:bg-white"
                  />
                </div>
              </div>

              {/* Additional Waiting / Excursion Hours (Round Trip) */}
              {tripType === 2 ? (
                <div className="mt-4 flex flex-col justify-between gap-4 rounded-[16px] border border-[#dce8e6] bg-[#F6F7F3] p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-[12px] bg-[#8ED5D6]/50 text-[#075664]">
                      <Clock size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#075664] sm:text-sm">
                        {t("step3.extraHoursTitle")}
                      </p>
                      <p className="mt-0.5 text-xs text-[#888888]">
                        {t("step3.extraHoursHint")}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAdditionalHours((v) => Math.max(0, v - 1))}
                      disabled={additionalHours <= 0}
                      className="grid size-8 place-items-center rounded-full border border-[#8ED5D6] bg-white text-[#075664] transition hover:bg-[#8ED5D6]/30 disabled:opacity-40"
                      aria-label="Decrease additional hours"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-[116px] rounded-full bg-[#8ED5D6]/60 px-4 py-1.5 text-center text-xs font-bold text-[#075664]">
                      {additionalHours === 0
                        ? t("step3.noExtraHours")
                        : t("step3.hoursCount", { count: additionalHours })}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdditionalHours((v) => Math.min(12, v + 1))}
                      className="grid size-8 place-items-center rounded-full border border-[#8ED5D6] bg-white text-[#075664] transition hover:bg-[#8ED5D6]/30"
                      aria-label="Increase additional hours"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ) : null}
            </section>

            {/* Card 4: Customer Information */}
            <section className="rounded-[20px] border border-[#e0ece9] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.04)] sm:p-7">
              <div className="flex items-start gap-3">
                <StepBadge number={4} />
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#075664] sm:text-xl">
                    {t("step4.title")}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#888888] sm:text-sm">
                    {t("step4.subtitle")}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="transfer-name"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step4.nameLabel")}
                  </label>
                  <input
                    id="transfer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t("step4.namePlaceholder")}
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm text-[#075664] outline-none transition placeholder:text-[#8fa09f] focus:border-[#087D89] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="transfer-phone"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step4.phoneLabel")}
                  </label>
                  <input
                    id="transfer-phone"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder={t("step4.phonePlaceholder")}
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm text-[#075664] outline-none transition placeholder:text-[#8fa09f] focus:border-[#087D89] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="transfer-email"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step4.emailLabel")}
                  </label>
                  <input
                    id="transfer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("step4.emailPlaceholder")}
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm text-[#075664] outline-none transition placeholder:text-[#8fa09f] focus:border-[#087D89] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="transfer-method"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step4.methodLabel")}
                  </label>
                  <select
                    id="transfer-method"
                    value={communicationMethod}
                    onChange={(e) =>
                      setCommunicationMethod(Number(e.target.value))
                    }
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm font-medium text-[#075664] outline-none transition focus:border-[#087D89] focus:bg-white"
                  >
                    <option value={0}>{t("step4.methodWhatsapp")}</option>
                    <option value={1}>{t("step4.methodEmail")}</option>
                    <option value={2}>{t("step4.methodPhone")}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="transfer-country"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step4.countryLabel")}
                  </label>
                  <select
                    id="transfer-country"
                    required
                    value={countryTransferId}
                    onChange={(e) => setCountryTransferId(e.target.value)}
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm font-medium text-[#075664] outline-none transition focus:border-[#087D89] focus:bg-white"
                  >
                    <option value="">{t("step4.countryPlaceholder")}</option>
                    {countries.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="transfer-luggage"
                    className="mb-1.5 block text-xs font-bold text-[#075664]"
                  >
                    {t("step4.luggageLabel")}
                  </label>
                  <input
                    id="transfer-luggage"
                    type="number"
                    min={0}
                    value={luggageCount}
                    onChange={(e) => setLuggageCount(Number(e.target.value))}
                    className="h-12 w-full rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] px-4 text-sm font-medium text-[#075664] outline-none transition focus:border-[#087D89] focus:bg-white"
                  />
                </div>
              </div>
            </section>

            {/* Card 5: Notes & Special Requests */}
            <section className="rounded-[20px] border border-[#e0ece9] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.04)] sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <StepBadge number={5} />
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#075664] sm:text-xl">
                      {t("step5.title")}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#888888] sm:text-sm">
                      {t("step5.subtitle")}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#888888]">
                  {t("step5.optional")}
                </span>
              </div>

              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t("step5.placeholder")}
                className="mt-5 w-full resize-none rounded-[12px] border border-[#dce8e6] bg-[#F6F7F3] p-4 text-sm text-[#075664] outline-none transition placeholder:text-[#8fa09f] focus:border-[#087D89] focus:bg-white"
              />
            </section>

            {/* Bottom 3 Trust Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-[20px] border border-[#e0ece9] bg-white p-4 shadow-[0_6px_18px_rgba(7,86,100,0.03)]">
                <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[#8ED5D6]/40 text-[#075664]">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#075664]">
                    {t("trust.onTimeTitle")}
                  </p>
                  <p className="text-[11px] text-[#888888]">
                    {t("trust.onTimeDesc")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-[20px] border border-[#e0ece9] bg-white p-4 shadow-[0_6px_18px_rgba(7,86,100,0.03)]">
                <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[#8ED5D6]/40 text-[#075664]">
                  <ShieldCheck size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#075664]">
                    {t("trust.licensedTitle")}
                  </p>
                  <p className="text-[11px] text-[#888888]">
                    {t("trust.licensedDesc")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-[20px] border border-[#e0ece9] bg-white p-4 shadow-[0_6px_18px_rgba(7,86,100,0.03)]">
                <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[#8ED5D6]/40 text-[#075664]">
                  <UserCheck size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#075664]">
                    {t("trust.meetTitle")}
                  </p>
                  <p className="text-[11px] text-[#888888]">
                    {t("trust.meetDesc")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Your Transfer Summary Card */}
          <aside className="rounded-[20px] bg-[#075664] p-6 text-white shadow-[0_18px_40px_rgba(7,86,100,0.22)] lg:sticky lg:top-[104px]">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2B632]">
              {t("summary.eyebrow")}
            </span>
            <h2 className="font-heading mt-1 text-2xl font-extrabold text-white">
              {t("summary.title")}
            </h2>

            <dl className="mt-5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#a8d4d5]">{t("summary.vehicle")}</dt>
                <dd className="font-bold text-white">
                  {preview?.vehicleName ?? "—"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#a8d4d5]">{t("summary.route")}</dt>
                <dd className="inline-flex max-w-[200px] items-center gap-1 truncate font-bold text-white">
                  <span className="truncate">{selectedFromName}</span>
                  {tripType === 2 ? (
                    <ArrowLeftRight size={11} className="shrink-0 text-[#8ED5D6]" />
                  ) : (
                    <ArrowRight size={11} className="shrink-0 text-[#8ED5D6]" />
                  )}
                  <span className="truncate">{selectedToName}</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#a8d4d5]">{t("summary.tripType")}</dt>
                <dd className="font-bold text-white">
                  {tripType === 2 ? t("step1.roundTrip") : t("step1.oneWay")}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#a8d4d5]">{t("summary.pickup")}</dt>
                <dd className="font-bold text-white">{formattedPickup}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#a8d4d5]">{t("summary.travelers")}</dt>
                <dd className="font-bold text-white">
                  {t("summary.travelersValue", {
                    adults,
                    children,
                    luggage: luggageCount,
                  })}
                </dd>
              </div>
            </dl>

            {pricing ? (
              <>
                <div className="my-5 h-px bg-white/15" />

                <dl className="space-y-2 text-xs">
                  {pricing.outboundPrice > 0 ? (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#a8d4d5]">{t("summary.outboundPrice")}</dt>
                      <dd className="font-bold text-white">
                        {formatPrice(pricing.outboundPrice, pricing.currency)}
                      </dd>
                    </div>
                  ) : null}

                  {tripType === 2 && pricing.returnPrice > 0 ? (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#a8d4d5]">{t("summary.returnPrice")}</dt>
                      <dd className="font-bold text-white">
                        {formatPrice(pricing.returnPrice, pricing.currency)}
                      </dd>
                    </div>
                  ) : null}

                  {tripType === 2 && pricing.discountAmount > 0 ? (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#a8d4d5]">
                        {t("summary.discount", {
                          percent: pricing.discountPercentage,
                        })}
                      </dt>
                      <dd className="font-bold text-[#8ED5D6]">
                        -{formatPrice(pricing.discountAmount, pricing.currency)}
                      </dd>
                    </div>
                  ) : null}

                  {tripType === 2 &&
                    additionalHours > 0 &&
                    pricing.additionalHoursCost > 0 ? (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#a8d4d5]">
                        {t("summary.waitingTime", { hours: additionalHours })}
                      </dt>
                      <dd className="font-bold text-white">
                        +{formatPrice(pricing.additionalHoursCost, pricing.currency)}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </>
            ) : null}

            <div className="my-5 h-px bg-white/15" />

            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-white">
                  {t("summary.total")}
                </p>
                <p className="text-[11px] text-[#a8d4d5]">
                  {t("summary.taxesNote")}
                </p>
              </div>
              <p className="font-heading text-3xl font-extrabold text-[#F2B632]">
                {pricing
                  ? formatPrice(pricing.finalPrice, pricing.currency)
                  : "—"}
              </p>
            </div>

            {formError ? (
              <p className="mt-4 rounded-xl bg-red-500/20 px-3 py-2 text-xs font-medium text-red-100">
                {formError}
              </p>
            ) : null}

            {hasRoute ? (
              <button
                type="submit"
                disabled={createBookingMutation.isPending}
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F2B632] px-6 text-sm font-extrabold text-[#075664] transition hover:bg-[#e5a922] disabled:opacity-60"
              >
                {createBookingMutation.isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>{t("summary.submitting")}</span>
                  </>
                ) : (
                  <>
                    <span>{t("summary.submit")}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="mt-5 inline-flex h-12 w-full cursor-not-allowed items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 text-sm font-bold text-white/60"
              >
                <span>{t("summary.selectRouteCta")}</span>
              </button>
            )}

            <p className="mt-3 text-center text-[11px] text-[#a8d4d5]">
              {t("summary.footerNote")}
            </p>
          </aside>
        </form>
      </main>
    </div>
  );
}
