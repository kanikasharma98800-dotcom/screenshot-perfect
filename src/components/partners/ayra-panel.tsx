import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Pill } from "@/components/sv/kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isKind, type Area } from "@/lib/partners/areas";
import { askAyra } from "@/lib/partners/ayra.functions";
import { APPROVALS, isWaiting, kindName, mine, stagePill, type Role } from "@/lib/partners/examples";

import { AyraFigure, mouthFor, type Mood } from "./ayra-figure";

/** What she says when no answer could be fetched. */
const SORRY = "I could not reach my records just now. Please ask me again.";

/**
 * AYRA beside every dashboard: the requests of the open dashboard and where each one is
 * on its way to her, to the Boss and back.
 */
export function AyraPanel({ role, area, close }: { role: Role; area: Area; close?: () => void }) {
  const [text, setText] = useState("");
  const [mood, setMood] = useState<Mood>("idle");
  const [said, setSaid] = useState(0);

  const [reply, setReply] = useState("");
  const [asked, setAsked] = useState("");

  // A quick answer still gets a moment of thought first, as a person would give it.
  const since = useRef(0);
  const wait = useRef(0);
  const say = (line: string) => {
    window.clearTimeout(wait.current);
    wait.current = window.setTimeout(
      () => {
        setReply(line);
        setSaid(0);
        setMood("talking");
      },
      Math.max(0, 1400 - (performance.now() - since.current)),
    );
  };
  useEffect(() => () => window.clearTimeout(wait.current), []);
  // She looks up and thinks while the answer is fetched, then says it letter by letter with her lips in step.
  const ask = useServerFn(askAyra);
  const answer = useMutation({
    mutationFn: (question: string) => ask({ data: { question, role, open: area.name } }),
    onSuccess: (r, question) => {
      if (r.answer === null) setText((now) => now || question);
      say(r.answer ?? r.error);
    },
    onError: (_err, question) => {
      setText((now) => now || question);
      say(SORRY);
    },
  });
  useEffect(() => {
    if (mood !== "talking") return undefined;
    const t = window.setInterval(() => setSaid((n) => n + 1), 42);
    return () => window.clearInterval(t);
  }, [mood]);
  useEffect(() => {
    if (mood === "talking" && said >= reply.length) setMood("idle");
  }, [mood, said, reply]);
  // An answer belongs to the role that asked; it is cleared when someone else signs in.
  useEffect(() => {
    window.clearTimeout(wait.current);
    setReply("");
    setAsked("");
    setMood("idle");
  }, [role]);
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
      <AyraFigure mood={mood} mouth={mood === "talking" ? mouthFor(reply[said - 1]) : "rest"} />
      {(mood === "thinking" || reply) && (
        <div className="well mx-3 mt-3 max-h-[38%] shrink-0 overflow-y-auto rounded-xl px-3 py-2.5 text-sm leading-snug">
          {asked && <p className="mb-1.5 break-words text-offwhite/65">You asked: {asked}</p>}
          <p aria-live="polite" className="break-words">
            {mood === "thinking" ? (
              <span className="text-offwhite/65">AYRA is thinking…</span>
            ) : mood === "talking" ? (
              reply.slice(0, said)
            ) : (
              reply
            )}
          </p>
        </div>
      )}
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4">
        <Queue title="On their way" empty="Nothing is waiting." rows={waiting} />
        <Queue title="Returned to the dashboard" empty="No decisions yet." rows={returned} />
      </div>
      <form
        className="flex gap-2 border-t border-offwhite/12 p-3"
        onSubmit={(e) => {
          e.preventDefault();
          const question = text.trim().slice(0, 600);
          if (!question || mood === "thinking") return;
          setText("");
          setAsked(question);
          setReply("");
          setMood("thinking");
          since.current = performance.now();
          answer.mutate(question);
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
        <Button type="submit" size="icon" className="size-11 rounded-xl" aria-label="Send to AYRA" disabled={mood === "thinking"}>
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
