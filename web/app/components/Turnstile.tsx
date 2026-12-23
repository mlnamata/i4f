import { useEffect, useRef } from "react";
import { TURNSTILE_SITE_KEY } from "../lib/config";

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
}
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let script: Promise<TurnstileApi> | null = null;

/** Skript Cloudflare se načte, až když někdo začne vyplňovat formulář. */
function load(): Promise<TurnstileApi> {
  script ??= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    el.onload = () => resolve(window.turnstile!);
    el.onerror = () => {
      script = null;
      reject(new Error("Turnstile se nenačetl"));
    };
    document.head.append(el);
  });
  return script;
}

export function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id: string | undefined;
    let active = true;
    load().then(
      (api) => {
        if (!active || !box.current) return;
        id = api.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          language: "cs",
          appearance: "interaction-only",
          callback: onToken,
          "expired-callback": () => onToken(""),
          "error-callback": () => onToken(""),
        });
      },
      // Prázdný token uvolní odesílání, formulář pak vysvětlí, co se stalo.
      () => onToken(""),
    );
    return () => {
      active = false;
      if (id) window.turnstile?.remove(id);
    };
  }, [onToken]);
  return <div ref={box} />;
}
