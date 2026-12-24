import { bars, board, fields, list, meters, page, stats, switches, table, tree, type Page } from "@/lib/sv/page";

import { approvalsPage, feed } from "./common";

/** What a distributor sees. Example partner: Northline Distribution, Delhi. */
export const DISTRIBUTOR: Page[] = [
  page(
    "overview",
    "Overview",
    stats(["Volume this month", "₹65L"], ["Resellers served", "38"], ["Licenses in stock", "2,140"], ["Your share", "₹7.8L", "12% of volume"]),
    [
      bars("Volume by month, in ₹ lakh", [["Jul", 42], ["Aug", 47], ["Sep", 51], ["Oct", 55], ["Nov", 60], ["Dec", 65]]),
      feed("distributor"),
    ],
  ),
  approvalsPage("distributor", "registration", "Registration & Approvals", "4 Nov 2024"),
  page(
    "territories",
    "Territories",
    stats(["Zone", "North"], ["States", "5"], ["Cities with a reseller", "41"], ["Open cities", "12"]),
    [
      table("Your states", ["State", "Resellers", "Volume this month", "Status"], [
        ["Delhi NCR", "12", "₹24.0L", ["Exclusive", "mint"]],
        ["Punjab", "8", "₹13.5L", ["Exclusive", "mint"]],
        ["Haryana", "7", "₹11.2L", ["Exclusive", "mint"]],
        ["Uttar Pradesh", "9", "₹14.1L", ["Shared", "plain"]],
        ["Himachal Pradesh", "2", "₹2.2L", ["Exclusive", "mint"]],
      ], { add: "Ask for a territory" }),
      meters("Cities covered", [
        ["Delhi NCR", 96, "All but one"],
        ["Punjab", 72, "13 of 18 cities"],
        ["Uttar Pradesh", 44, "Many cities open"],
      ]),
    ],
  ),
  page(
    "network",
    "Distribution Network",
    [
      tree("Your network", [
        "Northline Distribution",
        "Distributor, North zone",
        [
          ["Delhi NCR", "12 resellers", [["Capital Infosys", "Reseller, Delhi"], ["Gurgaon Softlink", "Reseller, Gurugram"]]],
          ["Punjab", "8 resellers", [["Ludhiana Tech Mart", "Reseller, Ludhiana"]]],
          ["Uttar Pradesh", "9 resellers", [["Awadh Systems", "Reseller, Lucknow"]]],
        ],
      ]),
      list("Resellers to add", [
        ["Doaba Computers, Jalandhar", "Applied on 22 Dec", "With AYRA", "mint"],
        ["Shivalik IT, Shimla", "Applied on 19 Dec", "Approved by AYRA", "mint"],
      ], { add: "Invite a reseller", mono: true }),
    ],
  ),
  page(
    "products",
    "Products & Inventory",
    table("License stock", ["Product", "In stock", "Sent out this month", "Reorder at", "Status"], [
      ["Billing app, seats", "1,200", "860", "400", ["Enough", "mint"]],
      ["Inventory suite", "310", "140", "100", ["Enough", "mint"]],
      ["Clinic manager", "90", "110", "100", ["Reorder now", "red"]],
      ["Hotel desk", "540", "95", "100", ["Enough", "mint"]],
    ], { add: "Order stock" }),
    list("Stock moves", [
      ["1,200 billing app seats received", "Order #D-0812, 22 Dec", "In", "mint"],
      ["200 seats sent to Capital Infosys", "23 Dec", "Out", "plain"],
      ["60 clinic manager licenses sent to Awadh Systems", "21 Dec", "Out", "plain"],
    ]),
  ),
  page(
    "orders",
    "Orders & Finance",
    stats(["Orders this month", "57"], ["Billed", "₹65L"], ["To collect", "₹9.4L"], ["Credit used", "₹11L", "Of ₹25L"]),
    [
      table("Orders from resellers", ["Order", "Reseller", "Amount", "Payment"], [
        ["#D-4410", "Capital Infosys", "₹10,80,000", ["Paid", "mint"]],
        ["#D-4409", "Ludhiana Tech Mart", "₹3,60,000", ["Due 30 Dec", "lime"]],
        ["#D-4405", "Awadh Systems", "₹2,28,000", ["Overdue", "red"]],
      ], { add: "New order" }),
      list("Your account with Software Vala", [
        ["Stock order #D-0812", "₹43,20,000, paid on 22 Dec", "Paid", "mint"],
        ["Credit limit raised to ₹25,00,000", "Critical: approved by the Boss, returned by AYRA", "Approved", "mint"],
        ["Share for December", "₹7,80,000, of which ₹5,00,000 is paid", "Part paid", "plain"],
      ]),
    ],
  ),
  page(
    "performance",
    "Performance",
    [
      meters("Targets this quarter", [
        ["Volume", 91, "₹1.82 Cr of ₹2 Cr"],
        ["New resellers", 70, "7 of 10"],
        ["Payments collected on time", 84, "Within 30 days"],
      ]),
      list("Top resellers", [
        ["Capital Infosys", "Delhi, ₹24.0L this month", "1", "mint"],
        ["Ludhiana Tech Mart", "Punjab, ₹9.1L this month", "2", "plain"],
        ["Gurgaon Softlink", "Haryana, ₹8.6L this month", "3", "plain"],
      ], { mono: true }),
    ],
  ),
];

/** What an influencer sees. Example partner: Riya Malhotra. */
export const INFLUENCER: Page[] = [
  page(
    "overview",
    "Overview",
    stats(["Reach this month", "4.2L", "People"], ["Content live", "6"], ["Sales from your code", "58"], ["Earned", "₹1.28L"]),
    [
      bars("Views by week, in thousands", [["Wk 48", 62], ["Wk 49", 88], ["Wk 50", 105], ["Wk 51", 131], ["Wk 52", 34]]),
      feed("influencer"),
    ],
  ),
  approvalsPage("influencer", "registration", "Registration & Approvals", "6 May 2026"),
  page(
    "profile",
    "Profile & Social Accounts",
    [
      fields("Your profile", [["Name", "Riya Malhotra"], ["What you talk about", "Small business and apps"], ["City", "Mumbai"], ["Language", "Hindi and English"]]),
      list("Social accounts", [
        ["Instagram", "@riya.buildsbiz, 1,86,000 followers", "Connected", "mint"],
        ["YouTube", "Riya Builds Biz, 94,000 subscribers", "Connected", "mint"],
        ["LinkedIn", "Not connected", "Connect", "plain"],
      ], { add: "Connect account", mono: true }),
    ],
  ),
  page(
    "campaigns",
    "Campaigns",
    list("Your campaigns", [
      ["Billing app launch", "1 video and 3 reels by 31 Dec. ₹40,000 per video, 8% per sale", "Running", "mint"],
      ["Clinic manager launch", "1 video by 15 Jan. Brief sent on 22 Dec", "Invited", "lime"],
      ["Diwali offer", "Ended 5 Nov. 2 reels", "Done", "plain"],
    ], { act: "Open brief" }),
    board(
      ["To make", [["Reel 3: billing in 30 seconds", "Due 28 Dec"]]],
      ["In brand check", [["Reel 2: GST invoice in one tap", "Sent 23 Dec"]]],
      ["Live", [["Launch video", "1.3L views"], ["Reel 1: why I switched", "84,000 views"]]],
    ),
  ),
  page(
    "content",
    "Content Management",
    table("Your content", ["Content", "Where", "Views", "Sales", "Status"], [
      ["Billing app launch video", "YouTube", "1,31,000", "31", ["Live", "mint"]],
      ["Reel 1: why I switched", "Instagram", "84,000", "17", ["Live", "mint"]],
      ["Reel 2: GST invoice in one tap", "Instagram", "0", "0", ["In brand check", "lime"]],
      ["Reel 3: billing in 30 seconds", "Instagram", "0", "0", ["Draft", "plain"]],
    ], { add: "Upload content" }),
    switches("Before you publish", [
      ["Show the paid partnership label", "Needed on every post", true],
      ["Use your tracking code RIYA10", "So sales are counted for you", true],
      ["Send for brand check first", "AYRA answers within a day", true],
    ]),
  ),
  page(
    "tracking",
    "Tracking & Rewards",
    stats(["Code", "RIYA10"], ["Times used", "58"], ["Reward points", "2,900"], ["Next reward", "3,000", "Points"]),
    [
      list("Sales from your code", [
        ["Billing app, 3 seats", "23 Dec, from the launch video", "₹1,728", "mint"],
        ["Billing app, 10 seats", "22 Dec, from Reel 1", "₹5,760", "mint"],
        ["Inventory suite", "20 Dec, from the launch video", "₹9,200", "mint"],
      ]),
      list("Rewards", [
        ["₹40,000 for the launch video", "Paid on 22 Dec", "Paid", "mint"],
        ["Bonus for 50 sales", "₹10,000, added to your wallet", "Earned", "mint"],
        ["Bonus for 100 sales", "42 sales to go", "Locked", "plain"],
      ]),
    ],
  ),
  page(
    "analytics",
    "Analytics",
    [
      meters("Your audience", [
        ["Shop owners", 44, "Largest group"],
        ["Freelancers", 27, ""],
        ["Students", 18, ""],
        ["Others", 11, ""],
      ]),
      bars("Sales by content", [["Launch video", 31], ["Reel 1", 17], ["Stories", 7], ["Bio link", 3]]),
    ],
  ),
];

/** What a referral partner sees. Example partner: Arjun Mehta. */
export const REFERRAL: Page[] = [
  page(
    "overview",
    "Overview",
    stats(["People referred", "21"], ["Became customers", "13"], ["Rewards earned", "₹26,000"], ["In your wallet", "₹10,000"]),
    [
      bars("Referrals by month", [["Aug", 2], ["Sep", 3], ["Oct", 3], ["Nov", 5], ["Dec", 8]]),
      feed("referral"),
    ],
  ),
  approvalsPage("referral", "registration", "Registration & Approvals", "14 Jul 2026"),
  page(
    "links",
    "Referral Links",
    [
      list("Your link and code", [
        ["softwarevala.com/r/arjun", "Share it anywhere. 164 clicks", "Link", "mint"],
        ["ARJUN2000", "Your friend gets ₹1,000 off, you get ₹2,000", "Code", "mint"],
      ], { act: "Copy" }),
      fields("Invite someone", [["Their name", ""], ["Phone or email", ""], ["Product they need", "Billing app"]]),
    ],
  ),
  page(
    "customers",
    "Customer Referrals",
    table("People you referred", ["Name", "Product", "Referred on", "Status"], [
      ["Mehul Shah", "Billing app", "23 Dec", ["Trial started", "plain"]],
      ["Patel Hardware", "Billing app", "22 Dec", ["Customer", "mint"]],
      ["Dr. Trivedi Clinic", "Clinic manager", "21 Dec", ["Customer", "mint"]],
      ["Gujarat Tiles", "Inventory suite", "20 Dec", ["Demo booked", "lime"]],
      ["Riddhi Boutique", "Billing app", "19 Dec", ["Not interested", "red"]],
    ], { add: "Refer a customer" }),
  ),
  page(
    "tracking",
    "Conversion Tracking",
    stats(["Clicks", "164"], ["Signed up", "21"], ["Customers", "13"], ["Conversion", "62%", "Of sign-ups"]),
    meters("From referral to customer", [
      ["Opened your link", 100, "164"],
      ["Signed up", 13, "21"],
      ["Took a demo or trial", 10, "17"],
      ["Became a customer", 8, "13"],
    ]),
  ),
  page(
    "rewards",
    "Rewards & Wallet",
    stats(["Earned", "₹26,000"], ["Paid to you", "₹16,000"], ["In your wallet", "₹10,000"], ["Bonus asked", "₹10,000", "With AYRA"]),
    [
      list("Rewards", [
        ["₹2,000 for Patel Hardware", "Added on 22 Dec", "In wallet", "mint"],
        ["₹2,000 for Dr. Trivedi Clinic", "Added on 21 Dec", "In wallet", "mint"],
        ["Bonus for 5 referrals in one week", "₹10,000, asked today", "With AYRA", "mint"],
      ]),
      list("How rewards work", [
        ["₹2,000 for each customer", "Added when they pay their first bill", "", "plain"],
        ["Bonus for 5 in a week", "₹10,000, decided by AYRA", "", "plain"],
        ["Payout from ₹5,000", "To your bank account or UPI", "", "plain"],
      ]),
    ],
  ),
  page(
    "payouts",
    "Payouts & Analytics",
    [
      list("Payouts", [
        ["₹10,000", "Ready to ask", "In wallet", "plain"],
        ["₹8,000", "Paid by UPI on 10 Dec", "Paid", "mint"],
        ["₹8,000", "Paid by UPI on 12 Nov", "Paid", "mint"],
      ], { add: "Ask for a payout" }),
      bars("Rewards by month, in ₹ thousand", [["Aug", 2], ["Sep", 4], ["Oct", 4], ["Nov", 6], ["Dec", 10]]),
    ],
  ),
];
