import { describe, expect, it } from "vitest";

import { ayraBrief } from "@/lib/partners/ayra-brief";

describe("What AYRA may answer from", () => {
  it("gives the head office every partner type's records and the approval rules", () => {
    const brief = ayraBrief("office");
    expect(brief).toContain("Bluepeak Systems");
    expect(brief).toContain("Northline Distribution");
    expect(brief).toContain("Above ₹1,00,000");
  });

  it("gives a partner only its own partner type's records", () => {
    const brief = ayraBrief("reseller");
    expect(brief).toContain("Bluepeak Systems");
    for (const other of ["Northline Distribution", "TechDeals India", "Kiran Software Hub", "Riya Malhotra", "Arjun Mehta"])
      expect(brief).not.toContain(other);
  });
});
