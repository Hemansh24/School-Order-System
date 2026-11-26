"use client";

import { useEffect, useState } from "react";
import type { CommissionIncumbentOption } from "@/lib/services/commission-incumbents";

export function CommissionIncumbentSearch({ query, onSelect }: {
  query: string; onSelect: (option: CommissionIncumbentOption) => void;
}) {
  const q = query.trim();
  const [result, setResult] = useState<{ query: string; options: CommissionIncumbentOption[]; error?: string }>();
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (q.length < 2) return;
    const controller = new AbortController();
    let active = true;
    setResult(undefined);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/commission-incumbents?q=${encodeURIComponent(q)}`, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Search failed");
        const data = await response.json();
        if (active) setResult({ query: q, options: data.options });
      } catch {
        if (active) setResult({ query: q, options: [], error: "Unable to search incumbents." });
      }
    }, 250);
    return () => { active = false; controller.abort(); clearTimeout(timer); };
  }, [q, retry]);

  if (q.length < 2) return <p className="px-3 py-2 text-xs text-muted">Enter at least two characters to search organisational and Christian incumbents.</p>;
  if (!result || result.query !== q) return <p role="status" className="px-3 py-2 text-sm text-muted">Searching incumbents…</p>;
  if (result.error) return <p role="alert" className="px-3 py-2 text-sm">{result.error} <button type="button" onClick={() => setRetry(value => value + 1)}>Retry</button></p>;
  return <>{(["organisation_incumbent", "christian_incumbent"] as const).map(type => {
    const options = result.options.filter(option => option.type === type);
    return <div key={type} className="border-t border-line">
      <p className="px-3 py-2 text-xs font-semibold">{type === "organisation_incumbent" ? "Organisational incumbents" : "Christian incumbents"}</p>
      {options.map(option => <button key={option.recordId} type="button" className="block w-full px-3 py-2 text-left text-sm hover:bg-canvas focus:bg-canvas" onClick={() => onSelect(option)}>
        <span className="font-semibold">{option.code}</span> · {option.name}
        <span className="block text-xs text-muted">{[option.organisationCode, option.designation, option.status, `Source row ${option.sourceSheetRow}`].filter(Boolean).join(" · ")}</span>
      </button>)}
      {!options.length ? <p className="px-3 py-2 text-sm text-muted">No matching incumbents.</p> : null}
      {options.length === 25 ? <p className="px-3 py-2 text-xs text-muted">Showing 25 matches. Refine your search for more specific results.</p> : null}
    </div>;
  })}</>;
}
