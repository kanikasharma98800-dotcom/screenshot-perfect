import { flow, type Block } from "@/lib/sv/page";

/**
 * The one approval route every dashboard shows: the request goes to AYRA, a critical one
 * goes on to the Boss, and the decision returns through AYRA to the dashboard that asked.
 */
export const ayraRoute = (from: string): Block =>
  flow(
    "How approvals travel",
    [
      [from, "Sends the request", "done"],
      ["AYRA", "Checks the request and chooses the route", "done"],
      ["Boss", "Decides when the request is critical", "now"],
      ["AYRA", "Carries the decision back", "next"],
      [from, "Shows the decision", "next"],
    ],
    "AYRA decides ordinary requests herself. Critical ones go to the Boss, and his decision returns here through AYRA.",
  );
