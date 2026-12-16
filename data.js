const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Wednesday, 16 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 16 December 2026 close (3:30 PM IST), the third session of the week; the exchanges were shut on Saturday 12 and Sunday 13 December, so the previous close everywhere on this page is Tuesday 15 December 2026. Every week change on an index card is measured from the Friday 11 December 2026 close, the last close of the previous week, so a Wednesday week change spans three sessions; the five spark values are the closes of 10, 11, 14, 15 and 16 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25666.7,
      dayChange: -233.9,
      dayChangePct: -0.9,
      weekChangePct: -0.98, // measured from the 11 December close of 25,921.80 — three sessions, Monday, Tuesday and Wednesday
      spark: [25719.45, 25921.8, 25931.5, 25900.6, 25666.7], // the five most recent closes: 10, 11, 14, 15 and 16 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,666.70, down 233.90 points or 0.90% from 25,900.60 — the lowest close in a week and the second consecutive fall. It opened lower at 25,791.15, made its high of 25,880.40 early and then slid to 25,637.00 before a late bid lifted the close 30 points off the floor, so the index never traded above Tuesday's close after the first half hour. The week is now down 0.98%. The damage was concentrated in two weights: Nifty IT fell 2.71% and Nifty PSU Bank 3.75%, and the two biggest Nifty 50 falls were IT and banking names — HCL Technologies -4.37% at Rs 1,462.00 and State Bank of India -4.06% at Rs 1,074.00 — followed by Infosys -3.12%, TCS -2.58%, Reliance Industries -2.44% and ICICI Bank -2.05%. The offsets were defensive: Sun Pharma +2.04% at Rs 2,084.30, Nestle India +2.03%, Tata Steel +1.41%, Max Healthcare +0.92% and JSW Steel +0.77%. India VIX rose 2.32% to 14.58, which is a modest move for a 900-point Sensex day and says the selling was rotation rather than panic. (NSE's index watch for the 25,666.70 close, the 25,900.60 previous close, the 25,791.15 open and the 25,880.40 / 25,637.00 range; Moneycontrol, The Hindu, Business Standard and Upstox for the identical close and the -233.90 points and -0.90%; Upstox and DSIJ for the constituent moves; Strota for the VIX at 14.58, +0.33 and +2.32%.)"
    },
    {
      name: "Nifty Next 50",
      close: 72738.85,
      dayChange: -616.15,
      dayChangePct: -0.84,
      weekChangePct: -1.19, // measured from the 11 December close of 73,612.55
      spark: [73414.5, 73612.55, 73366.35, 73355.0, 72738.85], // the five most recent closes: 10, 11, 14, 15 and 16 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "72,738.85, down 616.15 points or 0.84% from 73,355.00 — a smaller fall than the Nifty's 0.90%, which is the first time this week the second rung of large-caps has held up better than the benchmark. The range was 72,624 to 73,625, and the close sits 114 points above the low. The index is now 1.19% lower since Friday, the worst of the three large-cap cards on the week, and 3.0% below its 52-week high of 75,000.40. The interesting split inside it is IT: the large IT names were sold with the sector, but the mid-tier ones rose — Firstsource Solutions +2.87% at Rs 299.00, Cyient +2.83% at Rs 1,450.30 and BLS International +5.21% at Rs 248.29 — which is the market pricing the smaller, non-AI-exposed contracts differently from the mega-deal franchises. (NSE's index watch and Strota for the 72,738.85 close, the -616.15 points and the -0.84%; NDTV Profit carries the same -616.15; researchandinvest and flashfinance for the constituent moves and the day range.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22660.15,
      dayChange: -166.1,
      dayChangePct: -0.73,
      weekChangePct: -0.69, // measured from the 11 December close of 22,816.80
      spark: [22787.6, 22816.8, 22825.1, 22826.25, 22660.15], // the five most recent closes: 10, 11, 14, 15 and 16 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,660.15, down 166.10 points or 0.73% from 22,826.25, ending a four-session run of gains. It opened at 22,761.70, made a high of 22,833.90 and a low of 22,624.40, and closed 36 points off the low — a narrower loss than the Nifty's, which is what you would expect on a day when the selling was in index heavyweights rather than in the market as a whole. The mid-cap gains of the day were industrial and defence: Data Patterns +8.70% at Rs 5,049.00, Kirloskar Oil Engines +8.10%, Craftsman Automation +3.08% and Bharat Heavy Electricals +3.05%. The falls were in chemicals and consumer names, PI Industries -3.78% and Devyani International -4.23%. (NSE's index watch for the 22,660.15 close, the 22,826.25 previous close and the 22,761.70 / 22,833.90 / 22,624.40 range; livemint, ET and Business Today print 22,658.70 to 22,660 at -0.73% to -0.75%; flashfinance's Nifty 500 tables for the constituent moves.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 17937.05,
      dayChange: -100.5,
      dayChangePct: -0.56,
      weekChangePct: -0.83, // measured from the 11 December close of 18,086.95
      spark: [18130.7, 18086.95, 18078.8, 18037.55, 17937.05], // the five most recent closes: 10, 11, 14, 15 and 16 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "17,937.05, down 100.50 points or 0.56% from 18,037.55 — the best-behaved of the three size cards on a red day, and the fourth consecutive lower close. The range was 17,915 to 18,089. Two vendors disagree slightly at the second decimal: NDTV Profit's 3:30 pm print is 17,938.40 with -99.15 and -0.55%, which is a 1.35-point difference in the level and 0.01 percentage point in the change, so the direction and the size of the move are not in question. The breadth inside the market was far worse than the index: 353 of the 497 traded Nifty 500 stocks fell against 144 that rose, and the median stock lost 0.69% — more than this index did, which is the usual signature of a sell-off concentrated in a handful of large weights. The index is 3.3% below its 52-week high of 18,551.00. (Strota for the 17,937.05 close, the -100.50 and the -0.56%; NDTV Profit for the 17,938.40 / -99.15 cross-check; flashfinance for the 144 up and 353 down breadth and the -0.69% median move.)"
    },
    {
      name: "BSE SME Index",
      close: 113013.95,
      dayChange: 102.27,
      dayChangePct: 0.09,
      weekChangePct: -0.58, // measured from the 11 December close of 1,13,673.44
      spark: [113426.44, 113673.44, 113773.63, 112911.68, 113013.95], // the five most recent closes: 10, 11, 14, 15 and 16 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,013.95, up 102.27 points or 0.09% from 1,12,911.68 — the only one of the five cards to close higher, on a day when the Nifty lost 0.90%. It opened at 1,12,786.96, ran to 1,13,463.13 and dipped to 1,12,465.59 before finishing in the middle of a 998-point band. Breadth was mildly negative on the ET print at 87 advances against 103 declines, so the gain is a large-weight effect rather than a broad SME rally. This is also the card the vendors agree on most closely today: Goodreturns, livemint and ET all print 1,13,013.95 with a change of +102.27 and +0.09%, against a previous close of 1,12,911.68. The index is still 8.4% below its 52-week high of 1,23,353.65. (livemint and Goodreturns for the close, the change and the range; ET's BSE index page and its Hindi edition for the same 1,13,013.95 and the 87 / 103 breadth.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Sensex falls 922.59 points to 83,537.32 and the Nifty 233.90 points to 25,666.70 as a US rate-hike scare sinks IT and PSU banks, and only FMCG and metal end higher",
    summary: "The Nifty opened at 25,791.15, made its high of 25,880.40 early and slid to 25,637.00 before closing at 25,666.70, down 233.90 points or 0.90%; the Sensex fell 922.59 points or 1.09% to 83,537.32, its third consecutive decline. The trigger was global, not Indian. Asian equities fell as much as 2% to their lowest in more than eight months on doubts about the durability of the AI trade and the prospect of rate hikes in 2027, and November US producer price data showed services costs rising, which lifted the odds of a Federal Reserve hike in January. That hit the two sectors most exposed to US demand and to US rates: Nifty IT fell 2.71% to 32,949.80 with HCL Technologies -4.37%, Infosys -3.12% and TCS -2.58%, and Nifty PSU Bank fell 3.75% to 9,231.45 — the worst of the sixteen sectors — with State Bank of India -4.06%, Union Bank of India -4.84%, Bank of India -6.36% and Bank of Maharashtra -9.03%, as reports of stress in the microfinance segment added to the rate worry. Fourteen of the sixteen sectors fell. Only Nifty FMCG, up 0.28% to 48,712.30 on Nestle India +2.03% and Britannia +1.57%, and Nifty Metal, up 0.06% to 11,647.00 on Tata Steel +1.41% and JSW Steel +0.77%, closed higher. Nifty Auto -1.27%, Nifty Bank -1.30% and Nifty Oil & Gas -1.58% fell with them, the last on Reliance Industries -2.44%. Breadth was negative but not disorderly: 1,583 NSE stocks rose against 2,600 that fell and 196 were unchanged, while inside the Nifty 500 only 144 of 497 rose and the median stock lost 0.69%. India VIX rose 2.32% to 14.58, still a low reading. The rupee slipped 12 paise to 92.11 against the dollar from Tuesday's nine-month high of 91.99, and Brent traded around $83-84 a barrel, recovering from a four-month low after a 1.43-million-barrel draw in US crude stocks — vendors differ on the day's direction, with CNBC-TV18 printing Brent up 0.85% at $83.88 and NDTV reading the move as a 2% slide to near $83. One domestic detail cut the other way: the BSE SME IPO index rose 0.09% and the two NBFC initial public offerings that listed this morning, InCred Holdings and Veritas Finance, opened at or just below their issue prices rather than gapping, which is a cooling primary market rather than a broken one.",
    stats: ["Nifty -0.90%", "Sensex -1.09%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-10",
      label: "Thu 10 Dec",
      niftyClose: 25719.45,
      niftyChangePct: -0.94,
      sensexChangePct: -0.8,
      note: "The four-day winning run ended the morning after the Fed raised rates, and it ended in the two places the run had been built. The Nifty opened lower, ran to 26,008.25, and then fell 303.85 points from that high to a low of 25,704.40 before closing at 25,719.45, down 243.90 points or 0.94% and 15 points off the low. The Sensex fell 672.68 points or 0.80% to 83,839.77, having dropped 1,012 points from its intraday high to 83,792.71. The US Federal Reserve raised its benchmark rate 25 basis points to 4.00-4.25% on Wednesday night in a unanimous 12-0 vote and lifted its median 2027 projection to 4.6% from 4.1%, and Chair Kevin Warsh said inflation was still too high; the IT stocks that had risen 8.85% over the previous four sessions gave back part of it, with HCL Technologies -3.00%, Infosys -1.98%, TCS and Tech Mahindra also lower and Nifty IT down 1.85% to 34,495.10. Reliance Industries fell 3.48% to Rs 1,278.80, its fourth consecutive fall, and JSW Steel -3.21% and Hindalco -1.92% fell with the metal complex, Nifty Metal -1.62% to 11,744.85. The five best Nifty stocks were all domestic cyclicals: Bharat Electronics +1.85%, Mahindra & Mahindra +1.19%, Maruti Suzuki +1.18%, Eternal +1.07% and Grasim +1.02%, and 13 of the 50 closed higher. Every NSE sectoral index except Chemicals, up 0.03% to 29,832.05, closed in the red: Defence +0.35% and Transport +0.01% were the only other green marks on flashfinance's board, while Media -1.91%, IT -1.85%, Metal -1.62%, Oil & Gas -1.46% and Infrastructure -1.33% were the worst. The benchmark was the weakest size band of the day, not the strongest: Next 50 -0.36% to 73,414.50, Smallcap 250 -0.67% to 18,130.70 and Midcap 150 -0.77% to 22,787.60 all fell less than the Nifty, because the selling was concentrated in its heaviest weights. Breadth was poor: 1,306 NSE stocks rose against 2,297 that fell, 106 were unchanged, and within the Nifty 500 only 146 of 497 rose against 351 down with the median stock 0.71% lower. Foreign investors bought Rs 4,985.56 crore of equities and domestic institutions Rs 3,944.39 crore. (NSE's index watch file for the 25,719.45 close, the -0.94%, the 26,008.25 high, the 25,704.40 low and the 25,963.35 previous close; Moneycontrol, Business Standard, The Hindu BusinessLine, CNBC-TV18, NDTV Profit, Capital Market, Upstox, Trendlyne and India Today for the two benchmark closes and point changes; the Fed's statement and the press coverage of the 12-0 vote for the rate decision; flashfinance for the sector percentages, the Nifty 500 breadth and the median move; Capital Market for the NSE breadth; PTI via Rediff and Moneycontrol for the FII and DII figures.)"
    },
    {
      date: "2026-12-11",
      label: "Fri 11 Dec",
      niftyClose: 25921.8,
      niftyChangePct: 0.79,
      sensexChangePct: 0.91,
      note: "The week ended the way it spent most of its time: recovering from a bad opening. The Nifty opened at 25,590.35, fell to 25,549.90 and then climbed 404 points to a high of 25,953.90, closing 32 points under it at 25,921.80, up 202.35 points or 0.79%. The Sensex had been down 522.32 points at the open and closed up 765.42 points or 0.91% at 84,605.19. The cause was oil, not India: Brent fell 4.58% in the session, and about 7.5% over the week to $84.77, its first close below $85 since August, after the US House of Representatives passed a resolution to curb the Iran war and Benjamin Netanyahu lost the Israeli premiership, and the rupee strengthened to 92.42. Autos (+1.64%), private banks (+1.50%) and realty (+1.13%) led; IT (-0.88%) and metal (-0.87%) fell with the global AI trade after Nasdaq lost 3.03% overnight. Midcaps rose 0.13% and small-caps fell 0.24%, and the median Nifty 500 stock lost 0.04% even as the index gained 0.48%. Two stocks did the day's damage on their own: PI Industries -15.27% on a BofA downgrade and Patanjali Foods -15.47%. For the week the Nifty rose 0.87% and the Sensex 0.96%. (NSE's index watch for the 25,921.80 close, the 25,590.35 open, the 25,953.90 high, the 25,549.90 low, the 25,719.45 previous close and the 26,373.20 52-week high; Moneycontrol, Business Standard, Zee Business, Upstox, Capital Market, Rediff-PTI and Kotak Neo for the identical close and the +202.35 points and +0.79%; flashfinance's Nifty 50 table for the constituent closes and the 34/16 advance-decline; researchandinvest for the VIX at 14.85 and +2.27%; PTI via Rediff for the FII and DII figures and the 522.32-point opening loss; Marketcalls for Brent's $84.77 close and the week's 7.5% fall.)"
    },
    {
      date: "2026-12-14",
      label: "Mon 14 Dec",
      niftyClose: 25931.5,
      niftyChangePct: 0.04,
      sensexChangePct: 0.0,
      note: "A flat close over a violent intraday range. The Nifty rose 9.70 points or 0.04% to 25,931.50 from a 25,989.15 open, having touched 26,046.40 early and 25,798.10 in the afternoon — a 248-point band that ended almost exactly where it started. The Sensex fell 2.64 points to 84,602.55, between 84,098.32 and 84,980.45. The sector spread was the story: Nifty PSU Bank -2.59% to 9,593.90 with all 12 constituents down, after the Supreme Court ordered pension revision for bank retirees on the RBI formula with arrears from 1 March 2019; Union Bank of India -5.05%, PNB -4.01%, Central Bank of India -3.88%, Canara Bank -3.58% and Bank of India -3.34%. Against that, Realty +1.46% to 960.35 (8 up, 2 down), Healthcare +1.37% to 18,667.55 and Pharma +1.32% to 30,623.25 led, with Media +0.76%. IT fell 0.74% to 33,937.50 with Infosys -1.55% and TCS lower, and FMCG fell 0.71% to 48,800.55 with ITC -1.65% and Trent -1.92% the Nifty's two worst stocks. Breadth was negative: 216 of 497 Nifty 500 stocks up and 281 down, median move -0.22%. The broader market held better than the benchmark — Midcap 150 +0.04% to 22,825.10, Smallcap 250 -0.05% to 18,078.80, Nifty 500 -0.02% to 24,223.10, BSE SME +0.09% to 1,13,773.63 — and India VIX rose 0.81% to 14.97. After the close, November CPI printed 6.17% against 6.09% in October, above the RBI's upper tolerance limit for a second month, with food inflation at 9.04%; WPI softened to 11.92%. InterGlobe Aviation ended 1.21% lower after cancelling 287 flights on a global Microsoft Azure outage. (NSE's index watch file and Capital Market for the benchmark closes, points and percentages; The Hindu BusinessLine, ETBFSI-Reuters, The Tribune and India Today for the CPI, WPI, Brent and Azure details; researchandinvest and Angel One for every sector level and change above; flashfinance for the Nifty 500 breadth of 216/281 and the median move; Upstox and Strota for the Nifty 50 constituent moves.)"
    },
    {
      date: "2026-12-15",
      label: "Tue 15 Dec",
      niftyClose: 25900.6,
      niftyChangePct: -0.12,
      sensexChangePct: -0.17,
      note: "A rally that lasted twenty minutes. The Nifty opened above the 26,000 mark at 26,017.20, printed its high of 26,050.20 at 09:21 and then gave the whole thing back, sliding to 25,815.25 before closing at 25,900.60, down 30.90 points or 0.12% — the fifth time in six sessions the index has touched 26,000 without holding it. The Sensex opened at 84,907.71, ran to 84,984.44 and closed at 84,459.91, down 142.64 points or 0.17%, 525 points off its high. Two things drove the fade. The November CPI print of 6.17%, released after Monday's close, kept consumer inflation above the RBI's 6% ceiling for a second month, and the relief over the substantial conclusion of the India-US interim trade talks was not enough to hold the opening bid on a weekly expiry day. The sector spread was 2.39 percentage points: Nifty Pharma +1.22% and Nifty Auto +0.81% led, Nifty Media -1.17% and Nifty Energy -0.84% trailed, and Nifty Oil & Gas -1.26% was the worst of the sector indices. Sun Pharma +2.59%, SBI Life +2.20% and L&T +2.05% held the Nifty up; Infosys -2.11%, Power Grid -1.77% and BSE -1.43% pulled it down. Breadth was negative — 276 of the 497 traded Nifty 500 stocks fell — and India VIX dropped 4.81% to 14.25, so the fade was orderly rather than fearful. The rupee closed below 92 to the dollar for the first time since 10 March."
    },
    {
      date: "2026-12-16",
      label: "Wed 16 Dec",
      niftyClose: 25666.7,
      niftyChangePct: -0.9,
      sensexChangePct: -1.09,
      note: "The fall came from outside India and landed on the two sectors most tied to the US. The Nifty opened at 25,791.15, made its high of 25,880.40 in the first half hour and then slid to 25,637.00 before closing at 25,666.70, down 233.90 points or 0.90%. The Sensex fell 922.59 points or 1.09% to 83,537.32, having been down 1,010.1 points or 1.19% at 83,449.81 intraday — its third consecutive decline. Asian equities fell as much as 2% to an eight-month low on doubts over the durability of the AI trade and the prospect of rate hikes in 2027, and November US producer price data showing higher services costs raised the odds of a Fed hike in January, which is why Nifty IT fell 2.71% to 32,949.80 and Nifty PSU Bank 3.75% to 9,231.45. In the 50, HCL Technologies -4.37% at Rs 1,462.00, State Bank of India -4.06% at Rs 1,074.00, Infosys -3.12%, Bajaj Auto -2.63% and TCS -2.58% led the falls; Sun Pharma +2.04% at Rs 2,084.30, Nestle India +2.03%, Tata Steel +1.41%, Max Healthcare +0.92% and JSW Steel +0.77% were the only five gainers of size. Fourteen of the sixteen sectors fell and only Nifty FMCG (+0.28% to 48,712.30) and Nifty Metal (+0.06% to 11,647.00) held. Breadth was negative across the market — 1,583 advances against 2,600 declines and 196 unchanged on NSE, and within the Nifty 500 only 144 of 497 rose with the median stock 0.69% lower — but the smaller size bands held better than the benchmark, with Midcap 150 -0.73% to 22,660.15, Smallcap 250 -0.56% to 17,937.05 and the BSE SME IPO index actually up 0.09% to 1,13,013.95. India VIX rose 2.32% to 14.58. The rupee slipped 12 paise to 92.11 against the dollar after Tuesday's nine-month high of 91.99, and InCred Holdings and Veritas Finance listed flat to 7.4% below their issue prices. (NSE's index watch file for the 25,666.70 close, the 25,900.60 previous close, the 25,791.15 open, the 25,880.40 high, the 25,637.00 low and every sector level above; Moneycontrol for the close, the -922.59 points, the 1,583 / 2,600 / 196 NSE breadth and the 92.09 rupee; The Hindu for the Sensex intraday low of 83,449.81; The Hindu BusinessLine for the AI-trade and Fed attribution and the 92.09 rupee close; Upstox and DSIJ for the constituent moves; flashfinance for the 144 / 353 Nifty 500 breadth and the -0.69% median; Strota and NDTV Profit for the Midcap 150, Smallcap 250 and VIX levels; livemint and Goodreturns for the BSE SME close; CNBC-TV18 and The Hindu BusinessLine for the 92.11 provisional rupee fix.)"
    }
  ],

  sectors: [
    {
      name: "Nifty FMCG",
      changePct: 0.28,
      note: "48,712.30, up 0.28% and the best sector of the day — the only one of the sixteen to gain with any conviction on a session in which fourteen fell. The buying was in the staples that had been sold hardest this month: Nestle India +2.03% at Rs 1,315.00, Britannia Industries +1.57% at Rs 4,935.00, Dabur +1.38%, Honasa Consumer +1.69%, Emami +1.19% and Tata Consumer Products +0.7%. The read is defensive rotation rather than a sector call: when the selling is in IT and PSU banks because of a US rate scare, money moves to the part of the market whose earnings do not depend on either. The one caveat is that FMCG is up 0.28% on a day when food inflation is running at 9.04%, which caps how much of the input cost these companies can absorb rather than pass on. (NSE's index watch for the 48,712.30 close and the +0.28%; Moneycontrol and Jivani Markets print the same 48,712.30 and +0.28%; HDFC Sky and flashfinance for the constituent moves; Business Standard for the FMCG-and-metal-only-gainers framing.)"
    },
    {
      name: "Nifty Metal",
      changePct: 0.06,
      note: "11,647.00, up 0.06% — a marginal gain, but a gain on a day when the Sensex lost 1.09%, and it came from the steel majors rather than from a commodity move. Tata Steel +1.41% at Rs 162.26 and JSW Steel +0.77% led, with Usha Martin +4.23%, Shyam Metalics +1.59%, PTC Industries +1.71% and JSW Infrastructure +1.32% behind them. The index traded a 175-point band, from 11,614.35 to 11,789.75, and closed 15 points above the low, so the gain was ground out in the last hour rather than held all day. Metal is the one cyclical that has fallen enough this quarter — the sector is down 7.97% over a month and 10.45% over three — for a bad global day to look like a buying opportunity. (NSE's index watch for the 11,647.00 close, the +0.06% and the 11,614.35 / 11,789.75 range; Jivani Markets and DSIJ for the same +0.06%; flashfinance for the constituent moves and the 1-month and 3-month sector returns.)"
    },
    {
      name: "Nifty Media",
      changePct: -0.17,
      note: "1,630.65, down 0.17% — the third-best sector of the day by default, because almost everything fell harder. The split inside it was unusual: PVR Inox rose 2.82% to Rs 1,720.00 and EIH +1.58% was firm, while Physicswallah fell 3.70% to Rs 139.95 and Cartrade Tech rose 2.84% in the adjacent internet bucket. Media has been the weakest sector of the month for most of December, so a 0.17% fall on a 900-point Sensex day is relative strength, not strength. (NSE's index watch for the 1,630.65 close and the -0.17%; Jivani Markets and DSIJ for the same -0.17%; flashfinance's Nifty 500 tables for the constituent moves.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: -0.37,
      note: "18,785.40, down 0.37% — the sector where the day's biggest single-stock fall sat inside a nearly flat index. Syngene International fell 8.09% to Rs 416.90, the second-biggest fall in the Nifty 500, while Max Healthcare +0.92%, Rainbow Childrens Medicare +2.52%, Aster DM +1.62% and Poly Medicure +3.09% rose. That is a stock-specific de-rating rather than a sector move, and it is the mirror image of Tuesday, when healthcare and pharma led the market up. (NSE's index watch for the 18,785.40 close and the -0.37%; Jivani Markets for the same -0.37%; flashfinance and researchandinvest for the constituent moves and the Syngene fall.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.48,
      note: "Down 0.48% and the first of the rate-sensitive sectors to go, which is the cleanest read on why the market fell: a higher-for-longer US rate path lifts the cost of capital everywhere, and property is the most leveraged domestic demand story on the board. The one stock that held was Sobha, up 1.61% to Rs 1,295.10 on thin turnover of about Rs 5.9 crore. Realty had been the best sector as recently as Monday at +1.46%, so this is a give-back of that move rather than a new trend. (Jivani Markets and DSIJ for the -0.48%; flashfinance's Nifty 500 table for the Sobha close and traded value.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -0.61,
      note: "30,808.05, down 0.61% — a full reversal of Tuesday's 1.22% gain, and the day's most instructive sector split. The large caps rose: Sun Pharma +2.04% at Rs 2,084.30 was the biggest Nifty 50 gainer, Lupin +2.42% at Rs 2,151.00, Torrent Pharmaceuticals +1.53% and Glenmark +1.37%. The index fell anyway because two mid-caps were hit hard: Laurus Labs -5.82% at Rs 2,662.00, the fifth-biggest Nifty 500 fall on Rs 819 crore of turnover, and Syngene -8.09%. Pharma has been the best sector of the quarter at +16.83%, so a day of profit-taking in the second line while the leaders are bought is what a crowded trade looks like when it starts to unwind. (NSE's index watch for the 30,808.05 close and the -0.61%; DSIJ and Jivani Markets for the same -0.61%; flashfinance for the constituent moves, the traded values and the 3-month sector return.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.79,
      note: "31,611.05, down 0.79% — half the fall of the PSU bank index, which is the day's most important relative number. ICICI Bank -2.05% was the heaviest drag and is the second-largest weight in the Nifty, but IndusInd Bank +1.88% at Rs 981.85 rose, and the private banks as a group were sold on the rate story rather than on credit stress. That distinction matters: the microfinance worry that hit state-owned lenders is a credit-quality question, and the market is not yet pricing it into the private book. (NSE's index watch for the 31,611.05 close and the -0.79%; Jivani Markets for the same -0.79%; flashfinance for the ICICI and IndusInd moves.)"
    },
    {
      name: "Nifty Auto",
      changePct: -1.27,
      note: "28,539.80, down 1.27% — Tuesday's second-best sector at +0.81% and Wednesday's fourth-worst, which is a complete round trip in one session. Bajaj Auto -2.63% was the fourth-biggest Nifty 50 fall and JBM Auto -3.67% led the components down, while the day's second-biggest Nifty 500 gain, Kirloskar Oil Engines +8.10%, and Craftsman Automation +3.08% sat in the same bucket and rose. The index fell from a 28,992.55 high to a 28,488.35 low and closed 51 points off the floor, so the selling was steady rather than a single flush. (NSE's index watch for the 28,539.80 close, the -1.27% and the 28,488.35 / 28,992.55 range; DSIJ and Jivani Markets for the same -1.27%; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Bank",
      changePct: -1.3,
      note: "63,250.95, down 830.80 points or 1.30%, from a 64,009 high to a 63,071 low. The index is the sum of two opposite moves: the private banks fell 0.79% while the state-owned ones fell 3.75%, and because the PSU names are the smaller weights the composite sits between them. State Bank of India -4.06% at Rs 1,074.00 on Rs 2,363 crore of turnover, the heaviest traded value of any Nifty 500 stock on the day, is the single line that explains most of it. (NSE's index watch for the 63,250.95 close and the -1.30%; Moneycontrol and Strota for the identical 63,250.95 and -830.80; flashfinance for the SBI traded value and the private-versus-PSU split.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -1.58,
      note: "Down 1.58%, the second-worst sector of the session, and the one where the crude story cuts the wrong way. Brent traded around $83-84 a barrel, close to a four-month low, after an unexpected 1.43-million-barrel draw in US crude inventories; low crude is good for the import bill and bad for upstream realisations, and Reliance Industries -2.44% — the heaviest weight in both the Nifty and the Sensex — did most of the damage. This is the second consecutive session in which the complex has lagged: on Tuesday Nifty Oil & Gas fell 1.26% while pharma and autos rose. (DSIJ and Jivani Markets for the -1.58%; flashfinance for the Reliance move; The Hindu BusinessLine and GEPL's morning note for the 1.43-million-barrel US inventory draw and the Brent level.)"
    },
    {
      name: "Nifty IT",
      changePct: -2.71,
      note: "32,949.80, down 2.71% — the sector that turned a flat-to-negative morning into a 900-point Sensex fall, and the second-worst of the day. November US producer price data showed services costs rising, which lifted the odds of a Federal Reserve hike in January and, with them, the discount rate on long-duration growth earnings; Asian technology stocks fell as much as 2% overnight on the same AI-spending doubts. HCL Technologies -4.37% at Rs 1,462.00 was the biggest Nifty 50 fall on Rs 566 crore of turnover, Infosys -3.12% and TCS -2.58% followed, and the index traded from 33,652.75 down to 32,833.40. The split worth noting is that the mid-tier IT names rose against the sector: BLS International +5.21%, Firstsource Solutions +2.87% and Cyient +2.83%. (NSE's index watch for the 32,949.80 close, the -2.71% and the 32,833.40 / 33,652.75 range; DSIJ, Jivani Markets and flashfinance for the same -2.71%; The Hindu BusinessLine for the US PPI and Fed attribution; flashfinance for the constituent moves and traded values.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -3.75,
      note: "9,231.45, down 360.00 points or 3.75% — the worst sector of the day, and the sharpest one-day fall in the index since Monday's 2.59% drop on the Supreme Court pension order. Two things landed together: the rate story, which compresses the value of the government bond books these banks carry, and reports of stress in the microfinance segment, which is where the fast-growing retail books of the smaller state lenders sit. Bank of Maharashtra -9.03% at Rs 94.85 was the biggest Nifty 500 fall on Rs 1,839 crore of turnover, Bank of India -6.36%, Union Bank of India -4.84% and State Bank of India -4.06% followed, and Jammu & Kashmir Bank +3.11% was the only large gainer in the group. The index ran from 9,572.85 to 9,185.00 and closed 46 points off the low, so there was no late rescue. (NSE's index watch for the 9,231.45 close, the -3.75% and the 9,185.00 / 9,572.85 range; Moneycontrol for the 9,231.45 and -360.00; The Hindu BusinessLine and HDFC Sky for the microfinance-stress attribution; flashfinance for the constituent moves and traded values.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Data Patterns (India)",
        changePct: 8.7,
        cap: "Smallcap",
        note: "Rs 5,049.00, up 8.70% — the biggest gain in the Nifty 500 on a day when 353 of the 497 traded constituents fell — on Rs 2,091 crore of traded value, the highest turnover of any stock in the top five, and a market cap of about Rs 21,928 crore. It makes defence electronics: radar, avionics and electronic warfare subsystems for the armed forces, which is the one order book on the exchange that does not care what the Federal Reserve does in January. That is the whole explanation for the move: on a session driven by a US rate scare, the money that stayed in equities went to domestic defence and capital goods, and Data Patterns, Bharat Heavy Electricals +3.05%, Siemens +1.71% and GE Vernova T&D +1.57% all rose together. There was no company filing behind the 8.70%. (flashfinance's Nifty 500 gainers table for the Rs 5,049.00 close, the +8.70%, the Rs 2,091 crore traded value and the Rs 21,928 crore market cap; Strota's Nifty 500 list, researchandinvest and MarketOwl all print the same +8.70%.)"
      },
      {
        name: "Kirloskar Oil Engines",
        changePct: 8.1,
        cap: "Midcap",
        note: "Rs 1,678.40, up 8.10% — the second-biggest Nifty 500 gain, on Rs 336 crore of traded value and a market cap of about Rs 26,381 crore. It makes diesel engines and generator sets for industrial, marine and defence use, and it is the same trade as Data Patterns one rung down: domestic capital goods and standby power, sold to Indian buyers in rupees. The gain came against Nifty Auto -1.27%, which is the tell — the index it is classified under fell while the stock rose 8%, so this is an order-book story rather than a sector move. One vendor gap to note: flashfinance's 15:58 snapshot has the stock at Rs 1,674.00 and +7.82%, about 0.3 percentage points below the two closing screens. (Strota's Nifty 500 gainers list and researchandinvest print +8.10% with Rs 1,678.40; MarketOwl prints +8.10% with Rs 1,678.40; flashfinance carries the Rs 26,381 crore market cap and the Rs 336 crore traded value on its +7.82% row.)"
      },
      {
        name: "BLS International Services",
        changePct: 5.21,
        cap: "Smallcap",
        note: "Rs 248.29, up 5.21% — the third-biggest Nifty 500 gain — on Rs 901 crore of traded value, the second-highest in the top five, and a market cap of about Rs 9,292 crore. It runs visa and passport application centres for governments, so its revenue is a fee per application and its costs are largely fixed, which makes it a high-operating-leverage play on outbound travel volumes. It rose on a day Nifty IT fell 2.71% even though it sits in that sector bucket, alongside Firstsource Solutions +2.87% and Cyient +2.83%: the market sold the AI-exposed mega-caps and bought the transaction-processing names. (flashfinance's Nifty 500 gainers table for the Rs 248.29 close, the +5.18%, the Rs 901 crore traded value and the Rs 9,292 crore market cap; Strota's Nifty 500 list and researchandinvest print +5.21% at Rs 248.37; MarketOwl prints +5.21%.)"
      },
      {
        name: "Usha Martin",
        changePct: 4.23,
        cap: "Smallcap",
        note: "Rs 444.50, up 4.23% — the fourth-biggest Nifty 500 gain — on Rs 140 crore of traded value and a market cap of about Rs 14,094 crore. It makes wire ropes and specialty steel for mining, elevators and offshore use, and it rose with the only sector that closed green: Nifty Metal +0.06%, where Tata Steel +1.41%, JSW Steel +0.77%, Shyam Metalics +1.59% and PTC Industries +1.71% were all higher. The 4.23% print is the one number in this list the vendors disagree on: flashfinance's 15:58 row shows Rs 444.50 and +3.71%, while Strota and researchandinvest both show +4.23% with a close of Rs 446.75, so the level is right to within about Rs 2 and the rank could move one place. (Strota's Nifty 500 gainers list and researchandinvest for the +4.23% and Rs 446.75; flashfinance for the Rs 444.50 / +3.71% snapshot, the Rs 140 crore traded value and the Rs 14,094 crore market cap.)"
      },
      {
        name: "Berger Paints (I)",
        changePct: 4.19,
        cap: "Midcap",
        note: "Rs 455.90, up 4.19% — the fifth-biggest Nifty 500 gain — on Rs 73 crore of traded value and a market cap of about Rs 55,408 crore. Paint is the most rate- and crude-sensitive consumer business on the exchange: titanium dioxide and crude-linked resins are the raw materials, and repainting demand follows housing transactions. So it rose for two reasons on the same day: crude at a four-month low near $83-84 cuts the input bill, and the fall in bond yields that a bad equity day brings helps the housing cycle it sells into. Nestle India +2.03% and Britannia +1.57% in FMCG rose for the same defensive reason. (Strota's Nifty 500 gainers list and researchandinvest print +4.19% with Rs 455.35; flashfinance's 15:58 row carries Rs 455.90 and +4.31%, the Rs 73 crore traded value and the Rs 55,408 crore market cap.)"
      },
    ],
    losers: [
      {
        name: "Bank of Maharashtra",
        changePct: -9.03,
        cap: "Midcap",
        note: "Rs 94.85, down 9.03% — the biggest fall in the Nifty 500 — on Rs 1,839 crore of traded value, the second-highest turnover of any stock on the day, and a market cap of about Rs 57,364 crore. It is a Pune-headquartered public sector bank with a large retail and MSME book, and it fell hardest in a session where Nifty PSU Bank lost 3.75% on two things at once: a Fed hike scare that raises the discount rate on bank earnings, and reports of stress in the microfinance segment. A 9% fall on Rs 1,839 crore is not a liquidity event — the stock traded more than most large-caps today — so this is a repricing of credit cost, not a seller finding no bid. (flashfinance's Nifty 500 losers table for the Rs 94.85 close, the -9.03%, the Rs 1,839 crore traded value and the Rs 57,364 crore market cap; Strota's Nifty 500 losers list and researchandinvest print the same -9.03%.)"
      },
      {
        name: "Syngene International",
        changePct: -8.09,
        cap: "Smallcap",
        note: "Rs 416.90, down 8.09% — the second-biggest Nifty 500 fall — on a comparatively light Rs 124 crore of traded value and a market cap of about Rs 14,461 crore. It is the contract research and manufacturing arm spun out of Biocon, and its clients are global pharma companies, so it sits at the intersection of the two things that hurt today: US-facing revenue and a stronger dollar that raises the cost of the discovery work it sells. It fell while Sun Pharma +2.04% and Lupin +2.42% rose, which is the split inside healthcare — the domestic formulation businesses were bought, the export-facing services business was sold. flashfinance's 15:58 row shows Rs 418.00 and -7.85%, about 0.2 percentage points shallower than the closing screens. (Strota's Nifty 500 losers list and researchandinvest for the -8.09% and Rs 416.90; flashfinance for the Rs 418.00 / -7.85% snapshot, the Rs 124 crore traded value and the Rs 14,461 crore market cap.)"
      },
      {
        name: "Shipping Corporation of India",
        changePct: -6.46,
        cap: "Smallcap",
        note: "Rs 220.53, down 6.46% — the third-biggest Nifty 500 fall — on Rs 119 crore of traded value and a market cap of about Rs 12,121 crore. It is the state-owned fleet operator, split between crude tankers and dry bulk, and it fell as Brent slid towards a four-month low near $83-84: a lower oil price narrows the tanker arbitrage that pays for floating storage and long-haul crude voyages. It is the same trade that took Great Eastern Shipping down 5.30% on Tuesday, running a second session. The direction is also the opposite of what a chokepoint story would suggest, which tells you the market is pricing a 2027 supply surplus rather than a Hormuz disruption. (Strota's Nifty 500 losers list and researchandinvest for the -6.46% and Rs 220.53; flashfinance for the Rs 220.90 / -6.30% snapshot, the Rs 119 crore traded value and the Rs 12,121 crore market cap.)"
      },
      {
        name: "Bank of India",
        changePct: -6.36,
        cap: "Midcap",
        note: "Rs 163.30, down 6.36% — the fourth-biggest Nifty 500 fall — on Rs 287 crore of traded value and a market cap of about Rs 61,211 crore. It is the third of the four public sector banks in the day's ten biggest falls, after Bank of Maharashtra -9.03% and ahead of Union Bank of India -4.84% and State Bank of India -4.06%, which is the shape of a sector-wide de-rating rather than a stock story: the whole PSU bank index fell 3.75% and every large constituent except Jammu & Kashmir Bank +3.11% went with it. These banks carry large government securities books, so a market that now expects another Fed hike is a market that marks those books down. (flashfinance's Nifty 500 losers table for the Rs 163.30 close, the -6.36%, the Rs 287 crore traded value and the Rs 61,211 crore market cap; Strota's Nifty 500 losers list and researchandinvest print the same -6.36%.)"
      },
      {
        name: "Laurus Labs",
        changePct: -5.82,
        cap: "Largecap",
        note: "Rs 2,662.00, down 5.82% — the fifth-biggest Nifty 500 fall and the largest company in the day's ten worst, with a market cap of about Rs 1,08,365 crore on Rs 819 crore of traded value. It makes active pharmaceutical ingredients and finished dosages, with a large US generics and contract-development business, and it had risen 1.86% as recently as Tuesday when pharma was the best sector. Today's fall is the mirror of that: the sector gave back 0.61%, but the stock gave back three times as much, which is what happens when a crowded winner is sold for liquidity rather than for news. There was no company filing behind the move. (flashfinance's Nifty 500 losers table for the Rs 2,662.00 close, the -5.82%, the Rs 819 crore traded value and the Rs 1,08,365 crore market cap; Strota's Nifty 500 losers list and researchandinvest print the same -5.82%.)"
      }
    ],
    source: "Nifty 500 constituents as NSE lists them, ranked by the day's change from the 15 December 2026 close. Percentages cross-checked across Strota's Nifty 500 gainers and losers tables, researchandinvest's market-wide movers table at the 16 Dec close and flashfinance's Nifty 500 top-gainers and top-losers tables at 15:58 IST. The two closing screens agree exactly on Data Patterns +8.70%, Kirloskar Oil Engines +8.10%, BLS International +5.21%, Usha Martin +4.23%, Berger Paints +4.19%, Bank of Maharashtra -9.03%, Syngene International -8.09%, Shipping Corporation of India -6.46%, Bank of India -6.36% and Laurus Labs -5.82%, and those are the ten published here. flashfinance's intraday snapshot differs on five of them — Kirloskar +7.82%, Usha Martin +3.71%, Berger +4.31%, Syngene -7.85%, Shipping Corporation -6.30% — and it carries two names the closing screens do not rank as high (Rubicon Research +4.72% and Allied Blenders +4.46% against +3.88% and +4.08% on researchandinvest), so the fourth and fifth places on both lists can shift by one or two names depending on the vendor's cut-off. Prices, traded value and market capitalisation are from flashfinance's Nifty 500 tables; where a closing screen prints a different last price the note says so. MapmyIndia +9.13% appears on MarketOwl's market-wide gainers list but is not a Nifty 500 constituent, so it is excluded here. Cap buckets follow NSE's large-cap (top 100), mid-cap (101-250) and small-cap (251-500) split by market capitalisation."
  },

  watch: [
    {
      title: "US retail sales, industrial production and PMI land on Thursday, and the rupee at 92.11 is the Indian price of that data",
      detail: "The rupee settled at 92.11 against the dollar on Wednesday, down 12 paise from Tuesday's nine-month high of 91.99, and the reason is the same one that took 922 points off the Sensex: November US producer prices showed services costs rising, and the market now prices a Federal Reserve hike in January. Thursday brings the US data that either confirms or undercuts that — retail sales, industrial production and the PMI prints — and for an Indian investor the transmission is direct. A stronger dollar and higher US yields push the rupee towards 92.50, which is good for IT and pharma margins in rupees and bad for the import bill and for the pace at which the RBI can cut. The level to watch on the currency is 92.14, Wednesday's low; a close above it puts the March level of 92.42 in play."
    },
    {
      title: "PSU banks have now fallen 3.75% in one session on microfinance stress, and the pension arrears from the Supreme Court order are still unquantified",
      detail: "Nifty PSU Bank fell 3.75% to 9,231.45 on Wednesday, its sharpest one-day fall since Monday's 2.59% drop, and it did so on two separate worries that the market has not yet separated. The first is credit: reports of stress in the microfinance segment hit the state-owned lenders with the fastest-growing retail books, which is why Bank of Maharashtra fell 9.03% and Bank of India 6.36% while the private bank index fell only 0.79%. The second is the Supreme Court's pension-revision order of 14 December, which applies the RBI formula with arrears from 1 March 2019 and which none of the banks has yet quantified in rupees. Watch for any bank that puts a number on the catch-up provision, and for the microfinance disbursement data — the sector has already given back 5.8% over two sessions, so the question is whether this is a repricing of credit cost or the start of a funding problem."
    },
    {
      title: "Two NBFC listings came in flat to 7.4% below issue, and the SME index rose 0.09% while the mainboard fell — the primary market is cooling, not closing",
      detail: "InCred Holdings listed at Rs 129 on the BSE and Rs 129.80 on the NSE against an issue price of Rs 130, and Veritas Finance listed at Rs 325 on both exchanges against Rs 351, a 7.4% discount, on Wednesday morning. Both recovered some ground intraday — InCred traded above its issue price and Veritas moved up from its opening print — but the pattern matters more than the prices: InCred's Rs 1,494 crore issue was subscribed 4.41 times with the retail portion at just 0.88 times, and Veritas' Rs 1,183.57 crore issue scraped through at 1.06 times with retail at 0.16 times. That is a thin retail bid meeting a full calendar, and it sits alongside a BSE SME IPO index that rose 0.09% to 1,13,013.95 on a day the Nifty fell 0.90%. The next test is the listing gains on the issues now in the pipeline; a second flat week would be the first real evidence that the small-cap bid that has run all year is meeting resistance."
    }
  ],

  reads: [
    {
      title: "Taking Stock: Nifty ends below 25,700, Sensex sheds 923 pts; IT, PSU Bank stocks lead losses",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/stocks/taking-stock-nifty-below-25-700-sensex-sheds-923-pts-it-psu-bank-stocks-lead-losses-14105259.html"
    },
    {
      title: "Sensex tanks 923 points; Nifty falls to 25,666 as IT, banking stocks drag",
      source: "The Hindu",
      url: "https://www.thehindu.com/business/sensex-tanks-923-points-nifty-falls-to-25666-as-it-banking-stocks-drag/article71822295.ece"
    },
    {
      title: "Stock Market Highlights, December 16: Sensex tanks 922 pts, Nifty slips to 25,666 led by IT stocks, financials",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-16-december-2026/article71818164.ece"
    },
    {
      title: "Top gainers and losers, Dec 16: HCLTech, State Bank shares drop 4%; Sun Pharma, Nestle surge 2%",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/top-gainers-and-losers-dec-16-hcl-tech-state-bank-shares-drop-4-sun-pharma-nestle-surge-2/article-205157/"
    },
    {
      title: "Rupee sheds 12 paise to settle at 92.11 against US dollar",
      source: "CNBC-TV18",
      url: "https://www.cnbctv18.com/market/rupee-sheds-12-paise-to-settle-at-92-11-against-us-dollar-20055745.htm"
    }
  ],

  ratio: {
    name: "Return on Capital Employed (ROCE)",
    category: "Profitability / capital efficiency",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288, printed p. 317 is PDF p. 287 and printed p. 316 is PDF p. 286 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the sixth in the series on Infosys, and it stays on the balance sheet but changes the question from whether the company can pay its bills to how much profit it earns on the capital it keeps. The Consolidated Balance Sheet is on printed p. 316 (PDF p. 286) for assets and printed p. 317 (PDF p. 287) for equity and liabilities; the Consolidated Statement of Profit and Loss is on printed p. 318 (PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "ROCE = earnings before interest and tax (EBIT) ÷ capital employed, expressed as a percentage. EBIT here is profit before tax plus finance cost, which is the profit the business made on its operations before anybody was paid for lending it money and before the tax authority took a share. Capital employed is the money actually at work in the business: total assets minus total current liabilities, which leaves the long-term capital — equity plus long-term debt plus lease liabilities — that funds the plant, the software, the receivables and the cash. The ratio answers the only question a capital allocator really has: for every Rs 100 tied up in this business, how many rupees of operating profit did it produce in the year? It is the pre-tax, pre-financing cousin of return on equity, and unlike ROE it cannot be flattered by borrowing more, because debt sits inside capital employed rather than under the line.",
    formulaNote: "Three conventions decide the answer, and Infosys is a good company to see them on. (1) Capital employed. This page uses total assets minus total current liabilities, which is the same thing as equity plus non-current liabilities and is the route that ties directly to two printed totals. The other common route — total equity plus borrowings — gives a different number because Infosys' non-current liabilities include lease liabilities of Rs 9,176 crore, which some screens count as debt and others do not. (2) EBIT before or after exceptional items. FY26 carries a Rs 1,289 crore exceptional charge for the Labour Codes, and whether you stop above it or below it moves the answer by about 1.2 percentage points. (3) Other income sits inside profit before tax, so it sits inside this EBIT. For a company with Rs 35,151 crore of cash and current investments that is not a rounding difference: part of the 40.2% is treasury income on the cash pile, not return on the software business. Screener and Trendlyne both compute on the pre-exceptional base, which is why the headline here matches them.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit before exceptional items and tax, FY26 — the starting point for EBIT",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, the line above the exceptional item"
      },
      {
        label: "Exceptional item, impact of Labour Codes, FY26 — the charge that separates the two EBIT variants",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item"
      },
      {
        label: "Profit before tax, FY26 — after the exceptional item",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Finance cost, FY26 — added back to get EBIT",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, finance cost"
      },
      {
        label: "Total assets, 31 March 2026 — the top of the capital-employed calculation",
        value: "Rs 1,55,967 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, total assets, last line"
      },
      {
        label: "Total current liabilities, 31 March 2026 — subtracted from total assets",
        value: "Rs 52,322 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, last line"
      },
      {
        label: "Total assets, 31 March 2025 — the prior-year top line",
        value: "Rs 1,48,903 crore",
        page: "p. 316 (PDF p. 286) — prior-year column of the same line"
      },
      {
        label: "Total current liabilities, 31 March 2025 — the prior-year deduction",
        value: "Rs 42,850 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same line"
      },
      {
        label: "Profit before tax and finance cost, FY25 — the prior-year EBIT, from the same two lines",
        value: "Rs 37,608 crore and Rs 416 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the Consolidated Statement of Profit and Loss"
      },
      {
        label: "Total equity, 31 March 2026 — the owners' share of capital employed",
        value: "Rs 93,297 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), total equity"
      },
      {
        label: "Lease liabilities, 31 March 2026 — the only borrowing Infosys has",
        value: "Rs 9,176 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), non-current and current lease liabilities"
      },
      {
        label: "Revenue from operations, FY26 — to split the return into margin and capital turnover",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Profit for the year, FY26 — to compare the pre-tax return with the post-tax return on equity",
        value: "Rs 29,474 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Income tax expense, FY26 — to convert the pre-tax return into an after-tax one",
        value: "Rs 10,521 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      }
    ],
    working: "Step 1 — Build EBIT from the two lines that bracket it, on printed p. 318: profit before exceptional items and tax 41,284 + finance cost 416 = 41,700. Cross-check the other way: profit before tax 39,995 + the exceptional item 1,289 + finance cost 416 = 41,700, so the two routes agree to the rupee. Step 2 — Build capital employed from the two printed totals: total assets 1,55,967 (printed p. 316) minus total current liabilities 52,322 (printed p. 317) = 1,03,645. Step 3 — Divide: 41,700 ÷ 1,03,645 = 0.40233, so 40.2%. Step 4 — Do the after-exceptional variant, which is the same sum with the Labour Codes charge left in: 39,995 + 416 = 40,411, and 40,411 ÷ 1,03,645 = 0.38990, so 39.0%. The Rs 1,289 crore charge costs 1.24 percentage points of ROCE. Step 5 — Do FY25 on exactly the same lines: (37,608 + 416) = 38,024 over (1,48,903 − 42,850) = 1,06,053, which is 0.35854, so 35.9%. ROCE has risen 4.4 percentage points in a year. Step 6 — Attribute the rise. EBIT grew Rs 3,676 crore or 9.7% while capital employed fell Rs 2,408 crore or 2.3%, so both halves of the fraction moved the right way: the company earned more on less capital. The capital fell because total assets grew only Rs 7,064 crore or 4.7% while current liabilities grew Rs 9,472 crore or 22.1% — the same unearned revenue and accrued cost build-up that took the current ratio down to 1.98. Step 7 — Test the convention where the leases are treated as debt: capital employed becomes equity 93,297 + lease liabilities 9,176 = 1,02,473, and 41,700 ÷ 1,02,473 = 40.7%. That is the highest of the three readings and it is the one that matches a company with no bank borrowings. Step 8 — Test the other direction, adding the current slice of leases back into capital employed: 1,03,645 + 3,160 = 1,06,805, and 41,700 ÷ 1,06,805 = 39.0%. The full range across conventions is 39.0% to 40.7%, which is why the headline number is quoted to one decimal and the convention is named. Step 9 — Decompose it, which is the part that teaches: EBIT margin 41,700 ÷ 1,78,650 = 23.3%, capital turnover 1,78,650 ÷ 1,03,645 = 1.72 times, and 23.3% × 1.72 = 40.2%. Step 10 — Reconcile it with the return on equity, which was 31.6% on the same statements (29,474 ÷ 93,297): the pre-tax ROCE of 40.2% becomes 29.6% after tax at the effective 26.3% rate, and the difference between 29.6% and the 31.6% ROE is the small amount of lease interest and non-controlling interest sitting between the two measures.",
    result: "40.2% for FY26 against 35.9% for FY25 on the pre-exceptional basis, or 39.0% for FY26 if the Rs 1,289 crore Labour Codes charge is left in. For every Rs 100 of capital at work in Infosys, the business earned Rs 40.23 of operating profit before interest and tax — at the top of its five-year range, up from 35.9% a year earlier, and earned on a capital base that shrank.",
    meaning: "A ROCE of 40% is what a capital-light business looks like when it is working: Infosys needs no factories and no inventory, its capital is mostly receivables and cash, and it earns 40 paise of operating profit on every rupee of it. The number to hold on to is the direction. EBIT rose 9.7% while capital employed fell 2.3%, so the improvement is not leverage and it is not accounting — it is the same operating profit spread over less capital, which is what a share buyback and a rising dividend do to a balance sheet over time. The catch is composition. Rs 35,151 crore of the Rs 1,03,645 crore of capital employed — 34% — is cash and current investments, and that money earns treasury yields, not 40%. Strip the cash out and the return on the operating capital is far higher than 40%, which is the argument for the buybacks; leave it in and ROCE is diluted by exactly the cash the company has not yet deployed. The other caveat is the base: capital employed fell because current liabilities grew 22%, and unearned revenue is a liability that flatters this ratio by shrinking the denominator. What would change the reading is not a single bad quarter but a structural fall in the EBIT margin — 23.3% today — because at 1.72 turns of capital, margin is the only variable that matters much.",
    crossCheck: "The FY26 figure reconciles exactly, and the FY25 one does not — which is worth saying plainly rather than smoothing over. Screener.in's ratio table prints ROCE of 40% for Mar 2026 against 38% for Mar 2025, Trendlyne prints ROCE Annual of 40.2% at its 4 December 2026 update, Altaha Screener prints 40.2%, and Fin Cascade prints 40.5% and 40% in its two panels. The 40.2% computed here on pre-exceptional EBIT of Rs 41,700 crore over capital employed of Rs 1,03,645 crore is the same number as Trendlyne's and Altaha's to one decimal, and the 39.0% after-exceptional variant explains why Screener rounds to 40 rather than 41. The gap is FY25: this page gets 35.9% from the report's own prior-year columns (Rs 38,024 crore over Rs 1,06,053 crore), while Screener prints 38% for that year. Nothing in the two printed totals can produce 38% on a closing-capital base, so the difference is in the EBIT base Screener uses for FY25 — most likely a different treatment of that year's other income or of a one-off — and this page therefore quotes its own arithmetic and flags the vendor's number rather than adopting it. Two other conventions worth naming: Screener's Debt/Equity of 0.09 is lease liabilities over equity, not bank debt, because Infosys carries no borrowings; and the ROCE 5-year average of 39% on Screener and 39.2% on Fin Cascade both sit either side of the FY26 print, which is the sanity check that 40.2% is a normal year for this company and not an outlier.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for profit before exceptional items and tax of Rs 41,284 crore, the exceptional item of Rs 1,289 crore, profit before tax of Rs 39,995 crore, finance cost of Rs 416 crore, income tax expense of Rs 10,521 crore, profit for the year of Rs 29,474 crore, revenue from operations of Rs 1,78,650 crore, and the prior-year column for profit before tax of Rs 37,608 crore and finance cost of Rs 416 crore; Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for total assets of Rs 1,55,967 crore and Rs 1,48,903 crore; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for total current liabilities of Rs 52,322 crore and Rs 42,850 crore, total equity of Rs 93,297 crore and lease liabilities of Rs 9,176 crore; and current lease liabilities of Rs 3,160 crore on the same page for the sensitivity in Step 8."
  }

};
