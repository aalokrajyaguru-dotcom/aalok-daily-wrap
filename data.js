const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Wednesday, 9 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 9 December 2026 close (3:30 PM IST), the third session of the week; every day move is measured from the 8 December 2026 close and every week change from the 4 December 2026 close, which is the last close of the previous week. The five spark values are the closes of 3, 4, 7, 8 and 9 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25963.35,
      dayChange: 28,
      dayChangePct: 0.11,
      weekChangePct: 1.03, // measured from the 4 December close of 25,698.90 — the last close of the previous week
      spark: [25648.5, 25698.9, 25921.2, 25935.35, 25963.35], // the last five sessions: 3, 4, 7, 8 and 9 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,963.35, up 28.00 points or 0.11% from 25,935.35 — a fourth straight gain, the smallest of the four, and one that was 78 points larger at 10:15 this morning. The index opened at 25,937.90, ran to 26,041.85 and gave back everything above 26,000 to close 78.50 points under the high; the low was 25,840.20, so the range was 0.78% wide and the close sits in the upper third of it. One sector did the work: Nifty IT rose 1.41% to 35,143.75, its fourth consecutive gain and 8.85% over the four sessions, with Eternal +6.05% to Rs 402.35 at a 52-week high, HCL Technologies +3.19%, Power Grid +2.44%, Infosys +1.94% and TCS +0.92% the biggest Nifty gainers. The drag was everything consumer-facing: Consumer Durables -1.67%, Realty -1.25%, FMCG -0.83%, Cement -0.78%, Auto -0.51% and Metal -0.51%, and Adani Enterprises -2.06%, ONGC -1.52% and NTPC -1.46% led the falls. The Sensex behaved the same way and further: it opened 344.70 points higher at 84,751.64, touched 84,925.69 and closed at 84,512.45, up 105.51 points or 0.13%, having traded down to 84,383.00. Breadth was negative — 1,669 NSE stocks up against 1,948 down on Capital Market's provisional count, and only 230 of the Nifty 500's 497 up against 267 down per flashfinance, with the median Nifty 500 stock down 0.16% — which is the honest reading of a 0.11% gain. India VIX closed 0.14% higher at 14.45. The session was the day before the US Federal Reserve's decision, and the whole market knew it. (researchandinvest's index table for the 25,963.35 close, the 26,041.85 high, the 25,840.20 low and the 25,935.35 previous close; NDTV Profit, Moneycontrol, The Hindu BusinessLine, Business Standard, The Tribune, Hindustan Times, India Today, CNBC-TV18, Trendlyne, Capital Market, Upstox and Angel One for the identical close, the 28.00 points, the 0.11%, the 25,937.90 open and the Sensex figures; Alphave for the 84,751.64 open implied by its 344.70-point gap-up note and Goodreturns for the 84,383.00 low; Capital Market and flashfinance for the breadth counts and the median move; HDFC Sky and researchandinvest for the 14.45 VIX.)"
    },
    {
      name: "Nifty Next 50",
      close: 73678.75,
      dayChange: -94.5,
      dayChangePct: -0.13,
      weekChangePct: 0.33, // measured from the 4 December close of 73,433.60
      spark: [73410.85, 73433.6, 73719.55, 73773.25, 73678.75], // the last five sessions: 3, 4, 7, 8 and 9 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,678.75, down 94.50 points or 0.13% from 73,773.25 — the only one of the five cards that fell with the mid-caps rather than rising with the benchmark, and the reason is composition. This basket holds the large non-Nifty names in capital goods, cement, utilities and consumer, and none of the IT majors, so it got none of the 1.41% that carried the Nifty. It opened higher, made 73,891.80 and a low of 73,528.10, a 0.49% range, and closed in the middle of it. The stocks that dragged it are the same ones that dragged the Sensex: UltraTech Cement, which was among the five biggest Nifty losers on Moneycontrol's list, and the consumer names that fell with FMCG and Consumer Durables. flashfinance prints 73,689.55 and -0.11% from its 15:50 feed, which is a 10.80-point difference from the end-of-day figure used here and does not change the sign or the rank. (researchandinvest's index table for the 73,678.75 close, the -0.13%, the 73,891.80 high, the 73,528.10 low and the 73,773.25 previous close; The Economic Times' index strip for 73,679 and -0.13%; flashfinance for the 73,689.55 and -0.11% alternative; Moneycontrol for the UltraTech Cement and consumer drags.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22965.2,
      dayChange: -15.15,
      dayChangePct: -0.07,
      weekChangePct: 1.14, // measured from the 4 December close of 22,706.25
      spark: [22725.3, 22706.25, 22811.05, 22980.35, 22965.2], // the last five sessions: 3, 4, 7, 8 and 9 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,965.20, down 15.15 points or 0.07% from 22,980.35 — a first fall after two up sessions, and a small one, but it breaks the pattern of the previous two days when the mid-cap band beat the benchmark. It opened higher, made 23,033.10 and a low of 22,897.15, so it spent the session in a 0.59% range. The internal ordering is the interesting part: Midcap 50 fell 0.29% to 18,135.40 and Midcap 100 0.12% to 62,836.65, so the smaller the mid-cap the worse it did, which is the reverse of yesterday. Two of the day's five worst Nifty 500 stocks are in this band — Dixon Technologies -5.64% and PTC Industries -4.21% — while two of the five best are also mid-caps, Physicswallah +6.80% and Info Edge +6.78%, which is why the index barely moved. flashfinance prints 22,962.90 and -0.08% from its 15:50 feed; researchandinvest, The Economic Times and Alphave all print 22,965.20, which is the figure used here. (researchandinvest's index table for the 22,965.20 close, the -0.07%, the 23,033.10 high, the 22,897.15 low and the 22,980.35 previous close; The Economic Times and Alphave for the same close; flashfinance for the 22,962.90 and -0.08% alternative and for the Midcap 100 and Midcap 50 closes; flashfinance's Nifty 500 gainers and losers tables for the constituent moves.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18253.1,
      dayChange: 85.2,
      dayChangePct: 0.47,
      weekChangePct: 1.37, // measured from the 4 December close of 18,005.75
      spark: [18051.1, 18005.75, 18134.5, 18167.9, 18253.1], // the last five sessions: 3, 4, 7, 8 and 9 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,253.10, up 85.20 points or 0.47% from 18,167.90 — the second-best card of the day after nothing in particular, and four times the benchmark's gain. It opened at 18,194.75, made a high of 18,309.45 and never traded below the open, so it held its gains while the Nifty gave back 78 points from the morning. The ordering inside the band repeats yesterday's: Smallcap 100 rose 0.75% to 20,100.30 and Smallcap 50 0.66% to 10,243.70, so the broadest cut did best and the bid was spread across names rather than concentrated in the largest. The winners were IT and internet: Tata Elxsi +6.44% to Rs 4,180.00, KPIT Technologies +5.80%, Zen Technologies +7.06%, Sammaan Capital +9.14%, Ola Electric +8.28% and HFCL +5.00%, with Dixon Technologies -5.64% and Data Patterns -4.20% the offset. flashfinance prints 18,256.65 and +0.49% from its 15:50 feed; researchandinvest and The Economic Times print 18,253.10 and 0.47%. (researchandinvest's index table for the 18,253.10 close, the 0.47%, the 18,309.45 high, the 18,194.75 low and the 18,167.90 previous close; The Economic Times for 18,253 and 0.47%; flashfinance for the 18,256.65 and +0.49% alternative, the Smallcap 100 and Smallcap 50 closes and the constituent moves.)"
    },
    {
      name: "BSE SME Index",
      close: 114300.22,
      dayChange: 551.94,
      dayChangePct: 0.49,
      weekChangePct: -0.22, // measured from the 4 December close of 1,14,551.69
      spark: [114743.33, 114551.69, 113598.22, 113748.28, 114300.22], // the last five sessions: 3, 4, 7, 8 and 9 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,14,300.22, up 551.94 points or 0.49% from 1,13,748.28 — the best percentage gain of the five cards, and the one figure on this page that is a timestamped print rather than an exchange end-of-day close, so read it with that in mind. LiveMint's index page carried 1,14,300.22 at 15:42 IST, twelve minutes after the close; The Economic Times had 1,14,252.38 and +0.44% at 15:28 and 5paisa's live feed 1,14,242.36 and +0.43% at 11:53, so all three agree on the direction and the rough size and none of them is BSE's own closing file, which had not been published when this edition was written. The day's shape is not in doubt: the index opened at 1,13,745.41, made a low of 1,13,577.95 and a high of 1,14,411.18, and The Economic Times' advance-decline line reads 102 up and 87 down. The previous close of 1,13,748.28 is confirmed three ways. This is the second consecutive gain for the SME platform after Monday's 953-point fall and it still leaves the index 0.22% lower on the week and 7.3% below its 52-week high of 1,23,353.65. (LiveMint's BSE SME IPO page for the 1,14,300.22 and +0.49% at 15:42 IST, the 1,13,745.41 open, the 1,14,411.18 high, the 1,13,577.95 low and the 1,13,748.28 previous close; The Economic Times' BSE SME IPO page for 1,14,252.38 and +0.44% at 15:28 and the 102/87 advance-decline; 5paisa's live BSE feed for 1,14,242.36 and +0.43% at 11:53; Goodreturns' BSE sector watch for 1,14,209.05 and +0.41% and the same previous close.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty ends at 25,963.35, up 0.11%, and the Sensex at 84,512.45, up 0.13%, as a morning move above 26,000 is given back and IT alone carries the index while every consumer-facing sector falls",
    summary: "The market went up in the morning and sideways-to-down after lunch, and finished with a gain too small to call a rally. The Nifty opened at 25,937.90, ran to 26,041.85, and then spent five hours giving back all but 28.00 points of it to close at 25,963.35, up 0.11% — its fourth straight gain and the smallest of the four. The Sensex, which opened 344.70 points higher at 84,751.64 and touched 84,925.69, closed 105.51 points or 0.13% up at 84,512.45, after trading as low as 84,383.00. The whole of the gain came from one place. Nifty IT rose 1.41% to 35,143.75, its fourth consecutive rise and 8.85% across them, as global money rotated out of AI hardware and into asset-light services; Eternal jumped 6.05% to a 52-week high on reports that Swiggy's Instamart would pull back from about ten tier-II and tier-III cities, and HCL Technologies +3.19%, Power Grid +2.44%, Infosys +1.94% and TCS +0.92% followed. Nifty PSU Bank added 1.36% to 9,798.75 and Pharma 0.28%. Everything that sells to the Indian consumer was sold: Consumer Durables -1.67% to 38,509.15, Realty -1.25%, FMCG -0.83% to 49,262.65, Cement -0.78%, Auto -0.51% and Metal -0.51%, with Adani Enterprises -2.06%, ONGC -1.52% and NTPC -1.46% the heaviest Nifty 50 falls. The broader market split down the middle of that divide: the Nifty 500 closed at 24,307.75, up 0.08%, the Smallcap 250 0.47% higher at 18,253.10 and the Midcap 150 0.07% lower at 22,965.20, while only 230 of the Nifty 500's 497 stocks rose and the median one fell 0.16%. Breadth on the NSE was 1,669 advances to 1,948 declines, and India VIX closed 0.14% higher at 14.45 — calm, but no longer falling. Two things sat over all of it: foreign investors sold Rs 10,230 crore of equities on 8 December while domestic institutions bought Rs 14,879 crore, and the US Federal Reserve's decision was due hours after the close. (researchandinvest, NDTV Profit, Moneycontrol, The Hindu BusinessLine, Business Standard, The Tribune, Hindustan Times, India Today, CNBC-TV18, Trendlyne, Capital Market, Upstox and Angel One for every level, point change, open, high, low and percentage above; flashfinance for the sector percentages, the 230/267 Nifty 500 breadth, the median move and the constituent closes; Capital Market for the 1,669/1,948 NSE breadth; HDFC Sky and researchandinvest for the VIX; Upstox and CNBC-TV18 for the Eternal and Instamart reports; Moneycontrol and The Hindu BusinessLine for the FII and DII flows.)",
    stats: [
      "Nifty +0.11%",
      "Sensex +0.13%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-03",
      label: "Thu 3 Dec",
      niftyClose: 25648.5,
      niftyChangePct: -0.08,
      sensexChangePct: -0.31,
      note: "The third fall in a row, and the one that did least damage. The Nifty lost 21.50 points or 0.08% to 25,648.50 from a 25,779.85 open, a 25,820.00 high and a 25,480.75 low; the Sensex lost 263.32 points or 0.31% to 83,367.37, having traded between 84,176.95 and 83,001.21. The three-session loss is now 1.92% on the Nifty and 1.94% on the Sensex. This was a positioning day before Friday's RBI decision and it split cleanly along rate sensitivity: PSU Bank -1.76% with 0 of 12 constituents up and Cement -1.40% with 0 of 11 up were the worst, Realty -0.51%, IT -0.77% and Metal -0.61% followed, while Healthcare +1.70%, Pharma +0.94% and Media +0.78% were the only three of 18 sector indices in the green. Nifty Bank fell 0.80% to 63,275.70 and Private Bank 0.39%. The broader market did not join in: Nifty 500 -0.02% to 24,049.25, Midcap 150 +0.04% to 22,725.30, Smallcap 250 +0.20% to 18,051.10, BSE SME +0.50% to 1,14,743.33. India VIX fell 4.91% to 15.31 even with the policy decision hours away, which is the day's most interesting number: the market is hedged, not frightened. Breadth counts differ by source — NSE 1,767 up and 1,824 down per marketvigil, 1,326 up and 1,468 down of 2,874 traded per Trendlyne, BSE 1,941 up and 2,344 down per Capital Market — and all three say the same thing: slightly more stocks fell than rose. (researchandinvest, 5paisa, News18, Capital Market and Strota for every index level, point change, percentage and range above; screenercharts' and marketvigil's sector tables for the sector percentages and the 3-of-18 count; Angel One for the sector breadth of 0/12 and 0/11 and the Nifty 50 constituent moves; Trendlyne, marketvigil, Capital Market and Moneycontrol for the breadth counts and the VIX.)"
    },
    {
      date: "2026-12-04",
      label: "Fri 4 Dec",
      niftyClose: 25698.9,
      niftyChangePct: 0.2,
      sensexChangePct: 0.52,
      note: "Policy day, and the market ended it higher than it started it despite getting the bigger hike it did not want. The RBI raised the repo rate 50 basis points to 6% at 10:00 IST, against the 25 basis points the Reuters poll had carried, and kept the calibrated tightening stance; the Sensex fell 405.12 points to 82,962.25 and the Nifty 191.35 points to 25,457.15 within minutes. Both then recovered and stayed up: the Nifty closed at 25,698.90, up 50.40 points or 0.20%, from a 25,677.65 open and a 25,802.65 high; the Sensex at 83,796.94, up 429.57 points or 0.52%, between 82,962.25 and 84,178.00. The MPC also raised its FY27 GDP forecast to 7.5% from 7.1%, against 7.9% growth in the July-September quarter, and that is the part the market traded. Nifty IT +1.94% to 32,923.90 with 8 of 10 constituents up and Nifty PSU Bank +1.94% to 9,596.70 with 12 of 12 up led; Private Bank +1.44%, Bank +1.33% to 64,118.75, FMCG +0.84%, Financial Services +0.42% and Realty +0.10% followed. Cement -1.79% to 14,031.65 with 1 of 12 up, Consumer Durables -1.20% with 2 of 14 up, Auto -0.62%, Energy -0.61%, Metal -0.19% and Pharma -0.17% fell. Nifty breadth was 19 up and 31 down. The broader market lagged: Nifty 500 +0.07% to 24,066.25, Midcap 150 -0.08% to 22,706.25, Smallcap 250 -0.25% to 18,005.75, BSE SME -0.17% to 1,14,551.69, with the median Nifty 500 stock down 0.43% and BSE breadth 1,674 up and 1,944 down. India VIX fell 1.50% to 15.08. For the week the Nifty gained 91.70 points or 0.36% and the Sensex 457.68 points or 0.55%. (researchandinvest's index and sector tables for every level, point change, percentage, open, high, low and previous close above; The Hindu BusinessLine, Moneycontrol, The Tribune, Telegraph India, Capital Market, Investing.com and Liquide for the two benchmark closes and point changes and for the 50 basis-point hike, the stance and the GDP forecast; Angel One for the sector breadth counts, the 19/31 Nifty breadth and the constituent prices; Alphave, flashfinance and Trendlyne for the median move, the BSE breadth and the VIX.)"
    },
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
    }
  ],

  sectors: [
    {
      name: "Nifty IT",
      changePct: 1.41,
      note: "35,143.75, up 1.41% — the best sector on the board for the second session running and the fourth consecutive gain, 8.85% across the four. It opened with the market and held its gains when the market gave its own back, which is the difference between a rotation and a bounce: 68 of the 95 IT stocks flashfinance tracks closed higher against 27 lower, and the median IT stock rose 0.95% against the sector's 1.41%, so the move was led by the large caps rather than spread evenly. HCL Technologies +3.19% to Rs 1,604.60 and Infosys +1.94% to Rs 1,252.80 were the second and fourth biggest Nifty gainers, TCS +0.92%, and below the benchmark Tata Elxsi +6.44%, KPIT Technologies +5.80%, NIIT Learning Systems +20.00% and Kellton Tech +19.75% did the heavy lifting. The sector's dividend yield of 3.31% and its 21.15 times earnings are why it is being bought while the index trades at 21.13: it is the cheapest large block on the board after the year's de-rating, still 7.8% lower over twelve months. (Capital Market's closing note for the 35,143.75 and the 1.41%; flashfinance's indices and market-today pages for the same level, the 8.85% four-session move, the 68/27 breadth, the 0.95% median and the P/E and dividend yield; Alphave and The Economic Times for the identical close and percentage; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 1.36,
      note: "9,798.75, up 1.36% — the second-best sector, and a turnaround from yesterday's 0.35% fall. The bid is the same one that has been building since the RBI took the repo to 6% on 4 December: higher rates widen the margin on a book that reprices faster than deposits, credit growth is running strong and asset quality is clean, which is Geojit's explanation and the one the tape supports. Bank of Maharashtra +5.57% to Rs 105.70 was the sharpest large move in the Nifty 500 gainers' list, and the sector has now gained 10.0% over a month and 18.8% over a year, both better than the Nifty. The state banks' 8.28 times earnings against the private banks' 18.19 is the whole trade in one line: today the cheap half of Indian banking was bought and the expensive half was left alone. (flashfinance's indices page for the 9,798.75, the 1.36%, the 8.28 P/E and the one-month and one-year returns; Alphave and The Economic Times for the identical level and percentage; Capital Market for the 1.41% IT and PSU Bank pairing in its closing note; flashfinance's Nifty 500 gainers table for Bank of Maharashtra; Hindustan Times for Geojit's credit-growth and margin reading.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 0.28,
      note: "30,390.90, up 0.28% — a third gain in four sessions and a quiet one, but it is the sector that has done most for anyone holding it this year: 34.9% over twelve months against the Nifty's 0.5%, and it sits 0.6% from its 52-week high. The move was narrow and defensive rather than news-driven, with the healthcare index +0.23% to 18,510.10 behind it and the small-cap pharma names doing the work; the day's five worst Nifty 500 stocks contained no pharma name, which is the change from 8 December when Anthem Biosciences fell 7.68% and took the sector down with it. At 48.75 times earnings it is the second-most expensive large sector on the board after consumer durables, so the 0.28% is a holding pattern, not a re-rating. (flashfinance's indices page for the 30,390.90, the 0.28%, the 48.75 P/E and the one-year return; Alphave and Capital Market for 30,392.10 and the 0.29%; The Economic Times for 30,392 and 0.29%; flashfinance's indices page for the healthcare level and the consumer-durables P/E; flashfinance's Nifty 500 losers table for the absence of a pharma name in the bottom five.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 0.23,
      note: "18,510.10, up 0.23% — the smaller sibling of pharma, up with it and by less, and 27.0% higher over twelve months. The index sits 0.5% from its 52-week high, which makes it the strongest large sector on that measure alongside pharma, and its 49.88 times earnings is the reason it moves in small steps: there is no valuation cushion to absorb a bad quarter. Today there was no news either way, so it followed pharma and the defensive bid rather than leading it. (flashfinance's indices page for the 18,510.10, the 0.23%, the 49.88 P/E, the 27.0% one-year return and the 0.5% gap to the 52-week high; India Today for the 0.23% in its sector wrap; Alphave for the pharma-healthcare pairing.)"
    },
    {
      name: "Nifty Bank",
      changePct: 0.22,
      note: "64,295.95, up 0.22% and 140.30 points — a third straight gain, and the index that has quietly become the market's strongest large block, 7.6% up over a month and 8.6% over a year, both better than the Nifty. The composition of the 0.22% is what matters: PSU Bank +1.36% did the work and Private Bank -0.09% to 31,702.90 gave a little back, so the average is a split decision rather than a broad bank bid. At 14.18 times earnings and 1.93 times book with a 0.98% dividend yield it is the cheapest large sector after PSU Bank, and it is 1.4% from its 52-week high. (flashfinance's indices page for the 64,295.95, the 0.22%, the 14.18 P/E, 1.93 P/B, the 0.98% yield and the one-month and one-year returns; NDTV Profit, Alphave and The Economic Times for the same close and the 140.30 points; flashfinance for the Private Bank close and percentage.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 0.01,
      note: "28,776.95, up 0.01% — a flat close that hides a 0.32% gain in the ex-bank version of the same index to 32,271.45. The non-bank lenders and insurers were bought, the banks were not: Sammaan Capital +9.14%, the biggest gain in the Nifty 500, sits in this basket, and so does Bajaj Finance, which was among the Nifty 50 gainers on The Hindu BusinessLine's list. The index is 1.4% from its 52-week high and trades at 16.39 times earnings. (flashfinance's indices page for the 28,776.95, the 0.01%, the ex-bank 32,271.45 and 0.32%, and the 16.39 P/E; Alphave for 28,776.95 and +0.01%; India Today for the ex-bank 0.32%; flashfinance's Nifty 500 gainers table for Sammaan Capital; The Hindu BusinessLine for Bajaj Finance among the gainers.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.09,
      note: "31,702.90, down 0.09% — the only financial index in the red, and the third time in four sessions it has fallen, which is the clearest sign that the money moving into banks is moving into the state-owned ones. It is the most expensive bank index on the board at 18.19 times earnings against PSU Bank's 8.28, it pays 0.57%, and it is 1.1% from its 52-week high, so a 0.09% fall is a pause rather than a turn. ICICI Bank and Axis Bank carried the weight, with Axis among the largest Nifty 50 falls on 8 December. (flashfinance's indices page for the 31,702.90, the -0.09%, the 18.19 P/E, the 0.57% yield and the 1.1% gap to the 52-week high; India Today for the -0.09%; The Economic Times for the private-bank line in its sector strip.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -0.26,
      note: "11,371.90, down 0.26% — a small fall in the cheapest large sector on the board, 9.97 times earnings with a 2.93% dividend yield, and still 8.6% below its 52-week high. ONGC -1.52% to Rs 221.59 was the second-biggest Nifty 50 loser and did most of the damage; the refiners were mixed. This is the block that has not participated in the year's rally at all, 3.5% down over twelve months, and it trades as a proxy for crude rather than for the Indian market — which is why a flat-to-lower crude print did not help it today. (flashfinance's indices page for the 11,371.90, the -0.26%, the 9.97 P/E, the 2.93% yield, the 3.5% one-year return and the 8.6% gap to the 52-week high; The Economic Times for the -0.26% oil and gas line; Upstox and Angel One for ONGC at Rs 221.59 and -1.52%.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.51,
      note: "28,259.00, down 0.51% and 145.80 points — a second fall in three sessions, and the weakest of the large cyclicals. Maruti Suzuki and Mahindra & Mahindra were both among the Nifty 50 laggards on The Hindu BusinessLine's and Moneycontrol's lists, and the sector's 31.01 times earnings leaves little room for a soft monthly volume print. It is 5.4% below its 52-week high, the widest gap of any large sector on the board except cement, and it has returned 3.1% over twelve months against the Nifty's 0.5%. (flashfinance's indices page for the 28,259.00, the -0.51%, the 31.01 P/E and the 5.4% gap to the 52-week high; Alphave for 28,259.00 and -0.51% and the -145.80 points; The Economic Times for the -0.51% auto line; The Hindu BusinessLine and Moneycontrol for the Maruti and M&M falls.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.51,
      note: "11,938.50, down 0.51% and 60.70 points — the fourth fall in five sessions, and one that is visible in the individual names rather than the index: Tata Steel -1.12% to Rs 163.75 was among the Nifty 50 losers, Bharat Forge -4.00% was the sixth-worst stock in the Nifty 500 a day after being the fifth-best, and PTC Industries -4.21% was third-worst. The index trades at 11,938.50 against a 52-week high it is 5.4% away from, so the metal complex has stopped falling but has not started rising. (Alphave's sector table for the 11,938.50, the -0.51% and the -60.70 points; flashfinance for the -0.51% metal line and the 5.4% gap to the 52-week high; flashfinance's Nifty 500 losers table for Bharat Forge and PTC Industries; Upstox and Angel One for Tata Steel at Rs 163.75 and -1.12%.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.6,
      note: "36,945.00, down 0.60% and 182.90 points — a second straight fall after Monday's gain, and the sector with the heaviest single drag on the market: Adani Energy Solutions -4.03% on Rs 778 crore of traded value, the fifth-worst stock in the Nifty 500 and the largest company in either movers' list. NTPC -1.46% and Power Grid's 2.44% gain pulled in opposite directions, and the index closed 2.3% below its 52-week high. It has gained 0.3% over a month and lost 3.5% over a year, which is the shape of a sector being used as a funding source rather than a destination. (The Economic Times' index strip for the 36,945.00 and the -0.60%; companystockprice's index table for the same level and the -182.90 points; flashfinance for the energy sector's -0.57% and the 2.3% gap to the 52-week high; flashfinance's Nifty 500 losers table for Adani Energy Solutions; Upstox and Angel One for NTPC and Power Grid.)"
    },
    {
      name: "Nifty PSE",
      changePct: -0.64,
      note: "9,568.45, down 0.64% and 61.95 points — the public-sector enterprises fell while the public-sector banks rose, which is the split that has defined the week: the state banks are being bought for their margins and the state industrials are being sold for their valuations. Power Grid +2.44% was the exception and the third-biggest Nifty gainer, but NTPC -1.46% and the defence and capital-goods names in the basket outweighed it, and the index sits 0.6% below its 52-week high. (companystockprice's index table for the 9,568.45, the -0.64% and the -61.95 points; flashfinance for the PSE line in its sector table; Upstox and Angel One for Power Grid at Rs 269.00 and +2.44% and NTPC at Rs 317.80 and -1.46%.)"
    },
    {
      name: "Nifty Cement",
      changePct: -0.78,
      note: "14,051.95, down 0.78% — a second consecutive fall, and the sector with the worst twelve-month record on the board, flat over a year and 22.7% below its 52-week high, the widest such gap of any large sector. UltraTech Cement was among the five biggest Nifty 50 losers on Moneycontrol's closing list, which is the whole story of the 0.78%: this is a five-stock sector and one large weight moved. At 32.60 times earnings with a 0.67% yield it is not cheap enough to be defensive. (flashfinance's indices page for the 14,051.95, the -0.78%, the 32.60 P/E, the 0.67% yield, the flat one-year return and the 22.7% gap to the 52-week high; Moneycontrol for UltraTech Cement among the Nifty losers; India Today for the -0.78% cement line.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.83,
      note: "49,262.65, down 0.83% — a second straight fall and the sector that has done least for its holders over a year, 9.6% lower, with a 11.3% gap to its 52-week high. Hindustan Unilever was among the biggest Nifty 50 losers on The Hindu BusinessLine's list and Titan -1.30% to Rs 4,765.80 on Upstox's and Angel One's, so both the staples and the discretionary end of the consumer book were sold. The 34.88 times earnings and 2.32% dividend yield are the highest yield of any large sector, which normally cushions days like this — it did not today. (flashfinance's indices page for the 49,262.65, the -0.83%, the 34.88 P/E, the 2.32% yield, the -9.6% one-year return and the 11.3% gap to the 52-week high; The Economic Times for 49,262 and -0.83%; The Hindu BusinessLine for Hindustan Unilever among the losers; Upstox and Angel One for Titan at Rs 4,765.80 and -1.30%.)"
    },
    {
      name: "Nifty Realty",
      changePct: -1.25,
      note: "942.05, down 1.25% and 11.90 points — a full reversal of yesterday's 2.03% gain, and the second-worst sector of the day. This is the block most exposed to the 6% repo rate, and after two sessions of buying the rate-sensitive trade it was sold: the sector's 40.07 times earnings and 4.16 times book are the second-richest on the board, and yesterday's buyers were trading the bounce, not the cycle. It is 6.1% below its 52-week high. One source prints 942.15 and -1.24% from a 15:50 feed; The Economic Times and Alphave both print 942.05 and -1.25%, which is the figure used here. (The Economic Times and Alphave's sector table for the 942.05, the -1.25% and the -11.90 points; flashfinance's indices page for the 40.07 P/E, the 4.16 P/B and the 6.1% gap to the 52-week high and for the 942.15 and -1.24% alternative; India Today for the -1.24% realty line in its wrap.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -1.67,
      note: "38,509.15, down 1.67% and 650.15 points — the worst sector on the board, and a full give-back of yesterday's 2.18% gain, which was the day's best. Dixon Technologies -5.64% to Rs 12,895.00 was the worst stock in the Nifty 500 and the reason: Findose attributes it to a JM Financial downgrade, and the stock is the largest weight in this basket. Titan -1.30% added to it. At 59.95 times earnings and 10.09 times book it is the most expensive large sector on the board, so it is the first place money leaves when the market turns cautious ahead of a Fed decision. (India Today's sector wrap for the -1.67%; flashfinance's indices page for the 38,509.15, the -1.67%, the 59.95 P/E, the 10.09 P/B and the 6.0% gap to the 52-week high; flashfinance's Nifty 500 losers table for Dixon at Rs 12,895.00 and -5.64%; Findose for the JM Financial downgrade; Upstox and Angel One for Titan at Rs 4,765.80 and -1.30%.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Sammaan Capital",
        changePct: 9.14,
        cap: "Smallcap",
        note: "Rs 130.00, up 9.14% — the biggest gain in the Nifty 500, on Rs 1,133 crore of traded value, with a Rs 12,963 crore market cap that keeps it well inside the small-cap band under the Rs 25,000 crore line used on this board. It is the former Indiabulls Housing Finance, and there was no company-specific news in the coverage checked: the whole non-bank lending complex was bid, with the financial-services-ex-bank index up 0.32% while the private banks fell 0.09%. flashfinance and screenercharts print the identical Rs 130.00 and +9.14%; Alphave's 12:52 snapshot had Rs 130.66 and +9.70%, so about a fifth of the move was given back into the close."
      },
      {
        name: "Ola Electric Mobility",
        changePct: 8.28,
        cap: "Smallcap",
        note: "Rs 34.00, up 8.28% on Rs 1,190 crore of traded value — the second-highest turnover of any gainer — with a Rs 16,848 crore market cap. Findose attributes the move to investor Mukul Agrawal picking up a 1.09% stake. The stock is a fraction of its listing price, so 8% here is a Rs 2.60 move on a Rs 34 share and does not repair the chart: it is still 90% below its 2024 high on any reading. flashfinance prints Rs 34.00 and +8.28%; Findose prints 8.7%, which is the same move on an earlier print."
      },
      {
        name: "Zen Technologies",
        changePct: 7.06,
        cap: "Smallcap",
        note: "Rs 2,030.00, up 7.06% on Rs 1,494 crore of traded value, market cap Rs 17,369 crore — the thinnest book of the five gainers by value, so a 7% move on a small float. It is a defence-simulation company, and it rose on a day when two other defence names, Data Patterns -4.20% and PTC Industries -4.21%, were among the five worst stocks in the index. That dispersion, not a sector call, is the story: flashfinance prints Rs 2,030.00 and +7.06% and Alphave's 12:52 snapshot had Rs 2,022.70 and +6.67%, so it actually gained into the close."
      },
      {
        name: "Physicswallah",
        changePct: 6.8,
        cap: "Midcap",
        note: "Rs 147.30, up 6.80% on Rs 877 crore of traded value, market cap Rs 35,657 crore — a mid-cap by the band used here. Findose links it to a new chief technology officer appointment, and it moved with the same internet-and-consumer-internet bid that lifted Eternal +6.05% and Info Edge +6.78%. flashfinance prints Rs 147.30 and +6.80%; Findose prints 6.7% and Alphave's 12:52 snapshot had Rs 150.61 and +9.20%, so this one also faded into the close."
      },
      {
        name: "Info Edge (India)",
        changePct: 6.78,
        cap: "Midcap",
        note: "Rs 1,300.00, up 6.78% on Rs 509 crore of traded value, market cap Rs 76,776 crore — the largest company in the gainers' list by value. It owns Naukri and the recruitment-advertising franchise that quick-commerce and consumer-internet listings are now valued against, which is why it moved with Eternal, Swiggy and Physicswallah rather than with the IT services names. The consumer-internet complex was the day's second-strongest theme after IT services. flashfinance prints Rs 1,300.00 and +6.78%; Alphave's 12:52 table carried Swiggy at +7.56% but did not have Info Edge in its top five, which is an intraday ranking difference, not a price disagreement."
      }
    ],
    losers: [
      {
        name: "Dixon Technologies (India)",
        changePct: -5.64,
        cap: "Midcap",
        note: "Rs 12,895.00, down 5.64% on Rs 1,056 crore of traded value — the worst stock in the Nifty 500 — with a Rs 75,289 crore market cap that makes it the second-largest company on this page. Findose attributes the fall to a JM Financial downgrade, and it came on a day when Consumer Durables fell 1.67%, the worst sector on the board, so the stock led its own sector down rather than following it. flashfinance, screenercharts and Findose all print Rs 12,895.00 and -5.6%."
      },
      {
        name: "Prime Focus",
        changePct: -4.72,
        cap: "Smallcap",
        note: "Rs 234.20, down 4.72% on Rs 84 crore of traded value, market cap Rs 21,416 crore — the thinnest turnover of any stock in either list, which is worth knowing before reading much into the percentage. It is the media and visual-effects company behind DNEG, and Media was flat on the day, so this is a single large holder moving rather than a sector repricing. flashfinance and screenercharts print Rs 234.20 and -4.72%; Alphave's 12:52 snapshot had Rs 238.11 and -3.13%."
      },
      {
        name: "PTC Industries",
        changePct: -4.21,
        cap: "Midcap",
        note: "Rs 23,770.00, down 4.21% on Rs 130 crore of traded value, market cap Rs 36,900 crore — the highest-priced stock on either list and the second session in a row in the losers' column, after -6.37% on 8 December. It is an aerospace and defence castings company, and it fell while Zen Technologies rose 7.06% and Data Patterns fell 4.20%: the defence trade is now rotating inside itself rather than moving as one block. flashfinance and screenercharts print Rs 23,770.00 and -4.21%; Alphave's 12:52 print was Rs 23,815.00 and -4.03%."
      },
      {
        name: "Data Patterns (India)",
        changePct: -4.2,
        cap: "Smallcap",
        note: "Rs 4,609.90, down 4.20% on Rs 1,044 crore of traded value, market cap Rs 21,928 crore — and the exact mirror of yesterday, when it was the biggest gainer in the index at +9.61% and Rs 4,812.00. Two sessions, two directions, and about 4% of the price handed back on heavier relative turnover than it rose on. This is the purest example on the page of a stock that ran on a headline and gave it back when the headline aged. flashfinance prints Rs 4,609.90 and -4.20%; screenercharts carries the same price and percentage."
      },
      {
        name: "Adani Energy Solutions",
        changePct: -4.03,
        cap: "Largecap",
        note: "Rs 1,290.00, down 4.03% on Rs 778 crore of traded value, market cap Rs 1,55,633 crore — the only large-cap in either list and the largest company on this page. It fell with the rest of the group and with the power names: Adani Enterprises -2.06% to Rs 2,514.00 was the biggest Nifty 50 loser, and Nifty Energy closed 0.60% lower with NTPC -1.46% behind it. A 4% fall in a Rs 1.5 lakh crore company is the day's largest single drag on the Nifty 500 by value. flashfinance prints Rs 1,290.00 and -4.03%; Alphave's 12:52 snapshot had Rs 1,298.00 and -3.44%."
      }
    ],
    source: "flashfinance.news Nifty 500 top gainers and top losers tables (15:50 IST) for 9 December 2026, which also supply the price, traded-value and market-cap columns used for the cap bands, plus its market-today page for the 230/267 breadth and the -0.16% median move; cross-read against screenercharts' Nifty 500 constituents page, which prints the same top three losers (Dixon -5.64%, Prime Focus -4.72%, PTC Industries -4.21%) and the same Sammaan Capital at Rs 130.00 and +9.14%, Alphave's Nifty 500 contribution and movers table (12:52 IST intraday), Findose's gainers-and-losers wrap for the Dixon downgrade, the Mukul Agrawal stake in Ola Electric, the Physicswallah appointment and the NIIT Learning buyback, Upstox's and Angel One's Nifty 50 gainers and losers lists, and LiveMint's Nifty 500 contributors. The five gainers agree on the names across flashfinance, screenercharts and Alphave's close-of-day ordering; the intraday Alphave table differs because it was taken at 12:52, when Sammaan Capital was up 9.70% and Physicswallah 9.20%. Every stock in both lists is a Nifty 500 constituent, which is the universe this page uses — NIIT Learning Systems (+20.00%), Kellton Tech (+19.75%) and Ivalue (+19.69%), the three biggest rises on the NSE, are outside it."
  },

  watch: [
    {
      title: "The Fed decides tonight, and the market has already bought the answer",
      detail: "The US Federal Reserve's policy decision lands hours after the Indian close, and the whole of today's session was a positioning exercise around it: the Nifty ran 106 points above the previous close in the morning, gave all of it and more back in the afternoon, and closed with a 28-point gain on shrinking breadth. The market that has been built into that wait is narrow. IT has risen 8.85% in four sessions and the Nifty is up 1.03% on the week, but only 230 of the Nifty 500's 497 stocks rose today and the median one fell 0.16%, so the index-level optimism is being paid for by a handful of large names. Watch Nifty IT at 35,143.75 first: it is the trade that needs a softer dollar and stable US demand, it is still 7.8% lower over twelve months and 12.8% below its 52-week high, and a hawkish outcome would end a four-day run that has done most of the week's work. Then watch Nifty Bank at 64,295.95, where the state banks are up 18.8% over a year and the private banks are flat-to-down, and India VIX at 14.45, which rose today for the first time in four sessions."
    },
    {
      title: "Eternal at a 52-week high is a bet on a competitor retreating, not on a bigger market",
      detail: "Eternal rose 6.05% to Rs 402.35, a 52-week high, after reports that Swiggy's Instamart is planning to scale back in about ten tier-II and tier-III cities to rein in costs. That is a strange thing for the whole quick-commerce complex to rally on: it says the addressable market is smaller than the sector's valuations assume, and the market read it as discipline instead. Swiggy itself rose 7.56% intraday and Physicswallah 6.80%, so the bid was for the category, not the winner. The thing to watch is the follow-through — Eternal's Rs 2.88 lakh crore market cap is the second-largest in the Nifty 500 and contributes about 0.089 percentage points to the index on its own, which is why one stock's headline can carry a 0.08% index gain on a day when 267 of 497 stocks fell."
    },
    {
      title: "Two sessions, two directions, in the same five stocks: the rotation is now faster than the trend",
      detail: "Data Patterns was the best stock in the Nifty 500 yesterday at +9.61% and the fourth-worst today at -4.20%. Consumer Durables was the best sector yesterday at +2.18% and the worst today at -1.67%. Realty went +2.03% to -1.25%, and Bharat Forge +6.80% to -4.00%. That is a two-way market with a one-day memory, and it is what a market does when it is waiting for a macro event rather than trading one. Watch the breadth line rather than the index level into Thursday: NSE closed at 1,669 advances against 1,948 declines today, and the Nifty's 26,000 level has now been tested and rejected twice in three sessions. If the Fed delivers a benign outcome and breadth does not improve with the index, the rally is being financed by fewer and fewer stocks."
    }
  ],

  reads: [
    {
      title: "Sensex settles 400 pts lower from day's high, Nifty ends near 25,950: Key reasons behind markets paring gains",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/sensex-falls-400-pts-from-day-s-high-nifty-below-25-950-key-reasons-behind-markets-paring-gains-14099500.html"
    },
    {
      title: "D-Street ends flat with a positive bias; IT stocks lift benchmarks, Eternal jumps",
      source: "CNBC-TV18",
      url: "https://www.cnbctv18.com/market/stock-markets-end-flat-with-a-positive-bias-it-stocks-lift-benchmarks-eternal-jumps-20051452.htm"
    },
    {
      title: "Stock Market Today Highlights, December 9: Sensex gains 105 points, Nifty ends above 25,950 amid caution ahead of US Fed decision",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-9-december-2026/article71791091.ece"
    },
    {
      title: "Stock Market Close: Sensex ends choppy trade 106 pts higher, Nifty at 25,963 ahead of FOMC decision",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-9-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-bank-stocks-today-ipo-today-126120900085_1.html"
    },
    {
      title: "Top gainers and losers, Dec 9: Eternal rallies 6%, HCLTech jumps 3%, Adan Enterprises falls 2%; check list",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/top-gainers-and-losers-dec-9-eternal-rallies-6-hcl-tech-jumps-3-adan-enterprises-falls-2-check-list/article-204754/"
    }
  ],

  ratio: {
    name: "Net Profit Margin",
    category: "Profitability / margin",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026 with the balance sheet as at that date. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 316 = PDF p. 286, printed p. 317 = PDF p. 287, printed p. 318 = PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Net profit margin = profit for the year ÷ revenue from operations × 100. It is the first of the three terms in the DuPont decomposition of return on equity, and it answers the plainest question in the accounts: of every Rs 100 the business billed its customers, how much stayed with the shareholders after everything — salaries, subcontractors, travel, depreciation, tax and the share belonging to minority holders — was paid.",
    formulaNote: "Two choices sit inside this one division, and each moves the answer. (1) The numerator. We use profit for the year, Rs 29,474 crore, which includes the Rs 34 crore attributable to non-controlling interests, because the revenue includes the subsidiaries those interests part-own. Take only the Rs 29,440 crore that belongs to the owners and the margin falls to 16.48% — 0.02 of a point, small here because Infosys' subsidiaries are almost wholly owned, but the reason screens print different decimals for the same company. (2) The denominator. We divide by revenue from operations, Rs 1,78,650 crore, not by total income, which also carries other income — interest on the cash pile and the like. Other income is a return on the balance sheet, not on the business, so including it flatters the margin and breaks the DuPont link to asset turnover, which is also computed on revenue. That is the single biggest convention gap on this ratio and the reason some screens show Infosys above 17%. (3) Consolidated, not standalone: 97.1% of revenue is export revenue and the subsidiaries hold a material share of the assets, so a standalone margin would describe the Indian legal entity, not the group.",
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
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit for the year"
      },
      {
        label: "Profit attributable to the owners of the Company, FY26 — the narrower numerator, used for the owners-only variant",
        value: "Rs 29,440 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, the line below profit for the year"
      },
      {
        label: "Total assets, 31 March 2026 — needed to turn the margin into a return on assets",
        value: "Rs 1,55,967 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, total assets"
      },
      {
        label: "Total assets, 31 March 2025 — the opening balance for the average",
        value: "Rs 1,48,903 crore",
        page: "p. 316 (PDF p. 286) — prior-year column of the same line"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2026 — needed for the final step to return on equity",
        value: "Rs 93,297 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), total equity"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2025",
        value: "Rs 96,203 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same line"
      }
    ],
    working: "Step 1 — Divide the year's total profit by the year's revenue: 29,474 ÷ 1,78,650 = 0.16498, or 16.50% (both lines printed p. 318, PDF p. 288). Step 2 — The owners-only variant, which is the figure this page treats as its answer because it matches the profit that belongs to the shareholders: 29,440 ÷ 1,78,650 = 0.16479, or 16.48%. Step 3 — Read it per rupee of billing: of every Rs 100 invoiced, Rs 16.50 is profit after tax and Rs 83.50 is everything else, which for a services company is overwhelmingly employee cost and subcontracting. Step 4 — Turn it into a return on assets the way DuPont does. Asset turnover is 1,78,650 ÷ ((1,55,967 + 1,48,903) ÷ 2 = 1,52,435) = 1.1720 times (printed p. 316, PDF p. 286). Multiply: 16.498% × 1.1720 = 19.34%, which is exactly the return on assets on total profit worked out in the previous edition of this page — so the two ratios are the same fact in two shapes, not two independent claims. Step 5 — Finish the decomposition. Equity multiplier is 1,52,435 ÷ ((93,297 + 96,203) ÷ 2 = 94,750) = 1.6088 times (printed p. 317, PDF p. 287), and 19.34% × 1.6088 = 31.11%, the return on equity. Check the chain in one line: 16.50% × 1.17 × 1.61 = 31.1%, and nothing in it is leverage in the ordinary sense, because the 62,670 crore by which assets exceed equity is lease liabilities of Rs 9,176 crore plus trade payables and provisions the business funds from its own operations. Step 6 — Cross-check the numerator against a completely different line. Diluted EPS of Rs 71.46 implies 29,440 ÷ 71.46 = 412.0 crore shares, and 92,852 ÷ 412.0 gives a book value of Rs 225 per share; both reconcile with an equity share capital of Rs 2,024 crore, which is a check on the profit and equity lines rather than on the margin itself.",
    result: "16.50% — every Rs 100 of Infosys' FY26 revenue from operations turned into Rs 16.50 of profit after tax. On the profit that belongs to the shareholders it is 16.48%, and the same margin multiplied by 1.17 turns of the asset base and a 1.61-times equity multiplier produces the 31.11% return on equity.",
    meaning: "A 16.5% net margin is what an Indian IT services company looks like at the top of its scale and the bottom of its pricing power. Infosys bills in dollars and pays most of its cost in rupees, so the margin is a spread between two currencies as much as a measure of efficiency, and it has been narrowing: 17.1% in FY24, 16.4% in FY25 and 16.50% in FY26 is a business holding a line rather than expanding one. The reason the stock still earns a 17.5 times multiple at Rs 1,254 on FY26 earnings of Rs 71.46 is that the margin is not the lever — the asset turnover is. A services company that needs 1.17 rupees of assets to produce a rupee of revenue can grow revenue by 9.6% while growing its balance sheet by 4.7%, which is what happened this year, and return the difference as dividends and buybacks. The risk in the number is the denominator, not the numerator: revenue from operations grew while headcount-heavy delivery got more expensive, and every 100 basis points of margin is worth about Rs 1,787 crore of profit on this revenue base, which is 6% of the year's earnings. That is why the market reacts to a pricing comment more than to a volume one.",
    crossCheck: "Screens that compute net margin on revenue land within a rounding of this page: Moneycontrol's Infosys ratio table, Trendlyne's profitability screen and Screener.in's P&L view all print a March 2026 net margin of about 16.5%, and stockanalysis.com, carrying S&P Global Market Intelligence data, shows 16.5% alongside a return on equity of 31.44% and asset turnover of 1.19 — the same three numbers this page derives from the report, with its 1.19 against the 1.17 computed here because it uses closing assets rather than the average. The screens that print 17% or more are dividing by total income, which adds other income on the cash and investments to the denominator: it is a defensible measure of the company but not of the business, and it breaks the DuPont identity because the asset turnover would then have to be computed on total income too. The one genuine disagreement worth flagging is the FY25 comparative: Moneycontrol shows 17.93% for return on assets in FY25 against the 18.61% this method produces, which is a trailing-twelve-month restatement rather than a margin definition. No source checked produces a net margin for FY26 outside the 16.4% to 16.6% band.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, profit for the year of Rs 29,474 crore and profit attributable to the owners of the Company of Rs 29,440 crore; Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for total assets of Rs 1,55,967 crore and Rs 1,48,903 crore; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for total equity of Rs 93,297 crore and Rs 96,203 crore, equity attributable to the owners of the Company of Rs 92,852 crore, equity share capital of Rs 2,024 crore and lease liabilities of Rs 9,176 crore. Corroboration: Moneycontrol's Infosys ratio table (net margin and return on equity for March 2026, and return on assets of 17.93% for March 2025), Trendlyne's profitability screen, Screener.in's P&L view, stockanalysis.com's ratios page (net margin 16.5%, return on equity 31.44%, asset turnover 1.19, and a 9 December NSE price of Rs 1,252.80) and Mool's Infosys research page (diluted EPS of Rs 71.46, dividend payout 63.4%)."
  }

};
