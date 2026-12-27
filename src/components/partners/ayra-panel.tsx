import { ArrowUp, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Pill } from "@/components/sv/kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isKind, type Area } from "@/lib/partners/areas";
import { APPROVALS, isWaiting, kindName, mine, stagePill, type Role } from "@/lib/partners/examples";

import { AyraFigure, mouthFor, type Mood } from "./ayra-figure";

/** What she says until answers are connected. */
const REPLY = "Thank you, I have noted it. I can answer once I am connected. Until then I keep every request and its route here.";

/**
 * AYRA beside every dashboard: the requests of the open dashboard and where each one is
 * on its way to her, to the Boss and back.
 */
export function AyraPanel({ role, area, close }: { role: Role; area: Area; close?: () => void }) {
  const [text, setText] = useState("");
  const [mood, setMood] = useState<Mood>("idle");
  const [said, setSaid] = useState(0);

  // She looks up and thinks first, then says her answer letter by letter with her lips in step.
  useEffect(() => {
    if (mood === "thinking") {
      const t = window.setTimeout(() => {
        setSaid(0);
        setMood("talking");
      }, 1500);
      return () => window.clearTimeout(t);
    }
    if (mood === "talking") {
      const t = window.setInterval(() => setSaid((n) => n + 1), 58);
      return () => window.clearInterval(t);
    }
    return undefined;
  }, [mood]);
  useEffect(() => {
    if (mood === "talking" && said >= REPLY.length) setMood("idle");
  }, [mood, said]);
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
      <AyraFigure mood={mood} mouth={mood === "talking" ? mouthFor(REPLY[said - 1]) : "rest"} />
      {(mood !== "idle" || said > 0) && (
        <p aria-live="polite" className="well mx-3 mt-3 shrink-0 rounded-xl px-3 py-2.5 text-sm leading-snug">
          {mood === "thinking" ? <span className="text-offwhite/65">AYRA is thinking…</span> : REPLY.slice(0, said)}
        </p>
      )}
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
          setMood("thinking");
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
