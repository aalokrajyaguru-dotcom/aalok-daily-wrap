const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Saturday, 5 December 2026, 5:30 PM IST — Weekly Wrap (markets closed for the weekend)",
  asOfLabel: "Closing levels as of the 4 December 2026 close (3:30 PM IST), the last session of the week; every day move is measured from the 3 December 2026 close and every week change from the 27 November 2026 close, the last close of the previous week, across the five sessions of 30 November and 1, 2, 3 and 4 December. The Indian market is shut on Saturday 5 and Sunday 6 December, so nothing in this edition moves until the 9:15 AM IST open on Monday 7 December",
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

  dailyWrap: null,

  weeklyWrap: {
    label: "The Week That Was",
    kicker: "Weekly Wrap",
    headline: "Nifty ends the first week of December at 25,698.90, up 0.36%, and the Sensex at 83,796.94, up 0.55%, as a 2.12% Monday is handed back over three sessions and a surprise 50-basis-point RBI hike is bought on Friday",
    summary: "The week opened with the Nifty's best session in months and spent the next three days giving it back. Monday's 543.35-point, 2.12% jump to 26,150.55 — made in the closing auction, when MSCI's November index review took effect and index funds had to buy four newly added Indian stocks — was followed by falls of 0.98%, 0.86% and 0.08%, and Friday's 0.20% recovery left the index at 25,698.90, 451.65 points or 1.73% below Monday's close. The Sensex told the same story with different numbers: +2.02% to 85,021.02 on Monday, then -0.63%, -1.01% and -0.31%, then +0.52% to 83,796.94 on Friday, for a week of 457.68 points or 0.55% against the Nifty's 91.70 points or 0.36%. The event of the week was Friday's Monetary Policy Committee decision: a 50 basis-point hike to 6% — double the 25 basis points the Reuters poll had carried — the calibrated tightening stance kept unchanged, and the FY27 growth forecast raised to 7.5% from 7.1%, against 7.9% growth in the July-September quarter. The Nifty fell 191.35 points to 25,457.15 within minutes and closed 241.75 points above that low, which is the single most important line of the week: the market was told the cost of money is going up faster than it expected and it bought the growth forecast instead. The buying was narrow. Nifty India Defence was the week's best index at +4.59% to 9,675.45, then Pharma +2.99% to 29,840.55, Private Bank +2.95%, Healthcare +2.67%, Bank +1.71% to 64,118.75 and PSU Bank +1.11% to 9,596.70 — and the last of those is the week's most counter-intuitive print, because state lenders hold the largest government-securities books and lost 1.76% on Thursday with 0 of 12 constituents up before gaining 12 of 12 on Friday. What the 6% repo actually cost was everything debt-financed: Nifty Small Finance Banks & Microfinance -4.55%, Cement -3.98%, NBFC -2.88%, Consumer Durables -1.37%, Infrastructure -1.14%, Oil & Gas -1.04%, Auto -0.87% and Metal -0.65%. The broader market beat the benchmark: Nifty Next 50 +1.07% to 73,433.60, Smallcap 250 +0.99% to 18,005.75, Nifty 500 +0.49% to 24,066.25, BSE SME +1.09% to 1,14,551.69, and only the Midcap 150 lagged at +0.24% to 22,706.25. But breadth was flat to negative all the way through: 1,305 NSE stocks rose over the five sessions and 1,331 fell, the Nifty 500 split 252 up to 246 down, and the median Nifty 500 stock gained 0.1%. Foreign investors bought Rs 7,742 crore of Indian cash equities across the week, Rs 6,305 crore of it on Monday alone, and domestic institutions bought Rs 586 crore; 70 Nifty 500 stocks made a new 52-week closing high and 11 a new low. India VIX fell about 9% on the week to roughly 15.06, so protection was sold into the hike rather than bought, and Brent closed at $91.63, up nearly 2%.",
    stats: [
      "Nifty +0.36%",
      "Sensex +0.55%"
    ],
    statsLabel: "Five sessions"
  },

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
      name: "Nifty India Defence",
      changePct: 4.59,
      note: "9,675.45, up 4.59% — the best of the 72 sectoral and thematic indices NSE publishes, and the only one above 4% for the week. Both weekly tables that carry it agree: Oquilia's NSE-sourced ranking and Upstox's weekly wrap put it at +4.59% and +4.6% respectively. The reading that fits the week is that defence was the one large block with no cost-of-capital exposure to sell: on the day the repo went to 6%, the sectors that fell were the ones that borrow to build or lend to consumers, and defence order books are funded by the government's capital budget rather than by the bond market. Nothing in the disclosures reviewed names a single contract or order behind the move, so treat the number as the fact and the explanation as a reading."
    },
    {
      name: "Nifty Pharma",
      changePct: 2.99,
      note: "29,840.55, up 2.99% — second on the board and the strongest of the defensive blocks. It touched an intraday high of 30,042.90 on 4 December, the top of its 52-week range, and finished the week 0.67% below that print. Three sources agree on the percentage: MarketCue +2.99%, Oquilia +2.99% and Upstox 'about 3%'. The related indices fill the next places — MidSmall Healthcare +2.88%, Nifty500 Healthcare +2.73%, Nifty Healthcare +2.67% — which says the buying was in the whole complex rather than in one heavyweight."
    },
    {
      name: "Nifty Private Bank",
      changePct: 2.95,
      note: "31,846.10, up 2.95%, ahead of the Bank index's 1.71% — the private lenders, not the state ones, carried the week's financial rally. MarketCue and Upstox both print about 3%. It is the fourth-best index of the week and the reason the Sensex (+0.55%) beat the Nifty (+0.36%): the Sensex carries a heavier private-bank weight. Bernstein's Wednesday note, reported by Upstox, said the rally in Indian banks had raised the question of whether to trim exposure and answered that most banks still look cheap against global peers, the wider Indian market and their own history."
    },
    {
      name: "Nifty Healthcare",
      changePct: 2.67,
      note: "18,237.30, up 2.67%, with the wider healthcare family just above it (MidSmall Healthcare +2.88%, Nifty500 Healthcare +2.73%). Defensives did the week's work: pharma, healthcare and FMCG were all flat-to-up while autos, metals and consumer durables fell, which is the rotation you expect when the rate rises faster than the growth data can absorb."
    },
    {
      name: "Nifty Capital Goods",
      changePct: 2.41,
      note: "16,024.54, up 2.41% — the best of the cyclical blocks and the one that took the MPC's 7.5% FY27 growth forecast at face value. This is where the top of the Nifty 500 gainers sat: HEG Advanced Materials +23.80%, MTAR Technologies +21.01% and TD Power Systems +10.77% are all in it. The index rose on a week when the repo went to 6%, which is only possible if the market is pricing orders rather than the discount rate."
    },
    {
      name: "Nifty Capital Markets",
      changePct: 1.73,
      note: "6,099.50, up 1.73%, with Angel One +12.7% and Multi Commodity Exchange +14.2% on Trendlyne's weekly screen — the brokers and the exchange did better than the index they sit in. A market that trades Rs 7,742 crore of net foreign buying in five sessions is a market with volumes, and the capital-markets complex is the purest way to own that."
    },
    {
      name: "Nifty Bank",
      changePct: 1.71,
      note: "64,118.75, up 1,077.85 points or 1.71% — and the index that decided the week's sign. It fell on three of the five sessions and then rose 1.33% on Friday after the 50 basis-point hike, on Governor Sanjay Malhotra's assurance that the increase would not significantly impact growth. Two sources for the percentage: MarketCue +1.71% and Upstox +1.7%. The open question the tape has not answered is the mark-to-market loss on the government-securities book that a 50-point move inflicts, which is why the state lenders looked so bad on Thursday and so good on Friday."
    },
    {
      name: "Nifty Financial Services",
      changePct: 1.40,
      note: "28,733.40, up 1.40%, half the private-bank number and more than double the NBFC number (-2.88%) — the spread inside financials is the week's clearest statement about who wins when the repo rises. Banks reprice loans faster than deposits; non-bank lenders borrow at the market rate and lend at a fixed one."
    },
    {
      name: "Nifty PSU Bank",
      changePct: 1.11,
      note: "9,596.70, up 1.11% — the most counter-intuitive print of the week. It lost 1.76% on Thursday with 0 of its 12 constituents up, then gained 1.94% on Friday with 12 of 12 up, and still ended the week only 1.11% higher. Two sources for the weekly figure: MarketCue +1.11% and Upstox +1.1%. If the Friday rally was short covering into a decision rather than a re-rating, this index gives it back first."
    },
    {
      name: "Nifty Media",
      changePct: 1.08,
      note: "1,692.70, up 1.08%, one of only two sector indices in the green on Thursday (+0.78%) when the market fell. Sun TV Network, one of its largest constituents, rose only 0.68% to Rs 645.10 on the week, so the index's gain came from the rest of the pack."
    },
    {
      name: "Nifty Chemicals",
      changePct: 1.06,
      note: "29,162.50, up 1.06%, with the agrochemical and specialty names inside it doing the work — Tata Chemicals was one of the Nifty 500's biggest gainers on Friday at +7.99%. A chemicals index that rises in a week crude gains nearly 2% is a chemicals index being bought for something other than its feedstock."
    },
    {
      name: "Nifty IT",
      changePct: 0.51,
      note: "32,923.90, up 0.51% for the week — a number that hides a 2.24% fall on Wednesday, a 0.77% fall on Thursday and a 1.94% recovery on Friday. Wednesday's fall was the reversal in the global AI trade and rising US Treasury yields; Friday's recovery was the rupee and the unwinding of a crowded short. Salesforce's Q3 on Wednesday was read as a proxy for Indian IT bookings, and Nomura said the AI obsolescence threat looks overblown and should be a net tailwind, with FY28 revenue growth above FY27. Two sources for the week: MarketCue +0.51% and EQMint +0.51%. The week's biggest single stock, Cyient +15.14%, is in this sector, which is why the index number understates what happened inside it."
    },
    {
      name: "Nifty FMCG",
      changePct: 0.0,
      note: "49,210.10, 2.35 points lower and 0.00% on the week, from 49,212.45 on 27 November. MarketCue, EQMint and Oquilia all print 0.00% — a flat close on a rising and falling tape, which is what a defensive looks like when it has already been priced. In a week of a 50 basis-point hike, a flat defensive is a defensive that was already priced for it."
    },
    {
      name: "Nifty Realty",
      changePct: -0.43,
      note: "954.85, down 0.43%, having fallen 1.67% on Tuesday and 1.02% on Wednesday before recovering on Friday. MarketCue, EQMint and Oquilia agree on the percentage. Real estate is the sector where a 6% repo reaches the buyer's EMI fastest, so a loss of less than half a percent is a better outcome than the sector's sensitivity would suggest."
    },
    {
      name: "Nifty Metal",
      changePct: -0.65,
      note: "11,801.20, down 0.65%, with the index losing 0.61% on Thursday and 0.19% on Friday. MarketCue, EQMint and Upstox all print -0.65% to -0.6%. Metals are a global-price trade rather than a domestic-rate one, so the week's move is about the dollar and China demand, not the MPC."
    },
    {
      name: "Nifty Auto",
      changePct: -0.87,
      note: "27,954.10, down 0.87% — the worst of the large sector indices after the rate-sensitive consumer blocks. It fell 1.96% on Tuesday as November sales data disappointed, recovered 0.08% on Wednesday, fell 0.62% on Friday. MarketCue -0.87%, EQMint -0.87%, Upstox -0.9%. Bajaj Auto -4.37% and Hyundai Motor India -3.77% were among the Nifty 100's worst for the week (m.Stock), and Force Motors +13.71% was the Nifty 500's fifth-best, which is the whole story of the sector in two numbers."
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -1.04,
      note: "11,315.05, down 1.04%, even as Brent rose nearly 2% on the week to $91.63 — a divergence that says the market is pricing the marketing margin of the refiners rather than the upstream. MarketCue -1.04%, Upstox -1%."
    },
    {
      name: "Nifty Infrastructure",
      changePct: -1.14,
      note: "9,424.15, down 1.14%, with Nifty India Railways PSU -2.01% and Nifty Core Housing -1.83% worse still (Oquilia). MarketCue and Upstox both print -1.1%. This is the block that needs the most debt per rupee of revenue, and it was the second-worst of the large indices."
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -1.37,
      note: "Down 1.37%, the worst of the 20 main sector indices. MarketCue and Upstox both print -1.4%. Crompton Greaves Consumer Electricals fell 9.00% on the week to Rs 192.00, finishing 0.23% above its 52-week closing low and 36.41% below its high (Oquilia). A durable is bought on credit, so the sector that lives on EMI falls first when the repo rises 50 basis points."
    },
    {
      name: "Nifty NBFC",
      changePct: -2.88,
      note: "Down 2.88%, and the second-worst of the 72 indices. The close is not carried in the weekly table used here, so only the percentage is published rather than a level I could not verify. IIFL Finance -9.59% and Five-Star Business Finance -11.5% (Trendlyne, to the 3 December close) sit in it: a non-bank lender funds itself at the market rate and lends at a fixed one, which is exactly the spread a 50 basis-point hike compresses."
    },
    {
      name: "Nifty Cement",
      changePct: -3.98,
      note: "Down 3.98% for the week — the sector the rate actually reaches, and the second-worst on the board. UltraTech Cement, the index's heavyweight, fell 5.6% on the week and 2.90% on Friday to Rs 11,869.00, the worst Nifty 50 stock of the week. It had already fallen 1.40% on Thursday with 11 of 12 constituents down in anticipation of exactly this decision, so the sector was sold twice for one event. Cement demand is volume-led and volume follows construction, which the MPC has just said will grow 7.5% next year, while cement capacity is debt-financed — the two halves of that sentence point in opposite directions."
    },
    {
      name: "Nifty Small Finance Banks & Microfinance Institutions",
      changePct: -4.55,
      note: "Down 4.55%, the worst of the 72 sectoral and thematic indices NSE publishes, and the mirror image of the private banks' +2.95%. The close is not carried in the weekly table used here, so only the percentage is published. These are the lenders whose entire book is unsecured or micro-loan credit priced at the short end, so a 50 basis-point rise in the policy rate is a direct hit on both their cost of funds and their borrowers' capacity to repay — and the market took it in one week rather than spreading it over the quarter."
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "week",
    gainers: [
      {
        name: "HEG Advanced Materials",
        changePct: 23.8,
        cap: "Smallcap",
        note: "Rs 353.80, up 23.80% on the week and down 1.63% on Friday — the biggest gain in the Nifty 500, made before the last session, because it closed lower on the day it finished first. Market cap Rs 11,668 crore at the close (Kotak Neo, INDmoney, researchandinvest and flashfinance all print that figure; Screener prints Rs 11,657 crore), which is the small-cap band under the Rs 25,000 crore line used on this board. The 52-week range is where the sources part: flashfinance and INDmoney print Rs 191.71 to Rs 753.90, Kotak Neo prints Rs 168.09 to Rs 384.80, so the range is indicative and the close is the verified number. The week's percentage is corroborated twice: Oquilia chains NSE's bhavcopy from the 27 November close to +23.80%, and The Economic Times' ACE Equities list puts it at +23.62% at the top of its seven double-digit weekly gainers. The one-month number is +47.01% (researchandinvest), so this is the second leg of a longer move rather than a single spike, and I found no company-specific disclosure in the sources reviewed that explains it — the price is the fact, the reason is not in the public record I could verify."
      },
      {
        name: "MTAR Technologies",
        changePct: 21.01,
        cap: "Smallcap",
        note: "Rs 7,019.00, up 21.01% for the week, and the cleanest data point on the board because every daily close is printed: Rs 5,800.50 on 27 November, Rs 5,873.00 on 30 November, Rs 7,047.50 on 1 December — a 19.99% session on 14.06 lakh shares against 1.32 lakh the day before — then Rs 7,037.50, Rs 7,026.00 and Rs 7,019.00. Almost the whole week came in that one session. Market cap Rs 21,590 crore (Screener, Business Today, Kotak Neo, Chola Securities), small-cap, 52-week range Rs 2,238.20 to Rs 8,714.00, so it closed 19.45% below its high and 213.6% above its low. Two sources for the week: Oquilia +21.01% from NSE's bhavcopy, and Trendlyne's Nifty 500 weekly gainers screen, which had it at +24.4% as of the 3 December close — a different cut-off, the same direction and the same order of magnitude."
      },
      {
        name: "International Gemological Institute",
        changePct: 16.41,
        cap: "Smallcap",
        note: "Rs 500.15, up 16.41% for the week and unchanged on Friday — it closed at its 52-week closing high, one of five Nifty 500 stocks that did (Oquilia). Market cap Rs 21,614 crore (Screener, ETMoney, Sharekhan, Alphave), small-cap by the Rs 25,000 crore line and by ETMoney's own label. The 52-week range is Rs 287.00 to Rs 503.40 and Friday's high of Rs 503.40 was the top of it. DSIJ attributes the buying to institutional purchases through block deals on 27 November. Two sources for the week: Oquilia +16.41% and ET's ACE list +16.24%; DSIJ prints +18.18% on a different baseline, which is the kind of spread you get when one table measures from the 27 November close and another from the last pre-move print."
      },
      {
        name: "Cyient",
        changePct: 15.14,
        cap: "Smallcap",
        note: "Rs 1,332.10, up 15.14% for the week and 0.89% on Friday, closing 0.75% below its 52-week high of Rs 1,353.20 — one of the five Nifty 500 stocks that ended the week at a 52-week closing high (Oquilia). Market cap Rs 14,808 crore on Screener and INDmoney; Tickertape and AskNivesh print Rs 13,888 crore, and the gap is a share-count difference rather than a price one. Small-cap. Two sources for the week: Oquilia +15.14% and ET's ACE list +15.05%. It is the fourth-biggest gainer and the second IT name in the top ten, which matters because Nifty IT itself rose only 0.51% — the move was the stock, not the sector, and the stock's one-month return of +15.7% (Trendlyne) says the same."
      },
      {
        name: "Force Motors",
        changePct: 13.71,
        cap: "Midcap",
        note: "Rs 22,945.00, up 13.71% for the week and 0.11% on Friday. Market cap Rs 30,174 crore (Chola Securities, BlinkX, Yahoo Finance), which puts it in the mid-cap band by the Rs 25,000 crore line — the label is the least certain thing on this card, the price is not. 52-week range Rs 16,184 to Rs 26,450. BlinkX's daily series puts the 27 November close at Rs 20,151 and the 4 December close at Rs 22,945, which is +13.87%; Oquilia's NSE-chained figure is +13.71% and ET's ACE list +13.64%. The three differ by 23 basis points because they chain slightly different prior closes — the close and the direction are not in dispute. It rose in a week when Nifty Auto fell 0.87%, so the move was the company's own and not the sector's."
      }
    ],
    losers: [
      {
        name: "Karur Vysya Bank",
        changePct: -11.75,
        cap: "Midcap",
        note: "Rs 327.50, down 11.75% for the week and 1.36% on Friday — the Nifty 500's worst stock, and the one figure on this board that three separate providers agree on to the basis point: Oquilia's NSE-chained table, CNBC-TV18's returns strip and Business Today's performance table all print -11.75%. The path was two large days: -5.28% on Monday and -5.87% on Thursday, from Rs 371.10 on 27 November. Market cap Rs 31,655 crore (CNBC-TV18, Business Standard, EquityPandit, NDTV Profit), mid-cap by size even though Business Today labels it small-cap. It had made a 52-week high of Rs 397.85 on 17 November, so the week gave back 16.8% from that high while the stock is still up 32.57% over a year. Nifty Bank rose 1.71% this week, which is why this is a stock story and not a sector one."
      },
      {
        name: "Jammu & Kashmir Bank",
        changePct: -10.64,
        cap: "Smallcap",
        note: "Rs 148.68, down 10.64% for the week and up 2.09% on Friday. Market cap Rs 16,372 crore (Screener, tapetide, NDTV Profit; Business Standard prints Rs 16,397 crore), small-cap, P/E 6.93 on trailing profit and book value Rs 159 — it closed below book. The 52-week range is Rs 97.35 to Rs 201.75. It is the second of three banks among the ten worst, with Karur Vysya and City Union, and the one-month number is the tell: +22.64% over a month against -10.64% over the week (Oquilia), so this is a give-back after a run rather than a new fall."
      },
      {
        name: "Adani Green Energy",
        changePct: -9.61,
        cap: "Largecap",
        note: "Rs 1,200.00, down 9.61% for the week and 2.00% on Friday — the only large-cap and the only Rs 1 lakh crore-plus company in the ten worst. Market cap Rs 1,97,661 crore at the close (tapetide, stockparser; Business Standard prints Rs 1,97,826 crore and Alphave Rs 1,97,640 crore). Two sources for the week's percentage: Oquilia's NSE table and m.Stock's weekly recap of Nifty 100 losers both print -9.61%, with delivery volumes 2.8 times the previous month's — the fall came on more delivery, not less. The 52-week range is Rs 765 to Rs 1,631.50, so it closed 25.2% below its high and 57% above its low, and it is down 13.54% over a month."
      },
      {
        name: "IIFL Finance",
        changePct: -9.59,
        cap: "Smallcap",
        note: "Rs 541.10, down 9.59% for the week and 1.61% on Friday. Market cap Rs 23,094 crore (Alphave; Screener and ETMoney print Rs 23,105 crore, Value Research Rs 23,097 crore), P/E 9.3 and price-to-book 1.50 — a lender at 1.5 times book after a 9.6% week. The 52-week range is Rs 409 to Rs 705. Oquilia's NSE-chained -9.59% is corroborated in order and magnitude by Trendlyne's Nifty 500 weekly losers screen, which had it at -9.9% as of the 3 December close. It sits in the block the rate hit: Nifty NBFC fell 2.88% and Nifty Small Finance Banks 4.55% this week, and this stock did three times as badly as its own sector."
      },
      {
        name: "Jupiter Wagons",
        changePct: -9.58,
        cap: "Smallcap",
        note: "Rs 203.29, down 9.58% for the week and 0.23% on Friday. Market cap Rs 8,688 crore (Business Standard, Kotak Neo, flashfinance, Screener), small-cap, P/E 53.6 on trailing profit and 43.3% below its 52-week high of Rs 358.25 — the deepest drawdown of the ten. The 52-week low is Rs 169.08, set on 26 October, so it is 20.2% above it. Oquilia's -9.58% is confirmed in magnitude by Trendlyne's weekly screen at -8.4% to the 3 December close, and the one-month number is still positive at +3.17% (Oquilia): a month's gain undone in five sessions, in a capital-goods index that rose 2.41% over the same five."
      }
    ],
    source: "Week percentages and closing prices: Oquilia's Nifty 500 top gainers and top losers tables, built from NSE's equity bhavcopy and chained from the 27 November 2026 close to the 4 December 2026 close, with moves adjusted for splits and bonuses. Corroboration, stock by stock: The Economic Times' weekly winners slideshow (ACE Equities data) for the order and magnitude of the five gainers; Trendlyne's Nifty 500 weekly gainers and losers screens, which are cut off at the 3 December close and so agree on order and direction rather than to the basis point; CNBC-TV18, Business Today and EquityPandit for Karur Vysya's -11.75% and its two big down days; m.Stock's weekly Nifty 100 recap for Adani Green's -9.61%. Market caps: Screener.in, Kotak Neo, Business Standard, NDTV Profit, INDmoney, Chola Securities, Alphave and Value Research, each read at the 4 December close. The universe is the full Nifty 500 — Nifty 50 plus Nifty Next 50 plus Nifty Midcap 150 plus Nifty Smallcap 250 — not the Nifty 50 or the Midcap 100 and Smallcap 100, which is why names such as HEG Advanced Materials, MTAR Technologies and Jupiter Wagons appear. The size band is read off the market capitalisation printed alongside each row rather than off index membership — Midcap is Rs 25,000 crore and above, Smallcap below it — because NSE's index grouping is reviewed twice a year and a membership label would be staler than the number it describes. Breadth context for the week: 1,305 NSE main-board stocks rose and 1,331 fell, the Nifty 500 split 252 up to 246 down, the median Nifty 500 stock gained 0.1%, and 70 stocks made a new 52-week closing high against 11 new lows."
  },

  watch: [
    {
      title: "Monday 7 December is the first session after a 50 basis-point hike nobody polled for, and Nifty Bank has to hold 64,118.75",
      detail: "The MPC raised the repo 50 basis points to 6% against a 25 basis-point consensus, kept the calibrated tightening stance — which is the committee saying this may not be the last one — and raised the FY27 GDP forecast to 7.5% from 7.1%. Nifty Bank closed the week at 64,118.75, up 1.71%, with 1.33% of that coming on Friday after the decision, and Nifty PSU Bank went from 0 of 12 constituents up on Thursday to 12 of 12 up on Friday. Two explanations fit and they point in opposite directions. Either the market decided the hike cycle is done because growth was upgraded in the same statement, in which case Thursday was the low; or the banks were short into the decision, the Friday move was covering, and the mark-to-market loss on the government-securities book still has to be worked out. The test is simple: a follow-through session with Nifty PSU Bank above 9,596.70 and the 10-year yield stable is the first; a give-back below Thursday's 9,413.80 is the second."
    },
    {
      title: "The Nifty closed 451.65 points below Monday's 26,150.55, and the 8 December expiry is priced for a 560-point band",
      detail: "Five sessions produced 91.70 points of net gain and 693 points of range, and one of those five did all the work: Monday's 2.12%, made in the closing auction when MSCI's November review took effect. Everything since has been distribution — three down days and a 0.20% bounce. The options market is not positioned for a breakout either way: MarketCue's read at the week's close puts the Nifty's 8 December straddle-implied range at 25,419 to 25,979, about plus or minus 1.09%, with PCR at 1.02, the most call open interest at 26,000 and the most put open interest at 25,500. India VIX fell about 9% on the week to roughly 15.06, which is the market saying the event is behind it. If it is wrong, the first sign is a close above 26,000 on falling VIX; if it is right, the index drifts inside that band until the expiry and the week's real information is in the sectors, not the level."
    },
    {
      title: "Cement fell 3.98% and small finance banks 4.55% in the week the repo went to 6% — the two ends of the same trade",
      detail: "These were the worst two of the 72 sectoral and thematic indices, and they are the same trade seen from both sides: the borrower's cost and the lender's spread. UltraTech Cement lost 5.6% on the week and 2.90% on Friday to Rs 11,869.00, the worst Nifty 50 stock of the week, after the sector had already fallen 1.40% on Thursday with 11 of 12 constituents down in anticipation. The MPC has simultaneously forecast 7.5% GDP growth for FY27, which is a volume forecast for cement, so the sector is being asked to hold a demand upgrade and a cost downgrade at once. The question for next week is which of the two the market believes: a cement index that stops falling while the banks hold is the demand answer, and one that keeps falling with the small finance banks is the cost answer."
    },
    {
      title: "Breadth said no all week: 1,331 NSE stocks fell against 1,305 that rose, and the median Nifty 500 stock gained 0.1%",
      detail: "The index rose 0.36% and the market did not: inside the Nifty 500, 252 stocks rose and 246 fell, the median move was +0.1%, and across all NSE main-board names the split was 1,305 up to 1,331 down. What held the index up was a narrow set — Defence +4.59%, Pharma +2.99%, Private Bank +2.95%, Healthcare +2.67% — and what fell was broad: cement, NBFCs, small finance banks, consumer durables, autos, metals. Foreign investors bought Rs 7,742 crore of cash equities over the week, of which Rs 6,305 crore landed on Monday alone (MarketCue's daily table; eqmint puts the week's FII total at a different Rs 6,645 crore, so treat the size as approximate and the direction as agreed). The question for the coming week is whether that flow keeps arriving now that Monday's MSCI-driven buying is done — a week of net selling with the index flat would confirm the rally was flows and not views."
    }
  ],

  reads: [
    {
      title: "Market weekly wrap: NIFTY50, SENSEX rebound as banking stocks rally, NIFTY Smallcap 100 outperforms; check top movers",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/market-weekly-wrap-nifty-50-sensex-rebound-as-banking-stocks-rally-nifty-smallcap-100-outperforms-check-top-movers/article-204526/"
    },
    {
      title: "Indices end week on positive note; Nifty closes above 25,650 mark",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/the-week-that-was-news/indices-end-week-on-positive-note;-nifty-closes-above-25-650-mark/1753379"
    },
    {
      title: "Pulse of the Street: Stocks shrug off RBI's sharp 50-bps hike, post weekly gains",
      source: "LiveMint",
      url: "https://www.livemint.com/market/pulse-of-the-street-dalal-street-shrugs-off-rbi-s-surprise-50-bps-hike-to-end-week-higher-11796387873960.html"
    },
    {
      title: "Sensex, Nifty gain during the week; Sensex rises 457.68 points",
      source: "Mid-Day",
      url: "https://www.mid-day.com/business/stock-market/article/market-weekly-wrap-up-sensex-nifty-gain-during-the-week-sensex-up-45768-points-23662769"
    },
    {
      title: "Weekly Roundup 5 December 2026: Banks Shrug Off RBI Hike",
      source: "MarketCalls",
      url: "https://www.marketcalls.in/futures-and-options/weekly-market-roundup-5-december-2026.html"
    }
  ],

  ratio: {
    name: "Effective Tax Rate",
    category: "Taxation / earnings quality",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 318 = PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Effective tax rate = tax expense ÷ profit before tax, both consolidated and both for the same year. It is the average rate the group actually bore on its profit, as against the statutory rate the law sets, and it is the one tax number that reconciles the income statement to the notes.",
    formulaNote: "Four decisions sit inside this one line. (1) Numerator: total tax expense, current plus deferred. Current tax is what is payable on this year's assessment; deferred tax is an accounting entry for timing differences, and leaving it out would show a rate the company is not paying. (2) Denominator: profit before tax after exceptional items, because that is the profit the tax line sits under. Infosys booked a Rs 1,289 crore exceptional charge in FY26 for the Labour Codes notified on 21 November 2025, which cut pre-tax profit by that amount while cutting tax by only Rs 318 crore — so the exceptional item pushes the rate up, not down. (3) Consolidated, not standalone: the group earns 97.1% of revenue as exports and pays tax in several jurisdictions, and its current tax of Rs 11,767 crore is split Rs 8,638 crore domestic and Rs 3,129 crore foreign. A standalone rate would tell you about the Indian entity and nothing about the group. (4) And the one that decides this year's number: tax expense includes a net reversal of Rs 877 crore of provisions made in earlier years, following orders under Sections 250 and 254 of the Income-tax Act for certain assessment years, against a net charge of Rs 132 crore last year. That single swing is most of the 2.56-point fall, and it will not repeat.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit before tax, FY26 — the denominator, after the Rs 1,289 crore Labour Codes exceptional item",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Profit before tax, FY25 — the prior-year denominator",
        value: "Rs 37,608 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      },
      {
        label: "Tax expense, FY26 — the numerator, current plus deferred",
        value: "Rs 10,521 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Tax expense, FY25 — the prior-year numerator",
        value: "Rs 10,858 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      },
      {
        label: "Current tax, FY26 — the part payable on this year's assessments",
        value: "Rs 11,767 crore",
        page: "p. 318 (PDF p. 288) — tax expense note to the Consolidated Statement of Profit and Loss"
      },
      {
        label: "Deferred tax, FY26 — a credit, so it is shown in brackets",
        value: "Rs (1,246) crore",
        page: "p. 318 (PDF p. 288) — tax expense note to the Consolidated Statement of Profit and Loss"
      },
      {
        label: "Current tax, FY25 — for the like-for-like split",
        value: "Rs 12,130 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same note"
      },
      {
        label: "Deferred tax, FY25 — a credit, so it is shown in brackets",
        value: "Rs (1,272) crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same note"
      },
      {
        label: "Profit before the exceptional item and tax, FY26 — for the version without the Labour Codes charge",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — the line immediately above the exceptional item on the same statement"
      },
      {
        label: "Exceptional item, FY26 — the Labour Codes charge that cuts pre-tax profit",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item line"
      },
      {
        label: "Revenue from operations, FY26 — for tax as a share of revenue, the company's own presentation",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — first line of the Consolidated Statement of Profit and Loss"
      }
    ],
    working: "Step 1 — Divide: 10,521 ÷ 39,995 = 26.31% (printed p. 318, PDF p. 288). Step 2 — The prior year on the same basis: 10,858 ÷ 37,608 = 28.87%. The rate fell 2.56 percentage points while pre-tax profit grew 6.3% and the tax charge fell 3.1%, which is the whole story in two numbers. Step 3 — Check the numerator adds up before trusting it: current tax Rs 11,767 crore less the deferred tax credit of Rs 1,246 crore = Rs 10,521 crore, which is exactly the tax expense line, so nothing has been double counted (printed p. 318, PDF p. 288). Step 4 — Strip the exceptional item to see whether the Labour Codes charge explains the fall: pre-tax profit before it was Rs 41,284 crore, and the charge brought its own tax relief of Rs 318 crore, so the tax without it would be 10,521 + 318 = Rs 10,839 crore; 10,839 ÷ 41,284 = 26.25%. The exceptional item accounts for 0.05 of a point, so it is not the explanation. Step 5 — Strip the prior-period reversal instead: the income-tax note reconciles the 25.17% statutory rate to the actual charge and shows a net reversal of Rs 877 crore in FY26 against a net provision of Rs 132 crore in FY25 — a swing of Rs 1,009 crore. Adding the reversal back, 10,521 + 877 = Rs 11,398 crore; 11,398 ÷ 39,995 = 28.50%. So about 2.2 of the 2.56-point fall is one non-repeating item, and the underlying rate is 28.5%, which is where the statutory rate of 25.17% plus overseas taxes of Rs 1,114 crore and non-deductible expenses of Rs 336 crore land you. Step 6 — The company's own presentation, as a check on the arithmetic: tax as a share of revenue is 10,521 ÷ 1,78,650 = 5.89%, and the report's own ratio sheet prints 5.9% (printed p. 318, PDF p. 288, for revenue and tax). Step 7 — The rate on the profit that belongs to shareholders rather than to everyone: profit attributable to owners of Rs 29,440 crore over pre-tax profit of Rs 39,995 crore is not a tax rate and should not be read as one, which is why the numerator here is the tax line and not a difference between two profit lines.",
    result: "26.31% — Infosys bore Rs 26.31 of tax on every Rs 100 of profit before tax in FY26, down from 28.87% in FY25. Without the Rs 877 crore net reversal of earlier years' provisions the rate would have been 28.50%; on profit before the Labour Codes exceptional item it would have been 26.25%.",
    meaning: "The statutory Indian corporate rate is 25.17%, so an effective rate of 26.31% is 1.14 points above the law's rate and that gap is the group's overseas profits and its non-deductible costs. That is a healthy shape for a tax line: a company whose effective rate sits well below the statutory one is usually living on exemptions or reversals, and neither lasts. The number to carry forward is 28.50%, not 26.31%, because FY26's charge was flattered by a one-off reversal of Rs 877 crore from earlier assessments. Read that way, the year's 10.2% growth in profit after tax (Rs 29,474 crore against Rs 26,750 crore) is really 6.3% growth in pre-tax profit (Rs 39,995 crore against Rs 37,608 crore) plus a lower tax charge — and a lower tax charge is not something a buyer of the shares can count on again. The cash version of the same question is in the cash flow statement, where income taxes paid were Rs 8,648 crore against a charge of Rs 10,521 crore: the difference is timing and the reversal, and it is why the operating cash flow fell even as profit rose. For a stock at Rs 1,171 on 4 December 2026, 15.0 times earnings and 5.1 times book, an effective rate that normalises near 28.5% means pre-tax profit has to grow about 3% next year just to hold net profit flat — which is the arithmetic behind the cautious FY27 constant-currency guidance of 1% to 2% that Screener carries on its Infosys page.",
    crossCheck: "The company publishes this ratio itself, which makes the reconciliation short: the Additional Information document filed with the FY26 results prints 'Effective tax rate — Tax / PBT' at 26.31% for FY26, 28.9% for FY25 and 27.1% for FY24, on consolidated IFRS-INR statements, and those are the same numbers to the paisa. Axis Direct's Q4FY26 result update rounds the same series to 26%, 29% and 27%. The Q4 FY26 IFRS statement filed with the exchanges prints profit before income taxes of Rs 39,995 crore and income tax expense of Rs 10,521 crore, and 10,521 ÷ 39,995 is 26.31% independently of the annual report. Screener.in's Infosys page, read at the 4 December 2026 close of Rs 1,171, prints market capitalisation of Rs 4,75,381 crore, P/E 15.0, ROE 31.9% and book value of Rs 244, but it does not carry an effective tax rate line, so what can be reconciled against it is the profit the rate is applied to: its P/E of 15.0 on that market cap implies trailing profit of about Rs 31,700 crore, higher than FY26's Rs 29,474 crore because trailing twelve months now runs from the September 2026 quarter, and any rate computed on that profit would not be the FY26 rate. Trendlyne's IDBI Capital Q4FY26 review, published on 24 April 2026, carries the same FY26 profit and tax base. Where the providers differ it is on the trailing window, not on the rate: the FY26 statutory comparison of 25.17% is from the income-tax note, and every third-party figure checked lands within 0.1 of a point of the 26.31% computed here.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, profit before the exceptional item and tax of Rs 41,284 crore, the Rs 1,289 crore Labour Codes exceptional item, profit before tax of Rs 39,995 crore and Rs 37,608 crore, current tax of Rs 11,767 crore and Rs 12,130 crore, deferred tax of Rs (1,246) crore and Rs (1,272) crore, and tax expense of Rs 10,521 crore and Rs 10,858 crore; Note 2.12 (Income Taxes) in the notes to the consolidated financial statements for the 25.17% enacted Indian rate, overseas taxes of Rs 1,114 crore, non-deductible expenses of Rs 336 crore and the net reversal of Rs 877 crore against a net provision of Rs 132 crore the year before, and for the split of current tax into Rs 8,638 crore domestic and Rs 3,129 crore foreign; and the Consolidated Statement of Cash Flows for income taxes paid of Rs 8,648 crore. Corroboration: Infosys' Additional Information document for FY26 (ratio analysis, effective tax rate 26.31% / 28.9% / 27.1%), the Q4 FY26 IFRS consolidated financial statements filed with the exchanges (profit before income taxes Rs 39,995 crore, income tax expense Rs 10,521 crore), Axis Direct's Q4FY26 result update (effective tax rate 26% for FY26), and Screener.in's Infosys consolidated page read at the 4 December 2026 close."
  }

};
