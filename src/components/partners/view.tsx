import { PageView } from "@/components/sv/blocks";
import { Choice } from "@/components/sv/kit";
import type { Area } from "@/lib/partners/areas";
import type { Role } from "@/lib/partners/examples";
import type { Page } from "@/lib/sv/page";

/** One page of an area: its icon and name, the page switcher, then the page itself. */
export function View({
  role,
  area,
  page,
  go,
}: {
  role: Role;
  area: Area;
  page: Page;
  go: (view: string) => void;
}) {
  return (
    <div>
      <header className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-4">
        <img
          src={area.icon}
          alt=""
          className="size-16 object-contain drop-shadow-[0_12px_10px_oklch(0.08_0.03_264/70%)]"
        />
        <div className="min-w-0 flex-1 basis-52">
          <h1 className="text-3xl leading-none font-medium tracking-[-0.04em] @2xl:text-4xl">
            {area.name}
          </h1>
          {area.me && (
            <p className="mt-2 text-muted-foreground">
              {role === "office" ? `As seen by ${area.me}` : area.me}
            </p>
          )}
        </div>
        <Choice
          label={`${area.short} pages`}
          value={page.id}
          onChange={(p) => go(`${area.id}/${p}`)}
          options={area.pages.map((p) => ({ id: p.id, name: p.name }))}
        />
      </header>
      <div key={`${role}/${area.id}/${page.id}`} className="view-in">
        <PageView page={page} />
      </div>
    </div>
  );
}
