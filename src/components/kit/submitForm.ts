import { createElement, useEffect, useRef, useState, type FormEvent } from "react";

export type FormStatus = "idle" | "sending" | "sent" | "error";
export type SubmitResult = { ok: true } | { ok: false; error: string };

const API_URL = String(import.meta.env.VITE_API_URL ?? "").trim().replace(/\/+$/, "");
const PROJECT_ID = String(import.meta.env.VITE_PROJECT_ID ?? "").trim();
const LOADED_AT = Date.now();
const STUDIO_EMAIL = "kyzyne.studio@gmail.com";

export const formEndpoint = () => (API_URL && PROJECT_ID ? `${API_URL}/forms/${PROJECT_ID}` : "");

export const okOrThrow = (res: Response) => {
  if (!res.ok) throw new Error(`Form not sent (${res.status})`);
  return res;
};

const formOf = (target: Element | null) => (target instanceof HTMLFormElement ? target : (target?.closest("form") ?? null));

const fieldsOf = (form: HTMLFormElement) => {
  const fields: Record<string, string> = {};
  new FormData(form).forEach((value, key) => {
    if (typeof value !== "string") return;
    fields[key] = key in fields ? `${fields[key]}, ${value}` : value;
  });
  return fields;
};

export async function submitForm(source: Element | Record<string, string>, startedAt = LOADED_AT): Promise<SubmitResult> {
  const endpoint = formEndpoint();
  if (!endpoint) return { ok: false, error: `This form is not connected yet. Please contact ${STUDIO_EMAIL} directly.` };
  const form = source instanceof Element ? formOf(source) : null;
  const fields = source instanceof Element ? (form ? fieldsOf(form) : null) : source;
  if (!fields) return { ok: false, error: `This form could not be read. Please contact ${STUDIO_EMAIL} directly.` };

  const visitorEmail = fields.email || fields.Email || "";

  const payload = {
    fields,
    to: STUDIO_EMAIL,
    _to: STUDIO_EMAIL,
    recipient: STUDIO_EMAIL,
    replyTo: visitorEmail,
    _replyto: visitorEmail,
    email: visitorEmail,
    _t: Date.now() - startedAt,
    page: window.location.pathname,
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const body = (await res.json().catch(() => null)) as Record<string, unknown> | null;

    if (!res.ok) {
      const errorMsg =
        typeof body?.message === "string"
          ? body.message
          : typeof body?.error === "string"
            ? body.error
            : `Submission failed (${res.status}). Please try again or contact ${STUDIO_EMAIL} directly.`;
      return { ok: false, error: errorMsg };
    }

    // Verify confirmed server-side acceptance of the inquiry (not just generic HTTP 200)
    const isAccepted =
      body !== null &&
      (body.ok === true ||
        body.success === true ||
        body.status === "success" ||
        body.status === "ok" ||
        body.accepted === true ||
        (body.ok !== false && body.success !== false && !body.error && !body.spam && body.status !== "error"));

    if (isAccepted) {
      return { ok: true };
    }

    const errorMsg =
      typeof body?.message === "string"
        ? body.message
        : typeof body?.error === "string"
          ? body.error
          : `Submission could not be confirmed by the server. Please try again or email ${STUDIO_EMAIL} directly.`;
    return { ok: false, error: errorMsg };
  } catch {
    return { ok: false, error: `Your message could not be sent. Please check your connection or email ${STUDIO_EMAIL} directly.` };
  }
}

export async function sendForm(target: EventTarget | null): Promise<boolean> {
  const form = formOf(target instanceof Element ? target : null);
  if (!form) return false;
  const buttons = [...form.querySelectorAll<HTMLButtonElement | HTMLInputElement>("button[type=submit], button:not([type]), input[type=submit]")];
  buttons.forEach((b) => (b.disabled = true));
  form.setAttribute("aria-busy", "true");
  const result = await submitForm(form);
  form.removeAttribute("aria-busy");
  buttons.forEach((b) => (b.disabled = false));
  if (result.ok) return true;
  const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>("input:not([type=hidden]):not([name=_hp]), textarea");
  if (field) {
    field.setCustomValidity(result.error);
    field.reportValidity();
    field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
  }
  return false;
}

export function useSiteForm<T = Record<string, string>>(onSent?: (fields: T) => void) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const startedAt = useRef(LOADED_AT);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = fieldsOf(form);
    setStatus("sending");
    setError("");
    void submitForm(fields, startedAt.current).then((result) => {
      if (result.ok) {
        setStatus("sent");
        onSent?.(fields as T);
        return;
      }
      setStatus("error");
      setError(result.error);
    });
  };

  const honeypot = createElement("input", {
    type: "text",
    name: "_hp",
    id: "_hp_honeypot",
    tabIndex: -1,
    autoComplete: "off",
    "aria-hidden": true,
    defaultValue: "",
    "data-1p-ignore": "true",
    "data-lpignore": "true",
    "data-form-type": "other",
    style: { position: "absolute", left: "-9999px", top: "-9999px", width: 1, height: 1, opacity: 0, pointerEvents: "none" },
  });

  return { status, error, onSubmit, honeypot, sending: status === "sending", sent: status === "sent", failed: status === "error" };
}
