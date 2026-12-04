const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Friday, 4 December 2026, 5:30 PM IST — Market Close (the fifth and last session of the week)",
  asOfLabel: "Closing levels as of the 4 December 2026 close (3:30 PM IST), the fifth and last session of the week; every day move is measured from the 3 December 2026 close, and every week-to-date move from the 27 November 2026 close, the last close of the previous week. Tuesday 24 November was a market holiday for Prakash Gurpurb Sri Guru Nanak Dev, which is why the five-session board below runs 30 November and 1, 2, 3 and 4 December",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25698.9,
      dayChange: 50.4,
      dayChangePct: 0.2,
      weekChangePct: 0.36, // measured from the 27 Nov close of 25,607.20 — the full five sessions of the week
      spark: [26150.55, 25893.25, 25670.0, 25648.5, 25698.9], // the last five sessions: 30 Nov and 1, 2, 3 and 4 Dec — 24 Nov was the Guru Nanak Jayanti holiday
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,698.90, up 50.40 points or 0.20% from Thursday's 25,648.50 — the end of a three-session losing run, and a close that hides a 1.35% round trip inside one day. The Monetary Policy Committee raised the repo rate 50 basis points to 6% at 10:00 IST, double the 25 basis points the Reuters poll had carried; the index fell to 25,457.15, down 191.35 points or 0.74%, from a 25,677.65 open, then turned and made its high of 25,802.65 in the afternoon before settling 104 points off it. Breadth inside the index was negative all the same: 19 of the 50 constituents rose and 31 fell. The gain was made by two blocks and one of them was the surprise — Nifty IT +1.94% with HCL Technologies +4.37% to Rs 1,438.80, Tech Mahindra +2.00% to Rs 913.90 and TCS +1.84% to Rs 2,546.00, and Nifty PSU Bank +1.94% with all 12 constituents up. Against that, Nifty Cement -1.79%, Consumer Durables -1.20%, Auto -0.62% and Energy -0.61% fell. Over the week the index is up 91.70 points or 0.36%, and India VIX closed at 15.08, down 1.50%. (researchandinvest's index table for the 25,698.90 close, the +50.40, the +0.20%, the 25,677.65 open, the 25,802.65 high, the 25,457.15 low and the 25,648.50 previous close; The Hindu BusinessLine, Moneycontrol, Capital Market, The Tribune, Telegraph India and Investing.com for the identical close, change and percentage; Angel One and Alphave for the 19/31 breadth; researchandinvest and Angel One for the sector table and the constituent prices; Capital Market's weekly wrap for the 91.70-point week.)"
    },
    {
      name: "Nifty Next 50",
      close: 73433.6,
      dayChange: 22.75,
      dayChangePct: 0.03,
      weekChangePct: 1.07, // measured from the 27 Nov close of 72,656.95
      spark: [73978.65, 73801.1, 73433.0, 73410.85, 73433.6], // the last five sessions: 30 Nov and 1, 2, 3 and 4 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,433.60, up 22.75 points or 0.03% from 73,410.85 — a fifth of the benchmark's 0.20%, and the second session in a row in which the second line has lagged the Nifty. It is the composition again: this basket is underweight the PSU banks and the IT services names that did the work today and overweight the consumer, capital-goods and cement names that did not, and Nifty Cement's -1.79% sits largely in this band. It is 1.07% up on the week, the best of the five cards on a week-to-date basis. One print to flag: Strota's table shows 73,428.15 and +17.30 points for the same close, five points below this one, so treat the last tick as unsettled rather than the direction. (Alphave's index strip and ET's index table for the 73,433.60 close and the +0.03%; Strota's index table for the 73,428.15/+17.30 alternative; Capital Market's weekly wrap for the week.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22706.25,
      dayChange: -19.05,
      dayChangePct: -0.08,
      weekChangePct: 0.24, // measured from the 27 Nov close of 22,652.70
      spark: [23037.7, 22945.15, 22715.55, 22725.3, 22706.25], // the last five sessions: 30 Nov and 1, 2, 3 and 4 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,706.25, down 19.05 points or 0.08% from 22,725.30 — a red close on a day the Nifty rose 0.20%, which is the cleanest single statement about the day. The mid-cap band has no PSU banks and only a handful of the IT names that rallied, so the two blocks that carried the benchmarks are close to absent here, while the cement, consumer-durables and chemicals names that fell are well represented. Breadth inside the index was 55 advances to 95 declines. It is 0.24% up on the week, its fourth consecutive week of gains, and the level is 2.1% below the 23,037.70 it closed at on 30 November. All three sources agree to the point: Alphave, flashfinance and Capital Market print 22,706.25 and -0.08%. (Alphave's index strip and index page for the 22,706.25 close and the -19.05 point change; flashfinance's market-today page and Capital Market's closing wrap for the -0.08%; Alphave for the 55/95 breadth; Capital Market's weekly wrap for the +0.24% week.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18005.75,
      dayChange: -45.35,
      dayChangePct: -0.25,
      weekChangePct: 0.99, // measured from the 27 Nov close of 17,829.90
      spark: [17943.45, 18098.95, 18015.3, 18051.1, 18005.75], // the last five sessions: 30 Nov and 1, 2, 3 and 4 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,005.75, down 45.35 points or 0.25% from 18,051.10 — the worst of the four NSE cards, and the mirror image of the mid-cap story: the small-cap band is where the day's biggest single-stock moves happened in both directions, and the losses outnumbered the wins. It is 0.99% up on the week and has still gained 4.2% over the month, but today's -0.25% against a Nifty +0.20% is a 45-basis-point underperformance, and the median Nifty 500 stock fell 0.43% while the index itself was flat to up. That gap between the median and the index is the whole point of today: a handful of large, liquid names rallied and the typical stock did not. (Alphave's index strip, flashfinance's market-today page and Capital Market's closing wrap for the 18,005.75 close and the -0.25%; Capital Market's weekly wrap for the +0.99% week; flashfinance's Nifty 500 gainers page for the median move of -0.43% across 497 priced constituents.)"
    },
    {
      name: "BSE SME Index",
      close: 114551.69,
      dayChange: -191.64,
      dayChangePct: -0.17,
      weekChangePct: 1.09, // measured from the 27 Nov close of 1,13,313.68
      spark: [113715.79, 113759.22, 114174.93, 114743.33, 114551.69], // the last five sessions: 30 Nov and 1, 2, 3 and 4 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,14,551.69, down 191.64 points or 0.17% from 1,14,743.33 — its first fall in three sessions, and the mildest of the five cards. It opened at 1,14,814.54, made 1,14,950.40 and held a low of 1,14,195.29, so it spent the whole session inside a 755-point band and never threatened the previous close by more than 0.48%. Breadth on the platform was 99 advances to 90 declines, which is the only card on this board whose breadth was positive on a falling close, and it is the reason to read the -0.17% as drift rather than distribution: more of the 156 constituents rose than fell, and the index fell on the weight of a few. It is 1.09% up on the week, 7.1% below its 52-week high of 1,23,353.65 and 55.1% above its low of 73,866.86. (ET's BSE SME IPO index page, Goodreturns' BSE sector watch and 5paisa's BSE indices feed for the 1,14,551.69 close, the -191.64 point change, the -0.17%, the 1,14,814.54 open, the 1,14,950.40 high, the 1,14,195.29 low and the 1,14,743.33 previous close; ET for the 99/90 breadth and the 156 constituents; LiveMint for the intraday 1,14,343.23 print at 14:37 IST, which is a snapshot and not the close.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty ends at 25,698.90 and the Sensex at 83,796.94, up 0.20% and 0.52%, as IT and PSU banks swallow a surprise 50 basis-point RBI hike and snap a three-day slide",
    summary: "The Reserve Bank of India raised the repo rate by 50 basis points to 6% at 10:00 IST on Friday — twice the 25 basis points the Reuters poll had carried — and for about fifteen minutes the market took it badly. The Sensex fell 405.12 points to an intraday low of 82,962.25 and the Nifty 191.35 points to 25,457.15. Then both turned, and they stayed turned: the Sensex closed up 429.57 points or 0.52% at 83,796.94 and the Nifty up 50.40 points or 0.20% at 25,698.90, snapping a three-session losing run in which they had shed 1.94% and 1.92%. The MPC, which met from 2 to 4 December, kept its calibrated tightening stance and raised its FY27 GDP growth forecast to 7.5% from 7.1%, against a July-September quarter in which the economy grew 7.9% — and that combination, a hike plus an upgraded growth forecast, is what the tape was buying. The buying was narrow and specific. Nifty IT rose 1.94% to 32,923.90 with 8 of its 10 constituents up, led by HCL Technologies +4.37% to Rs 1,438.80, Tech Mahindra +2.00% and TCS +1.84%; Nifty PSU Bank rose 1.94% to 9,596.70 with all 12 constituents up and not one down, which is the day's most counter-intuitive print given that state-owned lenders hold the largest government-securities books and take the mark-to-market hit first; Nifty Private Bank +1.44% and Nifty Bank +1.33% to 64,118.75 followed. What fell was the part of the market that a 6% repo actually costs money: Nifty Cement -1.79% to 14,031.65 with 11 of 12 constituents down, Consumer Durables -1.20% with 12 of 14 down, Auto -0.62%, Energy -0.61%, Metal -0.19% and Pharma -0.17%. Inside the Nifty the five worst were UltraTech Cement -2.90%, Bajaj Finance -2.80%, Trent -2.63%, Bajaj Finserv -2.28% and Max Healthcare -2.00%, and breadth was 19 up to 31 down, so the index rose on the weight of the IT and bank blocks rather than on the market. The broader market did not join at all: the Nifty 500 rose 0.07% to 24,066.25, the Midcap 150 fell 0.08%, the Smallcap 250 fell 0.25% and the BSE SME index 0.17%, with the median Nifty 500 stock down 0.43% and BSE breadth at 1,674 advances to 1,944 declines. India VIX fell 1.50% to 15.08, so volatility was sold into the decision rather than bought. For the week, the Nifty is up 0.36% and the Sensex 0.55%.",
    stats: [
      "Nifty +0.20%",
      "Sensex +0.52%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-11-30",
      label: "Mon 30 Nov",
      niftyClose: 26150.55,
      niftyChangePct: 2.12,
      sensexChangePct: 2.02,
      note: "The new week opened with its best session in months, and it was made in the last half hour. The Nifty rose 543.35 points or 2.12% to 26,150.55 — the day's high — from a 25,785.70 open and a 25,729.65 low; the Sensex rose 1,681.76 points or 2.02% to 85,021.02, also its high. MSCI's November index review took effect in the closing auction and index funds had to buy four newly added Indian stocks, which is why the benchmarks closed on the high rather than just below it. Banks led: Nifty Bank +2.77% to 64,787.15, Realty +2.73%, PSU Bank +2.70%, Private Bank +2.69%, Pharma +2.56%, Financial Services +2.49%, IT +2.09%; Media -0.47% was the only loser. The second line lagged — Next 50 +1.82%, Midcap 150 +1.70%, Smallcap 250 +0.64%, BSE SME +0.35% — and the Nifty 500 rose 1.84% to 24,389.80. India VIX fell 2.36% to 16.16 and the rupee closed at 92.31, up 68 paise. (NSE's allIndices file for every index level, percentage and range; Moneycontrol's 16:28 IST close report and Business Standard's close report for the two benchmark closes and point changes; Upstox's market wrap for the MSCI rebalancing in the closing auction.)"
    },
    {
      date: "2026-12-01",
      label: "Tue 1 Dec",
      niftyClose: 25893.25,
      niftyChangePct: -0.98,
      sensexChangePct: -0.63,
      note: "The first give-back after November's run, and it landed on the index heavyweights rather than the market. The Nifty lost 257.30 points or 0.98% to 25,893.25 from a 26,032.95 open, a 26,077.15 high and a 25,864.35 low; the Sensex lost 537.94 points or 0.63% to 84,483.08. Nifty Auto -1.96% to 28,178.10 was the worst sector as November sales data disappointed, Realty -1.67% and PSU Bank -1.26% followed, and Consumer Durables +1.10% and Media +0.70% were the only gainers. Breadth told the opposite story to the indices: 2,152 NSE stocks rose against 1,465 that fell, the Nifty 500 lost just 0.58% to 24,248.80, the Smallcap 250 gained 0.87% to 18,098.95 and 166 of its 250 constituents rose. Brent near $93 on West Asia attacks, a rupee 19 paise weaker at 92.50, and positioning ahead of Friday's RBI decision were the reported reasons. India VIX fell 1.71% to 15.88. It was also the last expiry settled through the Closing Auction Session — the index printed 25,370.45 intraday, 3% down, before settling. (NSE's allIndices file for every index level, percentage and range; Upstox's market wrap for the breadth, the VIX and the FII/DII and market-cap figures; Moneycontrol's Taking Stock and its expiry-day report; Trendlyne's close note for the Nifty 500 level.)"
    },
    {
      date: "2026-12-02",
      label: "Wed 2 Dec",
      niftyClose: 25670.0,
      niftyChangePct: -0.86,
      sensexChangePct: -1.01,
      note: "The second fall in a row, and this one reached the whole market rather than just the heavyweights. The Nifty lost 223.25 points or 0.86% to 25,670.00 from a 25,800.70 open, a 25,813.85 high and a 25,536.80 low — 1.38% down at the worst of it; the Sensex lost 852.39 points or 1.01% to 83,630.69, having traded as low as 83,215.06, a 1,268-point fall. The cause was a reversal in the global AI trade plus rising US Treasury yields, which hit the IT names hardest: Nifty IT -2.24% to 32,547.25, its worst session in three weeks, with TCS -3.92%, HCL Tech -2.69%, Tech Mahindra -1.94% and Infosys -1.76%. FMCG -1.45%, Consumer Durables -1.04%, Realty -1.02% and Bank -0.60% followed; Auto +0.08% and Pharma +0.03% were the only sectors up. Brent rose 1.61% to $96.32 and Friday's RBI decision kept the market cautious. This time the broader market fell too: Nifty 500 -0.80% to 24,054.30, Midcap 150 -1.00%, Smallcap 250 -0.46%, and only the BSE SME index gained, +0.37%. NSE breadth was 1,228 advances to 1,833 declines, with 96 stocks at 52-week highs and 87 at lows, and India VIX rose 2.09% to 16.10. (NSE's allIndices file for every index level, percentage and range; The Hindu BusinessLine, Business Standard, News18 and Trendlyne for the two benchmark closes and point changes; screenercharts' close wrap for the breadth, the 52-week counts and the VIX; Indian Express and Capital Market for the AI-trade reversal, the Treasury yields and the crude move.)"
    },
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
      note: "Policy day, and the market ended it higher than it started it despite getting the bigger hike it did not want. The RBI raised the repo rate 50 basis points to 6% at 10:00 IST, against the 25 basis points the Reuters poll had carried, and kept the calibrated tightening stance; the Sensex fell 405.12 points to 82,962.25 and the Nifty 191.35 points to 25,457.15 within minutes. Both then recovered and stayed up: the Nifty closed at 25,698.90, up 50.40 points or 0.20%, from a 25,677.65 open and a 25,802.65 high; the Sensex at 83,796.94, up 429.57 points or 0.52%, between 82,962.25 and 84,178.00. The MPC also raised its FY27 GDP forecast to 7.5% from 7.1%, against 7.9% growth in the July-September quarter, and that is the part the market traded. Nifty IT +1.94% to 32,923.90 with 8 of 10 constituents up and Nifty PSU Bank +1.94% to 9,596.70 with 12 of 12 up led; Private Bank +1.44%, Bank +1.33% to 64,118.75, FMCG +0.84%, Financial Services +0.42% and Realty +0.10% followed. Cement -1.79% to 14,031.65 with 1 of 12 up, Consumer Durables -1.20% with 2 of 14 up, Auto -0.62%, Energy -0.61%, Metal -0.19% and Pharma -0.17% fell. Nifty breadth was 19 up and 31 down. The broader market lagged: Nifty 500 +0.07% to 24,066.25, Midcap 150 -0.08% to 22,706.25, Smallcap 250 -0.25% to 18,005.75, BSE SME -0.17% to 1,14,551.69, with the median Nifty 500 stock down 0.43% and BSE breadth 1,674 up and 1,944 down. India VIX fell 1.50% to 15.08. For the week the Nifty gained 91.70 points or 0.36% and the Sensex 457.68 points or 0.55%. (researchandinvest's index and sector tables for every level, point change, percentage, open, high, low and previous close above; The Hindu BusinessLine, Moneycontrol, The Tribune, Telegraph India, Capital Market, Investing.com and Liquide for the two benchmark closes and point changes and for the 50 basis-point hike, the stance and the GDP forecast; Angel One for the sector breadth counts, the 19/31 Nifty breadth and the constituent prices; Alphave, flashfinance and Capital Market for the Midcap 150 and Smallcap 250 prints; ET, Goodreturns and 5paisa for the BSE SME index; flashfinance for the median move and the 185/310 split; Capital Market and Moneycontrol for the BSE and NSE breadth.)"
    }
  ],

  sectors: [
    {
      name: "Nifty IT",
      changePct: 1.94,
      note: "32,923.90, up 626.95 points or 1.94% from 32,296.95 — the best sector on the board and the single biggest reason the Nifty closed green, worth roughly 90 of the index's 50 net points once the banks are counted. It opened at 32,553.50, held a low of 32,539.15 and closed 135 points off its high of 33,058.90, so it never traded below Thursday's close for more than a tick. Breadth inside it was 8 advances to 2 declines, and the moves were large: HCL Technologies +4.37% to Rs 1,438.80, eClerx +4.62% to Rs 1,585.00, Coforge +2.76% to Rs 2,122.00, Wipro +2.59% to Rs 195.49, Tech Mahindra +2.00% to Rs 913.90, TCS +1.84% to Rs 2,546.00 and Infosys +1.69% to Rs 1,171.30. The reading that fits the tape is short covering, not a change of view: this sector lost 2.24% on Wednesday when the global AI trade reversed and another 0.77% on Thursday, and the 1.94% recovered exactly the two days. A hawkish RBI is not a reason to buy an exporter whose revenue is in dollars, so the trigger was the rupee and the unwind of a crowded short, not the policy. (researchandinvest's sectoral table and Angel One's sector table for the 32,923.90 close, the +1.94%, the 32,296.95 previous close, the 32,539.15/33,058.90 range and the 8/2 breadth; flashfinance's Nifty 500 gainers table for the constituent prices; Jivani Markets for the +1.94% confirmation.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 1.94,
      note: "9,596.70, up 182.90 points or 1.94% from 9,413.80 — and 12 advances to zero declines, which makes it the cleanest breadth reading on the board and the most counter-intuitive result of the day. State-owned lenders are the most directly damaged by a repo hike: they hold the largest government-securities books of any lender group, and a 50 basis-point move marks those books down immediately. They fell 1.76% on Thursday with all 12 down in anticipation, and today they reversed all of it and more. Bank of India +4.73% to Rs 168.59, Bank of Baroda +4.39% to Rs 289.00, Canara Bank +2.41% to Rs 131.47, Bank of Maharashtra +2.38% to Rs 99.99 and Punjab National Bank +2.33% to Rs 149.10 led. The index traded between 9,331.85 and 9,627.35 — a 3.2% range — and closed 31 points off its high. What the market appears to have priced is not the mark-to-market loss but the margin: a 6% repo lifts lending yields faster than deposit costs on these books, and the MPC's upgrade of FY27 growth to 7.5% says credit demand holds. (researchandinvest's sectoral table for the 9,596.70 close, the 9,413.80 previous close, the 9,331.85/9,627.35 range and the +1.94%; Angel One for the 12/0/0 breadth; flashfinance's Nifty 500 gainers table for the five constituent prices.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: 1.44,
      note: "31,846.10, up 1.44% — the third-best sector, and the one where the day's split inside banking showed. It opened at 31,127.90 as its low and closed near its high of 32,030.25, a 2.9% range, with 8 advances to 2 declines. Axis Bank +2.52% to Rs 1,443.00 and Kotak Mahindra Bank +2.44% to Rs 529.95 were the two biggest contributors, with Federal Bank +1.98% to Rs 355.90 behind them; Bandhan Bank -2.82% to Rs 156.94 was the notable faller, and it is a microfinance-heavy book where a 6% repo is a credit-cost problem rather than a margin one. Note the disagreement in the published prints and treat this level as provisional: researchandinvest and Angel One both carry 31,846.10 and +1.44%, while Finduniya's strip shows 31,393.30 and -0.39%, which is Thursday's close being carried as today's — the 31,393.30 figure is the previous close in researchandinvest's own table, so the -0.39% reading is stale rather than a competing estimate. (researchandinvest's sectoral table for the 31,846.10 close, the 31,393.30 previous close, the 31,127.90/32,030.25 range and the +1.44%; Angel One for the +1.44% and the 8/2 breadth; flashfinance for the constituent prices; Finduniya for the stale 31,393.30/-0.39% print, which is flagged rather than used.)"
    },
    {
      name: "Nifty Bank",
      changePct: 1.33,
      note: "64,118.75, up 843.05 points or 1.33% from 63,275.70 — the headline bank index, and the widest intraday range of any sector on this board: it opened at 63,285.70, fell to 62,616.00 as the hike landed, and ran to 64,379.70 before closing 261 points off that high. A 2.79% range around a 1.33% close is the signature of a decision-day reversal, and it is the same shape as the Nifty's, only larger. This is the level to carry into Monday: the index had fallen 0.80% on Thursday in expectation of a hike, and it has now gained back 1.33% on the hike itself, so the positioning that was short banks into the decision has been unwound rather than added to. (researchandinvest's sectoral table for the 64,118.75 close, the 63,275.70 previous close, the 62,616.00/64,379.70 range and the +1.33%; Alphave, flashfinance, Goodreturns and Moneycontrol for the identical close and percentage; Moneycontrol's closing note for the +1.4-1.5% sector read.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.84,
      note: "49,210.10, up 0.84% from 48,801.15, inside a 48,693.35 to 49,497.45 range — a defensive bid on a day the risk-free rate went up, which is not the textbook response but is the correct one when the alternative is consumer durables. Hindustan Unilever +1.83% to Rs 2,207.00 and Gillette India +2.01% to Rs 7,550.00 were the large names, with Balrampur Chini +3.07% to Rs 695.00, Cupid +2.62% to Rs 440.40 and CCL Products +1.82% to Rs 980.05 behind them. The distinction the market drew is worth holding on to: FMCG rose 0.84% while Consumer Durables fell 1.20%, and the difference between the two is the financing cycle — soap and tea are bought out of income, refrigerators and fans are bought on EMI. (researchandinvest's sectoral table for the 49,210.10 close, the 48,801.15 previous close, the 48,693.35/49,497.45 range and the +0.84%; flashfinance's Nifty 500 gainers table for the constituent prices; Jivani Markets and Finduniya for the +0.84% confirmation.)"
    },
    {
      name: "Nifty Realty",
      changePct: 0.1,
      note: "954.85, up 1.00 point or 0.10% from 953.85 — the smallest green close on the board, and the most remarkable line in it, because the index traded at 923.90 in the morning. That low is 3.14% below Thursday's close; a 50 basis-point hike to a four-year-high repo is about as direct a negative as a residential developer can get, since it lifts both the buyer's mortgage and the builder's cost of capital. It recovered all 31 points and closed at 955.00's doorstep, with Prestige Estates +1.97% to Rs 1,810.00 among the gains. Two readings: either the market has decided the hike cycle ends here, or the sector's own pre-sales momentum is being defended by institutions regardless of the rate. Monday's session settles it. (researchandinvest's sectoral table for the 954.85 close, the 953.85 previous close, the 923.90/955.00 range and the +0.10%; Finduniya's sector strip for the same +0.10%; flashfinance's Nifty 500 gainers table for Prestige.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -0.17,
      note: "29,840.55, down 50.25 points or 0.17% from 29,890.80 — the first fall after two sessions of gains, and the end of the only two-day winning streak any large sector had. It opened at 29,699.05 as its low, ran to 30,042.90 and closed 202 points below the high, so the defensive money that bought healthcare on Wednesday and Thursday took some of it back today once the banks turned. Glenmark Pharmaceuticals +2.85% to Rs 3,015.60, Rubicon Research +2.69% to Rs 1,977.00 and Neuland Laboratories +2.44% to Rs 22,250.00 were the gainers inside a falling index, which tells you the fall was in the large-cap pharma names rather than across the board. (researchandinvest's sectoral table for the 29,840.55 close, the 29,890.80 previous close, the 29,699.05/30,042.90 range and the -0.17%; Finduniya and Jivani Markets for the same -0.17%; flashfinance's Nifty 500 gainers table for the constituent prices.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -1.2,
      note: "37,723.65, down 456.90 points or 1.20% from 38,180.55, with 2 advances to 12 declines — the second-worst sector and the one where the rate decision did visible, company-level damage. Dixon Technologies -3.27% to Rs 12,768.00, Kajaria Ceramics -3.35% to Rs 1,207.20, Trent -2.63% to Rs 3,354.30, Bata India -2.44% to Rs 595.00 and Kalyan Jewellers -2.38% to Rs 673.60 were all in it, and Trent and UltraTech were two of the five worst Nifty 50 stocks. The logic is the same as realty's, with less leverage and more evidence: white goods, tiles and jewellery are discretionary purchases that are financed, and the cost of that finance rose 50 basis points at 10 am. One print to discard — Finduniya's strip shows 38,180.55 and -0.06% for this index, which is Thursday's close being reported as today's level; 5paisa's own row gives the previous close as 38,180.55 and the last price as 37,723.65, a fall of 456.90 points or 1.20%, and Angel One independently prints -1.20%. (researchandinvest's sectoral table for the 37,723.65 close and the -1.20%; 5paisa's sectoral index table for the 38,180.55 previous close, the 38,279.25 open, the 37,555.00 low and the -456.90/-1.20%; Angel One for the -1.20% and the 2/12 breadth; flashfinance's Nifty 500 losers table for the constituent prices; Finduniya's stale 38,180.55/-0.06% print, flagged rather than used.)"
    },
    {
      name: "Nifty Cement",
      changePct: -1.79,
      note: "14,031.65, down 1.79% — the worst sector on the board and the only one where breadth was almost total: 1 advance to 11 declines. UltraTech Cement -2.90% to Rs 11,869.00, JK Cement -3.14% to Rs 5,196.00 and Shree Cement -2.68% to Rs 24,125.00 led the fall, and UltraTech was the single worst stock in the Nifty 50. Cement is the most rate-levered of the domestic cyclicals for a specific reason: it is a capital-intensive business that finances kilns with debt and sells into construction that is financed with debt, so a hike hits it twice. It fell 1.40% on Thursday with 11 of 12 down in anticipation of exactly this, and fell again today when the hike came in at double the expected size — which makes it the one sector on this board where the market's forecast was right and the outcome was still worse than the forecast. (Angel One's sectoral table for the 14,031.65 close, the -1.79% and the 1/11/0 breadth; flashfinance's Nifty 500 losers table for the three constituent prices; Moneycontrol's closing sector note for cement among the decliners.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Ola Electric Mobility",
        changePct: 18.27,
        cap: "Smallcap",
        note: "+18.27% to Rs 34.11 on Rs 2,338 crore of turnover against a Rs 16,848 crore market capitalisation — the biggest gain in the Nifty 500, on the largest turnover of any gainer, and roughly 14% of the company changing hands in a single session. It is also the most volatile name on the board: the stock's 52-week range is Rs 22.25 to Rs 49.05, so an 18% day is inside its normal behaviour rather than a re-rating. There was no policy connection — a two-wheeler maker that is still losing money is a long-duration asset and should have fallen on a 50 basis-point hike, which is exactly why a move this size in this direction is about the company and the float, not the rate. The two sources disagree on the last tick: researchandinvest prints Rs 34.11 and +18.27% at 16:08 IST, flashfinance Rs 34.00 and +17.89% at 16:00. (researchandinvest's Nifty 500 top-gainers table for the Rs 34.11 close and the +18.27%; flashfinance's Nifty 500 gainers page for the Rs 34.00/+17.89% alternative, the Rs 2,338 crore turnover and the Rs 16,848 crore market cap; researchandinvest for the 52-week range.)"
      },
      {
        name: "Tata Chemicals",
        changePct: 7.99,
        cap: "Smallcap",
        note: "+7.99% to Rs 709.10 on Rs 595 crore of turnover against a Rs 15,795 crore market capitalisation — the second-biggest gain, and the cleanest illustration of what today's market was doing. Tata Chemicals makes soda ash, salt and specialty chemicals, which is a domestic-manufacturing, import-competing business; a rupee that weakens on a hawkish RBI makes imported soda ash dearer and its own output more valuable. The two prints differ by more than a rounding tick — researchandinvest has Rs 709.10 and +7.99%, flashfinance Rs 703.80 and +7.18% — a 0.8-point spread that matters on a move this size, so treat the direction as agreed and the magnitude as provisional. (researchandinvest's Nifty 500 top-gainers table for the Rs 709.10 close and the +7.99%; flashfinance's Nifty 500 gainers page for the Rs 703.80/+7.18% alternative, the Rs 595 crore turnover and the Rs 15,795 crore market cap.)"
      },
      {
        name: "Swan Corp",
        changePct: 5.86,
        cap: "Smallcap",
        note: "+5.86% to Rs 239.71 on Rs 185 crore of turnover against an Rs 8,429 crore market capitalisation — the third-biggest gain and, at roughly 2.2% of the company traded, a thin-float move rather than an institutional re-rating. Swan Corp is classified by flashfinance under oil and gas, and the sector context supports the direction: Nifty Energy fell 0.61% and Nifty Oil and Gas was flat, so this is company-specific. The two sources differ again on the closing print — researchandinvest Rs 239.71 and +5.86%, flashfinance Rs 238.30 and +5.24% — and with a float this small, that 0.6-point gap is the difference between two large trades. (researchandinvest's Nifty 500 top-gainers table for the Rs 239.71 close and the +5.86%; flashfinance's Nifty 500 gainers page for the Rs 238.30/+5.24% alternative, the Rs 185 crore turnover and the Rs 8,429 crore market cap.)"
      },
      {
        name: "Billionbrains Garage Ventures (Groww)",
        changePct: 5.02,
        cap: "Midcap",
        note: "+5.02% to Rs 241.09 on Rs 1,523 crore of turnover — the fourth-biggest gain, the second-largest turnover of any gainer, and the only name in this list that a rate hike should help rather than hurt. Groww is a retail broking and mutual-fund distribution platform: its revenue is a fee on assets and transactions, not a spread on money, so a 6% repo does not touch its margin, and a market that is 1% off its highs with retail participation intact is its best case. At Rs 1,19,673 crore of market capitalisation it is also the largest company in the gainers list after Tata Motors, which makes a 5% day a real move in rupee terms. researchandinvest prints Rs 241.09 and +5.02%, flashfinance Rs 240.76 and +4.87%. (researchandinvest's Nifty 500 top-gainers table for the Rs 241.09 close and the +5.02%; flashfinance's Nifty 500 gainers page for the Rs 240.76/+4.87% alternative, the Rs 1,523 crore turnover and the Rs 1,19,673 crore market cap.)"
      },
      {
        name: "Tata Motors (TMCV)",
        changePct: 4.99,
        cap: "Midcap",
        note: "+4.99% to Rs 433.55 on Rs 354 crore of turnover against a Rs 1,60,037 crore market capitalisation — the fifth-biggest gain and the largest company in either list, trading under the TMCV symbol. A commercial-vehicle maker is the most cyclical name in the index and should be the first thing sold when the cost of money rises, so a 5% gain on a 50 basis-point hike day is a statement about the domestic cycle rather than about the rate: the MPC raised its FY27 GDP forecast to 7.5% from 7.1% in the same breath as the hike, and truck demand follows freight volumes, not repo rates. The two sources agree on direction and disagree on size — researchandinvest Rs 433.55 and +4.99%, flashfinance Rs 435.00 and +5.34% — and they also classify it differently, researchandinvest under capital goods and flashfinance under auto, which is a reminder that the sector label on a screen is a choice, not a fact. (researchandinvest's Nifty 500 top-gainers table for the Rs 433.55 close, the +4.99% and the capital-goods label; flashfinance's Nifty 500 gainers page for the Rs 435.00/+5.34% alternative, the Rs 354 crore turnover, the Rs 1,60,037 crore market cap and the auto label.)"
      }
    ],
    losers: [
      {
        name: "Kaynes Technology India",
        changePct: -6.56,
        cap: "Smallcap",
        note: "-6.56% to Rs 2,747.00 on Rs 822 crore of turnover against a Rs 21,982 crore market capitalisation — the biggest fall in the Nifty 500, and it is the same stock that was the biggest gainer on Thursday at +8.65% to Rs 2,940.00. Two sessions, two opposite extremes, one company: that is what a crowded, momentum-driven small-cap looks like, and it is the single best argument for today's real story, which is that the index-level numbers were made by a handful of large liquid names while the typical stock and the recent high-flyers were sold. The intraday print confirms the shape of it — flashfinance had it at Rs 2,749.70 and -6.47% at 14:40 IST, so it fell early and stayed down rather than fading into the close. (researchandinvest's Nifty 500 top-losers table for the Rs 2,747.00 close and the -6.56%; flashfinance's Nifty 500 losers page for the Rs 2,749.70/-6.47% intraday print, the Rs 822 crore turnover and the Rs 21,982 crore market cap; Thursday's edition of this page for the +8.65% to Rs 2,940.00.)"
      },
      {
        name: "City Union Bank",
        changePct: -5.72,
        cap: "Smallcap",
        note: "-5.72% to Rs 212.50 on Rs 285 crore of turnover against a Rs 22,772 crore market capitalisation — the second-biggest fall, and the exception that proves the banking rule. PSU banks rose 1.94% with all 12 constituents up and private banks 1.44%, and this southern, MSME-heavy private lender fell 5.72%; Bandhan Bank, another small-business and microfinance book, fell 2.82% alongside it. The distinction the market drew is between banks that gain more on lending yields than they lose on deposits and banks whose borrowers are the ones who cannot absorb a 6% repo — and City Union's book is the second kind. It had already fallen 4.77% on Thursday, so the two-session loss is about 10%. flashfinance's 14:40 snapshot had it at Rs 211.37 and -6.22%, meaning it recovered about half a point into the close. (researchandinvest's Nifty 500 top-losers table for the Rs 212.50 close and the -5.72%; flashfinance's Nifty 500 losers page for the Rs 211.37/-6.22% intraday print, the Rs 285 crore turnover and the Rs 22,772 crore market cap; Angel One and researchandinvest for the banking sector breadth.)"
      },
      {
        name: "Sterlite Technologies",
        changePct: -5.0,
        cap: "Midcap",
        note: "-5.00% to Rs 636.15 on Rs 92 crore of turnover against a Rs 51,665 crore market capitalisation — the third-biggest fall, and the one both sources print identically, to the paisa and to the percentage, at the open and at the close. Sterlite makes optical fibre and cables, which is a capital-intensive manufacturing business with a leveraged balance sheet and a long order book from telecom and data-centre customers; of everything on this list it is the most exposed to the cost of capital in both directions, which is why it fell 5% on a day the IT hardware names rose. Nifty Metal fell 0.19% and Nifty Infrastructure 0.44%, so the sector was flat-to-down and this was company and balance-sheet specific. (researchandinvest's Nifty 500 top-losers table and flashfinance's Nifty 500 losers page for the identical Rs 636.15 close and -5.00%; flashfinance for the Rs 92 crore turnover and the Rs 51,665 crore market cap.)"
      },
      {
        name: "Engineers India",
        changePct: -3.67,
        cap: "Smallcap",
        note: "-3.67% to Rs 299.05 on Rs 100 crore of turnover against a Rs 14,610 crore market capitalisation — the fourth-biggest fall, and the purest read on public capital expenditure in the list. Engineers India is the state-owned design and consultancy arm for refineries and petrochemical plants; its order book is government and PSU capex, so its value depends on how much room the fiscal arithmetic leaves for projects after a rate rise, not on the rate itself. Nifty CPSE fell 1.02% and Nifty PSE 0.39%, so it fell with the state-owned complex and then some. flashfinance's 14:40 print was Rs 299.40 and -3.56%, so it added a tenth of a point of loss into the close. (researchandinvest's Nifty 500 top-losers table for the Rs 299.05 close and the -3.67%; flashfinance's Nifty 500 losers page for the Rs 299.40/-3.56% intraday print, the Rs 100 crore turnover and the Rs 14,610 crore market cap; researchandinvest's thematic table for the CPSE and PSE levels.)"
      },
      {
        name: "Black Box",
        changePct: -3.64,
        cap: "Smallcap",
        note: "-3.64% to Rs 909.95 on Rs 47 crore of turnover — the fifth-biggest fall, and the thinnest turnover of either list against a Rs 13,950 crore market capitalisation, so the percentage overstates how much stock actually changed hands. Black Box is an IT-infrastructure and networking services company, which makes it the odd one out today: Nifty IT rose 1.94% with 8 of 10 constituents up, and this fell 3.64%, so the gain in the sector was concentrated in the large-cap services exporters and did not reach the smaller infrastructure names. flashfinance's 14:40 snapshot had it at Rs 905.25 and -4.14%, which means it recovered half a point into the close — the opposite pattern to Engineers India. (researchandinvest's Nifty 500 top-losers table for the Rs 909.95 close and the -3.64%; flashfinance's Nifty 500 losers page for the Rs 905.25/-4.14% intraday print, the Rs 47 crore turnover and the Rs 13,950 crore market cap; researchandinvest for the Nifty IT sector move.)"
      }
    ],
    source: "researchandinvest's Nifty 500 top-gainers and top-losers tables, both captured at 16:08 IST after the 15:30 close, supply the closing prices, percentages and the rank order used here; flashfinance's Nifty 500 gainers and losers pages, refreshed at 16:00 and 14:40 IST respectively, supply the market capitalisation, the value traded and the intraday comparison prints. Where the two disagree it is on the last tick of a volatile session, and each row says which figure is which rather than splitting the difference. The universe is the full Nifty 500 — Nifty 50 plus Nifty Next 50 plus Nifty Midcap 150 plus Nifty Smallcap 250 — not the Nifty 50 alone, which is why Ola Electric, Tata Chemicals, Swan Corp, Kaynes and Black Box appear. The size-band label is read off the market capitalisation printed alongside each row rather than off index membership — Midcap is Rs 25,000 crore and above, Smallcap below it — because NSE's index grouping is reviewed twice a year and a membership label would be staler than the number it describes. Breadth context: 185 of 497 priced constituents rose and 310 fell, the median move was -0.43%, and the index itself was up 0.06% to 0.07%."
  },

  watch: [
    {
      title: "The 50 basis points was double the poll, and the market closed higher anyway — Monday tells you whether that was conviction or covering",
      detail: "The Monetary Policy Committee raised the repo rate 50 basis points to 6% at 10:00 IST, against the 25 basis points the Reuters poll had carried, and kept the calibrated tightening stance, which means the committee is not signalling that this was the last one. The tape's reaction is the thing to carry into Monday: the Nifty fell 191.35 points to 25,457.15 within minutes and then closed 241.75 points above that low, and Nifty Bank ran from 62,616.00 to 64,379.70. Two explanations fit and they point in opposite directions. Either the market decided the hike cycle is now done because the MPC raised its FY27 GDP forecast to 7.5% from 7.1% in the same statement, which would make today the low; or the banks were short into the decision, the 1.33% is short covering, and the real repricing is still ahead once the mark-to-market losses on government securities are worked out. The way to tell them apart is simple — a follow-through day on Monday with Nifty PSU Bank above today's 9,596.70 close and the 10-year yield stable is the first; a give-back below 9,413.80 is the second."
    },
    {
      title: "Cement fell 1.79% with 11 of 12 constituents down on the day the hike landed — that is the sector the rate actually reaches",
      detail: "Nifty Cement closed at 14,031.65, down 1.79%, with 1 advance and 11 declines: UltraTech Cement -2.90% to Rs 11,869.00, JK Cement -3.14% to Rs 5,196.00, Shree Cement -2.68% to Rs 24,125.00. It had already fallen 1.40% on Thursday with 11 of 12 down in anticipation of exactly this decision, so the two-session loss is over 3% and the sector has now been sold twice for one event. This is the cleanest forward-looking question on the board: cement demand is volume-led and volume follows construction, which the MPC has just said will grow 7.5% next year, while cement costs are debt-financed. If demand wins, this is the cheapest sector in the market on Monday morning; if the cost of capital wins, it keeps falling while the banks hold. Watch UltraTech at Rs 11,869.00, the worst Nifty 50 stock today, as the proxy."
    },
    {
      title: "The index rose 0.20% and the median Nifty 500 stock fell 0.43% — a breadth gap that has to close one way or the other",
      detail: "Of the 497 priced Nifty 500 constituents, 185 rose and 310 fell; BSE breadth was 1,674 advances to 1,944 declines and NSE 1,905 to 2,257. Inside the Nifty 50 it was 19 up and 31 down. Every one of those counts is negative on a day both benchmarks closed green, which is what a two-block rally in IT and banks looks like from underneath. The Midcap 150 fell 0.08%, the Smallcap 250 0.25% and the BSE SME index 0.17%, so the small end has now underperformed the large end for two sessions running. The question for the week is whether the money that went into IT and banks today rotates down into the broader market — which would be healthy and would lift the Nifty 500's 24,066.25 close — or whether it stays in the ten or twelve names that are liquid enough to hold through a hawkish cycle, in which case the breadth gap widens and the index level stops meaning very much."
    },
    {
      title: "India VIX fell 1.50% to 15.08 into a 50 basis-point surprise — volatility is cheap, and that is the risk",
      detail: "India VIX closed at 15.08, down 0.23 points or 1.50%, on a day the RBI delivered double the expected hike. It has now fallen in three of the last four sessions and sits near the low of a week in which the Nifty travelled from 26,150.55 to 25,457.15 and back. A low and falling VIX after a genuine surprise is a market that has decided the event is behind it — which is reasonable — but it also means protection is being priced for a calm week, and the two items that could break that calm are already in the price of nothing: the possibility that the committee's calibrated tightening stance means another hike at the next meeting, and the fact that the FY27 growth upgrade to 7.5% is now a high bar for the data to clear. Watch 15.08 as the line: a close above 16 with the Nifty below 25,500 would say the market has changed its mind about today."
    }
  ],

  reads: [
    {
      title: "Stock Market Highlights, Dec 4: Sensex ends 429 pts higher at 83,796; Nifty closes near 25,700 as RBI hikes repo rate; HCL Tech, Kotak Bank top gainers",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-4th-december-2026/article71773937.ece"
    },
    {
      title: "Sensex rallies 430 points, Nifty ends higher after RBI rate hike; bank stocks lead recovery",
      source: "Telegraph India",
      url: "https://www.telegraphindia.com/business/sensex-rises-429-points-to-settle-at-83796-nifty-climbs-50-points-to-25698/cid/2192740"
    },
    {
      title: "Closing Bell: Markets snap 3-day fall on RBI rate hike; Sensex jumps 430 pts, Nifty at 25,700",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/stock-market-live-updates-nifty50-share-price-sensex-share-price-crude-fii-gift-nifty-rupee-latest-updates-04-12-2026-alpha-liveblog-14095530.html"
    },
    {
      title: "Indices end week on positive note; Nifty closes above 25,650 mark",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/live-news/indices-end-week-on-positive-note;-nifty-closes-above-25-650-mark/1753379"
    },
    {
      title: "Top Gainers and Losers on December 4, 2026: HCLTech and Axis Bank Gain, While UltraTech Drops Over 2%",
      source: "Angel One",
      url: "https://oga-prod.angelone.in/news/market-updates/top-gainers-and-losers-on-december-4-2026-hcltech-and-axis-bank-gain-while-ultratech-drops-over-2"
    }
  ],

  ratio: {
    name: "Return on Equity",
    category: "Profitability / shareholder return",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 318 = PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Return on equity = profit attributable to the owners of the Company ÷ average total equity attributable to those owners. Average means the mean of the opening balance at 31 March 2025 and the closing balance at 31 March 2026, because the profit was earned across the whole year and the equity that produced it was not the year-end number.",
    formulaNote: "Four decisions sit inside this one line and each of them changes the answer. (1) Numerator: profit attributable to owners (Rs 29,440 crore) rather than total profit for the year (Rs 29,474 crore) — the other Rs 34 crore belongs to non-controlling interests, who are not the shareholders this ratio is about. (2) Denominator: average equity rather than closing equity, which is the textbook definition and what most data providers quietly skip; on closing equity the answer is 31.71%, half a point higher. (3) Book equity, not market capitalisation — a return on what shareholders actually put in and left in, not on what the market currently thinks it is worth. (4) And the one that matters most for Infosys specifically: equity fell from Rs 95,818 crore to Rs 92,852 crore during the year even though the company earned Rs 29,440 crore, because it returned more than it earned through the Rs 48 a share dividend and a buyback that cancelled shares — the share capital line drops from Rs 2,073 crore to Rs 2,024 crore. A shrinking denominator flatters any return ratio, so the honest version of this number is the one that says how much of the improvement came from the business and how much from the balance sheet.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit attributable to owners of the Company, FY26 — the numerator",
        value: "Rs 29,440 crore",
        page: "p. 319 (PDF p. 289) — continuation of the Consolidated Statement of Profit and Loss"
      },
      {
        label: "Profit attributable to owners of the Company, FY25 — the prior-year numerator",
        value: "Rs 26,713 crore",
        page: "p. 319 (PDF p. 289) — prior-year column of the same statement"
      },
      {
        label: "Profit for the year, total, FY26 — includes the Rs 34 crore belonging to non-controlling interests",
        value: "Rs 29,474 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Total equity attributable to equity holders of the Company, 31 March 2026 — the closing denominator",
        value: "Rs 92,852 crore",
        page: "p. 316-317 (PDF p. 286-287) — Consolidated Balance Sheet"
      },
      {
        label: "Total equity attributable to equity holders of the Company, 31 March 2025 — the opening denominator",
        value: "Rs 95,818 crore",
        page: "p. 316-317 (PDF p. 286-287) — prior-year column of the same balance sheet"
      },
      {
        label: "Equity share capital, 31 March 2026 — 404.8 crore shares of Rs 5 each",
        value: "Rs 2,024 crore",
        page: "p. 316-317 (PDF p. 286-287) — Consolidated Balance Sheet"
      },
      {
        label: "Equity share capital, 31 March 2025 — 414.6 crore shares, before the buyback cancelled shares",
        value: "Rs 2,073 crore",
        page: "p. 316-317 (PDF p. 286-287) — prior-year column of the same balance sheet"
      },
      {
        label: "Other equity, 31 March 2026 — reserves and surplus, the rest of the book equity",
        value: "Rs 90,828 crore",
        page: "p. 316-317 (PDF p. 286-287) — Consolidated Balance Sheet"
      },
      {
        label: "Non-controlling interests, 31 March 2026 — excluded from the denominator",
        value: "Rs 445 crore",
        page: "p. 316-317 (PDF p. 286-287) — Consolidated Balance Sheet"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2026 — for the alternative version below",
        value: "Rs 93,297 crore",
        page: "p. 316-317 (PDF p. 286-287) — Consolidated Balance Sheet"
      },
      {
        label: "Basic earnings per share, FY26 — printed in the report, used as the arithmetic check",
        value: "Rs 71.58",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      }
    ],
    working: "Step 1 — Build the average denominator: opening equity attributable to owners Rs 95,818 crore plus closing Rs 92,852 crore = Rs 1,88,670 crore, divided by 2 = Rs 94,335 crore (printed p. 316-317, PDF p. 286-287). Step 2 — Divide the numerator by it: 29,440 ÷ 94,335 = 31.21%. Step 3 — Check the balance sheet adds up before trusting the number: equity share capital Rs 2,024 crore plus other equity Rs 90,828 crore = Rs 92,852 crore, which is exactly the 'total equity attributable to equity holders' line, and adding non-controlling interests of Rs 445 crore gives total equity of Rs 93,297 crore — the same page prints all three, so nothing has been double counted (printed p. 316-317, PDF p. 286-287). Step 4 — Check the numerator independently against the earnings per share the report prints: Rs 29,440 crore ÷ 411.28 crore weighted average shares = Rs 71.58 a share, which is the basic EPS on printed p. 318 (PDF p. 288) to the paisa. The numerator is right. Step 5 — The closing-equity version, which is what most screens use: 29,440 ÷ 92,852 = 31.71%. Step 6 — The total-equity version, keeping non-controlling interests in the denominator and their profit in the numerator: average total equity is (96,203 + 93,297) ÷ 2 = Rs 94,750 crore, and 29,474 ÷ 94,750 = 31.11%. Step 7 — The prior year on the same closing basis, so the comparison is like for like: 26,713 ÷ 95,818 = 27.88%. Step 8 — Book value per share, which falls out of the same two lines: Rs 92,852 crore ÷ 404.8 crore shares = Rs 229.38 a share.",
    result: "31.21% — Infosys earned Rs 31.21 of profit for every Rs 100 of shareholders' equity it held during FY26, against 27.88% in FY25 on the same closing-equity basis. On closing equity the FY26 figure is 31.71%, and on total equity including non-controlling interests it is 31.11%.",
    meaning: "The 3.3-point jump is real but it is not all operating: the profit grew 10.2% while the equity base shrank 3.1%, so roughly a third of the improvement comes from the denominator. That is not a criticism — returning capital is a choice, and Infosys paid Rs 48 a share in dividends and bought back and cancelled shares, taking the share count from 414.6 crore to 404.8 crore — but it does mean an ROE of 31% is not the same statement for Infosys as it would be for a company growing its equity. The better way to read it is alongside the thing it is measured against: book value is Rs 229.38 a share and the stock closed at Rs 1,171.30 on 4 December 2026, so the market is paying 5.1 times book for a 31% return on that book. At 5.1 times book, the return the buyer actually earns on the price paid is 31.21 ÷ 5.1, which is about 6.1% — and that is before the 4.1% dividend yield, which takes it to roughly 10%. That is the whole argument about Infosys at Rs 1,171: an excellent return on equity, a demanding multiple on it, and a dividend that does most of the work of making the total return acceptable.",
    crossCheck: "The published range for Infosys' FY26 ROE is 29.95% to 31.9%, and the 1.9-point spread is entirely definition. Market Dekho prints 31.2% and says explicitly that it is net profit divided by average shareholders' equity for the year ended March 2026 — that is the same method as Step 2 here, and it lands on the same number. Aftermarkets prints 31.2% for the year to 31 March 2026, consolidated, against a peer median of 23.0%. Screener.in, read today at a price of Rs 1,171 (+1.69%), prints ROE of 31.9% and a three-year ROE of 30.8%; the 31.9% is the closing-equity version, which computes to 31.71% here, so the 0.2-point gap is rounding and the choice of average versus closing. Stockanalysis.com and Public Trendz both print 29.95%, which is a different equity base again — stockanalysis states equity (book value) of Rs 99,612 crore against the Rs 92,852 crore on the balance sheet, some Rs 6,760 crore more, and any ratio built on a larger denominator comes out lower. The book-value line shows the same gap: Screener prints Rs 244 a share, which implies equity of about Rs 98,800 crore, while the balance sheet gives Rs 229.38 a share; both are defensible, and the difference is in what the provider counts as equity, not in what Infosys reported. What none of them dispute is the direction: FY26 ROE is materially higher than FY25's, and the company's own five-year record of about 31% is consistent with the 31.21% computed here.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 316-317 (PDF p. 286-287), for equity share capital of Rs 2,024 crore and Rs 2,073 crore, other equity of Rs 90,828 crore, total equity attributable to equity holders of Rs 92,852 crore and Rs 95,818 crore, non-controlling interests of Rs 445 crore and total equity of Rs 93,297 crore and Rs 96,203 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for profit for the year of Rs 29,474 crore and basic EPS of Rs 71.58; and the continuation of the same statement on printed p. 319 (PDF p. 289) for profit attributable to owners of Rs 29,440 crore and Rs 26,713 crore and the weighted average share count. Cross-checked against Screener.in's Infosys consolidated page read on 4 December 2026 (price Rs 1,171, ROE 31.9%, three-year ROE 30.8%, book value Rs 244, ROCE 40.0%, P/E 15.0, dividend yield 4.10%), Market Dekho's fundamentals page (ROE 31.2% on average equity, book value Rs 244.00, P/B 4.78), Aftermarkets (ROE 31.2% for the year to 31 March 2026, consolidated, peer median 23.0%), Stockanalysis.com (ROE 29.95%, equity Rs 99,612 crore, book value per share Rs 244.61) and Public Trendz (ROE 29.95%, book value Rs 240.59, debt-to-equity 0.09)."
  }
};
