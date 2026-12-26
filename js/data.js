// Edit these numbers and updates; nothing else needs to change.
window.PCO_DATA = {
  raised: 4990,
  goal: 10000,
  // Race start as one fixed instant (UTC), so every visitor counts down to the same moment: Jan 15, 2027, 12:00 PM Eastern (EST = UTC-5).
  raceStart: "2027-01-15T17:00:00Z",
  // Training stats section. Plain strings, formatted however you want them shown.
  stats: {
    miles: "2,049.0",
    steps: "5,009,895",
    elevation: "79,721",
    runs: "283"
  },
  // Bookkeeping for the nightly COROS update, not shown on the site: total elevation gain in metres and the start time of the newest activity already counted.
  elevationSync: { meters: 24299, through: 1798223722 },
  charity: { name: "UNC Health Foundation", fund: "Matthew I. Milowsky, MD Fund for Genitourinary Oncology" },
  givingUrl: "https://www.givecampus.com/schools/UNCChapelHill/blake-s-run-for-cancer/?a=14158959", // UNC giving page: where the bladder cancer research donate buttons link (opens in a new tab)
  wwpUrl: "https://communityfundraising.woundedwarriorproject.org/campaigns/100-miles-for-Veterans/donate", // Wounded Warrior Project giving page: where the "Donate through Wounded Warrior Project" button links (opens in a new tab)
  charityLine: "Tax-deductible donations are made through registered 501(c)(3) nonprofits, either the UNC Health Foundation or Wounded Warrior Project.",
  venmo: "@BlakeAnderson3",
  email: "blake@pisscanceroff.org",
  strava: "https://strava.app.link/BPIZvVURg6b",
  instagram: "https://www.instagram.com/pisscanceroff/", // Instagram profile: linked in the Training stats "Follow along" line and as an icon at the bottom of the footer
  // "Join the pledge" form. Submissions post straight into this Google Form; see README "Pledge form".
  pledge: {
    formId: "1FAIpQLSePvWWVD1dCnO41kU8g0cbID_n8WryPD-DOIDoMq1W3Zax0oQ",
    entries: {
      name: "entry.15103998",
      email: "entry.1680144250",
      phone: "entry.335432418",
      amount: "entry.955689074"
    },
    // The pledge question is multiple choice: these must match its options exactly. Anything else is sent via the form's "Other" option.
    amountChoices: ["$0.10", "$0.25", "$0.50", "$1.00", "$2.00"]
  }
};
