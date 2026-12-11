const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Friday, 11 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 11 December 2026 close (3:30 PM IST), the fifth and final session of the week; every day move is measured from the 10 December 2026 close and every week change from the 4 December 2026 close, which is the last close of the previous week. The five spark values are the closes of 7, 8, 9, 10 and 11 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25921.8,
      dayChange: 202.35,
      dayChangePct: 0.79,
      weekChangePct: 0.87, // measured from the 4 December close of 25,698.90 — the last close of the previous week
      spark: [25921.2, 25935.35, 25963.35, 25719.45, 25921.8], // the last five sessions: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,921.80, up 202.35 points or 0.79% from 25,719.45 — a recovery rather than a rally, and it started in the first half hour. The index opened at 25,590.35, fell to 25,549.90, then climbed 404 points off that low to 25,953.90 and closed 32 points under it, 1.7% below its 52-week high of 26,373.20. The trigger was outside India: Brent fell 4.58% to $86.05, its lowest since August, after the US House passed a resolution to curb the Iran war and Benjamin Netanyahu lost the Israeli premiership, which took the risk premium out of crude and the rupee to 92.42. Autos, private banks and realty did the lifting — Nifty Auto +1.64%, Private Bank +1.50% — while the AI trade was sold: Nifty IT -0.88% and Nifty Metal -0.87%. The five best were Tata Motors PV +3.35%, Axis Bank +3.05%, InterGlobe Aviation +2.75% at a fresh 52-week high of Rs 5,820, Bajaj Auto +2.20% and Mahindra & Mahindra +2.17%; the worst were Dr Reddy's Laboratories -3.18% to Rs 1,372.00, Infosys -1.95%, Adani Enterprises -1.48%, HCL Technologies -1.31% and ONGC -0.95%. 34 of the 50 rose. The Sensex added 765.42 points or 0.91% to 84,605.19 after being down 522.32 points at the open. India VIX rose 2.27% to 14.85. FIIs had bought Rs 4,985.56 crore and DIIs Rs 3,944.39 crore of equities on Thursday. (NSE's index watch for the 25,921.80 close, the 25,590.35 open, the 25,953.90 high, the 25,549.90 low, the 25,719.45 previous close and the 26,373.20 52-week high; Moneycontrol, Business Standard, Zee Business, Upstox, Capital Market, Rediff-PTI and Kotak Neo for the identical close and the +202.35 points and +0.79%; flashfinance's Nifty 50 table for the constituent closes and the 34/16 advance-decline; researchandinvest for the VIX at 14.85 and +2.27%; PTI via Rediff for the FII and DII figures and the 522.32-point opening loss.)"
    },
    {
      name: "Nifty Next 50",
      close: 73612.55,
      dayChange: 198.05,
      dayChangePct: 0.27,
      weekChangePct: 0.24, // measured from the 4 December close of 73,433.60
      spark: [73719.55, 73773.25, 73678.75, 73414.5, 73612.55], // the last five sessions: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,612.55, up 198.05 points or 0.27% from 73,414.50 — a gain, but the smallest of the three size bands that rose, and one that leaves it 0.24% higher on the week. It opened at 73,013.05, dipped to 72,804.65 and then ran 829 points to a high of 73,633.95, closing 21 points under it. The basket has no Reliance Industries and little IT weight of consequence, so it neither took the IT sell-off nor gained from the banks the way the Nifty did, and the advance-decline was negative: 21 of its 50 constituents rose and 29 fell on The Economic Times' count. It is 1.85% below its 52-week high of 75,000.40 and 8.9% higher than a year ago, against the Nifty's 0.6%. (NSE's index watch for the 73,612.55 close, the +0.27%, the 73,013.05 open, the 73,633.95 high, the 72,804.65 low, the 73,414.50 previous close and the 75,000.40 52-week high; researchandinvest, The Economic Times, Alphave, Jivani Markets and the Hindi Economic Times index strip for the same close and percentage; the Hindi ET strip for the 21/29 advance-decline.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22816.8,
      dayChange: 29.2,
      dayChangePct: 0.13,
      weekChangePct: 0.49, // measured from the 4 December close of 22,706.25
      spark: [22811.05, 22980.35, 22965.2, 22787.6, 22816.8], // the last five sessions: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,816.80, up 29.20 points or 0.13% from 22,787.60 — a sixth of the benchmark's gain, and the second session in a row it has lagged it. It opened at 22,656.65, made a low of 22,608.75 and a high of 22,842.15, a 1.03% range, and closed 25 points under the high. Inside the band the ordering was flat: Midcap 100 +0.13% and Midcap 50 +0.29%, so the largest mid-caps did no better than the rest. 71 of the 150 rose and 78 fell. Two of the day's extremes live here and they cancelled: PI Industries fell 15.27% on a BofA downgrade and a 360 ONE WAM note on Axeev pricing, while Craftsman Automation +6.75% and Apollo Tyres +5.10% were among the five best stocks in the Nifty 500. It is 3.5% below its 52-week high of 23,647.50 and 0.49% up on the week. (NSE's index watch for the 22,816.80 close, the +0.13%, the 22,656.65 open, the 22,842.15 high, the 22,608.75 low and the 22,787.60 previous close; researchandinvest for the same close and the Midcap 100 and Midcap 50 closes; Capital Market and Business Standard for the +0.13%; the Hindi ET strip for 71/78; flashfinance's Nifty 500 tables for PI Industries, Craftsman Automation and Apollo Tyres.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18086.95,
      dayChange: -43.75,
      dayChangePct: -0.24,
      weekChangePct: 0.45, // measured from the 4 December close of 18,005.75
      spark: [18134.5, 18167.9, 18253.1, 18130.7, 18086.95], // the last five sessions: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,086.95, down 43.75 points or 0.24% from 18,130.70 — the only one of the five cards in the red, and the third session in which the smallest names lagged the largest. It opened at 18,042.45, ran to 18,112.90 and fell to 17,984.20, a 0.71% range, closing 103 points above the low. Inside the band the fall widened as the size fell: Smallcap 100 -0.40% and Smallcap 50 -0.55% against -0.24% for the 250-stock cut, so the damage was in the most liquid small-caps. 100 of the 250 rose and 148 fell. It is still 0.45% up on the week and 2.5% below its 52-week high of 18,551.00. (NSE's index watch for the 18,086.95 close, the -0.24%, the 18,042.45 open, the 18,112.90 high, the 17,984.20 low and the 18,130.70 previous close; researchandinvest for the same close and the Smallcap 100 and Smallcap 50 closes; the Hindi ET strip for 100/148; Capital Market, Business Standard, Jivani Markets and The Economic Times for the -0.24%.)"
    },
    {
      name: "BSE SME Index",
      close: 113673.44,
      dayChange: 247.0,
      dayChangePct: 0.22,
      weekChangePct: -0.77, // measured from the 4 December close of 1,14,551.69
      spark: [113598.22, 113748.28, 114231.32, 113426.44, 113673.44], // the last five sessions: 7, 8, 9, 10 and 11 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,673.44, up 247.00 points or 0.22% from 1,13,426.44 — a second gain in three sessions and, on a day when the median Nifty 500 stock lost 0.04%, a better-than-average day for the platform. It opened at 1,13,647.08, made a high of 1,13,855.13 and a low of 1,12,845.18, a 0.89% range, and closed 828 points above the low. Breadth was positive for a change: 100 advances to 89 declines on The Economic Times' count, the first clear positive reading on this card this week. It is still 0.77% lower on the week and 7.8% below its 52-week high of 1,23,353.65. (The Economic Times' BSE SME IPO page and Business Today for the 1,13,673.44 close, the +247.00, the +0.22%, the 1,13,647.08 open, the 1,13,855.13 high, the 1,12,845.18 low and the 1,13,426.44 previous close; LiveMint for the same close and the 0.22%; the 1,23,353.65 52-week high and the 100/89 advance-decline from The Economic Times.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty climbs 404 points off its low to close 202.35 higher at 25,921.80 and the Sensex 765.42 at 84,605.19, as Brent's 4.58% slide to $86.05 lifts autos, private banks and realty while IT and metal fall with the global AI trade",
    summary: "Friday opened badly and ended well, and the reason was a barrel of oil. The Nifty started at 25,590.35, fell to 25,549.90 and then recovered 404 points to close at 25,921.80, up 202.35 points or 0.79%; the Sensex had been down 522.32 points at the open and closed up 765.42 points or 0.91% at 84,605.19. Brent fell 4.58% to $86.05, its lowest since August, after the US House of Representatives passed a resolution to curb the Iran war and Benjamin Netanyahu lost the Israeli premiership — a de-escalation trade, not an Indian one — and the rupee strengthened to 92.42 from 92.77. Cheaper crude helps the parts of the market that pay for fuel and freight: Nifty Auto rose 1.64%, Private Bank 1.50%, Financial Services 1.39%, Realty 1.13% and Bank 1.07%. It hurts nothing in particular, so the losses came from somewhere else — a global sell-off in anything tied to artificial-intelligence spending, with Nasdaq down 3.03% overnight: Nifty IT fell 0.88% and Metal 0.87%. The five best Nifty stocks were Tata Motors PV +3.35%, Axis Bank +3.05%, InterGlobe Aviation +2.75% at a fresh 52-week high, Bajaj Auto +2.20% and Mahindra & Mahindra +2.17%; the worst were Dr Reddy's Laboratories -3.18%, Infosys -1.95%, Adani Enterprises -1.48%, HCL Technologies -1.31% and ONGC -0.95%. It was a large-cap day: the Next 50 rose 0.27%, the Midcap 150 0.13% and the Smallcap 250 fell 0.24%, while the median Nifty 500 stock lost 0.04% against the index's 0.48%. Two stocks moved 15% on their own news — PI Industries -15.27% on a BofA downgrade and a 360 ONE WAM note, Patanjali Foods -15.47% with no confirmed trigger. FIIs had bought Rs 4,985.56 crore on Thursday and have net purchased over $18 billion in November and December so far; India VIX rose 2.27% to 14.85. For the week the Nifty added 0.87% and the Sensex 0.96%.",
    stats: [
      "Nifty +0.79%",
      "Sensex +0.91%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-07",
      label: "Mon 7 Dec",
      niftyClose: 25921.2,
      niftyChangePct: 0.87,
      sensexChangePct: 0.81,
      note: "A second straight gain, made in the afternoon and finished on the high. The Nifty rose 222.30 points or 0.87% to 25,921.20 — its high of the day — from a 25,726.90 open, having dipped to 25,677.00 in the morning; the Sensex rose 681.19 points or 0.81% to 84,478.13, between 83,694.59 and 84,505.04. Nifty IT was the whole story: 34,443.95, up 4.62% and 1,520.05 points, with all ten constituents higher and Coforge +6.13%, Tech Mahindra +5.38%, HCL Technologies +5.09%, LTIMindtree +4.92%, Mphasis +4.73%, TCS +4.66%, Infosys +4.32% and Persistent +3.91%. Pharma +1.66%, Consumer Durables +1.59%, Metal +1.48% and Healthcare +1.33% followed; Realty -2.04% with 2 of 10 up, and Private Bank -0.12% were the only two of the 18 large sector indices that fell. Breadth was positive but not emphatic: 1,913 NSE stocks up, 1,722 down, 124 unchanged. The broader market lagged the benchmark — Nifty 500 24,236.90, up 0.71%, Midcap 150 +0.46% to 22,811.05, Smallcap 250 +0.72% to 18,134.50, BSE SME -0.83% to 1,13,598.22 — and India VIX fell 0.66% to 14.96. The rupee recovered through the afternoon and the final hour carried the index from about 25,800 to the close. It was also the first session under SEBI's revised closing auction, cut from 20 minutes to 10 and run from 3:30 to 3:40 PM. (NSE's index watch file and its 7 December daily snapshot for every index level, percentage, open, high, low and previous close above; The Hindu BusinessLine, Business Standard, CNBC-TV18, Business Today, Capital Market, Upstox, News18, eqmint and researchandinvest for the two benchmark closes and point changes; Angel One for the sector breadth counts and the IT constituent closes; Capital Market for the NSE breadth of 1,913/1,722/124; LiveMint and univest for the 10-minute closing auction; flashfinance for the Nifty 500 gainers table.)"
    },

    {
      date: "2026-12-08",
      label: "Tue 8 Dec",
      niftyClose: 25935.35,
      niftyChangePct: 0.05,
      sensexChangePct: -0.08,
      note: "A rally sold into the close, and the third straight gain for the Nifty but only by 14 points. The index opened at 25,885.15, fell to 25,873.95 and then ran to 26,142.05 — 0.85% up — before the afternoon took it back to 25,935.35, a gain of 14.15 points or 0.05%. The Sensex never held the flat line after lunch and closed 71.19 points or 0.08% lower at 84,406.94, after touching 85,230.97; it opened at 84,438.34 against a 84,478.13 previous close. The leadership was domestic: Consumer Durables +2.18% to 39,159.30, Realty +2.03% to 953.95, Chemicals +1.76% to 29,942.75, Defence +1.14%, Auto +1.02% to 28,404.80 and IT +0.62% to 34,655.90. The drags were the state and financial names: CPSE -1.13% to 6,260.80, Media -0.98% to 1,679.05, PSU Bank -0.35% to 9,667.50, PSE -0.25%, Private Bank -0.24% to 31,731.20, Infrastructure -0.20% to 9,457.30 and Bank -0.17% to 64,155.65. Titan +3.43% and HCL Tech +2.84% were the largest Nifty 50 gainers, Bharat Electronics -2.77% and Axis Bank -1.82% the largest falls. The broader market beat the benchmark: Nifty 500 24,287.60 (+0.21%), Midcap 150 22,980.35 (+0.74%), Smallcap 250 18,167.90 (+0.18%), BSE SME 1,13,748.28 (+0.13%). Breadth was 1,882 up to 1,752 down on NSE, the median Nifty 500 stock gained 0.19%, and India VIX fell 3.59% to 14.42. It was the first weekly expiry settled under the new closing auction and the day before the US Federal Reserve's decision. (NSE's index watch file for every index level, percentage, open, high, low and previous close above; Capital Market, India Today, Moneycontrol, The Hindu BusinessLine, The Times of India, Upstox, NDTV Profit, Trendlyne, Kotak Neo and Business Today for the two benchmark closes and point changes; flashfinance for the sector percentages, the breadth, the median move and the constituent closes; researchandinvest and MarketPing for the sector levels; BSE's index summary file for the BSE SME close.)"
    },

    {
      date: "2026-12-09",
      label: "Wed 9 Dec",
      niftyClose: 25963.35,
      niftyChangePct: 0.11,
      sensexChangePct: 0.13,
      note: "A fourth straight gain for the Nifty, the smallest of the run, and one that was twice as big at ten in the morning. The index opened at 25,937.90, ran to 26,041.85 and closed at 25,963.35, up 28.00 points or 0.11%, 78.50 points under the high and 123 points above the 25,840.20 low. The Sensex opened 344.70 points higher at 84,751.64, touched 84,925.69 and closed at 84,512.45, up 105.51 points or 0.13%, having traded down to 84,383.00. One sector carried it and the rest of the board did not: Nifty IT +1.41% to 35,143.75, a fourth consecutive gain and 8.85% across the four, with Eternal +6.05% at a 52-week high on reports of an Instamart retreat from smaller cities, HCL Technologies +3.19%, Power Grid +2.44%, Infosys +1.94% and TCS +0.92%; PSU Bank +1.36% to 9,798.75 and Pharma +0.28% were the only other gainers of size. The consumer block was sold: Consumer Durables -1.67% to 38,509.15, Realty -1.25% to 942.05, FMCG -0.83% to 49,262.65, Cement -0.78%, Auto -0.51% and Metal -0.51%, and Adani Enterprises -2.06%, ONGC -1.52% and NTPC -1.46% were the largest Nifty 50 falls. The broader market split along the same line: Nifty 500 24,307.75 (+0.08%), Smallcap 250 18,253.10 (+0.47%), Midcap 150 22,965.20 (-0.07%) and Next 50 73,678.75 (-0.13%), with only 230 of 497 Nifty 500 stocks up, 267 down and the median stock 0.16% lower. NSE breadth was 1,669 advances to 1,948 declines. India VIX closed 0.14% higher at 14.45, its first rise in four sessions. Foreign investors sold Rs 10,230 crore on 8 December and domestic institutions bought Rs 14,879 crore, and the US Federal Reserve's decision was due after the Indian close. (researchandinvest's index table for the 25,963.35 close, the 26,041.85 high, the 25,840.20 low and the 25,935.35 previous close; NDTV Profit, Moneycontrol, The Hindu BusinessLine, Business Standard, The Tribune, Hindustan Times, India Today, CNBC-TV18, Trendlyne, Capital Market, Upstox and Angel One for the two benchmark closes and point changes; Alphave and Goodreturns for the 84,751.64 open and 84,383.00 low; flashfinance for the sector percentages, the 230/267 breadth, the median move and the constituent closes; Capital Market for the 1,669/1,948 NSE breadth; HDFC Sky and researchandinvest for the VIX; Upstox and CNBC-TV18 for the Instamart reports.)"
    },

    {
      date: "2026-12-10",
      label: "Thu 10 Dec",
      niftyClose: 25719.45,
      niftyChangePct: -0.94,
      sensexChangePct: -0.8,
      note: "The four-day winning run ended the morning after the Fed raised rates, and it ended in the two places the run had been built. The Nifty opened lower, ran to 26,008.25, and then fell 303.85 points from that high to a low of 25,704.40 before closing at 25,719.45, down 243.90 points or 0.94% and 15 points off the low. The Sensex fell 672.68 points or 0.80% to 83,839.77, having dropped 1,012 points from its intraday high to 83,792.71. The US Federal Reserve raised its benchmark rate 25 basis points to 4.00-4.25% on Wednesday night in a unanimous 12-0 vote and lifted its median 2027 projection to 4.6% from 4.1%, and Chair Kevin Warsh said inflation was still too high; the IT stocks that had risen 8.85% over the previous four sessions gave back part of it, with HCL Technologies -3.00%, Infosys -1.98%, TCS and Tech Mahindra also lower and Nifty IT down 1.85% to 34,495.10. Reliance Industries fell 3.48% to Rs 1,278.80, its fourth consecutive fall, and JSW Steel -3.21% and Hindalco -1.92% fell with the metal complex, Nifty Metal -1.62% to 11,744.85. The five best Nifty stocks were all domestic cyclicals: Bharat Electronics +1.85%, Mahindra & Mahindra +1.19%, Maruti Suzuki +1.18%, Eternal +1.07% and Grasim +1.02%, and 13 of the 50 closed higher. Every NSE sectoral index except Chemicals, up 0.03% to 29,832.05, closed in the red: Defence +0.35% and Transport +0.01% were the only other green marks on flashfinance's board, while Media -1.91%, IT -1.85%, Metal -1.62%, Oil & Gas -1.46% and Infrastructure -1.33% were the worst. The benchmark was the weakest size band of the day, not the strongest: Next 50 -0.36% to 73,414.50, Smallcap 250 -0.67% to 18,130.70 and Midcap 150 -0.77% to 22,787.60 all fell less than the Nifty, because the selling was concentrated in its heaviest weights. Breadth was poor: 1,306 NSE stocks rose against 2,297 that fell, 106 were unchanged, and within the Nifty 500 only 146 of 497 rose against 351 down with the median stock 0.71% lower. India VIX rose 0.48% to 14.52, its second consecutive rise. Foreign institutions bought Rs 3,412 crore of equities on 9 December and domestic institutions sold Rs 654 crore; the rupee closed at 92.72 against the dollar and the 10-year G-sec yield at 7.251%. (Upstox's index page for the 25,719.45 close, the 25,704.40 low, the 303.85-point fall from the high, the 1,306/2,297/106 breadth and the Sensex low of 83,792.71; Capital Market, Moneycontrol, The Hindu BusinessLine, The Hindu, CNBC-TV18, Business Today, Upstox, NDTV and indmoney for the two benchmark closes, the point changes and the percentages; Capital Market for the Fed decision, the 12-0 vote, the 4.6% 2027 median, the 92.72 rupee, the 7.251% G-sec yield and the 4.00-4.25% range; flashfinance for the sector table, the Nifty 500 close of 24,111.90 and the 146/351 breadth and -0.71% median; Upstox and Alphave for the VIX at 14.52 and 14.45 previous close; Upstox and The Hindu BusinessLine for the FII and DII flows.)"
    },
    {
      date: "2026-12-11",
      label: "Fri 11 Dec",
      niftyClose: 25921.8,
      niftyChangePct: 0.79,
      sensexChangePct: 0.91,
      note: "The week ended the way it spent most of its time: recovering from a bad opening. The Nifty opened at 25,590.35, fell to 25,549.90 and then climbed 404 points to a high of 25,953.90, closing 32 points under it at 25,921.80, up 202.35 points or 0.79%. The Sensex had been down 522.32 points at the open and closed up 765.42 points or 0.91% at 84,605.19. The cause was oil, not India: Brent fell 4.58% to $86.05, its lowest since August, after the US House of Representatives passed a resolution to curb the Iran war and Benjamin Netanyahu lost the Israeli premiership, and the rupee strengthened to 92.42. Autos (+1.64%), private banks (+1.50%) and realty (+1.13%) led; IT (-0.88%) and metal (-0.87%) fell with the global AI trade after Nasdaq lost 3.03% overnight. Midcaps rose 0.13% and small-caps fell 0.24%, and the median Nifty 500 stock lost 0.04% even as the index gained 0.48%. Two stocks did the day's damage on their own: PI Industries -15.27% on a BofA downgrade and Patanjali Foods -15.47%. For the week the Nifty rose 0.87% and the Sensex 0.96%."
    }
  ],

  sectors: [
    {
      name: "Nifty Auto",
      changePct: 1.64,
      note: "28,700.35, up 1.64% (464.45 points) — the day's best sector and the reason the benchmarks turned. It opened at 28,122.50, made a low of 27,991.40, then ran to 28,764.60 and closed 64 points under it, 3.9% below its 52-week high of 29,865.50. Crude did the work: Brent fell 4.58% to $86.05, its lowest since August, which lowers freight, paint, tyre and fuel input costs and eases the inflation worry that the RBI's 50-basis-point hike to 6% on 4 December created. TVS Motor +3.70%, Tata Motors PV +3.35%, Samvardhana Motherson +2.58%, and from the wider Nifty 500, Craftsman Automation +6.75%, Apollo Tyres +5.10%, CEAT +4.14% and Endurance Technologies +3.41%. It is 2.8% up over a month and 4.9% up over a year. (NSE's index watch for the 28,700.35 close, the 1.64%, the 28,122.50 open, the 28,764.60 high, the 27,991.40 low, the 29,865.50 52-week high and the 27,925.90 and 27,358.25 closes of a month and a year ago; Capital Market's Quick Wrap for TVS Motor, Tata Motors PV and Samvardhana Motherson; flashfinance's Nifty 500 tables for Craftsman, Apollo Tyres, CEAT and Endurance.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: 1.5,
      note: "31,932.85, up 1.50% — the sector that carried the Sensex. It opened at 31,285.40, made a low of 31,224.25, ran to 32,002.15 and closed 69 points under the high, 0.4% below its 52-week high of 32,056.30, the tightest gap to a high of any sector on this list. Axis Bank +3.05% to Rs 1,467.50 was the leader and the second-best Nifty stock, with Bajaj Finance +2.11%, Kotak Mahindra Bank +2.06%, HDFC Bank +2.03% and Bajaj Finserv +1.61% behind it. Foreign money explains the bid: FIIs bought Rs 4,985.56 crore of Indian equities on Thursday and have net purchased over $18 billion across November and December, and November's inflows went disproportionately into banks. (NSE's index watch for the 31,932.85 close, the 1.50%, the open, high and low and the 32,056.30 52-week high; flashfinance's Nifty 50 table for Axis Bank, Bajaj Finance, Kotak Mahindra Bank, HDFC Bank and Bajaj Finserv; PTI via Rediff for the FII figure and Reuters via The Hindu BusinessLine for the $18 billion and The Week for banks being the biggest beneficiaries of November's foreign inflow.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 1.39,
      note: "28,920.05, up 1.39% from 28,524.75 — the broad financials index, and behind the private banks' 1.50% it tells the same story. It opened at 28,318.50, made its low at 28,318.50 on the open, ran to 28,962.00 and closed 42 points under the high. The index is wider than banking and that shows in the constituents: Bajaj Holdings & Investment +3.33%, HDFC Life Insurance +1.91%, Bajaj Finserv +1.61% and Capri Global +2.38% rose, while Muthoot Finance -3.12%, CDSL -2.96% and Five-Star Business Finance -3.61% fell, so the gold-loan and depository names were sold into a rally. Nifty Bank, the narrower index, rose 1.07% to 64,552.90. (researchandinvest's sectoral table for the 28,920.05 close, the +1.39%, the high, the low and the 28,524.75 previous close; NSE's index watch for Nifty Bank at 64,552.90 and +1.07%; flashfinance's Nifty 500 tables for the constituents named.)"
    },
    {
      name: "Nifty Realty",
      changePct: 1.13,
      note: "946.55, up 1.13% from 936.00 — a fifth straight session in which the sector moved with rates rather than with sales, and a beneficiary of the same crude move that lifted autos, because softer fuel and freight costs are read as an inflation argument for lower rates later. It opened at 927.20, dipped to 924.45, ran to 947.25 and closed 0.7 points under the high. Lodha Developers +2.71% to Rs 1,205.70 and DLF +1.3% led, with Signatureglobal -2.56% and IRB Infrastructure -2.73% the exceptions in the wider property complex. It is 0.9% down over a month, 9.2% up over a year and 5.7% below its 52-week high of 1,003.55. (NSE's index watch for the 946.55 close, the 1.13%, the 927.20 open, the 947.25 high, the 924.45 low, the 1,003.55 52-week high and the 954.85 and 866.70 closes of a month and a year ago; HDFC Sky's sectoral snapshot for Lodha and DLF; flashfinance's Nifty 500 tables for Signatureglobal and IRB.)"
    },
    {
      name: "Nifty Bank",
      changePct: 1.07,
      note: "64,552.90, up 683.35 points or 1.07% from 63,869.55 — opened at 63,536.35, made a low of 63,439.95, ran to 64,639.85 and closed 87 points under the high. It is 8.0% up over a month, 9.5% up over a year and 1.0% below its 52-week high of 65,193.40, so the index that foreign investors bought most heavily in November is now within a percent of its record. The internal split is the day's: private banks +1.50% against PSU banks +0.60%, with Bank of Baroda +2.02% the best state lender and Karur Vysya -3.09%, City Union -2.50% and Indian Overseas Bank -2.45% the worst. (NSE's index watch for the 64,552.90 close, the +1.07%, the 63,536.35 open, the 64,639.85 high, the 63,439.95 low, the 63,869.55 previous close and the 65,193.40 52-week high; Moneycontrol's closing table for the same 683.35 points and 1.07%; NSE's index watch again for the 59,741.25 and 58,960.40 closes of a month and a year ago; flashfinance's Nifty 500 tables for the state banks.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: 0.68,
      note: "9,374.95, up 0.68% (63.20 points) from 9,311.75 — the sector that was the day's worst on Thursday at -1.33% and is now the sixth-best, which tells you how much of this week's sector table is rotation rather than news. It opened at 9,267.00, made a low of 9,246.65, ran to 9,393.55 and closed 19 points under the high. The index is a mixed basket and the constituents show it: InterGlobe Aviation +2.75% at a fresh 52-week high and Lodha +2.71% rose, while KEC International -2.29%, IRB Infrastructure -2.73%, Signatureglobal -2.56% and Great Eastern Shipping -2.48% fell. It is 0.5% down over a month and 4.3% below its 52-week high of 9,792.60. (NSE's index watch for the 9,374.95 close, the 0.68%, the 9,267.00 open, the 9,393.55 high, the 9,246.65 low and the 9,792.60 52-week high; researchandinvest and LiveMint for the same close and +0.68%; flashfinance's Nifty 500 tables for the constituents named.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 0.6,
      note: "9,848.75, up 0.60% from 9,790.10 — opened at 9,745.30, made a low of 9,640.70, ran to 9,849.10 and closed on the high, so the state lenders bought their own close. It is 10.6% up over a month, 20.2% up over a year and 1.3% below its 52-week high of 9,980.50, and it underperformed the private banks by 0.9 percentage points on the day. Inside the complex it split cleanly: Bank of Baroda +2.02% rose while Indian Overseas Bank -2.45% and City Union -2.50% fell, and Karur Vysya -3.09% was the worst bank in the Nifty 500. (NSE's index watch for the 9,848.75 close, the 0.60%, the 9,745.30 open, the 9,849.10 high, the 9,640.70 low and the 9,980.50 52-week high; researchandinvest for the same close and +0.60%; flashfinance's Nifty 500 tables for the four banks named.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: 0.53,
      note: "11,260.80, up 0.53% from 11,200.90 — the sector where a 4.58% fall in Brent is not automatically good news, because it contains both the refiners who buy crude and the producers who sell it. It opened at 11,169.40, made a low of 11,148.35, ran to 11,300.85 and closed 40 points under the high. The refiners won: BPCL +3.11% to Rs 305.00, HPCL +2.26%, and Swan Corp +3.47% from the wider index, while the upstream and gas names lost — ONGC -0.95% in the Nifty and MRPL -2.62%. It is 0.5% down over a month, 4.6% down over a year and 9.5% below its 52-week high of 12,445.70. (NSE's index watch for the 11,260.80 close, the 0.53%, the 11,169.40 open, the 11,300.85 high, the 11,148.35 low and the 12,445.70 52-week high; flashfinance's Nifty 500 tables for BPCL, HPCL, Swan Corp, ONGC and MRPL.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.24,
      note: "49,150.25, up 0.24% from 49,034.35 — opened at 48,908.60, made a low of 48,740.80, ran to 49,396.85 and closed 246 points under the high. It is 5.3% up over a month, 9.8% down over a year and 11.5% below its 52-week high of 55,559.05, the deepest drawdown of any sector on this page, and today's gain came from one heavyweight rather than from the group: ITC +1.46% rose while Hindustan Unilever -0.92%, Honasa Consumer -3.45% and Zydus Wellness -2.78% fell. The index's biggest faller was Patanjali Foods at -15.47%, which alone took 0.01 percentage points off the Nifty 500. (NSE's index watch for the 49,150.25 close, the 0.24%, the 48,908.60 open, the 49,396.85 high, the 48,740.80 low and the 55,559.05 52-week high; flashfinance's Nifty 50 and Nifty 500 tables for ITC, Hindustan Unilever, Honasa, Zydus Wellness and Patanjali Foods; Alphave's Nifty 500 contribution table for the -0.010 pp.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 0.07,
      note: "18,414.90, up 0.07% from 18,401.70 — a flat close that hides a wide day: it opened at 18,350.35, made a low of 18,287.80, ran to 18,536.50 and gave back all of the gain to finish 122 points under the high. It is 5.8% up over a month, 26.3% up over a year and 1.0% below its 52-week high of 18,594.95. Aster DM +2.37%, Vijaya Diagnostic +2.11% and Max Healthcare +1.41% rose against Syngene -2.89%, so the hospitals were bought and the contract research was sold, which is the same split the AI trade produced elsewhere. (NSE's index watch for the 18,414.90 close, the 0.07%, the 18,350.35 open, the 18,536.50 high, the 18,287.80 low and the 18,594.95 52-week high; researchandinvest for the same close and +0.07%; flashfinance's Nifty 500 tables for Aster DM, Vijaya Diagnostic, Max Healthcare and Syngene.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -0.05,
      note: "38,226.40, down 0.05% from 38,247.20 — the first of the eleven sectors in the red, and only just. It opened at 37,981.60, made a low of 37,469.80, ran to 38,272.20 and closed 46 points under the high, so it spent the afternoon recovering and still could not get back to Thursday's close. It is 0.1% down over a month, 6.3% up over a year and 6.7% below its 52-week high of 40,964.55. The internal split was sharp: Crompton Greaves Consumer Electricals +4.97% and Titan -0.28% at the top, Kalyan Jewellers -2.66% and Voltas-adjacent cooling names weaker, so the white-goods makers were bought while the discretionary jewellers were sold. (NSE's index watch for the 38,226.40 close, the -0.05%, the 37,981.60 open, the 38,272.20 high, the 37,469.80 low and the 40,964.55 52-week high; flashfinance's Nifty 500 tables for Crompton, Titan and Kalyan Jewellers.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.09,
      note: "36,702.10, down 0.09% (31.90 points) from 36,734.00 — a second flat-to-lower close in a week when crude fell from $90 to $86, which is the point: this index holds Reliance Industries, the power utilities and the oil marketers together, and those three do not move the same way when a barrel gets cheaper. It opened at 36,522.50, made a low of 36,393.75, ran to 36,820.15 and closed 118 points under the high. JSW Energy +3.23% to Rs 493.75 and Adani Green -2.58% were the two biggest constituents moving in opposite directions. It is 1.2% down over a month, 6.0% up over a year and 12.3% below its 52-week high of 41,828.55. (NSE's index watch for the 36,702.10 close, the -0.09%, the 36,522.50 open, the 36,820.15 high, the 36,393.75 low and the 41,828.55 52-week high; researchandinvest, LiveMint and The Economic Times for the same close and -0.09%; flashfinance's Nifty 500 tables for JSW Energy and Adani Green.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -0.11,
      note: "30,224.45, down 0.11% from 30,259.00 — opened at 30,161.80, made a low of 30,040.15, ran to 30,394.90 and closed 170 points under the high, so the sector spent the day recovering from a weak morning and still ended lower. It is 4.6% up over a month, 34.0% up over a year and 1.1% below its 52-week high of 30,565.70. The reason the average is negative is one stock: Dr Reddy's Laboratories -3.18% to Rs 1,372.00, the worst Nifty performer, while Neuland Laboratories +2.12% and the hospitals in the healthcare index rose. The two pharma cuts are one point apart, which is the sign of a sector moving on a single name rather than on a theme. (NSE's index watch for the 30,224.45 close, the -0.11%, the 30,161.80 open, the 30,394.90 high, the 30,040.15 low and the 30,565.70 52-week high; researchandinvest for the same close and -0.11%; flashfinance's Nifty 500 tables for Dr Reddy's and Neuland.)"
    },
    {
      name: "Nifty Media",
      changePct: -0.4,
      note: "1,640.20, down 0.40% from 1,646.75 — opened at 1,641.50, made a low of 1,632.90, ran to 1,648.85 and closed 8.65 points under the high. It is the smallest of the sector indices and the least liquid, and today it split cleanly between the two halves of the trade: Prime Focus +4.97% to Rs 242.87 rose on the visual-effects and post-production cycle, while Sun TV Network -2.77% and the broadcasters fell. It is 4.0% down over a month, 16.2% up over a year and 8.9% below its 52-week high of 1,800.75. (NSE's index watch for the 1,640.20 close, the -0.40%, the 1,641.50 open, the 1,648.85 high, the 1,632.90 low and the 1,800.75 52-week high; Capital Market and researchandinvest for the same -0.40%; flashfinance's Nifty 500 tables for Prime Focus and Sun TV.)"
    },
    {
      name: "Nifty Chemicals",
      changePct: -0.43,
      note: "29,703.95, down 0.43% from 29,832.05 — the sector that was Thursday's only gainer gave back more than it made. It opened at 29,684.85, made a low of 29,536.75, ran to 29,830.65 and closed 127 points under the high. Pidilite Industries +2.39% to Rs 1,638.00 and Gujarat Fluorochemicals +2.26% rose, but one stock decided the index: PI Industries fell 15.27% to Rs 1,348.10, a 52-week low, after BofA Securities cut it to Underperform from Buy with a 37% lower target of Rs 1,520 and 360 ONE WAM cut its 2027 forecast for the agrochemical segment by 33% on generic competition to Axeev. Jubilant Ingrevia -2.81% added to it. The sector is 6.2% up over a month and 4.3% below its 52-week high of 31,026.95. (NSE's index watch for the 29,703.95 close, the -0.43%, the 29,684.85 open, the 29,830.65 high, the 29,536.75 low and the 31,026.95 52-week high; CNBC-TV18 and The Economic Times for the two brokerage notes and the Rs 1,342 52-week low; flashfinance's Nifty 500 tables for Pidilite, Gujarat Fluorochemicals and Jubilant Ingrevia.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.87,
      note: "11,642.25, down 0.87% from 11,744.85 — the second-worst sector of the day, sold with the global AI-linked complex rather than on anything Indian: Nasdaq fell 3.03% overnight and the Asian tech markets fell with it, and copper, aluminium and steel equities were treated as part of the same capital-spending trade. It opened at 11,628.75, made a low of 11,559.85, ran to 11,666.50 and closed 24 points under the high. Carborundum Universal +5.51% to Rs 1,092.20 and PTC Industries +1.99% rose against Welspun Corp -4.38%, Lloyds Metals -2.81% and JSW Steel -0.78%. It is 8.1% down over a month, 14.6% up over a year and 16.4% below its 52-week high of 13,931.35, the widest gap of any sector here. (NSE's index watch for the 11,642.25 close, the -0.87%, the 11,628.75 open, the 11,666.50 high, the 11,559.85 low and the 13,931.35 52-week high; researchandinvest and Capital Market for the same -0.87%; flashfinance's Nifty 500 tables for Carborundum, PTC Industries, Welspun Corp, Lloyds Metals and JSW Steel.)"
    },
    {
      name: "Nifty IT",
      changePct: -0.88,
      note: "34,191.60, down 0.88% from 34,495.10 — the day's worst sector and a second consecutive fall, both of them imported. Nasdaq lost 3.03% overnight on questions about the financing of AI data-centre spending, and Indian IT is sold whenever that trade is sold, even though it is on the paying side of the AI build-out rather than the financing side. It opened at 34,307.95, made a low of 33,964.20, ran to 34,487.55 and closed 296 points under the high. Infosys -1.95% to Rs 1,204.00, HCL Technologies -1.31%, TCS -0.88%, Tata Elxsi -2.99%, KPIT Technologies -2.72% and Black Box -4.20% fell. The sector is still 3.9% up on the week, 5.3% up over a month and 15.2% below its 52-week high of 40,301.40, and tighter US H-1B visa rules are now a second, India-specific reason to be careful. (NSE's index watch for the 34,191.60 close, the -0.88%, the 34,307.95 open, the 34,487.55 high, the 33,964.20 low, the 32,923.90 1-week-ago close and the 40,301.40 52-week high; HDFC Sky's sectoral snapshot for the 3.9% weekly gain and the H-1B point; flashfinance's Nifty 500 tables for the constituents named.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Swiggy",
        changePct: 12.67,
        cap: "Midcap",
        note: "Rs 217.23, up 12.67% — the biggest gain in the Nifty 500 for the second session running, on Rs 5,087 crore of traded value, the highest turnover of any gainer, and a Rs 47,933 crore market cap that puts it in the mid-cap band. It is the third straight session of gains, 24% in all, after Instamart said on 9 December that it was recalibrating its presence in about ten tier-II and tier-III cities; around 17 crore shares changed hands against a one-week average of six crore. ICICI Securities estimates the move saves Rs 150-200 crore a quarter by Q4FY27, Kotak models Instamart's quarterly loss falling to Rs 670 crore by then from Rs 890 crore in Q2FY27, and JM Financial has a Reduce with a Rs 200 target. The stock touched a 52-week low of Rs 169 on 9 December and is still 48% below its Rs 421.60 high."
      },
      {
        name: "Craftsman Automation",
        changePct: 6.75,
        cap: "Midcap",
        note: "Rs 13,599.00, up 6.75% on Rs 280 crore of traded value, market cap Rs 28,741 crore — the second-best stock in the index and the largest of the day's auto-ancillary gainers, on a day when Nifty Auto rose 1.64% and the whole complex was bid after Brent fell 4.58%. It is the Coimbatore-based aluminium die-casting and powertrain-machining supplier, and its move is the sector's move rather than its own: Apollo Tyres +5.10%, CEAT +4.14%, Endurance Technologies +3.41%, TVS Motor +3.70% and Samvardhana Motherson +2.58% all rose by 2.5% or more. No company-specific disclosure was found in the coverage checked."
      },
      {
        name: "Carborundum Universal",
        changePct: 5.51,
        cap: "Smallcap",
        note: "Rs 1,092.20, up 5.51% on Rs 1,535 crore of traded value, market cap Rs 20,192 crore — the third-best stock in the index, and the odd one out: it is classified under metals and abrasives and it rose 5.51% on a day when Nifty Metal fell 0.87%. It is the Murugappa group's abrasives, electro-minerals and ceramics business, so the bid is stock-specific rather than sectoral. Turnover of Rs 1,535 crore on a Rs 20,192 crore company is 7.6% of market cap in a single session, which is heavy even for a re-rating day."
      },
      {
        name: "Apollo Tyres",
        changePct: 5.1,
        cap: "Midcap",
        note: "Rs 457.90, up 5.10% on Rs 220 crore of traded value, market cap Rs 25,401 crore — the fourth-best stock in the index and the cleanest read on why autos led: rubber, carbon black and freight are a tyre maker's costs, and Brent's 4.58% fall to $86.05, its lowest since August, is a direct input-cost and logistics argument. CEAT +4.14%, JK Tyre +2.21% and Balkrishna Industries +2.31% rose with it, so the whole tyre pack was re-rated together rather than this one company."
      },
      {
        name: "Crompton Greaves Consumer Electricals",
        changePct: 4.97,
        cap: "Smallcap",
        note: "Rs 202.72, up 4.97% on Rs 312 crore of traded value, market cap Rs 12,948 crore — the fifth-best stock in the index on the close, level with Prime Focus at +4.97% but ranked ahead of it. It is the fans, pumps and lighting business, and it rose on a day when Nifty Consumer Durables ended 0.05% lower and Kalyan Jewellers fell 2.66%, so this was a single-stock bid in the cheapest end of the white-goods complex rather than a sector move."
      }
    ],
    losers: [
      {
        name: "PI Industries",
        changePct: -15.27,
        cap: "Midcap",
        note: "Rs 1,348.10, down 15.27% on Rs 1,184 crore of traded value, market cap Rs 30,699 crore — the worst stock in the Nifty 500 and the worst in the index for the week, down 16%, after two brokerage notes landed on the same molecule. BofA Securities cut the stock to Underperform from Buy and cut its target 37% to Rs 1,520 from Rs 2,400, citing a delayed agrochemical recovery, a 40% year-to-date cut in consensus FY27 EPS and a 25% cut in pyroxasulfone pricing already taken; 360 ONE WAM then cut its 2027 sales forecast for the agrochemical segment by 33% on generic competition to Axeev, which is roughly 40% of revenue and over half of CSM exports. The stock made a 52-week low of Rs 1,342 and is 60.5% below its 52-week high."
      },
      {
        name: "Patanjali Foods",
        changePct: -15.47,
        cap: "Midcap",
        note: "Rs 333.50, down 15.47% (Rs 61.05) on Rs 641 crore of traded value and a Rs 37,681 crore market cap — the biggest percentage fall in the Nifty 500, on volume 6.8 times its 20-day average, and with no confirmed company-specific trigger in the coverage checked. It opened at Rs 394.35, made a high of Rs 397.45 and a low of Rs 327.30, so the selling began after the open and never reversed; the stock is now within 2% of its 52-week low and 42.7% below its 52-week high, below both its 50-day and 200-day averages. Edible-oil margins, import-duty changes on palm and soya oil and a promoter stake that has fallen from 72.81% to 68.25% are the standing explanations rather than a new one."
      },
      {
        name: "Trident",
        changePct: -4.48,
        cap: "Smallcap",
        note: "Rs 26.65, down 4.48% on Rs 172 crore of traded value, market cap Rs 11,862 crore — the third-worst stock in the index and a straight reversal of Thursday, when it was the single best stock in the Nifty 500 at +10.29%. Two sessions, one round trip: the Ludhiana home-textiles and paper maker gave back less than half of Thursday's gain on lighter turnover, so this reads as profit-taking in a thin name rather than a change of view."
      },
      {
        name: "GE Vernova T&D India",
        changePct: -4.22,
        cap: "Midcap",
        note: "Rs 4,148.00, down 4.22% on Rs 480 crore of traded value, market cap Rs 95,894 crore — the fourth-worst stock in the index and the largest company in either list, sold with the whole electrical-equipment complex as the AI capital-spending trade unwound globally: Hitachi Energy India -3.12%, Apar Industries -3.26%, CG Power -2.36%, Schneider Electric Infrastructure -2.57% and Premier Energies -2.89% all fell. It is the grid and transformer arm of the former Alstom T&D business, and its order book is the most direct Indian exposure to data-centre and transmission spending, which is exactly what Nasdaq's 3.03% fall overnight questioned."
      },
      {
        name: "Black Box",
        changePct: -4.2,
        cap: "Smallcap",
        note: "Rs 1,078.75, down 4.20% on Rs 206 crore of traded value, market cap Rs 13,950 crore — the fifth-worst stock in the index, an IT name, and it fell nearly five times as much as Nifty IT's 0.88%. Turnover of Rs 206 crore on a Rs 13,950 crore company is 1.5% of market cap, heavy for a mid-tier IT stock, and it joins Tata Elxsi -2.99%, KPIT Technologies -2.72% and Intellect Design -2.28% in the part of the IT index that fell hardest, which is the mid-cap end rather than the large-cap services names."
      }
    ],
    source: "flashfinance.news Nifty 500 top gainers and top losers tables (16:00 IST close) for 11 December 2026, which supply the price, traded-value and market-cap columns used for the cap bands, plus its Nifty 50 table for the constituent closes and the 34/16 count; cross-read against Strota's Nifty 500 constituents page (Swiggy, Craftsman, Carborundum, Apollo Tyres, Crompton / PI Industries, Patanjali, Trident, GE Vernova T&D, Black Box), Jivani Markets' top-losers table for the Patanjali and PI Industries closes and volumes, LiveMint's Nifty 500 negative-contributors table for the same two prices, and CNBC-TV18 and The Economic Times for the PI Industries brokerage notes."
  },

  watch: [
    {
      title: "This recovery was oil's, not India's — and oil can go back",
      detail: "The Nifty did not climb 404 points off its low because anything Indian improved. Brent fell 4.58% to $86.05, its lowest since August, after the US House of Representatives passed a non-binding resolution to curb the Iran war and Benjamin Netanyahu lost the Israeli premiership, and that single move took the risk premium out of crude, carried the rupee to 92.42 from 92.77 and gave the market its leadership: autos +1.64%, private banks +1.50%, realty +1.13%. Every one of those is an input-cost and inflation argument, and all of them reverse if the barrel does. Geojit's Vinod Nair made the same point from the other side: the domestic CPI print is still expected to stay elevated, and it is only sustained softness in crude that would let the RBI moderate the calibrated tightening it adopted when it raised the repo rate 50 basis points to 6% on 4 December. Watch Brent on Monday before you watch the Nifty."
    },
    {
      title: "IT has lost 2.7% in two sessions and is still 3.9% up on the week — the AI trade is now the only variable in it",
      detail: "Nifty IT fell 0.88% to 34,191.60 on Friday after falling 1.85% on Thursday, and both falls were imported: Nasdaq lost 3.03% overnight on questions about how the AI data-centre build-out is being financed, and Indian IT is sold with that trade regardless of whether it is the customer or the supplier. The sector is still 3.9% higher on the week because it rose 8.85% in the four sessions to 9 December, which is why the two down days have not yet broken it — and why a third would. Infosys at Rs 1,204.00 and HCL Technologies at Rs 1,536.10 are the two to watch, since they carried both the rally and the fall, and tighter US H-1B visa rules are now a second, India-specific reason for caution that has nothing to do with AI."
    },
    {
      title: "The index rose 0.48% while the median Nifty 500 stock fell 0.04% — and two stocks fell 15% on their own news",
      detail: "Of the 497 Nifty 500 constituents that traded, 244 rose and 252 fell, and the middle stock lost 0.04% while the index gained 0.48%: this was a large-cap day, and the size bands say so — Next 50 +0.27%, Midcap 150 +0.13%, Smallcap 250 -0.24%. The breadth was not weak enough to be a warning on its own, but the dispersion was: PI Industries -15.27% on two brokerage notes about one molecule and Patanjali Foods -15.47% with no confirmed trigger at all are single-stock risks that an index-level view cannot see. Against that, foreign money is doing the buying — FIIs put in Rs 4,985.56 crore on Thursday, over $18 billion has come in across November and December, and BofA expects $30-50 billion between October 2026 and September 2027 — so the question for next week is whether that flow keeps landing in 30 large caps or starts to reach the other 470."
    }
  ],

  reads: [
    {
      title: "Taking Stock: Sensex rallies 766 pts, Nifty above 25,900 as auto, banking stocks lead recovery",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/taking-stock-sensex-rallies-766-pts-nifty-above-25-900-as-auto-banking-stocks-lead-recovery-14101825.html"
    },
    {
      title: "Stock Market Close: Sensex gains 765 pts, Nifty settles at 25,922; auto, bank shares shine",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-11-nse-bse-sensex-today-nifty50-gift-nifty-rupee-today-126121100095_1.html"
    },
    {
      title: "SENSEX ends 765 pts higher, NIFTY50 closes at 25,921 amid 5% pullback in crude oil prices; Tata Motors PV top gainer",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/sensex-ends-765-pts-higher-nifty-50-closes-at-25-921-amid-5-pullback-in-crude-oil-prices-tata-motors-pv-top-gainer/article-204918/"
    },
    {
      title: "Rupee gains on week as oil prices drop, AI worries draw foreign flows",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/forex/rupee-gains-on-week-as-oil-prices-drop-ai-worries-draw-foreign-flows/article71803600.ece"
    },
    {
      title: "Nifty ends above 25,900 level; auto shares rally",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/quick-session-news/nifty-ends-above-25-900-level;-auto-shares-rally/1754237"
    }
  ],

  ratio: {
    name: "Interest Coverage Ratio",
    category: "Solvency / debt service",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288 — so in the PDF every page cited below is 30 lower than the printed page.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Interest coverage ratio = earnings before interest and tax (EBIT) ÷ finance cost. It answers one question: how many times over could the company pay the interest it owes out of the profit it made before paying any interest or tax? EBIT here is profit before tax plus finance cost, which is the same as total income less total expenses before the interest line. A cover of 97 means the year's finance cost could have been 97 times larger and the company would still have broken even before tax.",
    formulaNote: "Three choices sit inside this one division. (1) Which profit. The answer below uses profit before tax after the Rs 1,289 crore exceptional charge for the Labour Codes, because that charge is a real cost incurred in FY26; the pre-exceptional version, which is what most screens print, is shown alongside. (2) What counts as interest. Infosys has no borrowings on its consolidated balance sheet, so the Rs 416 crore finance cost is almost entirely lease interest under Ind AS 116, on lease liabilities of Rs 9,176 crore — this ratio therefore measures cover of lease and other finance charges, not of bank debt. (3) What the ratio ignores. Interest cover says nothing about the repayment of lease principal, which sits in financing activities in the cash flow statement, and nothing about the maturity of the obligations; for a company with no borrowings it is a stability check rather than a solvency warning.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit before tax, FY26 — the base for EBIT, after the exceptional item",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Finance cost, FY26 — the denominator",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, finance cost line"
      },
      {
        label: "Profit before exceptional items and tax, FY26 — for the pre-exceptional variant",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, the line above the exceptional item"
      },
      {
        label: "Exceptional item, impact of Labour Codes, FY26 — the charge that separates the two variants",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item"
      },
      {
        label: "Profit before tax, FY25 — prior-year column, for the year-on-year comparison",
        value: "Rs 37,608 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same line"
      },
      {
        label: "Finance cost, FY25 — unchanged year on year",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the finance cost line"
      },
      {
        label: "Lease liabilities, 31 March 2026 — what the finance cost is actually paying for",
        value: "Rs 9,176 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), non-current and current lease liabilities"
      },
      {
        label: "Revenue from operations, FY26 — to express the finance cost as a share of the top line",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      }
    ],
    working: "Step 1 — Build EBIT from the profit and loss account: profit before tax of 39,995 plus finance cost of 416 = 40,411 (both printed p. 318, PDF p. 288). Step 2 — Divide by the finance cost: 40,411 ÷ 416 = 97.14 times. Step 3 — Repeat it before the exceptional charge, which is how a screen would do it: add the Rs 1,289 crore Labour Codes charge back to get profit before exceptional items and tax of 41,284, add the 416 of finance cost, and divide: 41,700 ÷ 416 = 100.24 times. Step 4 — Do the same for FY25 with the prior-year column: (37,608 + 416) ÷ 416 = 38,024 ÷ 416 = 91.40 times. Cover improved by 5.74 turns on a 6.35% rise in profit before tax with the finance cost unchanged. Step 5 — Scale the charge: 416 ÷ 1,78,650 = 0.23% of revenue, and the Rs 9,176 crore of lease liabilities on the balance sheet (printed p. 317, PDF p. 287) is what generates most of it.",
    result: "97.14 times — Infosys earned Rs 97.14 of profit before interest and tax for every Re 1 of finance cost in FY26. Before the Labour Codes charge the cover is 100.24 times, and FY25 was 91.40 times, so the ratio improved by 5.7 turns in a year in which the finance cost did not move at all. In plain terms: the year's interest bill could have been 97 times larger and the company would still have covered it out of operating profit.",
    meaning: "An interest cover of 97 is what the ratio looks like in a business that does not borrow. Infosys has no debt on its consolidated balance sheet, so the Rs 416 crore of finance cost is the accounting cost of renting offices and equipment under Ind AS 116, and the ratio is measuring the safety of a lease book, not the safety of a loan book. That is why the number is not comparable with the 3-5 times that a capital-intensive manufacturer or a leveraged infrastructure company reports and calls healthy: the two companies are answering different questions. What the ratio does say is that the entire fixed charge on the balance sheet is 0.23% of revenue, so no plausible movement in rents, rates or volumes can turn it into a solvency problem. The cost of that safety is on the other side of the ledger: a company that funds itself from customer prepayments and its own cash does not magnify returns for shareholders, which is exactly why the equity multiplier this page worked through yesterday was only 1.61 and why return on equity, at about 31%, is close to return on assets at about 19%.",
    crossCheck: "Screener.in and Trendlyne both carry Infosys as a company with no borrowings — the consolidated balance sheet in the report has no borrowings line at all, only lease liabilities of Rs 9,176 crore — so neither screen can compute an interest cover on debt alone, and a borrowings-based version would return a dash or an infinity rather than a number. The check that matters is therefore internal and it reconciles to the rupee: the same profit and loss account yields a pre-exceptional EBIT of 41,700, and 41,700 ÷ 416 = 100.24, which is what a screen using pre-exceptional profit would print; the 97.14 above is the same division after the Rs 1,289 crore Labour Codes charge, and the two differ by exactly the charge divided by the finance cost (1,289 ÷ 416 = 3.10 turns). The FY25 column reproduces the same way at 91.40 times, so the 5.7-turn improvement is a real change in profit and not a change of convention.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, finance cost of Rs 416 crore in both FY26 and FY25, profit before exceptional items and tax of Rs 41,284 crore, the Rs 1,289 crore Labour Codes exceptional item, profit before tax of Rs 39,995 crore and Rs 37,608 crore, and profit for the year of Rs 29,474 crore; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for lease liabilities of Rs 9,176 crore."
  }

};
