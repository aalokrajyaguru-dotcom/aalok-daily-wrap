const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Saturday, 19 December 2026, 5:30 PM IST — Weekly Wrap (markets closed for the weekend)",
  asOfLabel: "This is the weekly edition. Closing levels are as of the 18 December 2026 close (3:30 PM IST), the fifth and last session of the week; the exchanges are shut on Saturday 19 and Sunday 20 December. Every week change on this page is measured from the Friday 11 December 2026 close, the last close of the previous week, so it spans the five sessions of 14, 15, 16, 17 and 18 December 2026, and the five spark values are those five closes. Stock moves in the movers block are the same five-session, close-to-close move, adjusted for splits and bonuses and excluding dividends",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25728.55,
      dayChange: 68.3,
      dayChangePct: 0.27,
      weekChangePct: -0.75, // measured from the 11 December close of 25,921.80 — five sessions, Monday to Friday
      spark: [25931.5, 25900.6, 25666.7, 25660.25, 25728.55], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,728.55, down 193.25 points or 0.75% from the 11 December close of 25,921.80 — the first weekly fall in three weeks, and a small one for a week that carried a 6.17% inflation print, a 4.38% fall in IT and a 5% jump in crude. The path explains the total: Monday closed at 25,931.50 (+0.04%), Tuesday at 25,900.60 (-0.12%), Wednesday at 25,666.70 on a 0.90% fall, Thursday at 25,660.25 after trading as low as 25,455.90, and Friday at 25,728.55, up 68.30 points or 0.27%. The week's high of 26,050.20 came at 09:21 on Tuesday and its low of 25,455.90 at Thursday's open — a 594-point band, which is wide for a 0.75% net move. It is 2.4% below its 52-week high of 26,373.20 and it has given back only a fraction of the 15% it added in the seven weeks before this one. India VIX fell 9.83% over the week to 13.39 from 14.85, which is the week's most interesting single number: the options market took risk out while the cash market sold. (NSE's end-of-day index file for the level and the 25,921.80 week-ago close; moneycontrol, Capital Market, ETBFSI, marketcalls, PhonePe Invest and oquilia all print 25,728.55 and -0.75%, against -0.74% in moneycontrol's own text; India VIX from marketcalls and finduniya.)"
    },
    {
      name: "Nifty Next 50",
      close: 73045.45,
      dayChange: 251.6,
      dayChangePct: 0.35,
      weekChangePct: -0.77, // measured from the 11 December close of 73,612.55 — five sessions
      spark: [73366.35, 73355.0, 72738.85, 72793.85, 73045.45], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "73,045.45, down 567.10 points or 0.77% from 73,612.55 — a marginally worse week than the benchmark's 0.75%, which breaks the pattern of the previous two months in which the next fifty beat the top fifty. The five closes were 73,366.35, 73,355.00, 72,738.85, 72,793.85 and 73,045.45, so the index lost ground in the middle of the week and recovered 251.60 points or 0.35% on Friday. Its 0.77% fall sits between the Nifty's 0.75% and the gains in the mid-cap and small-cap cards, so the size ladder inverted this week: the smaller the company, the better it did, and the second rung was the one that got squeezed. (NSE's end-of-day index file for the level and the 73,612.55 week-ago close; finduniya and oquilia print the same -567.10 and -0.77%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22859.25,
      dayChange: 135.25,
      dayChangePct: 0.6,
      weekChangePct: 0.19, // measured from the 11 December close of 22,816.80 — five sessions
      spark: [22825.1, 22826.25, 22660.15, 22724.0, 22859.25], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,859.25, up 42.45 points or 0.19% from 22,816.80 — one of only two index cards that rose, and it did it in a week the benchmark fell 0.75%. The five closes were 22,825.10, 22,826.25, 22,660.15, 22,724.00 and 22,859.25, so essentially the whole gain came on Friday's 0.60%, which closed exactly at the day's high. That is a third consecutive weekly gain for the mid-caps, two of them in weeks the Nifty fell, and it is what a rotation out of large-cap IT and into domestic cyclicals looks like when you draw it. It is 3.3% below its 52-week high of 23,647.50. (NSE's end-of-day index file and Capital Market for the level, the 22,816.80 week-ago close and +0.19%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18164.15,
      dayChange: 118.4,
      dayChangePct: 0.66,
      weekChangePct: 0.43, // measured from the 11 December close of 18,086.95 — five sessions
      spark: [18078.8, 18037.55, 17937.05, 18045.75, 18164.15], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "18,164.15, up 77.20 points or 0.43% from 18,086.95 — the best of the four NSE cards and a fourth consecutive weekly gain. The path was 18,078.80, 18,037.55, 17,937.05, 18,045.75 and 18,164.15: the index spent three sessions below where it started the week and made the whole of the gain on Friday's 0.66%. The narrower band did better than the wider one — the Nifty Smallcap 100 rose 0.81% over the same five sessions and crossed 20,000 — which is the same message as everywhere else on this page: money went down the size ladder, not out of the market. It is 2.1% below its 52-week high of 18,551.00. (NSE's end-of-day index file and Capital Market for the level, the 18,086.95 week-ago close and +0.43%; marketcalls for the Smallcap 100's +0.81% and its close of 20,004.20.)"
    },
    {
      name: "BSE SME Index",
      close: 114875.11,
      dayChange: 1508.6,
      dayChangePct: 1.33,
      weekChangePct: 1.06, // measured from the 11 December close of 1,13,673.44 — five sessions
      spark: [113773.63, 112911.68, 113013.95, 113366.51, 114875.11], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,14,875.11, up 1,201.67 points or 1.06% from 1,13,673.44 — the best of the five cards by more than double, and the only one up more than half a percent. The five closes were 1,13,773.63, 1,12,911.68, 1,13,013.95, 1,13,366.51 and 1,14,875.11, so more than the whole net gain came on Friday alone: the index added 1,508.60 points or 1.33% in the last session after spending Tuesday to Thursday going sideways and slightly down. Breadth inside it on Friday was 83 advances to 69 declines, and the day's range was 1,13,700.45 to 1,15,285.11. It is 6.9% below its 52-week high of 1,23,353.65, a level it reached while the small-cap indices were making new highs, so the SME complex is still recovering rather than leading. (upstox's BSE SMEIPO session history for the five closes, the 1,13,673.44 week-ago close and the +1.06% week; livemint, Business Today, INDmoney, 5paisa and Goodreturns for the 1,14,875.11 close and +1.33% on the day; INDmoney for the 83-69 breadth.)"
    }
  ],

  dailyWrap: null,

  weeklyWrap: {
    label: "The Week That Was",
    kicker: "Weekly Wrap",
    headline: "The Nifty fell 193 points to 25,728.55 and the Sensex 951 to 83,654.40, snapping a two-week winning streak, as crude near $87 and a 6.17% inflation print took IT down 4.38% — while pharma rose 4.86%, the small-caps 0.43% and the SME index 1.06%",
    summary: "Three of the five sessions fell and the two that rose did not add up to the damage. The Nifty lost 193.25 points or 0.75% over the week to 25,728.55 and the Sensex 950.79 points or 1.12% to 83,654.40, ending a two-week winning streak and giving back a slice of the 15% the benchmarks had added in the seven weeks before. Two things did the damage, both from outside the market. November retail inflation came in at 6.17%, above the RBI's 6% tolerance band for a second consecutive month, which removes any near-term case for a rate cut. And Brent crude rose about 5% to $87-90 a barrel after fresh attacks on tankers in the Strait of Hormuz and the Persian Gulf, which for a country that imports most of its energy is a tax on every input. The sector that suffered most was IT, down 4.38% and snapping a three-week winning streak, on the combination of US producer prices above forecast, a Fed now priced for a hike rather than a cut, and the year-long worry that AI spending is eating the business. PSU banks fell 2.78%, cement 3.07%, oil and gas 2.06% and realty 1.78%. The money did not leave, it moved down the size ladder and into healthcare: Nifty Pharma rose 4.86% and Healthcare 4.79%, led by Sun Pharma's 12.65% week after it completed the Organon acquisition; Nifty Capital Markets added 2.38% and the capital-markets complex rose 2.98% on Friday alone; the Midcap 150 gained 0.19% and the Smallcap 250 0.43%, their third and fourth consecutive weekly gains; and the BSE SME index rose 1.06%. Breadth was still negative — 909 of 2,662 main-board stocks rose against 1,740 that fell, and inside the Nifty 500 only 211 of 497 rose — and BSE-listed market capitalisation slipped to Rs 517.35 lakh crore, a loss of about Rs 1 lakh crore. The rupee gained for a second week, up 11 paise to 92.32 on 18 December, and foreign institutions were net buyers of Rs 10,393.43 crore of equities while domestic institutions sold about Rs 900 crore — a reversal of the pattern that had held for months. India VIX fell 9.83% to 13.39 even as the index fell, which says the options market read the week as rotation rather than risk. Wednesday was the day that mattered: the Nifty lost 0.90% and the Sensex 1.09% as IT fell 2.77% and PSU banks 3.75% on a Supreme Court order on pension arrears, and Friday's 0.27% gain recovered only a fifth of it. What comes next is the January earnings season and the February Budget; until then the market is, in Angel One's Aamar Deo Singh's words, consolidating after sharp gains and waiting for a trigger.",
    stats: ["Nifty -0.75%", "Sensex -1.12%"],
    statsLabel: "Five sessions"
  },

  dayByDay: [
    {
      date: "2026-12-14",
      label: "Mon 14 Dec",
      niftyClose: 25931.5,
      niftyChangePct: 0.04,
      sensexChangePct: 0.0,
      note: "A flat close over a violent intraday range. The Nifty rose 9.70 points or 0.04% to 25,931.50 from a 25,989.15 open, having touched 26,046.40 early and 25,880.40 late — a 166-point band that ended almost exactly where it began. The Sensex closed unchanged at 84,602.55 after trading in a 500-point range. The interesting part was under the surface: the Nifty IT index fell 1.4% on the day the US 10-year yield pushed higher, PSU banks fell 1.9% on microfinance stress, and the money that left both went into pharma and FMCG. Breadth was positive — 1,946 advances against 1,038 declines — which is why the small-caps rose while the benchmark did not. The day also carried the week's macro news: November retail inflation at 6.17%, above the RBI's band for a second month. (NSE's end-of-day file, moneycontrol, Capital Market and Business Standard for the levels and the breadth.)"
    },
    {
      date: "2026-12-15",
      label: "Tue 15 Dec",
      niftyClose: 25900.6,
      niftyChangePct: -0.12,
      sensexChangePct: -0.17,
      note: "A rally that lasted twenty minutes. The Nifty opened above the 26,000 mark at 26,017.20, printed its high of 26,050.20 at 09:21 — the high of the whole week — and then gave the whole of it back, closing at 25,900.60, down 30.90 points or 0.12%; the Sensex fell 142.64 points or 0.17% to 84,489.31. The reason was outside India: November US producer prices came in above forecast, the market moved to price a Fed hike rather than a cut for January, and the two Indian sectors most tied to US demand — IT and pharma — were sold. Nifty IT fell 2.4%, its second bad session in two days, and the rupee slipped past 92 to the dollar. The consolation was again breadth: 1,712 advances against 1,290 declines, with the mid-cap and small-cap indices closing higher while the benchmark fell. (NSE's end-of-day file, moneycontrol, Capital Market and Zee Business for the levels; ET Markets for the US producer-price print and its effect.)"
    },
    {
      date: "2026-12-16",
      label: "Wed 16 Dec",
      niftyClose: 25666.7,
      niftyChangePct: -0.9,
      sensexChangePct: -1.09,
      note: "The week's decisive session, and the fall came from outside India and landed on the two sectors most tied to the US. The Nifty opened at 25,791.15, made its high of 25,880.40 in the first hour, and then fell steadily to 25,620.05 before closing at 25,666.70, down 233.90 points or 0.90% — the biggest one-day fall since November. The Sensex lost 922.59 points or 1.09% to 83,537.32. Nifty IT fell 2.77% to 32,258.30, its worst day in six weeks, with TCS -2.77% and Infosys -2.51%; Nifty PSU Bank fell 3.75% on the Supreme Court pension-arrears order; and the rupee closed at 92.09. Breadth turned: 1,204 advances against 1,821 declines. The one thing that held was pharma, up 1.37%, and FMCG, up 0.28%. (NSE's end-of-day file, moneycontrol, ET Markets and The Hindu for the levels, the sector moves and the breadth.)"
    },
    {
      date: "2026-12-17",
      label: "Thu 17 Dec",
      niftyClose: 25660.25,
      niftyChangePct: -0.03,
      sensexChangePct: 0.06,
      note: "The index fell 6.45 points and the session it fell in was the most violent of the week. The Nifty opened at 25,596.20, sank to 25,455.90 — 0.82% down and the low of the week — and then climbed 204.35 points to close at 25,660.25, down 6.45 points or 0.03%, its fourth consecutive decline. The Sensex was down 590.60 points at its low of 82,946.72 and finished at 83,586.55, up 49.23 points or 0.06%, snapping a three-day slide. The recovery came from pharma (+1.37%), healthcare (+1.27%) and PSU banks (+0.58%), and the selling from IT (-2.10%), which fell for the second day running. Breadth was mixed, with 1,733 advances against 1,280 declines. By Thursday the week's pattern was clear: the benchmark was going nowhere while the small-caps were quietly rising. (NSE's end-of-day file, moneycontrol, The Hindu and Business Standard for the levels and the sector moves.)"
    },
    {
      date: "2026-12-18",
      label: "Fri 18 Dec",
      niftyClose: 25728.55,
      niftyChangePct: 0.27,
      sensexChangePct: 0.08,
      note: "The gain came in the afternoon and it nearly did not survive the next five minutes. The Nifty opened at 25,709.60, fell to 25,543.30 in the first hour — down 0.46% — and then climbed 276 points to a high of 25,819.60 before settling at 25,728.55, up 68.30 points or 0.27%, the first gain in four sessions. The Sensex ran from 83,170.22 to 83,987.30 and closed at 83,654.40, up 67.85 points or 0.08%. PSU banks did the lifting, up 3.13% on reports of a higher FDI ceiling for state-owned lenders, with pharma +1.48%, healthcare +1.43% and IT +1.35% behind them, while realty -1.83%, private banks -0.46% and Bharti Airtel -1.75% held the index back. Breadth on the NSE was slightly negative at 1,813 advances against 1,832 declines, and the broader market beat the benchmark for the third session running: Midcap 150 +0.60%, Smallcap 250 +0.66%, Nifty 500 +0.38% to 24,122.05. Then the closing auction ran: after the normal session ended at 25,796.50, the Nifty fell 284 points to 25,513 within minutes and recovered 216 of them, closing 68 points below where it stood before 3:30 pm; the Sensex swung 780 points in the same window. (NSE's end-of-day file, ET Markets, moneycontrol, Capital Market, FinMinutes and The Hindu for the levels, the breadth and the auction.)"
    }
  ],

  sectors: [
    {
      name: "Nifty Pharma",
      changePct: 4.86,
      note: "31,693.90, up 1,469.45 points or 4.86% from 30,224.45 — the best sector of the week, its fourth consecutive weekly gain, and one of only two sector indices to rise more than 4%. The move was concentrated rather than broad: Sun Pharma rose 12.65% to Rs 2,170.80 after completing its acquisition of Organon, and behind it Cipla added 6.25%, Lupin 9.86%, Natco 8.99%, Glenmark 7.51%, Biocon 6.93% and Aster DM 10.89%. Two things were being bought at once — a defensive sector in a week when crude and inflation were the problem, and an export sector in a week when an India-US trade deal moved closer. The index's own P/E of 50.98 is the highest of any large sector on the exchange, so a good deal of this is already in the price. (NSE's end-of-day index file and finduniya for the level and the 30,224.45 week-ago close; PhonePe Invest, Arthneeti, oquilia and upstox all print +4.86%; individual stock moves from oquilia's Nifty 500 weekly table and upstox's weekly wrap; P/E from Arthneeti.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 4.79,
      note: "19,296.25, up 881.35 points or 4.79% from 18,414.90 — the same trade as pharma one step wider, and its eighth consecutive weekly gain, the longest streak of any sector. The hospitals were the strongest part of it: Nifty Hospitals rose 4.46%, Nifty500 Healthcare 4.21% and Nifty MidSmall Healthcare 3.53%, with Max Healthcare up 5.64%, Aster DM 10.89% and Global Health 7.73%. Where pharma's gain was one large-cap event, healthcare's was a broad re-rating, and the two together were the only complex in the market where every layer rose more than 3.5% while fourteen of sixteen major sectors fell. (NSE's end-of-day index file and finduniya for the level and the 18,414.90 week-ago close; PhonePe Invest and Arthneeti print +4.79%; oquilia for the sub-index ranks and the individual moves.)"
    },
    {
      name: "Nifty Capital Markets",
      changePct: 2.38,
      note: "6,254.00, up 2.38% on the week and 2.98% on Friday alone, which made it the second best performer of the last session after PSU banks. The trigger was a fee decision: BSE Ltd said it will raise transaction charges in Sensex and Bankex options while cutting equity-cash charges by 20%, and the stock rose 9.21% to Rs 4,317.10 — the biggest single gain in the Nifty 500 on the day. The index that holds the exchanges, depositories and brokers is the cleanest read on how much trading India is doing, and this week it rose while the benchmark fell, which is a volume story rather than a price story. (NSE's end-of-day index file and oquilia for the +2.38% week; neximpera for the +2.98% day and the 6,254.00 level; flashfinance and ET Markets for BSE Ltd's 9.21% and the fee change.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.03,
      note: "11,638.20, down 4.05 points or 0.03% from 11,642.25 — flat, and the best of the sectors that fell. For a week in which crude rose 5% and the dollar was firm, a flat metal index is a small win: the commodity complex normally takes its cue from both. It gained 0.41% on Friday with the rest of the market. Its one-year return is +10.62% and its P/E 13.77, the cheapest large sector on the exchange, which is why it holds up when the expensive ones are sold. (NSE's end-of-day index file and finduniya for the level and the 11,642.25 week-ago close; PhonePe Invest, Arthneeti and neximpera print -0.03% for the week and +0.41% for Friday.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.09,
      note: "49,103.90, down 46.35 points or 0.09% from 49,150.25 — flat on the week and up 0.45% on Friday, which is exactly what a defensive sector is supposed to do in a week like this: neither lead nor lag. The interesting number is underneath it: FMCG's one-year return is -10.36%, the worst of the large sectors, so a consumer-staples index that holds its ground while the market falls is being bought for safety rather than for growth. (NSE's end-of-day index file and finduniya for the level and the 49,150.25 week-ago close; PhonePe Invest and Arthneeti print -0.09%; the 1Y return from Arthneeti.)"
    },
    {
      name: "Nifty Bank",
      changePct: -1.0,
      note: "63,909.60, down 643.30 points or 1.00% from 64,552.90 — and the shape of the week inside it matters more than the total. The index lost ground Monday to Wednesday as the inflation print removed the rate-cut case, then rose 0.52% on Friday with the rest of the market. A 6.17% inflation number and a firm rupee is a mixed signal for lenders: bad for the margin, good for the bond book. (NSE's end-of-day index file and finduniya for the level and the 64,552.90 week-ago close; PhonePe Invest, Arthneeti and marketcalls print -1.00% and -643.30.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -1.03,
      note: "31,602.50, down 330.35 points or 1.03% from 31,932.85 — a shade worse than the banking index as a whole, which is the reverse of Friday, when private banks fell 0.46% while PSU banks rose 3.13%. The two banks indices diverged all week: the state-owned names had the Supreme Court pension order and the microfinance scare, the private names had the rate outlook, and both lost about 1%. (NSE's end-of-day index file and finduniya for the level and the 31,932.85 week-ago close; PhonePe Invest and Arthneeti print -1.03%.)"
    },
    {
      name: "Nifty Auto",
      changePct: -1.06,
      note: "28,396.55, down 303.80 points or 1.06% from 28,700.35 — and that understates the week, because the auto-component makers were among the best stocks in the market while the index fell. Two policy decisions did it: the India-Canada Comprehensive Economic Partnership Agreement cut duties on auto parts from up to 25% to nil, and the government proposed mandating dual-channel anti-ABS braking systems on most two-wheelers from April 2028. Minda Corporation rose 14.59% on that and was the third best stock in the Nifty 500. The index fell because the vehicle makers, which are most of its weight, did not share the benefit. (NSE's end-of-day index file and finduniya for the level and the 28,700.35 week-ago close; PhonePe Invest, Arthneeti and oquilia print -1.06%; Business Today for the CEPA duty cut and the ABS proposal.)"
    },
    {
      name: "Nifty Realty",
      changePct: -1.78,
      note: "929.70, down 16.85 points or 1.78% from 946.55 — and it fell 1.83% on Friday alone, the worst single-sector move of the last session, on a day when 26 of 34 sector indices rose. A 6.17% inflation print and a 5% jump in crude are the two things a rate-sensitive developer cannot absorb, and the selling was broad rather than name-specific. Its one-month return is still +1.20%, so this is a bad week inside an uptrend, not a break. (NSE's end-of-day index file and finduniya for the level and the 946.55 week-ago close; PhonePe Invest, Arthneeti and neximpera print -1.78% for the week and -1.83% for Friday; the 26-of-34 breadth from Arthneeti.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -2.06,
      note: "Down 2.06% on the week, and the sector that should have gained from a 5% rise in crude and instead lost — because the index is weighted towards the refiners and marketers who pay for the barrel, not the producers who sell it. Brent rose about 5% to $87-90 after attacks on commercial vessels in the Strait of Hormuz and the Persian Gulf, the most in a day since the Iran war began, and the market read that as a margin squeeze downstream rather than as revenue upstream. (PhonePe Invest's weekly sector table and moneycontrol's weekly wrap for the -2.06%; ETBFSI and upstox for the Brent move and the tanker attacks. No closing level is quoted here because none could be confirmed on two independent sources.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -2.78,
      note: "9,575.10, down 273.65 points or 2.78% from 9,848.75 — the third worst sector, with the most dramatic internal story of the week. Wednesday's 3.75% fall on a Supreme Court order on pension arrears did the damage, and Bank of Maharashtra's 12.28% weekly slide on worries about stress in its microfinance book made it the third biggest faller in the Nifty 500. Friday's 3.13% rebound — on a report that the government may raise the FDI ceiling for state-owned lenders, with Bank of India +4.35%, Bank of Baroda +4.07% and SBI +2.70% — recovered about a fifth of what was lost. (NSE's end-of-day index file and finduniya for the level and the 9,848.75 week-ago close; PhonePe Invest, Arthneeti and neximpera print -2.78%; ETBFSI for the Bank of Maharashtra slide; ET Markets and The Hindu for the FDI-ceiling report.)"
    },
    {
      name: "Nifty Cement",
      changePct: -3.07,
      note: "13,615.50, down 3.07% on the week and 0.16% on Friday, which makes it one of the handful of sectors that did not join the last session's recovery. It was among the three named laggards in every weekly wrap published over the weekend, and the cause is the same one that hit realty: an inflation print above the RBI's band, a firm rupee and no rate cut in sight, in a sector that is a pure play on construction demand and freight costs. (oquilia's weekly sector table and upstox's weekly wrap for -3.07%; finduniya for the 13,615.50 level; Arthneeti for the -0.16% on Friday.)"
    },
    {
      name: "Nifty IT",
      changePct: -4.38,
      note: "32,692.70, down 1,498.90 points or 4.38% from 34,191.60 — the worst sector by a distance, snapping a three-week winning streak, and the reason the benchmark fell at all. Every trigger was external: US producer prices came in above forecast, the market moved to price a Fed hike rather than a cut, and a renewed global bid for AI-linked stocks was read in Mumbai as money moving away from Indian IT services. The damage was in the large caps: Infosys fell 8.73% to Rs 1,098.90, its worst week of the year and 35% below its 52-week closing high; HCL Technologies fell 5.86%, TCS 4.0%, and the index lost 2.77% on Wednesday alone. IT's one-year return is -15.50% against +39.31% for pharma, which is the whole rotation in two numbers. (NSE's end-of-day index file and finduniya for the level and the 34,191.60 week-ago close; PhonePe Invest, Arthneeti and neximpera print -4.38%; upstox for the Nifty 50 weekly losers; Arthneeti for the one-year returns.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "week",
    gainers: [
      {
        name: "BLS International Services",
        changePct: 22.46,
        cap: "Smallcap",
        note: "Rs 290.20, up 22.46% over the five sessions — the biggest gain in the Nifty 500 by four percentage points, and one with no company announcement behind it that this page can verify. What the data does show is a technical break: the stock had been capped by a falling trendline from its August 2025 high near Rs 410, now around Rs 241, and it closed the week well above it with weekly volume of about 8.1 crore shares against a fraction of that in recent weeks. It is still 11.4% below its 52-week closing high and 8.30% lower over twelve months, so this is a recovery in a stock that had been left behind, not a new high. The business is visa and consular outsourcing — revenue that depends on passport volumes, not on the Indian cycle."
      },
      {
        name: "Poly Medicure",
        changePct: 18.42,
        cap: "Smallcap",
        note: "Rs 1,834.20, up 18.42% — the second biggest gain and the best of the medical-device names in a week when healthcare was the only complex that worked. It rose 5.81% on Friday alone and is now 1.9% below its 52-week closing high. The twelve-month return is +2.08% and the three-year +6.50% annualised, so this is a stock that spent a year going nowhere and then moved 18% in five sessions. No company-specific trigger could be verified for the week, and the honest reading is sector rotation plus positioning rather than news."
      },
      {
        name: "Minda Corporation",
        changePct: 14.59,
        cap: "Smallcap",
        note: "Rs 829.40, up 14.59% — and this one has a clear cause. On Monday the India-Canada Comprehensive Economic Partnership Agreement cut duties on auto components from up to 25% to nil, and the government separately proposed mandating dual-channel ABS on most two-wheelers from April 2028, which is directly this company's product line. It rose 6.16% on Monday to Rs 768.05 and kept going, closing the week at its 52-week high — 0.00% below it, to the decimal — with a twelve-month return of 42.59%. It is the one name in this list whose move the week's news explains."
      },
      {
        name: "Central Mine Planning & Design Institute",
        changePct: 14.41,
        cap: "Smallcap",
        note: "Rs 222.72, up 14.41% — the fourth biggest gain, in the consultancy arm of Coal India and one of the least liquid names in the Nifty 500. It is still 19.7% below its 52-week closing high despite the week's move, and no company-specific announcement could be verified. A move of this size in a stock this thin is about who is buying rather than about what the company said, and a weekly percentage on a small float is not the same evidence as one on a large float."
      },
      {
        name: "INOX India",
        changePct: 14.38,
        cap: "Smallcap",
        note: "Rs 2,675.40, up 14.38% — the fifth biggest gain, in a capital-goods company that makes cryogenic tanks and industrial gas equipment. It is 0.4% below its 52-week closing high and has risen 26.01% in a month, so the week was the acceleration of an existing trend rather than a new one. No company-specific trigger could be verified for the five sessions."
      }
    ],
    losers: [
      {
        name: "Shipping Corporation of India",
        changePct: -16.5,
        cap: "Smallcap",
        note: "Rs 204.47, down 16.50% — the biggest fall in the Nifty 500, in a stock that had fallen in eight of its previous nine sessions. The cause is visible in the freight market: VLCC tanker rates have come off a peak near $800,000 a day in early October to roughly $250,000-300,000, and this company's earnings are close to a direct function of them. It fell 6.46% on Wednesday and 4.37% on Thursday on roughly three times its 20-day average volume with unusually heavy delivery volumes — 37.5% of Thursday's traded shares were marked for delivery against an average near 6.5 lakh — and closed Friday down another 3.05%. It is 40.7% below its 52-week closing high."
      },
      {
        name: "Emmvee Photovoltaic Power",
        changePct: -12.69,
        cap: "Smallcap",
        note: "Rs 227.70, down 12.69% — the second biggest fall, and one of three solar manufacturers in the bottom five. Two things hit the sector in the same week: the PM Surya Ghar rooftop-solar portal stopped accepting new applications, and JM Financial cut several of these names, this one to 'reduce' from 'buy' with a target of Rs 230 from Rs 365 — a target the stock is now trading within a rupee of. It is 37.7% below its 52-week closing high."
      },
      {
        name: "Bank of Maharashtra",
        changePct: -12.28,
        cap: "Midcap",
        note: "Rs 94.00, down 12.28% — the third biggest fall, and the only bank in the list. The concern is its microfinance book: the stock slid 12.3% over the week on worries about stress in that segment, and it is the single name most responsible for the Nifty PSU Bank index losing 2.78% even after Friday's 3.13% sector rebound. It is 12.3% below its 52-week closing high."
      },
      {
        name: "Waaree Energies",
        changePct: -10.94,
        cap: "Midcap",
        note: "Rs 2,119.00, down 10.94% — the fourth biggest fall and the largest solar manufacturer in the market. The same two things hit it: the PM Surya Ghar portal closure and the sector-wide de-rating that followed JM Financial's downgrades, and it fell 8.28% on Friday alone. It is 39.5% below its 52-week closing high, a level it reached while the small-cap indices were making new highs — which is the point about this group: the policy support that lifted them can be withdrawn faster than the earnings can be replaced."
      },
      {
        name: "Premier Energies",
        changePct: -10.48,
        cap: "Midcap",
        note: "Rs 730.00, down 10.48% — the fifth biggest fall, and the third solar manufacturer in the bottom five. JM Financial cut it to 'reduce' and the stock fell 7.22% on Friday. It is 34.7% below its 52-week closing high. Three solar makers in one week's bottom five is not three coincidences; it is one policy decision and one broker note travelling through a sector that had been priced for the scheme to keep running."
      }
    ],
    source: "Nifty 500 constituents as NSE lists them — the full 497-stock universe, Nifty 50 plus Nifty Next 50 plus Nifty Midcap 150 plus Nifty Smallcap 250, so a name that sits outside those sub-indices is still ranked — ordered by the five-session change from the 11 December 2026 close to the 18 December 2026 close, adjusted for splits and bonuses and excluding dividends. Levels and percentage changes are from oquilia's Nifty 500 weekly gainers and losers tables, built from NSE's daily bhavcopy and corporate-action file; ET Markets' 'Weekly Winners' slideshow of 19 December prints the same first four gainers at the same percentages, and quantscore and nepsetrading repeat BLS +22.46%, Poly Medicure +18.42% and Minda +14.59%. Shipping Corporation's weekly fall is confirmed independently by stockexact's session history (Rs 244.88 on 11 December to Rs 204.47 on 18 December, -16.48% on the raw closes) and by Trendlyne. Waaree's -8.28% and Premier's -7.22% on Friday are from flashfinance's Nifty 500 table; the PM Surya Ghar portal closure and the JM Financial downgrades were reported by CNBC-TV18 and are carried forward from the Friday edition of this page. Market-cap bands follow NSE's size classification: Bank of Maharashtra, Waaree Energies and Premier Energies are mid-caps and the other seven are small-caps. The one figure this page could not confirm on two independent sources — INOX India's monthly return — is taken from a single source and is the only such number in this block."
  },

  watch: [
    {
      title: "Retail inflation at 6.17% for a second month above the RBI's band is now the single input that decides the February policy meeting",
      detail: "November CPI came in at 6.17%, above the central bank's 6% upper tolerance limit for a second consecutive month, and it arrived on Monday morning with the market already fragile. The consequence is arithmetic rather than rhetorical: the real repo rate is now close to zero, the rupee is at 92.32 and crude is at $87-90, which is the combination that keeps the Monetary Policy Committee on hold rather than cutting. Watch the December print in mid-January, the Union Budget on 1 February for the excise and spending side of the same problem, and the February MPC for whether the RBI chooses to look through a food-led spike or treats it as persistent. Every rate-sensitive sector on this page — banks, realty, auto, cement — is a bet on that one judgement."
    },
    {
      title: "Brent near $87 after a 5% weekly gain on Gulf tanker attacks is a $15 billion annual import bill, and it lands on the rupee before it lands on earnings",
      detail: "Crude rose about 5% over the week after attacks on commercial vessels in the Strait of Hormuz and the Persian Gulf, with Brent settling near $87 — the fourth weekly gain in six. For an Indian portfolio the transmission is direct and fast: every $1 on Brent is roughly $15 billion a year of extra import bill, the current account widens, the rupee weakens, and imported inflation feeds straight back into the CPI number above. The rupee actually gained 11 paise over the week to 92.32, which means the market absorbed the oil move for now. The level to watch is 92.50, where the RBI has been defending, and the sectors to watch are the oil marketers, paints and aviation, all of which buy the barrel rather than sell it."
    },
    {
      title: "IT lost 4.38% in a week and Infosys 8.73%, and the January earnings season is the first real test of whether that is a rate trade or a business problem",
      detail: "The Nifty IT index fell 4.38%, snapping a three-week winning streak, with Infosys down 8.73% to Rs 1,098.90 — 35% below its 52-week high — HCL Technologies down 5.86% and TCS down 4.0%. Part of this is the rate trade: US producer prices above forecast and a Fed priced for a hike rather than a cut compress the multiple on a dollar-earning exporter. Part is the AI question, which is not a rate trade at all: if clients redirect spend from traditional services to AI infrastructure, the revenue line changes and no multiple fixes it. The third-quarter results from early January, and the FY27 guidance that comes with them, are where the two explanations get separated. Until then, IT is the sector with the clearest downside risk on this page and the cheapest valuation, at a P/E of 19.95 against pharma's 50.98."
    },
    {
      title: "Foreign funds bought Rs 10,393 crore of Indian equities this week and domestic institutions sold — the reverse of the pattern that held all year",
      detail: "FIIs were net buyers of Rs 10,393.43 crore over the five sessions, buying in every one of them, while DIIs turned net sellers of about Rs 900 crore. That is a genuine change of direction: for most of 2026 the domestic flows carried this market and foreign money left. It is also why the small-caps and mid-caps outperformed — foreign buying at the index level tends to be large-cap and passive, but a first week of inflows after months of outflows gets spent wherever the liquidity is. Two things would falsify the signal: a strong dollar into the January Fed meeting, or a crude spike that forces the current account back into the argument. The provisional and final exchange prints also differ by a few hundred crore every day, so treat any single day's number as a direction, not a figure."
    },
    {
      title: "Three solar manufacturers in one week's bottom five is a policy risk that has now been priced in a single session, not a stock-specific story",
      detail: "Emmvee fell 12.69%, Waaree Energies 10.94% and Premier Energies 10.48% — three of the five biggest falls in the Nifty 500 — after the PM Surya Ghar rooftop-solar portal stopped accepting new applications and JM Financial cut the group. The scheme had been the demand certainty that justified the valuations, and a portal notice removed it in an afternoon. What to watch is whether the Budget on 1 February restores an outlay and a timeline for the scheme, and whether the module manufacturers' order books for the March quarter show a gap. Until one of those two things happens, the sector's recovery is a trading call, not an investment one."
    }
  ],

  reads: [
    {
      title: "Markets snap two-week winning streak; IT, financial stocks drag",
      source: "moneycontrol",
      url: "https://www.moneycontrol.com/news/photos/business/markets/markets-snap-two-week-winning-streak-it-financial-stocks-drag-14107511.html"
    },
    {
      title: "Weekly wrap: NIFTY50 and SENSEX end in red amid high volatility; IT, PSU Bank and Cement among top losers",
      source: "upstox",
      url: "https://upstox.com/news/market-news/trading/weekly-wrap-nifty-50-and-sensex-end-in-red-amid-high-volatility-it-psu-bank-and-cement-among-top-losers/article-205315/"
    },
    {
      title: "Indian shares log weekly losses as higher crude, AI stock bounce-back temper sentiment",
      source: "The Economic Times",
      url: "https://bfsi.economictimes.indiatimes.com/articles/indian-shares-log-weekly-losses-as-higher-crude-ai-stock-bounce-back-temper-sentiment/136848805"
    },
    {
      title: "Sensex, Nifty snap 2-week winning streak amid inflation concerns",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/live-news/sensex-nifty-snap-2-week-winning-streak-amid-inflation-concerns/1755014"
    },
    {
      title: "Weekly Roundup 19 December 2026: Sun Pharma Up 12.7%",
      source: "marketcalls",
      url: "https://www.marketcalls.in/futures-and-options/weekly-market-roundup-19-december-2026.html"
    }
  ],

  ratio: {
    name: "Net Profit Margin",
    category: "Profitability",
    company: "Infosys Ltd",
    companyNote: "India's second-largest IT services exporter, and the unusual case of a company whose profit is nearly all operating profit: it carries almost no debt, so there is no interest bill to distort the bottom line, and no exceptional gains, so the last line is close to an honest measure of what the business earns. That makes it the cleanest company in the index for learning what a net margin actually measures — and for learning how much of it comes from the tax line rather than from the work.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288, printed p. 319 is PDF p. 289 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the ninth in the series on Infosys, and the first that follows the profit all the way from the top line to the last line rather than stopping at operating profit. The Consolidated Statement of Profit and Loss is on printed p. 318 (PDF p. 288) and its continuation on printed p. 319 (PDF p. 289), and every line item used below is on those two pages.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/report-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Net profit margin = profit for the year ÷ revenue from operations × 100, expressed as a percentage of the top line. The numerator is the last profit line in the statement — after every operating cost, after other income, after the finance cost, after any exceptional item and after tax — and the denominator is revenue, not total income, so that the answer measures the business rather than the treasury. The result says how many paise of every rupee of sales the company keeps, and unlike an operating margin it is the number that reaches earnings per share.",
    formulaNote: "Four conventions move this number, and on Infosys all four are visible in the same page. (1) Revenue or total income. Dividing by total income of Rs 1,82,972 crore instead of revenue of Rs 1,78,650 crore gives 16.11% rather than 16.50%, and quietly credits the treasury with a margin the business did not earn. (2) Profit for the year or profit attributable to owners. The statement shows Rs 29,474 crore before the non-controlling interest of Rs 34 crore and Rs 29,440 crore after it; the difference is 0.02 percentage points here, but in a company with large minority stakes it can be several. (3) Before or after the exceptional item. The Rs 1,289 crore Labour Codes charge is a one-off past-service cost, and a company presenting an adjusted margin would add it back, which lifts the margin to 17.22%. (4) Tax. The reported tax line is Rs 10,521 crore, but it includes a net reversal of Rs 877 crore of provisions after orders under Sections 250 and 254 of the Income-tax Act; on the statutory 25.17% rate the margin would be 16.75%. The headline below is the reported, unadjusted figure, and every variant is named.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the denominator",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Profit for the year, FY26 — the numerator",
        value: "Rs 29,474 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit for the year line, after current tax of Rs 11,767 crore and deferred tax of (Rs 1,246 crore)"
      },
      {
        label: "Profit before tax, FY26 — needed to compute the effective tax rate in the bridge",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit before tax line"
      },
      {
        label: "Tax expense, FY26 — current tax Rs 11,767 crore less deferred tax Rs 1,246 crore",
        value: "Rs 10,521 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, tax expense; reconciliation in note 2.17, beginning on p. 319 (PDF p. 289)"
      },
      {
        label: "Exceptional item, FY26 — the Labour Codes past-service cost",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item line"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year column",
        value: "Rs 1,62,990 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the revenue line"
      },
      {
        label: "Profit for the year, FY25 — the prior-year column",
        value: "Rs 26,750 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the profit for the year line"
      },
      {
        label: "Profit attributable to owners of the Company, FY26 — the variant screens usually use",
        value: "Rs 29,440 crore",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), profit attributable to owners, with non-controlling interests of Rs 34 crore"
      }
    ],
    working: "Step 1 — Divide the two printed lines: 29,474 ÷ 1,78,650 = 0.164981, so 16.50%. Step 2 — Do FY25 on exactly the same lines: 26,750 ÷ 1,62,990 = 0.164121, so 16.41%. The margin improved by 0.086 percentage points, which is 9 basis points. Step 3 — Do the owners-attributable variant, which is what most screens show: 29,440 ÷ 1,78,650 = 16.48% for FY26 and 26,713 ÷ 1,62,990 = 16.39% for FY25 — the same 9 basis points, from a numerator 0.1% smaller. Step 4 — Build the bridge from operating margin to net margin, because the total hides where the money went. Operating profit before the finance cost is 1,78,650 − 1,41,688 + 416 = 37,378, which is 20.92% of revenue. Take off the finance cost of 416 = 0.23 points, leaving 20.69%. Add other income of 4,322 = 2.42 points, giving 23.11% — which is exactly the printed profit before exceptional items and tax of 41,284 ÷ 1,78,650. Take off the exceptional item of 1,289 = 0.72 points, giving 22.39%, which is the printed 22.4% profit before tax. Take off tax of 10,521 = 5.89 points, and 16.50% is what is left. Step 5 — Do the same bridge for FY25: 1,62,990 − 1,28,982 + 416 = 34,424, or 21.12% of revenue; less finance cost 0.26 points; plus other income of 3,600 = 2.21 points, giving 23.07%, the printed 23.1%; no exceptional item that year; less tax of 10,858 = 6.66 points, leaving 16.41%. Step 6 — Compare the two bridges, which is the whole point of this edition. Operating margin fell 20 basis points, other income added 21, the finance cost gave back 2, the Labour Codes charge took 72, and the tax line gave back 77. Net: 9 basis points better. Step 7 — Check the tax line directly, because that is where the improvement came from: 10,521 ÷ 39,995 = 26.31% effective rate against 10,858 ÷ 37,608 = 28.87%, so 2.56 percentage points lower. Note 2.17 explains it — a net reversal of Rs 877 crore of provisions after orders under Sections 250 and 254 of the Income-tax Act, against a net provision of Rs 132 crore the year before. Step 8 — Translate the ratio into money: every 1 percentage point of net margin on Rs 1,78,650 crore of revenue is Rs 1,787 crore of profit, so 16.50% is Rs 29,474 crore, and the 9 basis points of improvement is about Rs 154 crore — a rounding error on this revenue base, which is the honest way to read it.",
    result: "16.50% for FY26 against 16.41% for FY25 — Infosys kept about 16 rupees 50 paise of every 100 rupees of revenue as profit for the year, nine basis points more than a year earlier, even though its operating margin fell 20 basis points. On the owners-attributable basis the margin is 16.48% against 16.39%. The entire improvement came from the tax line, which fell 2.56 percentage points to 26.31% of profit before tax; without the Rs 877 crore net tax reversal the margin would have been about 16.01%.",
    meaning: "A net profit margin is the last line of a long subtraction, and its value is that it is the only margin that includes everything — the operating performance, the treasury, the one-offs and the tax department. Infosys is at 16.50%, which for a services business with almost no capital employed is high and, more usefully, stable: 16.4% last year, 17.1% the year before. That stability is the teaching point. A margin that moves 9 basis points on revenue that grew 9.6% is a business with pricing power and cost discipline; a margin that moves 200 basis points tells you something changed in the model. So the first question to ask of any net margin is not whether it is high but whether it is repeatable — and here the bridge answers it, because the 9 basis points did not come from selling more software. They came from a tax reversal, which will not recur. Strip out the tax benefit and the operating margin's 20-basis-point decline flows almost straight to the bottom line. That is the discipline this ratio teaches: a net margin is a story about four things, and you have to know which one moved before you can say anything about the company. Compare it with the previous editions of this page — operating margin 20.9%, revenue growth 9.6%, interest cover 89.9 times — and the picture is a company whose operating engine is holding while its margin is being propped up by the treasury and the tax line.",
    crossCheck: "The inputs tie to the rupee and the conventions explain every difference. The numerator and denominator come from the same statement and reconcile to it: revenue of Rs 1,78,650 crore, less total expenses of Rs 1,41,688 crore, plus other income of Rs 4,322 crore, less the exceptional item of Rs 1,289 crore, less tax of Rs 10,521 crore, equals Rs 29,474 crore — the printed profit for the year, to the rupee. Three independent checks on the same figure. First, the report prints the answer itself: the Board's Report and the Performance Overview both show profit after tax as 16.5% of revenue for FY26 and 16.4% for FY25, which is this division done for the reader. Second, Infosys' Three Year Overview data sheet, published separately from the annual report and built on the consolidated IFRS statements, prints PAT/revenue of 16.5%, 16.4% and 17.1% for FY26, FY25 and FY24, and an effective tax rate of 26.31% — identical to Step 7 above. Third, Screener.in's consolidated profit and loss for Infosys carries the same audited revenue of Rs 1,78,650 crore and the same profit of Rs 29,474 crore, so its net-margin field rounds to the same 16.5%; Trendlyne's consolidated summary uses the same two line items and therefore the same figure, and where either shows 16.48% instead it is using the owners-attributable profit of Rs 29,440 crore rather than the total. The one genuine convention gap worth naming is the adjusted margin: a company presentation that adds back the Rs 1,289 crore Labour Codes charge would show 17.22%, and that is a definition, not an error.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore (prior year Rs 1,62,990 crore), total expenses of Rs 1,41,688 crore (Rs 1,28,982 crore), other income, net of Rs 4,322 crore (Rs 3,600 crore), finance cost of Rs 416 crore (Rs 416 crore), the exceptional item for the impact of the Labour Codes of Rs 1,289 crore, profit before tax of Rs 39,995 crore (Rs 37,608 crore), current tax of Rs 11,767 crore, deferred tax of (Rs 1,246 crore), tax expense of Rs 10,521 crore (Rs 10,858 crore) and profit for the year of Rs 29,474 crore (Rs 26,750 crore); and the Consolidated Statement of Profit and Loss (contd.), printed p. 319 (PDF p. 289), for profit attributable to owners of the Company of Rs 29,440 crore (Rs 26,713 crore) and non-controlling interests of Rs 34 crore (Rs 37 crore). Note 2.17, Income taxes, beginning on printed p. 319 (PDF p. 289), supplies the tax reconciliation and the net reversal of Rs 877 crore of provisions for FY26 against a net provision of Rs 132 crore for FY25. The report's own printed ratios — profit after tax at 16.5% of revenue for FY26 and 16.4% for FY25 — are on the Board's Report and in the Performance Overview, and Infosys' Three Year Overview (IFRS) data sheet on the investor site prints the same PAT/revenue and the 26.31% effective tax rate."
  }
};
