"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";

type Role = "broker" | "client";

type FormValues = {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  role: Role | "";
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: FormValues = {
  name: "",
  email: "",
  countryCode: "+91",
  phone: "",
  role: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COUNTRY_CODE_RE = /^\+[0-9]{1,4}$/;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const countryCode = values.countryCode.trim();
  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 120) errors.name = "That name is too long.";

  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  else if (email.length > 254) errors.email = "That email is too long.";

  if (!COUNTRY_CODE_RE.test(countryCode)) {
    errors.countryCode = "Use a valid code (e.g. +91).";
  }

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  } else if (phone.length > 20) {
    errors.phone = "That phone number is too long.";
  }

  if (!values.role) errors.role = "Please select an option.";

  return errors;
}

export function ViewingForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    let next = value;
    if (key === "countryCode" && typeof value === "string") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      next = `+${digits}` as FormValues[K];
    }
    if (key === "phone" && typeof value === "string") {
      const cleaned = value.replace(/[^\d\s-]/g, "");
      let digitCount = 0;
      next = cleaned.replace(/\d/g, (digit) => (digitCount++ < 15 ? digit : "")) as FormValues[K];
    }
    setValues((prev) => ({ ...prev, [key]: next }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const focusFirstError = (fieldErrors: FieldErrors) => {
    const order: (keyof FormValues)[] = ["name", "phone", "countryCode", "email", "role"];
    const first = order.find((key) => fieldErrors[key]);
    if (!first) return;
    const id = first === "countryCode" ? "viewing-country-code" : `viewing-${first}`;
    document.getElementById(id)?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    setServerError(null);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    if (honeypotRef.current?.value) {
      setStatus("success");
      return;
    }

    if (Date.now() - mountedAt.current < 2500) {
      setStatus("success");
      return;
    }

    try {
      const last = Number(window.localStorage.getItem("cdv_viewing_at") ?? 0);
      if (Date.now() - last < 60_000) {
        setStatus("success");
        return;
      }
    } catch {
      // Ignore storage access failures (private mode, etc.).
    }

    setStatus("submitting");

    try {
      const countryCode = values.countryCode.trim();
      const phone = values.phone.trim().replace(/\s+/g, "");
      const { error } = await getSupabaseClient()
        .from("viewing_requests")
        .insert({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: `${countryCode}${phone}`,
          role: values.role,
          user_agent: navigator.userAgent.slice(0, 400),
        });

      if (error) throw error;

      try {
        window.localStorage.setItem("cdv_viewing_at", String(Date.now()));
      } catch {
        // Ignore storage access failures.
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setServerError("Something went wrong. Please try again in a moment.");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-y border-cream/20 py-10"
      >
        <p className="archival text-cream/60">Request received</p>
        <p className="mt-4 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.05]">
          Thank you — we&rsquo;ll be in touch shortly.
        </p>
        <p className="mt-3 max-w-[26rem] leading-relaxed text-cream/75">
          Our team will reach out to arrange your private viewing of Casa de Vidro.
        </p>
      </div>
    );
  }

  const fieldClass = (invalid: boolean) =>
    [
      "w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-cream outline-none transition-colors placeholder:text-cream/40",
      invalid ? "border-sun" : "border-cream/30 focus:border-cream",
    ].join(" ");

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-[34rem]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="viewing-company">Company</label>
        <input
          ref={honeypotRef}
          id="viewing-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="viewing-name" className="archival mb-1 block text-cream/70">
            Name
          </label>
          <input
            id="viewing-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            placeholder="Your name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "viewing-name-error" : undefined}
            className={fieldClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="viewing-name-error" className="mt-2 text-sm text-sun">
              {errors.name}
            </p>
          )}
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="viewing-phone" className="archival mb-1 block text-cream/70">
            Phone
          </label>
          <div className="flex items-end gap-3">
            <div className="w-[4.5rem] shrink-0">
              <label htmlFor="viewing-country-code" className="sr-only">
                Country code
              </label>
              <input
                id="viewing-country-code"
                name="countryCode"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-country-code"
                maxLength={5}
                placeholder="+91"
                value={values.countryCode}
                onChange={(e) => update("countryCode", e.target.value)}
                aria-invalid={Boolean(errors.countryCode)}
                aria-describedby={errors.countryCode ? "viewing-country-code-error" : undefined}
                className={fieldClass(Boolean(errors.countryCode))}
              />
            </div>
            <div className="min-w-0 flex-1">
              <input
                id="viewing-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                maxLength={20}
                placeholder="98100 35255"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "viewing-phone-error" : undefined}
                className={fieldClass(Boolean(errors.phone))}
              />
            </div>
          </div>
          {errors.countryCode && (
            <p id="viewing-country-code-error" className="mt-2 text-sm text-sun">
              {errors.countryCode}
            </p>
          )}
          {errors.phone && (
            <p id="viewing-phone-error" className="mt-2 text-sm text-sun">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="viewing-email" className="archival mb-1 block text-cream/70">
            Email
          </label>
          <input
            id="viewing-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "viewing-email-error" : undefined}
            className={fieldClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="viewing-email-error" className="mt-2 text-sm text-sun">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="viewing-role" className="archival mb-1 block text-cream/70">
            I am inquiring as a
          </label>
          <div className="relative">
            <select
              id="viewing-role"
              name="role"
              value={values.role}
              onChange={(e) => update("role", e.target.value as Role | "")}
              aria-invalid={Boolean(errors.role)}
              aria-describedby={errors.role ? "viewing-role-error" : undefined}
              className={`${fieldClass(Boolean(errors.role))} appearance-none pr-8 ${
                values.role ? "text-cream" : "text-cream/40"
              }`}
            >
              <option value="" disabled>
                Select one
              </option>
              <option value="broker">Channel Partner</option>
              <option value="client">Client</option>
            </select>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          {errors.role && (
            <p id="viewing-role-error" className="mt-2 text-sm text-sun">
              {errors.role}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="archival inline-flex min-h-12 w-fit items-center justify-center gap-2 bg-sand px-6 text-terracotta-deep transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Request a viewing"}
        </button>

        {serverError && (
          <p role="alert" className="text-sm text-sun">
            {serverError}
          </p>
        )}
      </div>
    </form>
  );
}
