// Launch-plan data for The Social Life of Small Enclosed Spaces
// Launch target: July 14, 2026

export const LAUNCH_DATE = new Date("2026-07-14T00:00:00");

export type TrackId =
  | "book" | "audio" | "dist" | "site"
  | "list" | "pr" | "arc" | "launch" | "post";

export type Priority = "high" | "medium" | "low" | "milestone";

export type Phase = {
  id: "p1" | "p2" | "p3" | "p4" | "p5";
  name: string;
  dates: string;
  start: string; // ISO date
  end: string;   // ISO date
};

export type Task = {
  id: number;
  phase: Phase["id"];
  track: TrackId;
  priority: Priority;
  date: string;   // ISO date
  title: string;
  detail: string; // may contain <code> tags
};

export const PHASES: Phase[] = [
  { id: "p1", name: "Phase 1 · Foundation",      dates: "Apr 14 – May 14", start: "2026-04-14", end: "2026-05-14" },
  { id: "p2", name: "Phase 2 · Ramp",            dates: "May 15 – Jun 14", start: "2026-05-15", end: "2026-06-14" },
  { id: "p3", name: "Phase 3 · Pre-Launch",      dates: "Jun 15 – Jul 13", start: "2026-06-15", end: "2026-07-13" },
  { id: "p4", name: "Launch Week",               dates: "Jul 14 – Jul 21", start: "2026-07-14", end: "2026-07-21" },
  { id: "p5", name: "Post-Launch → Book 2",      dates: "Jul 22 – Oct 14", start: "2026-07-22", end: "2026-10-14" },
];

export const TRACKS: Record<TrackId, string> = {
  book:   "Book",
  audio:  "Audio",
  dist:   "Distribution",
  site:   "Site/Community",
  list:   "List Building",
  pr:     "PR/Podcast",
  arc:    "ARC/Reviews",
  launch: "Launch Week",
  post:   "Post-Launch",
};

// Color DNA for each track — mid-century, tarnished.
export const TRACK_COLORS: Record<TrackId, string> = {
  book:   "#6b3a1a",
  audio:  "#4a2c6b",
  dist:   "#1a3a6b",
  site:   "#1c4a4a",
  list:   "#2d4a3a",
  pr:     "#7a5a1a",
  arc:    "#6b2a4a",
  launch: "#6b1f2a",
  post:   "#4a4a4a",
};

export const TASKS: Task[] = [
  // ===== PHASE 1: FOUNDATION =====
  { id: 1, phase: "p1", track: "book", priority: "milestone", date: "2026-04-21",
    title: "Line-edit punch list resolved with layout person",
    detail: "Work through the 13 items in <code>line-edit-punch-list.html</code>. Decide systemic consistency rules (section separators, caps, numbering). Layout applies globally." },
  { id: 2, phase: "p1", track: "book", priority: "high", date: "2026-04-21",
    title: "Purchase ISBN set of 10 from Bowker",
    detail: "~$295. Covers ebook, paperback, hardcover, audiobook for Book 1 AND Book 2 with slack. Cheaper per unit than buying singles." },
  { id: 3, phase: "p1", track: "book", priority: "medium", date: "2026-04-25",
    title: "Assign ISBNs to formats",
    detail: "Each format needs its own. Document in a tracking sheet. This bites people if you skip it." },
  { id: 4, phase: "p1", track: "book", priority: "high", date: "2026-04-28",
    title: "Finalize metadata package",
    detail: "Title, subtitle, 7 keywords (use genre tropes: <code>space colonization</code>, <code>AI consciousness</code>, <code>surveillance</code>, etc.), up to 10 KDP categories, BISAC codes (FIC028000 Science Fiction / General, FIC028070 Hard Science Fiction)." },
  { id: 5, phase: "p1", track: "book", priority: "high", date: "2026-04-30",
    title: "Book description: three versions",
    detail: "Short (40 words for Amazon card), medium (150 words for KDP description), long (250 words for marketing). Same voice as the preface — don't flatten it." },
  { id: 6, phase: "p1", track: "book", priority: "high", date: "2026-05-07",
    title: "Cover variants finalized",
    detail: "Ebook (1600x2560), paperback with spine (depends on page count), hardcover jacket with flaps, audiobook square (3000x3000). Your designer should deliver all." },

  { id: 10, phase: "p1", track: "audio", priority: "high", date: "2026-04-20",
    title: "Studio audit: kill the chair squeaks",
    detail: "You know they're there. Replace or fix the chair. Check desk vibration, fan noise, HVAC cycling times. Document your exact setup so you can replicate it across sessions — inconsistency across chapters is what gets you rejected by ACX humans." },
  { id: 11, phase: "p1", track: "audio", priority: "high", date: "2026-04-30",
    title: "Record pilot chapter (Chapter 1)",
    detail: "Full workflow test: record → RX 11 cleanup → Auphonic ACX pass → submit as test file. If it passes, replicate that exact chain for every chapter." },
  { id: 12, phase: "p1", track: "audio", priority: "milestone", date: "2026-05-05",
    title: "Pilot chapter passes ACX test",
    detail: "Submit as a pilot/sample. If rejected, diagnose specifically what failed. If passed, lock the workflow. This is the go/no-go for self-narration." },
  { id: 13, phase: "p1", track: "audio", priority: "high", date: "2026-05-10",
    title: "Begin full narration: Ch 1–6",
    detail: "Aim for 2–3 chapters per week. Book ~14 chapters + front/back matter = ~12 hours finished audio. Budget 30–40 hours studio time." },

  { id: 20, phase: "p1", track: "dist", priority: "high", date: "2026-04-21",
    title: "KDP account verified",
    detail: "Tax info (W-9), bank, author profile. Takes a day sometimes. Don't wait." },
  { id: 21, phase: "p1", track: "dist", priority: "high", date: "2026-04-21",
    title: "Draft2Digital account setup",
    detail: "Single upload distributes to Apple Books, Kobo, Google Play, Nook, Overdrive, and libraries. Takes a 10% cut but saves you four separate uploads." },
  { id: 22, phase: "p1", track: "dist", priority: "medium", date: "2026-04-28",
    title: "IngramSpark account",
    detail: "Required for hardcover + for getting into indie bookstores and libraries. KDP Print can't do hardcover with dust jacket." },
  { id: 23, phase: "p1", track: "dist", priority: "medium", date: "2026-04-28",
    title: "ACX account (for audiobook)",
    detail: "Set up now even though audio isn't done. Author profile, claim the title, prep for when files are ready." },

  { id: 30, phase: "p1", track: "site", priority: "high", date: "2026-04-21",
    title: "Reframe titanauts.com: \"Fund the Mission\" → \"Join the Crew\"",
    detail: "Campaign hit its goal. Flip the framing: tiers are now about joining the community, getting merch, getting access to the Discord — not funding a layout that's already paid for." },
  { id: 31, phase: "p1", track: "site", priority: "milestone", date: "2026-04-28",
    title: "Titan Discord server built and live",
    detail: "Channels: #general, #the-book, #crew-quarters (patron-only), #alpha-beta-drops (patron tiers), #meridian (AI chat), #launch-party, #audio. Roles by patron tier. Basic moderation bot. Rules doc." },
  { id: 32, phase: "p1", track: "site", priority: "medium", date: "2026-04-28",
    title: "Discord invite linked from all patron tiers",
    detail: "Existing Crew/REDACTED/Oligarch patrons get invite. New patrons get it on signup. Automated if possible (Patreon integration)." },
  { id: 33, phase: "p1", track: "site", priority: "medium", date: "2026-05-07",
    title: "Merch storefront live",
    detail: "Printful or Bonfire integration. T-shirts (TitanForge logo, \"I Am Titan Man\" quote, the Weave glyph), mugs, bookmarks, maybe a sticker pack. Hands-off fulfillment." },

  { id: 40, phase: "p1", track: "list", priority: "high", date: "2026-04-14",
    title: "Create separate fiction newsletter list",
    detail: "Do NOT merge with Modus. Substack section, Ghost, or Mailchimp audience. This is the bridge destination." },
  { id: 41, phase: "p1", track: "list", priority: "milestone", date: "2026-04-28",
    title: "Essay #1 drafted — the bridge piece",
    detail: "Topic: Ostrom's design principles for commons governance, OR consolidation killing community (Rite Aid killing Bartell's is a real personal hook). Business-substantial, not fiction-promotional. Footer: \"I wrote a novel that wrestles with these ideas — if you want to know when it comes out, subscribe here.\"" },
  { id: 42, phase: "p1", track: "list", priority: "high", date: "2026-05-05",
    title: "Publish Essay #1 to Modus + Substack",
    detail: "Both channels simultaneously. Track fiction-list signups from this essay as the baseline conversion rate." },

  { id: 50, phase: "p1", track: "pr", priority: "milestone", date: "2026-04-21",
    title: "Call with book-tour friend",
    detail: "Key questions: Who are the right podcasts? How do you pitch without being awful? What does a pro PR person cost right now? Can she make a warm intro or two?" },
  { id: 51, phase: "p1", track: "pr", priority: "high", date: "2026-04-28",
    title: "Build tiered podcast target list (20 shows)",
    detail: "Tier 1 (5 shows): your dream get — Tim Ferriss, EconTalk, Ezra Klein, Farnam Street, a16z. Tier 2 (7 shows): your existing circuit — lean/agile, management podcasts with audience. Tier 3 (8 shows): SF/genre — The Coode Street Podcast, Rocket Talk, etc." },
  { id: 52, phase: "p1", track: "pr", priority: "medium", date: "2026-04-28",
    title: "VA hire decision",
    detail: "Upwork listing for 10hr/week × 8 weeks × $15-25/hr = $300-600 total. Handles scheduling, follow-up, prep docs. Removes the calendar-pain that would otherwise kill the podcast track." },
  { id: 53, phase: "p1", track: "pr", priority: "high", date: "2026-05-14",
    title: "First warm-intro outreach to Tier 1",
    detail: "Friend makes intros if possible. Otherwise: one-paragraph pitch, the Ostrom/consolidation angle, not \"I have a book.\" You're an ideas guest who happens to have written a novel." },

  { id: 60, phase: "p1", track: "arc", priority: "medium", date: "2026-05-01",
    title: "BookFunnel account",
    detail: "~$20/month. Distributes ARC epubs with tracking, deadlines, and auto-revoke after launch. Goodreads integration. The standard indie tool." },
  { id: 61, phase: "p1", track: "arc", priority: "medium", date: "2026-05-07",
    title: "Goodreads author profile live",
    detail: "Bio, photo, book claimed, genre set, Q&A seeded with 3-5 common questions. Readers discover through Goodreads; profile has to be there first." },
  { id: 62, phase: "p1", track: "arc", priority: "medium", date: "2026-05-14",
    title: "ARC team soft-recruit from Titanauts",
    detail: "Discord announcement: \"Want to read it before anyone else in exchange for an honest Goodreads/Amazon review on launch day? First 50 readers, BookFunnel link in June.\" Self-selecting, motivated, probably generous reviewers." },

  // ===== PHASE 2: RAMP =====
  { id: 100, phase: "p2", track: "book", priority: "milestone", date: "2026-05-21",
    title: "Physical proofs ordered (IngramSpark + KDP Print)",
    detail: "Paperback and hardcover. Hold them in your hands. Check spine alignment, text block, cover bleed, paper stock, binding. This is the last chance to catch physical defects." },
  { id: 101, phase: "p2", track: "book", priority: "high", date: "2026-05-28",
    title: "Physical proof review signed off",
    detail: "If anything needs fixing, this is the week. Fix and re-order if necessary." },
  { id: 102, phase: "p2", track: "book", priority: "milestone", date: "2026-06-01",
    title: "All book files locked — no more changes",
    detail: "Discipline point. After this date, typos go into an erratum. Changes cost money and delay. You've done the line edit. Ship it." },

  { id: 110, phase: "p2", track: "audio", priority: "high", date: "2026-06-01",
    title: "Narration 50%+ complete (through Ch 7)",
    detail: "Halfway mark. Auphonic is running each chapter as you finish. Maintain consistency log: mic position, gain, time of day." },
  { id: 111, phase: "p2", track: "audio", priority: "medium", date: "2026-06-07",
    title: "Mid-book ACX spot-check",
    detail: "Submit a mid-book chapter (Ch 7 or 8) for ACX review. Confirms the workflow is still passing. If rejections start, diagnose before you have 14 chapters of bad output." },

  { id: 120, phase: "p2", track: "dist", priority: "milestone", date: "2026-05-21",
    title: "Pre-order live on KDP at $7.99",
    detail: "KDP allows pre-order up to 12 months out. Creates listing, accepts orders, counts toward launch-day rank at release. Amazon's algorithm rewards pre-order velocity." },
  { id: 121, phase: "p2", track: "dist", priority: "high", date: "2026-05-28",
    title: "Pre-order live on Apple/Kobo/Google/Nook via D2D",
    detail: "One upload, four stores. Matches Amazon price." },
  { id: 122, phase: "p2", track: "dist", priority: "high", date: "2026-06-01",
    title: "IngramSpark print editions live",
    detail: "Paperback and hardcover listed, available for pre-order in indie bookstores and libraries." },
  { id: 123, phase: "p2", track: "dist", priority: "medium", date: "2026-05-28",
    title: "Amazon keyword/category research",
    detail: "Publisher Rocket ($97 one-time) or manual competitor research. Target sub-categories where rank is achievable (Top 100 Hard SF beats Top 10,000 Science Fiction)." },

  { id: 130, phase: "p2", track: "site", priority: "high", date: "2026-05-28",
    title: "Pre-order page on titanauts.com",
    detail: "Buy links to every platform. Countdown timer to July 14. Cover reveal. Trailer video if you have the energy (can be just ARIA/ARVO voice quote over black + stars)." },
  { id: 131, phase: "p2", track: "site", priority: "medium", date: "2026-06-14",
    title: "Discord at 50+ members",
    detail: "Organic growth from Titanauts + fiction list. Active discussion channels. You show up 2-3x/week to chat. Jim presence matters more than content volume." },

  { id: 140, phase: "p2", track: "list", priority: "milestone", date: "2026-06-01",
    title: "Fiction list at 200+ subscribers",
    detail: "If below this, Essay #1 didn't convert well enough. Consider a second angle or direct Modus-list ask." },
  { id: 141, phase: "p2", track: "list", priority: "high", date: "2026-05-28",
    title: "Essay #2 drafted",
    detail: "Different angle from #1. If #1 was Ostrom, #2 is behavioral economics of colonies (Thaler, choice architecture). Or Deming's red bead experiment in a Mars colony. Still bridge material, not promo." },
  { id: 142, phase: "p2", track: "list", priority: "high", date: "2026-06-07",
    title: "Publish Essay #2",
    detail: "Footer is now: \"Pre-order now — launches July 14.\" Warmer call to action." },

  { id: 150, phase: "p2", track: "pr", priority: "medium", date: "2026-05-15",
    title: "VA onboarded (if hiring)",
    detail: "Briefed on target list, pitch templates, calendar access, follow-up cadence. First outreach goes out this week." },
  { id: 151, phase: "p2", track: "pr", priority: "milestone", date: "2026-06-14",
    title: "3–5 tier-1 podcast bookings confirmed for July–September",
    detail: "Target: at least one tier-1 + two tier-2 booked before launch. If you're at zero by mid-June, escalate — call in favors, cut tier-1 targets if unrealistic." },
  { id: 152, phase: "p2", track: "pr", priority: "high", date: "2026-06-07",
    title: "Press kit assembled",
    detail: "One-sheet, author bio (long + short), author photo, cover at high-res, book blurb (three lengths), 10 talking points, 5 ideal interview questions, quote bank, links. Sent with every booking." },

  { id: 160, phase: "p2", track: "arc", priority: "high", date: "2026-05-28",
    title: "BookFunnel ARC distribution live",
    detail: "Upload final ARC epub. Set download cap (100), expiration (July 21), download link for your ARC team." },
  { id: 161, phase: "p2", track: "arc", priority: "high", date: "2026-06-14",
    title: "50+ ARC readers recruited",
    detail: "Titanauts + fiction list + any business-author friends who read SF. Personal ask beats open call." },
  { id: 162, phase: "p2", track: "arc", priority: "milestone", date: "2026-06-21",
    title: "ARCs shipped (epub via BookFunnel)",
    detail: "~3 weeks before launch. ARC readers asked to post Goodreads + Amazon reviews on or after July 14." },

  // ===== PHASE 3: PRE-LAUNCH =====
  { id: 200, phase: "p3", track: "book", priority: "medium", date: "2026-06-15",
    title: "Author copies ordered",
    detail: "20–40 hardcovers + paperbacks for gifting, podcasts, photos, the one your mom gets, the one you stare at on your desk." },
  { id: 201, phase: "p3", track: "book", priority: "high", date: "2026-07-01",
    title: "Launch-day inventory confirmed",
    detail: "KDP has stock, IngramSpark has printed copies, no shipping holds, no metadata errors. Last chance to fix something before launch week chaos." },

  { id: 210, phase: "p3", track: "audio", priority: "milestone", date: "2026-06-28",
    title: "Narration 100% complete",
    detail: "Every chapter recorded. Not yet mastered. If you're behind here, decide now: delay audio to November, or hire a pickup narrator for remaining chapters." },
  { id: 211, phase: "p3", track: "audio", priority: "high", date: "2026-07-07",
    title: "Full audiobook mastered via Auphonic + RX 11",
    detail: "Consistency pass across the whole book. Room tone matched, loudness normalized, all files meeting ACX spec. Final QC listen-through (spot-check)." },
  { id: 212, phase: "p3", track: "audio", priority: "milestone", date: "2026-07-10",
    title: "Audiobook submitted to ACX + Findaway",
    detail: "ACX review takes 2-3 weeks typically. Target availability: October 1. Audiobook doesn't launch with Book 1 — that's the plan, not a failure." },

  { id: 220, phase: "p3", track: "launch", priority: "high", date: "2026-06-21",
    title: "Cover reveal post",
    detail: "Substack + Modus + Discord + Titanauts site + all social. The \"it's actually happening\" moment. Links to pre-order." },
  { id: 221, phase: "p3", track: "launch", priority: "high", date: "2026-06-28",
    title: "Pre-order push email",
    detail: "Modus list (light touch — one email), fiction list (harder ask), Patreon (already pre-ordering, but thank + remind)." },
  { id: 222, phase: "p3", track: "launch", priority: "high", date: "2026-07-01",
    title: "Essay #3 — the explicit book one",
    detail: "\"Why I wrote this novel.\" The preface, expanded. Covid, Bartell's, the 3am Laura moment. Footer: \"Launches July 14. Here's where to get it.\"" },
  { id: 223, phase: "p3", track: "launch", priority: "milestone", date: "2026-07-07",
    title: "Essay #3 published to Modus + Substack",
    detail: "Biggest-reach piece of the runway. The Modus audience finally sees the novel fully. Conversion spike expected." },
  { id: 224, phase: "p3", track: "launch", priority: "medium", date: "2026-07-10",
    title: "Amazon Ads campaign prepared",
    detail: "Ad creative ready, keyword targets set (competitor authors + your genre + business crossover terms). Budget: $10-20/day for first 14 days. Can pause anytime." },

  { id: 230, phase: "p3", track: "launch", priority: "high", date: "2026-07-07",
    title: "Launch-week email cascade scheduled",
    detail: "All emails drafted and scheduled: Modus launch-day note (6am), fiction list (6am), Patreon (midnight \"it's live\"), Discord @everyone (9am). Different tone for each." },
  { id: 231, phase: "p3", track: "launch", priority: "high", date: "2026-07-07",
    title: "Discord launch event scheduled",
    detail: "July 14, 7pm PDT. Voice channel. Reading a chapter live. Q&A. Toast. Recording saved for those who miss it. 1-2 hours max." },
  { id: 232, phase: "p3", track: "launch", priority: "high", date: "2026-07-07",
    title: "Zoom reading + Q&A scheduled",
    detail: "Same night, possibly same event. 100-person Zoom for broader audience (non-Discord). Recorded. Goes on YouTube post-launch." },
  { id: 233, phase: "p3", track: "launch", priority: "high", date: "2026-07-10",
    title: "ARC reviewer reminder sent",
    detail: "\"Launch day is Monday. Please post your honest review on Goodreads and/or Amazon starting Tuesday morning. Thank you.\" Clear, grateful, specific." },
  { id: 234, phase: "p3", track: "launch", priority: "medium", date: "2026-07-10",
    title: "r/printSF, r/selfpublish, r/SFBookClub soft-post plan",
    detail: "ONE well-written post per sub, following each sub's rules. Most hate self-promo; lead with \"here's what the book is about\" not \"buy my book.\" Your preface voice works well here." },

  // ===== LAUNCH WEEK =====
  { id: 300, phase: "p4", track: "launch", priority: "milestone", date: "2026-07-14",
    title: "Launch day — email cascade fires",
    detail: "00:01 PDT: Patreon \"it's live\" note. 06:00: Modus + fiction list emails. 07:00: Substack post. Social posts throughout the day. Discord @everyone at 09:00." },
  { id: 301, phase: "p4", track: "launch", priority: "high", date: "2026-07-14",
    title: "Discord launch celebration",
    detail: "9am welcome post, check-ins throughout the day, evening live event. Be present. This is the tribe that carried you here." },
  { id: 302, phase: "p4", track: "launch", priority: "milestone", date: "2026-07-14",
    title: "Zoom reading + Q&A (7pm PDT)",
    detail: "Read a favorite chapter. Answer questions. Toast the Titanauts. Record. This is the ritual. Don't skip." },
  { id: 303, phase: "p4", track: "launch", priority: "high", date: "2026-07-14",
    title: "ARC reviewers post reviews",
    detail: "They were briefed. Track count: Goodreads adds, Amazon reviews, early ratings. Target: 25+ reviews in first 72 hours." },
  { id: 304, phase: "p4", track: "launch", priority: "medium", date: "2026-07-15",
    title: "Amazon Ads activate",
    detail: "Start small ($10-20/day). Monitor click-through, conversion, ACOS. Adjust after 7 days of data." },
  { id: 305, phase: "p4", track: "launch", priority: "high", date: "2026-07-15",
    title: "Daily sales/rank monitoring (week 1)",
    detail: "Track Amazon Bestseller Rank (BSR) hourly the first 48 hours, daily thereafter. Goodreads adds. Reviews. Subgenre rankings. Screenshot bestseller placements." },
  { id: 306, phase: "p4", track: "launch", priority: "medium", date: "2026-07-15",
    title: "Respond to every review (first 72 hours)",
    detail: "Thank-you DMs, not public replies. Don't reply to critical reviews. Engagement with early reviewers builds lifelong readers." },
  { id: 307, phase: "p4", track: "launch", priority: "high", date: "2026-07-21",
    title: "Week-1 retro",
    detail: "What worked? What didn't? Review count, sales, BSR peak, ad performance, podcast traction. Adjust Phase 5 plan based on what the market said." },

  // ===== POST-LAUNCH =====
  { id: 400, phase: "p5", track: "pr", priority: "high", date: "2026-07-28",
    title: "Podcast appearances begin (or continue)",
    detail: "Released interviews drop across July-September. Each drives a secondary sales spike. Share widely." },
  { id: 401, phase: "p5", track: "dist", priority: "medium", date: "2026-08-14",
    title: "Price decision: hold $7.99 or move to $9.99",
    detail: "Based on first 30 days: if BSR is still strong and reviews are plentiful (75+), raise to $9.99 for better per-unit revenue. If rank is softening, hold at $7.99 and run a BookBub Featured Deal at $0.99 around Book 2 launch." },
  { id: 402, phase: "p5", track: "post", priority: "milestone", date: "2026-08-22",
    title: "Book 2 alpha drop to $127+ patrons",
    detail: "Rough-draft epub via Discord private channel + BookFunnel to REDACTED and Oligarch tiers only. \"You're reading it before anyone.\" Feedback welcomed, not required." },
  { id: 403, phase: "p5", track: "post", priority: "high", date: "2026-09-15",
    title: "Book 2 beta drop to all Titanauts",
    detail: "Wider tier — all Crew members ($67+). Generates word of mouth, reviews banked for Book 2 launch, Discord activity stays hot." },
  { id: 404, phase: "p5", track: "audio", priority: "milestone", date: "2026-10-01",
    title: "Book 1 audiobook live on Audible + Findaway",
    detail: "Target. ACX approval window varies. Announcement drives a fresh sales cycle for Book 1 at the exact moment you want momentum for Book 2." },
  { id: 405, phase: "p5", track: "post", priority: "high", date: "2026-10-07",
    title: "Book 2 final edit + layout",
    detail: "Same layout person, same cover designer, same workflow. Now you know the drill." },
  { id: 406, phase: "p5", track: "post", priority: "milestone", date: "2026-10-14",
    title: "Book 2 launch (T+90 from Book 1)",
    detail: "The actual series launch. Book 1 drops to $0.99 or free for 3 days (Amazon Countdown Deal). Book 2 debuts at $7.99. Full email cascade again. This is the moment the algorithm decides you exist." },
];

// --- helpers ---
export function parseDate(iso: string): Date {
  return new Date(iso + "T00:00:00");
}
export function fmtDate(iso: string): string {
  const d = parseDate(iso);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return months[d.getMonth()] + " " + d.getDate();
}
export function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}
