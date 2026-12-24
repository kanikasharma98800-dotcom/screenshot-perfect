import { describe, expect, it } from "vitest";

import { areasFor, readView } from "@/lib/partners/areas";
import { APPROVALS, stagePill } from "@/lib/partners/examples";

describe("Partner access", () => {
  it("gives the head office the master area, all six dashboards and the common pages", () => {
    expect(areasFor("office").map((a) => a.id)).toEqual([
      "master",
      "franchise",
      "reseller",
      "affiliate",
      "distributor",
      "influencer",
      "referral",
      "common",
    ]);
  });

  it("gives a partner only its own dashboard and the common pages", () => {
    expect(areasFor("reseller").map((a) => a.id)).toEqual(["reseller", "common"]);
  });

  it("sends a partner back to its own dashboard when it asks for another one", () => {
    expect(readView("affiliate", "master/all").view).toBe("affiliate/overview");
    expect(readView("affiliate", "franchise/finance").view).toBe("affiliate/overview");
    expect(readView("office", "franchise/finance").view).toBe("franchise/finance");
  });
});

describe("Approval routing", () => {
  it("shows a critical request as with the Boss and an ordinary one as with AYRA", () => {
    for (const a of APPROVALS.filter((x) => x.stage === "boss")) expect(a.critical).toBe(true);
    const ordinary = APPROVALS.find((x) => x.stage === "ayra" && !x.critical)!;
    expect(stagePill(ordinary)[0]).toBe("With AYRA");
  });

  it("says a Boss decision came back through AYRA", () => {
    const decided = APPROVALS.find((x) => x.critical && x.stage === "approved")!;
    expect(stagePill(decided)[0]).toBe("Approved by the Boss, returned by AYRA");
  });
});
