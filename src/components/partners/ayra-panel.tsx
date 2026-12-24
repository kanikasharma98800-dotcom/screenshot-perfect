import { ArrowUp, X } from "lucide-react";
import { useState } from "react";

import portrait from "@/assets/ayra-portrait.webp.asset.json";
import { soon } from "@/components/sv/blocks";
import { Pill } from "@/components/sv/kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isKind, type Area } from "@/lib/partners/areas";
import { APPROVALS, isWaiting, kindName, mine, stagePill, type Role } from "@/lib/partners/examples";

/**
 * AYRA beside every dashboard: the requests of the open dashboard and where each one is
 * on its way to her, to the Boss and back.
 */
export function AyraPanel({ role, area, close }: { role: Role; area: Area; close?: () => void }) {
  const [text, setText] = useState("");
  const scope = isKind(area.id) ? area.id : undefined;
  const all = mine(APPROVALS, role).filter((a) => !scope || a.kind === scope);
  const waiting = all.filter(isWaiting);
  const returned = all.filter((a) => !isWaiting(a));
  const where = scope ? `${kindName(scope)} dashboard` : role === "office" ? "All six dashboards" : `${kindName(role)} dashboard`;

  return (
    <aside aria-label="AYRA" className="agent-panel flex h-full flex-col overflow-hidden">
      <div className="flex items-center gap-3 px-4 pt-3.5 pb-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-tight font-semibold">AYRA</h2>
          <p className="flex items-center gap-2 text-sm text-offwhite/70">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-mint" />
            <span className="truncate">Connected: {where}</span>
          </p>
        </div>
        {close && (
          <Button size="icon-sm" variant="ghost" aria-label="Hide AYRA" onClick={close}>
            <X />
          </Button>
        )}
      </div>
      <div className="ayra-frame avatar-zone relative mx-3 h-44 shrink-0 rounded-xl bg-navy-deep">
        <div className="ayra-figure">
          <img src={portrait.url} alt="AYRA" className="inset-0 size-full" />
        </div>
      </div>
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4">
        <Queue title="On their way" empty="Nothing is waiting." rows={waiting} />
        <Queue title="Returned to the dashboard" empty="No decisions yet." rows={returned} />
      </div>
      <form
        className="flex gap-2 border-t border-offwhite/12 p-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setText("");
          soon();
        }}
      >
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask AYRA about a request"
          aria-label="Ask AYRA about a request"
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-xl"
        />
        <Button type="submit" size="icon" className="size-11 rounded-xl" aria-label="Send to AYRA">
          <ArrowUp className="size-5!" />
        </Button>
      </form>
    </aside>
  );
}

function Queue({ title, empty, rows }: { title: string; empty: string; rows: typeof APPROVALS }) {
  return (
    <section>
      <h3 className="mb-2 flex items-center justify-between text-sm font-semibold text-offwhite/70">
        {title}
        <span>{rows.length}</span>
      </h3>
      {rows.length === 0 && <p className="text-sm text-offwhite/60">{empty}</p>}
      <ul className="space-y-2">
        {rows.map((a) => {
          const [pill, tone] = stagePill(a);
          return (
            <li key={a.title + a.partner} className="well rounded-xl px-3 py-2.5">
              <p className="leading-snug font-medium break-words">{a.title}</p>
              <p className="mt-0.5 text-sm text-offwhite/65">
                {kindName(a.kind)}: {a.partner}
              </p>
              <p className="mt-2 flex flex-wrap">
                <Pill tone={tone}>{pill}</Pill>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
