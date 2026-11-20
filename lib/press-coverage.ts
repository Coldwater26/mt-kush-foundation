export type PressMention = {
  id: string;
  outlet: string;
  title: string;
  url: string;
  date?: string;
  dateLabel: string;
  kind: string;
  summary: string;
  note?: string;
  sourceUrl?: string;
};

export const coverageReviewed = "2026-11-20";

// Publisher links and summaries checked November 20, 2026.
// Keep the requested editorial order: Montana Standard, Chronicle, then others.
export const pressCoverage: PressMention[] = [
  {
    id: "montana-standard",
    outlet: "Montana Standard",
    title: "Montana Kush Community Foundation accepting applications for microgrants",
    url: "https://mtstandard.com/life-entertainment/local/article_8da38467-e5b3-4e35-8044-76e5f50d6b41.html",
    date: "2026-11-19",
    dateLabel: "November 19, 2026",
    kind: "Grant announcement",
    summary: "The Standard highlights the Foundation’s statewide microgrant opportunity, the December 15 application deadline, and January award announcements. Funding supports veterans, recreation, education, and community events.",
  },
  {
    id: "bozeman-daily-chronicle",
    outlet: "Bozeman Daily Chronicle",
    title: "This week’s news in brief: Saturday, Nov. 14",
    url: "https://www.bozemandailychronicle.com/news/local/this-week-s-news-in-brief-saturday-nov-14/article_eb417052-e504-4293-8300-566df0581c32.html",
    date: "2026-11-14",
    dateLabel: "November 14, 2026",
    kind: "Community news brief",
    summary: "The Chronicle’s weekly roundup includes the Foundation’s $15,000 grant cycle, eligibility and award amounts, alongside Montana Kush’s earlier emergency support for Butte’s Covellite Theatre.",
    note: "The Foundation appears in the grant section of this multi-story roundup.",
  },
  {
    id: "jefferson-county-monitor",
    outlet: "The Monitor — Jefferson County",
    title: "Kush microgrants; Preservation funds; Town Pump holiday campaign — BRIEFS",
    url: "https://jcmonitor.com/kush-microgrants-preservation-funds-town-pump-holiday-campaign-briefs/",
    date: "2026-11-18",
    dateLabel: "November 18, 2026",
    kind: "Community news brief",
    summary: "The Monitor leads its briefs with the Foundation’s microgrants and welcomes proposals from nonprofits, educators, local organizers, and individuals, including rural Montana communities.",
  },
  {
    id: "mt43-news",
    outlet: "MT43 News",
    title: "Montana Kush Community Foundation Opens Applications for $15,000 in Statewide Microgrants",
    url: "https://mt43news-business-services.com/mt43newsArticlesPublishedList",
    date: "2026-11-13",
    dateLabel: "November 13, 2026 · Volume 5, Edition 19",
    kind: "Published Foundation announcement",
    summary: "Townsend’s MT43 News lists the statewide microgrant announcement in its November 13 edition, with a byline credited to Foundation Executive Director Pepper Petersen.",
    note: "The link opens the publisher’s article index. Look for Volume 5, Edition 19; individual article access may require verification.",
  },
  {
    id: "fallon-county-times",
    outlet: "Fallon County Times",
    title: "Montana Kush Community Foundation opens applications for $15,000 in statewide microgrants",
    url: "https://www.falloncountytimes.com/articles/montana-kush-community-foundation-opens-applications-for-15000-in-statewide-microgrants/",
    date: "2026-11-13",
    dateLabel: "November 13, 2026",
    kind: "Grant announcement",
    summary: "The Baker newspaper shares the Foundation’s statewide grant opportunity, award amounts and December 15 deadline, with background on emergency support for Butte’s Covellite Theatre.",
  },
  {
    id: "anaconda-weekly-review",
    outlet: "Anaconda Weekly Review",
    title: "Montana Kush Community Foundation Opens Applications for $15,000 in Statewide Microgrants",
    url: "https://anacondareview.com/montana-kush-community-foundation-opens-applications-for-15000-in-statewide-microgrants/",
    date: "2026-11-11",
    dateLabel: "November 11, 2026",
    kind: "Published Foundation announcement",
    summary: "The Anaconda Weekly Review publishes the Foundation’s statewide microgrant announcement, highlighting grants of $500, $1,000 and $1,500 for Montana community projects and the December 15 application deadline.",
  },
  {
    id: "sidney-herald",
    outlet: "Sidney Herald",
    title: "Montana Kush Foundation offers $15K in community grants",
    url: "https://www.sidneyherald.com/community/montana-kush-foundation-offers-15k-in-community-grants",
    date: "2026-11-11",
    dateLabel: "November 11, 2026",
    kind: "Grant announcement",
    summary: "The Herald explains the statewide opportunity for organizations and individuals, the three award amounts, and the December deadline. Its coverage also recalls emergency assistance for the Covellite in Butte.",
  },
  {
    id: "independent-record",
    outlet: "Independent Record",
    title: "Business Briefcase: New hires at St. Peter’s, Montana Kush Community Foundation gets new director",
    url: "https://helenair.com/news/local/business/article_a7f8887b-2789-4a53-a05e-ddca1046b62f.html",
    date: "2026-10-31",
    dateLabel: "October 31, 2026",
    kind: "Leadership news brief",
    summary: "The Independent Record’s business roundup includes an announcement of a new director for the Montana Kush Community Foundation.",
  },
];

export const coverageDigests: PressMention[] = [
  {
    id: "good-day-butte",
    outlet: "Good Day Butte",
    title: "Montana Tech women went 6-0 in the preseason; Rescue Mission needs Thanksgiving food",
    url: "https://gooddaybutte.com/local-news/editions/11-20-2026",
    date: "2026-11-20",
    dateLabel: "November 20, 2026",
    kind: "News digest · cites Montana Standard",
    summary: "The edition’s microgrants notice shares the Foundation’s application opportunity and links readers to Montana Standard.",
    sourceUrl: "https://mtstandard.com/life-entertainment/local/article_8da38467-e5b3-4e35-8044-76e5f50d6b41.html",
  },
  {
    id: "europesays",
    outlet: "EuropeSays — The States",
    title: "This week’s news in brief: Saturday, Nov. 14",
    url: "https://www.europesays.com/thestates/142592/",
    date: "2026-11-14",
    dateLabel: "November 14, 2026",
    kind: "Republication · Bozeman Daily Chronicle brief",
    summary: "This page reproduces the Chronicle roundup, including its Foundation grant notice. It is a republication of the same coverage, not an additional reported story.",
    sourceUrl: "https://www.bozemandailychronicle.com/news/local/this-week-s-news-in-brief-saturday-nov-14/article_eb417052-e504-4293-8300-566df0581c32.html",
  },
  {
    id: "good-day-helena",
    outlet: "Good Day Helena",
    title: "Helena’s news notes, weekend plans and a few quick polls for Thursday",
    url: "https://gooddayhelena.com/local-news/editions/11-12-2026",
    date: "2026-11-12",
    dateLabel: "November 12, 2026",
    kind: "News digest · cites Sidney Herald",
    summary: "The daily edition includes a grant-application notice and directs readers to the Sidney Herald’s coverage.",
    sourceUrl: "https://www.sidneyherald.com/community/montana-kush-foundation-offers-15k-in-community-grants",
  },
];
