import { getRouteApi } from "@tanstack/react-router";
import { Bell, Search, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Group, Panel, Separator } from "react-resizable-panels";

import portrait from "@/assets/ayra-portrait.webp.asset.json";
import badge from "@/assets/software-vala-badge.png.asset.json";
import wordmark from "@/assets/software-vala-wordmark.png.asset.json";
import { EventList } from "@/components/sv/blocks";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ROLES, areasFor, readRole, readView, type Area } from "@/lib/partners/areas";
import { EVENTS, eventRow, mine, type Role } from "@/lib/partners/examples";
import { cn } from "@/lib/utils";

import { AyraPanel } from "./ayra-panel";
import { View } from "./view";

const route = getRouteApi("/");

function useWide(px: number) {
  const [wide, setWide] = useState(() => window.innerWidth >= px);
  useEffect(() => {
    const m = window.matchMedia(`(min-width: ${px}px)`);
    const set = () => setWide(m.matches);
    set();
    m.addEventListener("change", set);
    return () => m.removeEventListener("change", set);
  }, [px]);
  return wide;
}

/** Who is signed in and what is open, both kept in the address so a page can be shared. */
function useNav() {
  const { v, as } = route.useSearch();
  const navigate = route.useNavigate();
  const role = readRole(as);
  return {
    role,
    areas: areasFor(role),
    ...readView(role, v),
    go: (view: string) => void navigate({ search: (prev) => ({ ...prev, v: view }) }),
    setRole: (r: Role) => void navigate({ search: r === "office" ? {} : { as: r } }),
  };
}

function Boot() {
  return (
    <div className="grid h-dvh place-items-center bg-background">
      <h1 className="sr-only">Partner Management</h1>
      <img src={badge.url} alt="Software Vala, The Name of Trust" className="size-40 animate-pulse" />
    </div>
  );
}

/** The whole Partner Management workspace: one shell for the head office and all six partner types. */
export function PartnerShell() {
  const [ready, setReady] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    setReady(true);
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--lx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--ly", `${e.clientY}px`);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearching((o) => !o);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!ready) return <Boot />;
  return (
    <TooltipProvider delayDuration={250}>
      <div className="relative isolate h-dvh overflow-hidden bg-linear-to-br from-navy to-background">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="lamp" />
        </div>
        <Layout search={() => setSearching(true)} />
        <SearchDialog open={searching} onOpenChange={setSearching} />
      </div>
    </TooltipProvider>
  );
}

function Layout({ search }: { search: () => void }) {
  const desktop = useWide(900);
  return desktop ? <Desktop search={search} /> : <Phone search={search} />;
}

function ExampleBar() {
  return (
    <div className="flex shrink-0 items-center justify-center gap-3 bg-iris px-4 py-1.5 text-center text-sm font-medium text-ink">
      <span>Design preview: every record you see is an example.</span>
    </div>
  );
}

function RoleSelect({ className }: { className?: string }) {
  const { role, setRole } = useNav();
  return (
    <Select value={role} onValueChange={(r) => setRole(readRole(r))}>
      <SelectTrigger aria-label="Signed in as" className={cn("h-10 shrink-0 rounded-xl", className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {ROLES.map((r) => (
          <SelectItem key={r.id} value={r.id}>
            {r.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function Notifications() {
  const { role, go } = useNav();
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const notes = mine(EVENTS, role).filter((e) => e.level !== "info");
  const fresh = seen ? 0 : notes.length;
  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setSeen(true);
      }}
    >
      <PopoverTrigger asChild>
        <Button
          size="icon"
          variant="secondary"
          className="relative shrink-0"
          aria-label={fresh ? `Notifications, ${fresh} new` : "Notifications"}
        >
          <Bell />
          {fresh > 0 && (
            <span className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-xs font-bold text-ink">
              {fresh}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(24rem,calc(100vw-2rem))] rounded-xl p-0">
        <h2 className="border-b px-4 py-3 text-lg font-semibold">Notifications</h2>
        <div className="max-h-96 overflow-y-auto p-4">
          <EventList events={notes.map(eventRow)} />
        </div>
        <div className="border-t p-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setOpen(false);
              go("common/notifications");
            }}
          >
            See all notifications
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function AyraFace({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative block overflow-hidden rounded-full bg-navy", className)}>
      <img src={portrait.url} alt="" className="absolute top-[-58%] left-[-40%] w-[180%] max-w-none" />
    </span>
  );
}

function AreaKey({ a, active, onPress }: { a: Area; active: boolean; onPress: () => void }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onPress}
          aria-label={a.name}
          aria-pressed={active}
          className={cn(
            "group relative grid aspect-square w-full max-w-13 shrink-0 cursor-pointer place-items-center rounded-xl transition-colors",
            active
              ? "bg-linear-to-b from-foreground/22 to-foreground/8 shadow-[inset_0_1px_0_oklch(1_0_0/35%),0_6px_12px_-6px_oklch(0_0_0/70%)]"
              : "hover:bg-foreground/8",
          )}
        >
          {active && <span aria-hidden className="absolute inset-y-3 -left-1.5 w-1 rounded-full bg-lime" />}
          <img
            src={a.icon}
            alt=""
            className={cn(
              "size-[74%] object-contain transition-[transform,filter] duration-200 group-hover:scale-110 group-hover:saturate-100",
              !active && "saturate-[0.6]",
            )}
          />
        </button>
      </TooltipTrigger>
      <TooltipContent side="right">
        {a.n} {a.name}
      </TooltipContent>
    </Tooltip>
  );
}

function SidePanel({
  a,
  current,
  go,
  close,
}: {
  a: Area;
  current: string;
  go: (v: string) => void;
  close: () => void;
}) {
  return (
    <div className="glass flex h-full flex-col overflow-y-auto rounded-2xl p-4">
      <div className="flex items-start justify-between">
        <span className="numeral text-6xl text-foreground/90">{a.n}</span>
        <Button size="icon-sm" variant="ghost" aria-label="Close side panel" onClick={close}>
          <X />
        </Button>
      </div>
      <h2 className="mt-5 text-xl leading-tight font-semibold">{a.name}</h2>
      {a.me && <p className="mt-1 text-sm text-muted-foreground">{a.me}</p>}
      <nav aria-label={`${a.name} pages`}>
        <ul className="mt-5 space-y-1">
          {a.pages.map((p) => {
            const v = `${a.id}/${p.id}`;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => go(v)}
                  aria-current={current === v ? "page" : undefined}
                  className={cn(
                    "w-full cursor-pointer rounded-lg px-3 py-2.5 text-left font-medium transition-colors",
                    current === v
                      ? "bg-mint text-ink"
                      : "text-muted-foreground hover:bg-foreground/8 hover:text-foreground",
                  )}
                >
                  {p.name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      <img
        src={a.icon}
        alt=""
        className="mt-auto size-28 shrink-0 self-end object-contain pt-4 opacity-90 drop-shadow-[0_18px_14px_oklch(0.08_0.03_264/70%)]"
      />
    </div>
  );
}

function Grip() {
  return (
    <Separator className="group relative flex w-3 shrink-0 items-center justify-center outline-none">
      <span className="h-12 w-1 rounded-full bg-foreground/15 transition-colors group-hover:bg-mint group-focus-visible:bg-lime group-data-[separator=active]:bg-mint" />
    </Separator>
  );
}

function Desktop({ search }: { search: () => void }) {
  const { role, areas, area, page, view, go } = useNav();
  const roomy = useWide(1240);
  const [side, setSide] = useState(true);
  const [ayra, setAyra] = useState(true);
  const docked = side && roomy;
  const sideNode = side && (
    <SidePanel
      a={area}
      current={view}
      close={() => setSide(false)}
      go={(v) => {
        go(v);
        if (!roomy) setSide(false);
      }}
    />
  );

  return (
    <div className="flex h-full flex-col">
      <ExampleBar />
      <header className="flex h-16 shrink-0 items-center gap-3 px-3">
        <button
          type="button"
          onClick={() => go(areas[0]?.id ?? "")}
          aria-label="Software Vala, go to the first page"
          className="key shrink-0 cursor-pointer rounded-lg px-2 py-1 [--face:white]"
        >
          <img src={wordmark.url} alt="" className="h-9 w-auto" />
        </button>
        <button
          type="button"
          onClick={search}
          className="well mx-auto flex h-10 max-w-xl min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-xl px-3.5 text-left text-muted-foreground transition-colors hover:text-foreground"
        >
          <Search aria-hidden className="size-4 shrink-0" />
          <span className="truncate">Search partner pages</span>
          <kbd className="ml-auto hidden font-sans text-xs lg:block">Ctrl K</kbd>
        </button>
        <span className="hidden shrink-0 text-sm text-muted-foreground xl:block">Signed in as</span>
        <RoleSelect className="w-48" />
        <Notifications />
        {!ayra && (
          <button
            type="button"
            onClick={() => setAyra(true)}
            className="flex h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-mint pr-4 pl-1 font-semibold text-ink"
          >
            <AyraFace className="size-8" />
            Show AYRA
          </button>
        )}
      </header>
      <div className="flex min-h-0 flex-1 gap-3 px-3 pb-3">
        <nav
          aria-label="Partner areas"
          className="glass flex w-16 shrink-0 scrollbar-none flex-col items-center gap-1 overflow-y-auto rounded-2xl px-1.5 py-2"
        >
          {areas.map((a) => (
            <AreaKey
              key={a.id}
              a={a}
              active={a.id === area.id}
              onPress={() => {
                setSide(a.id === area.id ? !side : true);
                if (a.id !== area.id) go(a.id);
              }}
            />
          ))}
        </nav>
        <Group key={`${docked}-${ayra}`} className="min-w-0 flex-1">
          {docked && (
            <Panel id="side" defaultSize={248} minSize={200} maxSize={360} groupResizeBehavior="preserve-pixel-size">
              {sideNode}
            </Panel>
          )}
          {docked && <Grip />}
          <Panel id="work" minSize={320}>
            <div className="relative h-full">
              <Pane>
                <View role={role} area={area} page={page} go={go} />
              </Pane>
              {!docked && sideNode && (
                <div className="absolute inset-y-0 left-0 z-30 w-64 rounded-2xl bg-navy-deep shadow-2xl">
                  {sideNode}
                </div>
              )}
            </div>
          </Panel>
          {ayra && <Grip />}
          {ayra && (
            <Panel
              id="ayra"
              defaultSize={roomy ? 360 : 310}
              minSize={280}
              maxSize={560}
              groupResizeBehavior="preserve-pixel-size"
            >
              <AyraPanel role={role} area={area} close={() => setAyra(false)} />
            </Panel>
          )}
        </Group>
      </div>
    </div>
  );
}

function Pane({ children }: { children: ReactNode }) {
  return (
    <div className="h-full overflow-y-auto rounded-2xl px-1 pb-6">
      <main className="@container">{children}</main>
    </div>
  );
}

function Phone({ search }: { search: () => void }) {
  const { role, areas, area, page, go } = useNav();
  const [ayra, setAyra] = useState(false);
  return (
    <div className="flex h-full flex-col">
      <ExampleBar />
      <header className="flex shrink-0 items-center gap-2 px-3 py-2.5">
        <button
          type="button"
          onClick={() => setAyra(true)}
          className="flex h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-mint pr-4 pl-1 font-semibold text-ink"
        >
          <AyraFace className="size-9" />
          AYRA
        </button>
        <RoleSelect className="h-11 min-w-0 flex-1" />
        <Button size="icon" variant="secondary" className="size-11 shrink-0" aria-label="Search" onClick={search}>
          <Search />
        </Button>
        <Notifications />
      </header>
      <main className="@container min-h-0 flex-1 overflow-y-auto px-3 pt-1 pb-6">
        <View role={role} area={area} page={page} go={go} />
      </main>
      <nav
        aria-label="Partner areas"
        className="glass flex shrink-0 scrollbar-none gap-1 overflow-x-auto px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        {areas.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => go(a.id)}
            aria-pressed={a.id === area.id}
            className="flex min-w-17 flex-1 shrink-0 cursor-pointer flex-col items-center gap-1 rounded-xl py-1.5 text-xs font-medium aria-pressed:bg-foreground/14"
          >
            <img src={a.icon} alt="" className="size-8 object-contain" />
            <span className="w-full truncate px-0.5 text-center">{a.short}</span>
          </button>
        ))}
      </nav>
      <Sheet open={ayra} onOpenChange={setAyra}>
        <SheetContent side="bottom" className="h-[88dvh] border-0 bg-transparent p-2 [&>button]:hidden">
          <SheetTitle className="sr-only">AYRA</SheetTitle>
          <SheetDescription className="sr-only">Where each approval request is.</SheetDescription>
          <AyraPanel role={role} area={area} close={() => setAyra(false)} />
        </SheetContent>
      </Sheet>
    </div>
  );
}

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { areas, go } = useNav();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[12%] max-w-xl translate-y-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">Search partner pages</DialogTitle>
        <DialogDescription className="sr-only">Find a dashboard or one of its pages.</DialogDescription>
        <Command>
          <CommandInput placeholder="Search partner pages" className="h-14 text-base" />
          <CommandList className="max-h-[60dvh] p-2">
            <CommandEmpty>No page with that name.</CommandEmpty>
            {areas.map((a) => (
              <CommandGroup key={a.id} heading={a.name}>
                {a.pages.map((p) => (
                  <CommandItem
                    key={p.id}
                    value={`${a.name} ${p.name}`}
                    onSelect={() => {
                      onOpenChange(false);
                      go(`${a.id}/${p.id}`);
                    }}
                    className="gap-3 rounded-lg px-3 py-2.5"
                  >
                    <img src={a.icon} alt="" className="size-7 object-contain" />
                    <span className="min-w-0 truncate font-medium">{p.name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
