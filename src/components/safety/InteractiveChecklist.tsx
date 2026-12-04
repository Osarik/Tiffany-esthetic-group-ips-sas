"use client";

import { useEffect, useMemo, useState } from "react";
import { clinicData } from "@/data/clinic";

const STORAGE_KEY = "tiffany-checklist-cirugia-segura-v1";

export default function InteractiveChecklist({ items }: { items: string[] }) {
  const [checked, setChecked] = useState<boolean[]>(() =>
    items.map(() => false)
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length === items.length) {
            setChecked(parsed.map(Boolean));
          }
        }
      } catch {
        // Si el navegador bloquea localStorage, el checklist sigue funcionando
        // durante la sesión.
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [items.length]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Sin persistencia si localStorage no está disponible.
    }
  }, [checked, hydrated]);

  const completed = checked.filter(Boolean).length;
  const total = items.length;
  const percentage = Math.round((completed / total) * 100);

  const whatsappHref = useMemo(() => {
    const message = `Hola, completé ${completed} de ${total} puntos del checklist de seguridad para cirugía plástica. Quiero recibir orientación sobre mi caso y los siguientes pasos.`;
    return `https://wa.me/${clinicData.whatsapp}?text=${encodeURIComponent(message)}`;
  }, [completed, total]);

  const downloadChecklist = () => {
    const lines = [
      "CHECKLIST PARA VERIFICAR UNA CLÍNICA DE CIRUGÍA PLÁSTICA",
      "Tiffany Esthetic Group IPS - Guía para pacientes",
      "",
      ...items.map(
        (item, index) => `${checked[index] ? "[x]" : "[ ]"} ${item}`
      ),
      "",
      `Progreso: ${completed} de ${total} verificaciones.`,
      "",
      "Este checklist es educativo. Verifica siempre los datos en REPS y ReTHUS.",
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "checklist-clinica-segura.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="rounded-2xl border border-silver/20 bg-[#FBFBF9] p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#1B6E66]">
            Checklist interactivo
          </p>
          <p className="mt-1 font-heading text-xl font-bold text-text-dark">
            {completed === total
              ? "Checklist completo"
              : `${completed} de ${total} verificaciones`}
          </p>
        </div>
        <p
          className="font-body text-sm font-semibold text-[#1B6E66]"
          aria-live="polite"
        >
          {percentage}%
        </p>
      </div>

      <div
        className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#0F4A44]/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        aria-label="Progreso del checklist"
      >
        <div
          className="h-full rounded-full bg-[#2FA79C] transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {items.map((item, index) => (
          <li key={item}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-transparent p-2 font-body text-sm leading-relaxed text-text-main/85 transition-colors hover:border-[#2FA79C]/20 hover:bg-white">
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={(event) => {
                  const next = [...checked];
                  next[index] = event.target.checked;
                  setChecked(next);
                }}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0F4A44]"
              />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={downloadChecklist}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#0F4A44]/20 px-6 py-3 font-body text-sm font-semibold text-[#0F4A44] transition-colors hover:bg-[#0F4A44]/5"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Descargar checklist
        </button>
        <button
          type="button"
          onClick={() => setChecked(items.map(() => false))}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#0F4A44]/20 px-6 py-3 font-body text-sm font-semibold text-[#0F4A44] transition-colors hover:bg-[#0F4A44]/5"
        >
          Reiniciar
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0F4A44] px-6 py-3 font-body text-sm font-bold text-white no-underline transition-colors hover:bg-[#17675E]"
        >
          Enviar mi checklist por WhatsApp
        </a>
      </div>

      <p className="mt-3 font-body text-[11px] leading-relaxed text-text-main/75">
        Tu progreso se guarda en este navegador. El checklist no reemplaza la
        consulta ni la verificación directa en REPS y ReTHUS.
      </p>
    </div>
  );
}
