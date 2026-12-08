import { useEffect, useState } from "react";

export type ClinicNow = { day: number; minutes: number };

function read(): ClinicNow {
  try {
    const parts = new Intl.DateTimeFormat("en-US", { weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Sao_Paulo" }).formatToParts(new Date());
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const minutes = Number(get("hour")) * 60 + Number(get("minute"));
    if (day >= 0 && Number.isFinite(minutes)) return { day, minutes };
  } catch {
    /* navegador sem Intl com fuso: cai no relógio local */
  }
  const d = new Date();
  return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
}

/*
 * Dia da semana (0 = domingo) e minutos desde a meia-noite, no horário de Brasília.
 * Só é calculado no navegador, depois de montar: o HTML pré-renderizado sai sem "hoje" (não depende do dia do build).
 */
export function useClinicNow(): ClinicNow | null {
  const [now, setNow] = useState<ClinicNow | null>(null);
  useEffect(() => {
    setNow(read());
    const timer = window.setInterval(() => setNow(read()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}
