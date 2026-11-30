"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, ShieldCheck, Truck, X } from "lucide-react";
import { calculateTotal, formatINR } from "@/lib/pricing";
import { GALLERY_VIEWS, type GalleryView, type SaxnuProduct } from "@/lib/products";

interface ModelConfiguratorProps {
  product: SaxnuProduct;
  allProducts: SaxnuProduct[];
}

export function ModelConfigurator({
  product,
  allProducts,
}: ModelConfiguratorProps) {
  const modalTitleId = useId();
  const fullNameId = useId();
  const emailId = useId();
  const emailErrorId = useId();
  const nameErrorId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [activeView, setActiveView] = useState<GalleryView["id"]>("front");
  const [colorId, setColorId] = useState(product.colors[0]?.id ?? "");
  const [memoryId, setMemoryId] = useState(product.memory[0]?.id ?? "");
  const [storageId, setStorageId] = useState(product.storage[0]?.id ?? "");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
  }>({});
  const [reservationCode, setReservationCode] = useState<string | null>(null);

  const selectedView = useMemo(
    () => GALLERY_VIEWS.find((v) => v.id === activeView) ?? GALLERY_VIEWS[0],
    [activeView],
  );

  const selectedColor = useMemo(
    () => product.colors.find((c) => c.id === colorId) ?? product.colors[0],
    [product.colors, colorId],
  );
  const selectedMemory = useMemo(
    () => product.memory.find((m) => m.id === memoryId) ?? product.memory[0],
    [product.memory, memoryId],
  );
  const selectedStorage = useMemo(
    () => product.storage.find((s) => s.id === storageId) ?? product.storage[0],
    [product.storage, storageId],
  );

  const totalPrice = useMemo(
    () =>
      calculateTotal(product, {
        colorId,
        memoryId,
        storageId,
      }),
    [product, colorId, memoryId, storageId],
  );

  const isCustomBuild =
    (selectedMemory?.delta ?? 0) > 0 || (selectedStorage?.delta ?? 0) > 0;
  const activeDelivery = isCustomBuild
    ? product.customDeliveryEstimate
    : product.deliveryEstimate;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native closedby support
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close("dismiss");
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  const openConfirmationModal = () => {
    setFormErrors({});
    setReservationCode(null);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close("cancel");
  };

  const handleConfirmOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: { name?: string; email?: string } = {};

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      errors.name = "Enter a recipient name of at least 2 characters.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Enter a valid email address for dispatch updates.";
    }

    if (errors.name || errors.email) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    const suffix = String(
      1000 + ((totalPrice + trimmedEmail.length * 97) % 8999),
    );
    setReservationCode(`SXN-${product.slug.toUpperCase()}-${suffix}`);
  };

  const shortModelName = product.name.replace("SAXNU ", "").toUpperCase();

  return (
    <div className="saxnu-frame relative z-20 pb-24 pt-28 md:pt-32">
      {/* Top Return & Model Switcher Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <Link
          href="/#lineup"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-secondary transition-colors duration-300 hover:border-white/25 hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Lineup</span>
        </Link>

        <nav aria-label="Model Switcher" className="flex flex-wrap gap-1.5">
          {allProducts.map((item) => {
            const isCurrent = item.slug === product.slug;
            return (
              <Link
                key={item.slug}
                href={`/models/${item.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`type-label inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] transition-colors duration-300 ${
                  isCurrent
                    ? "border-crimson/55 bg-white/[0.08] text-primary"
                    : "border-white/10 bg-white/[0.02] text-secondary hover:border-white/25 hover:text-primary"
                }`}
              >
                {isCurrent ? (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-crimson"
                    aria-hidden="true"
                  />
                ) : null}
                <span>{item.name.replace("SAXNU ", "")}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main 12-Column Configurator Grid */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Column: Sticky Hardware Showcase */}
        <div className="lg:sticky lg:top-28 lg:col-span-7">
          <div className="glass-telemetry-card top-edge-specular relative overflow-hidden rounded-2xl p-5 sm:p-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-crimson" aria-hidden="true">
                  +
                </span>
                <span className="type-label text-[11px] text-secondary">
                  VIEW // {selectedView.label.toUpperCase()}
                </span>
              </div>
              <span className="type-label text-[11px] text-primary/75">
                {product.telemetry.chassis}
              </span>
            </div>

            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl">
              <div
                aria-hidden="true"
                className="glow-crimson-radial pointer-events-none absolute inset-0 opacity-85"
              />
              {GALLERY_VIEWS.map((view) => {
                const isActive = view.id === activeView;
                return (
                  <Image
                    key={view.id}
                    src={view.src}
                    alt={`${product.name} ${view.altSuffix}`}
                    width={2752}
                    height={1536}
                    priority
                    aria-hidden={!isActive}
                    sizes="(min-width: 1024px) 55vw, 94vw"
                    className={`mask-radial-obsidian absolute inset-0 z-10 h-full w-full select-none object-contain mix-blend-lighten transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  />
                );
              })}
            </div>

            {/* Angle Toggle Controls */}
            <div
              className="mt-5 grid grid-cols-3 gap-2 sm:gap-2.5"
              role="group"
              aria-label="Hardware camera angles"
            >
              {GALLERY_VIEWS.map((view) => {
                const isSelected = activeView === view.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveView(view.id)}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-medium transition-colors duration-300 sm:gap-2 sm:px-3 sm:text-xs ${
                      isSelected
                        ? "border-crimson/55 bg-white/[0.08] text-primary"
                        : "border-white/10 bg-white/[0.02] text-secondary hover:border-white/25 hover:text-primary"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        isSelected ? "bg-crimson" : "bg-white/20"
                      }`}
                    />
                    <span className="truncate">{view.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hardware Spec Telemetry Matrix */}
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/[0.08] bg-surface/70 p-3.5">
              <dt className="type-label text-[10px] text-secondary">
                PROCESSOR
              </dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-primary">
                {product.specs.processor}
              </dd>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-surface/70 p-3.5">
              <dt className="type-label text-[10px] text-secondary">DISPLAY</dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-primary">
                {product.specs.display}
              </dd>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-surface/70 p-3.5">
              <dt className="type-label text-[10px] text-secondary">
                BANDWIDTH
              </dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-primary">
                {product.telemetry.memoryBandwidth}
              </dd>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-surface/70 p-3.5">
              <dt className="type-label text-[10px] text-secondary">THERMAL</dt>
              <dd className="mt-1.5 font-mono text-xs font-medium text-primary">
                {product.telemetry.thermals}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Configuration Controls */}
        <div id="configurator-panel" className="scroll-mt-28 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="type-label text-[11px] text-secondary">
              CONFIGURE // {product.tag}
            </span>
            {product.flagship ? (
              <span className="type-label inline-flex items-center gap-1.5 rounded-full border border-crimson/40 bg-crimson/[0.12] px-3 py-1 text-[10px] text-primary">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-crimson"
                  aria-hidden="true"
                />
                FLAGSHIP
              </span>
            ) : null}
          </div>

          <h1 className="wordmark mt-3 text-3xl leading-tight tracking-[0.06em] text-primary sm:text-4xl">
            SAXNU {shortModelName}
          </h1>
          <p className="body-copy mt-3 text-[15px] leading-relaxed text-secondary">
            {product.subtitle}
          </p>

          {/* Anodized Finish Selector */}
          <fieldset className="mt-8">
            <legend className="type-label mb-3 text-[11px] text-secondary">
              01 / ANODIZED FINISH
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.colors.map((option) => {
                const checked = colorId === option.id;
                return (
                  <label
                    key={option.id}
                    className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                      checked
                        ? "border-crimson/60 bg-white/[0.08] text-primary"
                        : "border-white/10 bg-surface/70 text-secondary hover:border-white/25 hover:text-primary"
                    }`}
                  >
                    <input
                      type="radio"
                      name="saxnu-finish"
                      value={option.id}
                      checked={checked}
                      onChange={() => setColorId(option.id)}
                      className="sr-only"
                    />
                    <span className="flex items-center gap-2.5 text-sm font-medium">
                      <span
                        aria-hidden="true"
                        className={`h-3 w-3 rounded-full border border-white/25 ${
                          option.id === "graphite"
                            ? "bg-[#191920]"
                            : "bg-[#B8BBC2]"
                        }`}
                      />
                      <span>{option.label}</span>
                    </span>
                    <span className="type-label text-[10px] text-secondary">
                      INCLUDED
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Unified RAM Selector (16GB / 32GB / 64GB) */}
          <fieldset className="mt-7">
            <legend className="type-label mb-3 text-[11px] text-secondary">
              02 / UNIFIED MEMORY (RAM)
            </legend>
            <div className="space-y-2.5">
              {product.memory.map((option) => {
                const checked = memoryId === option.id;
                return (
                  <label
                    key={option.id}
                    className={`flex min-h-[52px] cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                      checked
                        ? "border-crimson/60 bg-white/[0.08] text-primary"
                        : "border-white/10 bg-surface/70 text-secondary hover:border-white/25 hover:text-primary"
                    }`}
                  >
                    <input
                      type="radio"
                      name="saxnu-memory"
                      value={option.id}
                      checked={checked}
                      onChange={() => setMemoryId(option.id)}
                      className="sr-only"
                    />
                    <span className="flex items-center gap-3 text-sm font-semibold">
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                          checked
                            ? "border-crimson bg-crimson text-primary"
                            : "border-white/25"
                        }`}
                      >
                        {checked ? <Check className="h-2.5 w-2.5" /> : null}
                      </span>
                      <span>{option.label}</span>
                    </span>
                    <span className="type-label text-[11px] text-primary/85">
                      {option.delta === 0
                        ? "INCLUDED"
                        : `+ ${formatINR(option.delta)}`}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* NVMe Storage Selector (512GB / 1TB / 2TB) */}
          <fieldset className="mt-7">
            <legend className="type-label mb-3 text-[11px] text-secondary">
              03 / SOLID-STATE STORAGE
            </legend>
            <div className="space-y-2.5">
              {product.storage.map((option) => {
                const checked = storageId === option.id;
                return (
                  <label
                    key={option.id}
                    className={`flex min-h-[52px] cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                      checked
                        ? "border-crimson/60 bg-white/[0.08] text-primary"
                        : "border-white/10 bg-surface/70 text-secondary hover:border-white/25 hover:text-primary"
                    }`}
                  >
                    <input
                      type="radio"
                      name="saxnu-storage"
                      value={option.id}
                      checked={checked}
                      onChange={() => setStorageId(option.id)}
                      className="sr-only"
                    />
                    <span className="flex items-center gap-3 text-sm font-semibold">
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                          checked
                            ? "border-crimson bg-crimson text-primary"
                            : "border-white/25"
                        }`}
                      >
                        {checked ? <Check className="h-2.5 w-2.5" /> : null}
                      </span>
                      <span>{option.label}</span>
                    </span>
                    <span className="type-label text-[11px] text-primary/85">
                      {option.delta === 0
                        ? "INCLUDED"
                        : `+ ${formatINR(option.delta)}`}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Live Price Summary & CTA Box */}
          <div className="glass-telemetry-card top-edge-specular mt-8 rounded-2xl p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <span className="type-label block text-[10px] text-secondary">
                  CONFIGURED TOTAL (INCL. GST)
                </span>
                <p
                  data-testid="live-total-price"
                  className="type-metric mt-1.5 text-3xl text-primary sm:text-4xl"
                >
                  {formatINR(totalPrice)}
                </p>
              </div>
              <span className="type-label rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] text-primary/85">
                {selectedMemory?.label.split(" ")[0]} ·{" "}
                {selectedStorage?.label.split(" ")[0]}
              </span>
            </div>

            <div className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-secondary">
              <p className="flex items-center gap-2 text-primary/90">
                <Truck className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>{activeDelivery}</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-secondary"
                  aria-hidden="true"
                />
                <span>
                  3-year hardware warranty · 14-day risk-free trial ·{" "}
                  {product.telemetry.ports}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={openConfirmationModal}
              className="cta-sheen mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-crimson/55 bg-primary px-6 py-3 text-sm font-semibold tracking-tight text-obsidian transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:shadow-[0_0_28px_rgba(255,30,39,0.35)] active:scale-[0.98]"
            >
              <span>Reserve / Proceed to Order</span>
            </button>
          </div>
        </div>
      </div>

      {/* Native Top-Layer Confirmation Modal (<dialog>) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={modalTitleId}
        className="saxnu-dialog w-[min(100%-2rem,34rem)] rounded-2xl p-6 sm:p-8"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="type-label text-[11px] text-crimson">
              01 / BUILD RESERVATION
            </span>
            <h1
              id={modalTitleId}
              className="mt-2 font-display text-2xl font-bold tracking-tight text-primary"
            >
              {reservationCode
                ? "Reservation locked."
                : `Reserve ${product.name}`}
            </h1>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close reservation dialog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-secondary transition-colors duration-300 hover:border-white/25 hover:text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Selected Build Breakdown */}
        <dl className="mt-5 space-y-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-xs">
          <div className="flex items-center justify-between gap-4">
            <dt className="type-label text-[10px] text-secondary">MACHINE</dt>
            <dd className="font-medium text-primary">{product.name}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="type-label text-[10px] text-secondary">FINISH</dt>
            <dd className="text-primary">{selectedColor?.label}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="type-label text-[10px] text-secondary">MEMORY</dt>
            <dd className="text-primary">{selectedMemory?.label}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="type-label text-[10px] text-secondary">STORAGE</dt>
            <dd className="text-primary">{selectedStorage?.label}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="type-label text-[10px] text-secondary">DISPATCH</dt>
            <dd className="text-primary">{activeDelivery}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-2.5">
            <dt className="type-label text-[10px] text-secondary">TOTAL</dt>
            <dd className="type-metric text-lg text-primary">
              {formatINR(totalPrice)}
            </dd>
          </div>
        </dl>

        {reservationCode ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-crimson/40 bg-crimson/[0.08] p-4">
              <p className="type-label text-[11px] text-primary">
                ALLOCATION CODE: {reservationCode}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                Build specification queued for{" "}
                <span className="text-primary">{fullName.trim()}</span>.
                Dispatch instructions sent to{" "}
                <span className="text-primary">{email.trim()}</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              autoFocus
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-obsidian transition-colors duration-300 hover:bg-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirmOrder} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor={fullNameId}
                className="type-label mb-1.5 block text-[11px] text-secondary"
              >
                Full Name
              </label>
              <input
                id={fullNameId}
                type="text"
                name="name"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-invalid={Boolean(formErrors.name)}
                aria-describedby={formErrors.name ? nameErrorId : undefined}
                placeholder="Aarav Mehta"
                className="min-h-[44px] w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/50 focus-visible:border-primary"
              />
              {formErrors.name ? (
                <p id={nameErrorId} className="mt-1.5 text-xs text-crimson">
                  {formErrors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor={emailId}
                className="type-label mb-1.5 block text-[11px] text-secondary"
              >
                Work or Personal Email
              </label>
              <input
                id={emailId}
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(formErrors.email)}
                aria-describedby={formErrors.email ? emailErrorId : undefined}
                placeholder="name@domain.com"
                className="min-h-[44px] w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/50 focus-visible:border-primary"
              />
              {formErrors.email ? (
                <p id={emailErrorId} className="mt-1.5 text-xs text-crimson">
                  {formErrors.email}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-secondary transition-colors duration-300 hover:border-white/30 hover:text-primary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cta-sheen inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-obsidian transition-colors duration-300 hover:bg-white"
              >
                Confirm Reservation
              </button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
}
