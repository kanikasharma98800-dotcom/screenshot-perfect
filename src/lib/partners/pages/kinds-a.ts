import { bars, board, fields, list, log, meters, page, stats, switches, table, type Page } from "@/lib/sv/page";

import { approvalsPage, feed } from "./common";

/** What a franchise partner sees. Example partner: Kiran Software Hub, Pune. */
export const FRANCHISE: Page[] = [
  page(
    "overview",
    "Franchise Overview",
    stats(["Sales this month", "₹13.7L"], ["Customers", "186"], ["Branches", "2", "Pune and Pimpri"], ["Licenses in use", "412", "Of 500"]),
    [
      bars("Sales by month, in ₹ lakh", [["Jul", 8], ["Aug", 9], ["Sep", 11], ["Oct", 10], ["Nov", 12], ["Dec", 14]]),
      feed("franchise"),
    ],
    list("To do", [
      ["Sign the addendum for the Pimpri branch", "Sent on 22 Dec", "Agreement", "lime"],
      ["Order 100 more licenses", "88 licenses left", "Licenses", "plain"],
      ["Reply to 4 new enquiries", "Oldest is 2 days old", "Customers", "plain"],
    ]),
  ),
  approvalsPage("franchise", "applications", "Applications & Approvals", "12 Mar 2025"),
  page(
    "plans",
    "Plans & Agreements",
    [
      list("Franchise plans", [
        ["Starter", "One branch, 30% of sales, ₹2,00,000 yearly fee", "", "plain"],
        ["Growth", "Up to 3 branches, 30% of sales, ₹3,50,000 yearly fee", "Your plan", "mint"],
        ["Regional", "A full district, 35% of sales, ₹8,00,000 yearly fee", "", "plain"],
      ], { act: "Ask to change" }),
      list("Your agreements", [
        ["Franchise agreement, Growth plan", "Valid until 28 Feb 2028", "Signed", "mint"],
        ["Addendum: Pimpri branch", "Waiting for your signature", "Awaiting signature", "lime"],
        ["Brand use guidelines", "Accepted on 12 Mar 2025", "Signed", "mint"],
      ], { act: "View" }),
    ],
  ),
  page(
    "territory",
    "Territory & Branches",
    stats(["Territory", "Pune", "District, exclusive"], ["Branches", "2"], ["Pin codes covered", "64"], ["Staff", "11"]),
    [
      table("Branches", ["Branch", "Manager", "Staff", "Customers", "Status"], [
        ["Shivajinagar, Pune", "Kiran Deshmukh", "7", "142", ["Open", "mint"]],
        ["Pimpri", "Sagar Kulkarni", "4", "44", ["Open", "mint"]],
        ["Hinjewadi", "Not assigned", "0", "0", ["Asked for approval", "lime"]],
      ], { add: "Ask for a branch" }),
      meters("Territory covered", [
        ["Pune city", 78, "50 of 64 pin codes served"],
        ["Pimpri-Chinchwad", 46, "Growing since October"],
        ["Rural Pune", 18, "No branch yet"],
      ]),
    ],
  ),
  page(
    "customers",
    "Customers & Sales",
    stats(["Customers", "186"], ["New this month", "23"], ["Sales this month", "₹13.7L"], ["Renewals due", "9", "Next 30 days"]),
    [
      table("Recent sales", ["Customer", "Product", "Amount", "Branch", "Date"], [
        ["Sahyadri Traders", "Billing app, 10 seats", "₹72,000", "Shivajinagar", "23 Dec"],
        ["Dr. Joshi Clinic", "Clinic manager", "₹38,000", "Pimpri", "22 Dec"],
        ["Green Leaf Stores", "Billing app, 4 seats", "₹28,800", "Shivajinagar", "21 Dec"],
        ["Mahalaxmi Textiles", "Inventory suite", "₹1,15,000", "Shivajinagar", "19 Dec"],
      ], { add: "Record a sale" }),
      board(
        ["New enquiry", [["Patil Motors", "Billing app, 6 seats"], ["City School", "School manager"]]],
        ["Demo given", [["Kale Pharma", "Inventory suite"]]],
        ["Won", [["Sahyadri Traders", "₹72,000"], ["Dr. Joshi Clinic", "₹38,000"]]],
      ),
    ],
  ),
  page(
    "finance",
    "Finance & Licenses",
    stats(["Your share this month", "₹4.12L", "30% of sales"], ["Paid to you", "₹3.0L"], ["In your wallet", "₹1.12L"], ["Yearly fee", "Paid", "Until Feb 2027"]),
    [
      table("License stock", ["Product", "Bought", "In use", "Left"], [
        ["Billing app", "300", "262", "38"],
        ["Inventory suite", "120", "96", "24"],
        ["Clinic manager", "50", "34", "16"],
        ["School manager", "30", "20", "10"],
      ], { add: "Order licenses" }),
      list("Invoices", [
        ["License order, 100 seats", "₹3,20,000, 5 Dec", "Paid", "mint"],
        ["Yearly franchise fee", "₹3,50,000, 1 Mar", "Paid", "mint"],
        ["License order, 100 seats", "₹3,20,000, due 30 Dec", "Due", "lime"],
      ], { act: "Download" }),
    ],
  ),
  page(
    "team",
    "Team & Performance",
    [
      list("Your team", [
        ["Kiran Deshmukh", "Owner, Shivajinagar", "Owner", "mint"],
        ["Sagar Kulkarni", "Branch manager, Pimpri", "Manager", "plain"],
        ["Neha Pawar", "Sales, Shivajinagar", "Sales", "plain"],
        ["Rohit Jadhav", "Support, Shivajinagar", "Support", "plain"],
      ], { add: "Add team member", mono: true }),
      meters("Sales target this month", [
        ["Neha Pawar", 88, "₹4.4L of ₹5L"],
        ["Sagar Kulkarni", 62, "₹2.5L of ₹4L"],
        ["Amit Shinde", 45, "₹1.8L of ₹4L"],
      ]),
    ],
    stats(["Partner score", "92", "Out of 100"], ["Customer rating", "4.7", "Out of 5"], ["Support solved in", "5 h", "Average"], ["Renewal rate", "91%"]),
  ),
];

/** What a reseller sees. Example partner: Bluepeak Systems, Jaipur. */
export const RESELLER: Page[] = [
  page(
    "overview",
    "Reseller Overview",
    stats(["Orders this month", "34"], ["Sales this month", "₹12.0L"], ["Commission", "₹2.64L", "22% margin"], ["Open leads", "17"]),
    [
      bars("Orders by month", [["Jul", 18], ["Aug", 22], ["Sep", 25], ["Oct", 27], ["Nov", 30], ["Dec", 34]]),
      feed("reseller"),
    ],
    list("To do", [
      ["Renew your reseller agreement", "Ends on 31 Jan 2027", "Expiring soon", "red"],
      ["Deploy for Rajputana Hotels", "Order paid on 22 Dec", "Deployment", "lime"],
      ["Follow up 5 leads", "No contact for a week", "Leads", "plain"],
    ]),
  ),
  approvalsPage("reseller", "registration", "Registration & Approvals", "8 Jan 2025"),
  page(
    "plans",
    "Plans & Products",
    [
      list("Reseller plans", [
        ["Silver", "18% margin, up to ₹10L sales a year", "", "plain"],
        ["Gold", "22% margin, up to ₹50L sales a year", "Your plan", "mint"],
        ["Platinum", "26% margin, no limit, priority support", "", "plain"],
      ], { act: "Ask to change" }),
      table("Products you can sell", ["Product", "List price", "Your price", "Sold"], [
        ["Billing app, per seat", "₹7,200", "₹5,616", "214"],
        ["Inventory suite", "₹1,15,000", "₹89,700", "12"],
        ["Clinic manager", "₹38,000", "₹29,640", "9"],
        ["Hotel desk", "₹64,000", "₹49,920", "6"],
      ]),
    ],
  ),
  page(
    "pricing",
    "Pricing & Discounts",
    stats(["Your margin", "22%"], ["Discount you may give", "8%", "Without asking"], ["Discounts given", "11", "This month"], ["Asked from AYRA", "1", "With the Boss"]),
    [
      list("Discount rules", [
        ["Up to 8%", "You decide", "No approval", "mint"],
        ["8% to 15%", "AYRA decides, usually the same day", "AYRA", "plain"],
        ["Above 15%, or orders above 100 seats", "Critical: AYRA sends it to the Boss", "Boss", "lime"],
      ]),
      list("Discount requests", [
        ["Extra 12% for a 200-seat order", "Rajasthan Roadways Co-op, asked today", "Critical: with the Boss", "lime"],
        ["10% for Pink City Schools", "Approved by AYRA on 18 Dec", "Approved by AYRA", "mint"],
      ], { add: "Ask for a discount" }),
    ],
  ),
  page(
    "leads",
    "Leads & Customers",
    board(
      ["New", [["Marwar Exports", "Inventory suite"], ["Sunrise Dental", "Clinic manager"]]],
      ["Contacted", [["Aravali Paints", "Billing app, 12 seats"], ["Hawa Mahal Tours", "Hotel desk"]]],
      ["Quoted", [["Rajasthan Roadways Co-op", "Billing app, 200 seats"]]],
      ["Won", [["Rajputana Hotels", "Hotel desk, ₹64,000"], ["Pink City Schools", "₹1,29,600"]]],
    ),
    table("Customers", ["Customer", "Product", "Seats", "Renewal", "Status"], [
      ["Rajputana Hotels", "Hotel desk", "1", "Dec 2027", ["To deploy", "lime"]],
      ["Pink City Schools", "Billing app", "20", "Dec 2027", ["Active", "mint"]],
      ["Amber Jewels", "Billing app", "8", "Feb 2027", ["Renewal due", "red"]],
      ["Thar Logistics", "Inventory suite", "1", "Aug 2027", ["Active", "mint"]],
    ], { add: "Add lead" }),
  ),
  page(
    "orders",
    "Orders & Deployment",
    stats(["Orders this month", "34"], ["To deploy", "3"], ["Deployed", "29"], ["Cancelled", "2"]),
    table("Orders", ["Order", "Customer", "Amount", "Paid", "Deployment"], [
      ["#R-2291", "Rajputana Hotels", "₹64,000", "22 Dec", ["Scheduled, 26 Dec", "lime"]],
      ["#R-2290", "Pink City Schools", "₹1,29,600", "20 Dec", ["Live", "mint"]],
      ["#R-2287", "Thar Logistics", "₹1,15,000", "17 Dec", ["Live", "mint"]],
      ["#R-2284", "Sunrise Dental", "₹38,000", "Not paid", ["Waiting for payment", "plain"]],
    ], { add: "New order" }),
    list("Deployment steps for #R-2291", [
      ["Order paid", "22 Dec", "Done", "mint"],
      ["License keys issued", "23 Dec", "Done", "mint"],
      ["Install at the customer", "26 Dec, 11:00 AM", "Next", "lime"],
      ["Staff training", "27 Dec", "", "plain"],
    ]),
  ),
  page(
    "commissions",
    "Commissions & Wallet",
    stats(["Earned this month", "₹2.64L"], ["Paid to you", "₹1.5L"], ["In your wallet", "₹1.14L"], ["On hold", "₹0"]),
    [
      table("Commission by order", ["Order", "Sale", "Margin", "Commission", "Status"], [
        ["#R-2290", "₹1,29,600", "22%", "₹28,512", ["In wallet", "mint"]],
        ["#R-2287", "₹1,15,000", "22%", "₹25,300", ["In wallet", "mint"]],
        ["#R-2291", "₹64,000", "22%", "₹14,080", ["After deployment", "plain"]],
      ]),
      log("Wallet", [
        ["₹28,512 added for order #R-2290", "Commission", "20 Dec", "good"],
        ["₹1,50,000 paid to your bank account", "Payout", "15 Dec", "info"],
        ["₹25,300 added for order #R-2287", "Commission", "17 Dec", "good"],
      ]),
    ],
  ),
  page(
    "payouts",
    "Payouts & Analytics",
    [
      list("Payouts", [
        ["₹1,14,000", "Asked today, to HDFC account ending 4471", "With AYRA", "mint"],
        ["₹1,50,000", "Paid on 15 Dec", "Paid", "mint"],
        ["₹1,20,000", "Paid on 15 Nov", "Paid", "mint"],
      ], { add: "Ask for a payout" }),
      meters("How you sell", [
        ["Leads that became orders", 38, "34 of 89"],
        ["Customers who renewed", 86, "Last 12 months"],
        ["Orders deployed on time", 93, "Within 5 days"],
      ]),
    ],
    bars("Commission by month, in ₹ thousand", [["Jul", 142], ["Aug", 168], ["Sep", 190], ["Oct", 205], ["Nov", 238], ["Dec", 264]]),
  ),
];

/** What an affiliate sees. Example partner: TechDeals India. */
export const AFFILIATE: Page[] = [
  page(
    "overview",
    "Overview",
    stats(["Clicks this month", "18,420"], ["Sales", "96"], ["Conversion", "0.52%"], ["Commission", "₹2.31L", "15% per sale"]),
    [
      bars("Clicks by week", [["Wk 48", 3200], ["Wk 49", 3900], ["Wk 50", 4400], ["Wk 51", 5100], ["Wk 52", 1820]]),
      feed("affiliate"),
    ],
  ),
  approvalsPage("affiliate", "registration", "Registration & Approvals", "2 Sep 2025"),
  page(
    "campaigns",
    "Campaigns",
    list("Campaigns you can join", [
      ["Year End Offer", "20% off every plan until 31 Dec. 18% commission", "Joined", "mint"],
      ["Billing app for shops", "Always on. 15% commission", "Joined", "mint"],
      ["Clinic manager launch", "Starts 5 Jan. 20% commission for the first month", "Open", "lime"],
      ["School season", "Ended 30 Jun", "Ended", "plain"],
    ], { act: "Get banners and links" }),
    meters("Campaign results", [
      ["Year End Offer", 74, "61 sales from 9,800 clicks"],
      ["Billing app for shops", 48, "35 sales from 8,620 clicks"],
    ]),
  ),
  page(
    "links",
    "Referral Links",
    table("Your links", ["Link", "Campaign", "Clicks", "Sales", "Status"], [
      ["softwarevala.com/?ref=techdeals", "Billing app for shops", "8,620", "35", ["Active", "mint"]],
      ["softwarevala.com/offer?ref=techdeals-ye", "Year End Offer", "9,800", "61", ["Active", "mint"]],
      ["softwarevala.com/clinic?ref=techdeals", "Clinic manager launch", "0", "0", ["Starts 5 Jan", "plain"]],
    ], { add: "Create link" }),
    fields("Create a link", [["Page to send people to", "softwarevala.com/billing"], ["Campaign", "Billing app for shops"], ["Your tag", "techdeals-blog"]]),
  ),
  page(
    "leads",
    "Leads & Conversions",
    stats(["Clicks", "18,420"], ["Sign-ups", "742"], ["Trials started", "310"], ["Sales", "96"]),
    [
      meters("From click to sale", [
        ["Clicked your link", 100, "18,420"],
        ["Signed up", 40, "742"],
        ["Started a trial", 17, "310"],
        ["Bought", 5, "96"],
      ]),
      list("Latest conversions", [
        ["Billing app, 5 seats", "Year End Offer link, 23 Dec", "₹5,400", "mint"],
        ["Inventory suite", "Blog link, 22 Dec", "₹17,250", "mint"],
        ["Billing app, 2 seats", "Year End Offer link, 22 Dec", "₹2,160", "mint"],
        ["Clinic manager", "Blog link, 21 Dec", "Refunded", "red"],
      ]),
    ],
  ),
  page(
    "commissions",
    "Commissions & Payouts",
    stats(["Earned this month", "₹2.31L"], ["Paid to you", "₹1.84L"], ["In your wallet", "₹47,000"], ["Waiting 30 days", "₹62,000", "Refund period"]),
    list("Payouts", [
      ["₹1,84,000", "Critical: above ₹1,00,000. Approved by the Boss, returned by AYRA, paid on 23 Dec", "Paid", "mint"],
      ["₹92,000", "Paid on 23 Nov", "Paid", "mint"],
      ["₹47,000", "You can ask from 5 Jan", "In wallet", "plain"],
    ], { add: "Ask for a payout" }),
  ),
  page(
    "analytics",
    "Analytics",
    [
      bars("Sales by month", [["Jul", 41], ["Aug", 52], ["Sep", 60], ["Oct", 71], ["Nov", 84], ["Dec", 96]]),
      meters("Where your clicks come from", [
        ["Blog", 46, "8,470 clicks"],
        ["YouTube", 28, "5,160 clicks"],
        ["Email", 17, "3,130 clicks"],
        ["Social", 9, "1,660 clicks"],
      ]),
    ],
    switches("Reports by email", [["Weekly summary", "Every Monday morning", true], ["Each sale", "As soon as it is counted", false]]),
  ),
];
