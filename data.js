const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Monday, 7 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 7 December 2026 close (3:30 PM IST), the first session of the week; every day move is measured from the 4 December 2026 close, which is also the last close of the previous week, so on this edition the day change and the week change are the same number and they separate from Tuesday onwards. The five spark values are the closes of 1, 2, 3, 4 and 7 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25921.2,
      dayChange: 222.3,
      dayChangePct: 0.87,
      weekChangePct: 0.86, // measured from the 4 December close of 25,698.90 — the first session of the week
      spark: [25893.25, 25670.0, 25648.5, 25698.9, 25921.2], // the last five sessions: 1, 2, 3, 4 and 7 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,921.20, up 222.30 points or 0.87% from Friday's 25,698.90 — and the close was the day's high. It opened at 25,726.90, dipped to 25,677.00 in the morning, then climbed through the afternoon and finished at the top of the range, the second straight gain and the first session run under SEBI's revised closing auction, which is now 10 minutes from 3:30 PM instead of 20. Nifty IT did the work: 34,443.95, up 4.62% or 1,520.05 points, with all ten constituents up, which more than reverses the 2.24% the index lost on 2 December when the global AI trade turned. Pharma +1.66%, Consumer Durables +1.59%, Metal +1.48% and Healthcare +1.33% added to it; Realty -2.04% and Private Bank -0.12% were the only two of the 18 large sector indices in the red. Breadth was positive but not emphatic: 1,913 NSE stocks up, 1,722 down, 124 unchanged, and the median Nifty 500 stock gained 0.17% against the index's 0.70%. The Nifty 500 closed at 24,235.35, up 0.70%, and India VIX at 14.96, down 0.66%. Over the two sessions since the RBI's 50-basis-point hike the index has gained 1.06%. (NSE's index watch file for the 25,921.20 close, the 222.30 point change, the 0.87%, the 25,726.90 open, the 25,921.20 high, the 25,677.00 low, the 25,698.90 previous close, the Nifty 500 level, the India VIX level and every sector percentage; The Hindu BusinessLine, Business Standard, CNBC-TV18, Business Today, Capital Market, Upstox, News18, eqmint, researchandinvest and Trendlyne for the identical close, change and percentage; Capital Market for the 1,913/1,722/124 breadth; flashfinance for the median move of 0.17% across 496 priced constituents; LiveMint and univest for the 10-minute closing auction.)"
    },
    {
      name: "Nifty Next 50",
      close: 73716.5,
      dayChange: 282.9,
      dayChangePct: 0.39,
      weekChangePct: 0.39, // measured from the 4 December close of 73,433.60
      spark: [73801.1, 73433.0, 73410.85, 73433.6, 73716.5], // the last five sessions: 1, 2, 3, 4 and 7 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,716.50, up 282.90 points or 0.39% from 73,433.60 — less than half the benchmark's 0.87%, and the third session in four in which the second line has lagged. The reason is composition: this basket holds the large non-Nifty names in consumer, capital goods, cement and utilities and none of the IT services mid-caps that led the day, so the 4.62% in Nifty IT reached it only through the handful of names it shares. Nifty Cement -0.07% and Realty -2.04% sit largely in this band. Two sources print a slightly higher close: Groww, 5paisa and researchandinvest all show 73,719.55 and +285.95 at their 16:00 snapshots, against NSE's end-of-day 73,716.50 — so the direction and the 0.39% are agreed and the last three points are a snapshot difference, not a disagreement about the day. (NSE's index watch file for the 73,716.50 close, the 0.39%, the 73,520.55 open, the 73,716.50 high, the 73,195.55 low and the 73,433.60 previous close; Groww, 5paisa and researchandinvest for the 73,719.55 and +285.95 alternative; The Economic Times' index strip for 73,720 and 0.39%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22806.35,
      dayChange: 100.1,
      dayChangePct: 0.44,
      weekChangePct: 0.44, // measured from the 4 December close of 22,706.25
      spark: [22945.15, 22715.55, 22725.3, 22706.25, 22806.35], // the last five sessions: 1, 2, 3, 4 and 7 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,806.35, up 100.10 points or 0.44% from 22,706.25, having opened at 22,730.60, made a low of 22,678.85 and closed at its high — half the benchmark's gain, and the best day the mid-cap band has had since the AI-trade reversal of 2 December. The mid-cap IT services names were the ones that rebounded, because they were the ones that fell hardest: KPIT Technologies +7.14%, Tata Elxsi +6.85%, Coforge +6.13%, LTIMindtree +4.92% and Mphasis +4.73% were all inside the Nifty 500's top 20 gainers. Upstox, Groww and 5paisa print 22,811.05 and +104.80 from their 16:00 feeds; NSE's end-of-day file prints 22,806.35 and +0.44%, which is the figure used here and the one eqmint and Capital Market carry. (NSE's index watch file for the 22,806.35 close, the 0.44%, the 22,730.60 open, the 22,806.35 high, the 22,678.85 low and the 22,706.25 previous close; eqmint and Capital Market for the same 0.44%; Upstox, Groww and 5paisa for the 22,811.05 and +104.80 snapshot; flashfinance's Nifty 500 gainers table for the five mid-cap IT closes.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18131.5,
      dayChange: 125.75,
      dayChangePct: 0.7,
      weekChangePct: 0.7, // measured from the 4 December close of 18,005.75
      spark: [18098.95, 18015.3, 18051.1, 18005.75, 18131.5], // the last five sessions: 1, 2, 3, 4 and 7 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,131.50, up 125.75 points or 0.70% from 18,005.75, closing at its high after a 17,999.95 low — third of the five cards and 0.70% against the Nifty's 0.87%. The small-cap band beat the mid-cap band because the day's biggest single-stock moves were small-cap IT and pharma: Black Box +14.29%, Intellect Design Arena +12.17%, Cohance Lifesciences +6.69% and Sai Life Sciences +6.40% all sit in this universe, so the 0.70% is the weighted result of a wide dispersion rather than a broad advance. Nifty Smallcap 50 rose 1.41% and Nifty Smallcap 100 1.00%, which is the cleanest statement of the day's shape: the smaller the stock, the better it did. (NSE's index watch file for the 18,131.50 close, the 0.70%, the 18,029.55 open, the 18,133.20 high, the 17,999.95 low and the 18,005.75 previous close; News18 for the 0.70% and the Smallcap 50 and Smallcap 100 percentages; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "BSE SME Index",
      close: 113598.22,
      dayChange: -953.47,
      dayChangePct: -0.83,
      weekChangePct: -0.83, // measured from the 4 December close of 1,14,551.69
      spark: [113759.22, 114174.93, 114743.33, 114551.69, 113598.22], // the last five sessions: 1, 2, 3, 4 and 7 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,598.22, down 953.47 points or 0.83% from 1,14,551.69 — the only one of the five cards in the red, and the widest move of the five in either direction. It opened at 1,14,442.25, made 1,14,791.94 and fell to 1,13,483.42, so it spent the session inside a 1,308-point band and closed 115 points off the low. Breadth on the platform was 85 advances to 104 declines across 156 constituents. That is the opposite of the main board and it is the honest read of the day: the buying was in large, liquid IT and pharma, and this platform has no IT services weight to speak of, so the money that went into the Nifty 50 went past it. It is 7.9% below its 52-week high of 1,23,353.65 and 53.8% above its low of 73,866.86. One source prints a lower close — LiveMint shows 1,13,489.41 and -0.93% at 15:42:19, which is within 9 points of the day's low and looks like a snapshot taken at the bottom — so treat 1,13,598.22 and -0.83% as the closing print, with the caveat that BSE's own end-of-day file was not readable at the time of writing. (The Economic Times' BSE SME IPO page and Business Today's index page for the 1,13,598.22 close, the -953.47, the -0.83%, the 1,14,442.25 open, the 1,14,791.94 high, the 1,13,483.42 low and the 1,14,551.69 previous close; The Economic Times for the 85/104 breadth and the 156 constituents; bseindices.com for the 1 to 4 December series in the spark; LiveMint for the 1,13,489.41 and -0.93% alternative.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty closes at 25,921.20, up 0.87%, and the Sensex at 84,478.13, up 0.81%, as Nifty IT jumps 4.62% with all ten constituents up and carries the market to a second straight gain",
    summary: "The day began lower and ended on the high. The Nifty opened at 25,726.90, slipped to 25,677.00 — 22 points below Friday's close — and then spent the afternoon climbing to 25,921.20, its high, for a gain of 222.30 points or 0.87%; the Sensex did the same in bigger points, 681.19 or 0.81% to 84,478.13, having traded as low as 83,694.59. One sector did almost all of it. Nifty IT rose 4.62% to 34,443.95, its best session since the global AI trade turned on 2 December, and every one of its ten constituents closed higher: Coforge +6.13%, Tech Mahindra +5.38%, HCL Technologies +5.09%, LTIMindtree +4.92%, Mphasis +4.73%, TCS +4.66%, Infosys +4.32%, Persistent +3.91%. There was no company news behind it — the index is still 12% down over twelve months and 14.5% below its 52-week high — which is why the move reads as money coming back to the cheapest large block in the market rather than a re-rating. Pharma +1.66%, Consumer Durables +1.59%, Metal +1.48%, Healthcare +1.33% and PSU Bank +1.08% joined in; Realty -2.04% was the worst of the 18 large sector indices and the only one that fell meaningfully, with 2 of its 10 constituents up, which is the market still working out what a 6% repo does to developers. Breadth was positive and unspectacular — 1,913 NSE stocks up, 1,722 down, 124 unchanged, the median Nifty 500 stock +0.17% against the index's +0.70% — and the broader market lagged the benchmark all day: Nifty 500 24,235.35 (+0.70%), Midcap 150 22,806.35 (+0.44%), Smallcap 250 18,131.50 (+0.70%). The BSE SME index was the exception, down 0.83% to 1,13,598.22 with 85 advances to 104 declines. India VIX fell 0.66% to 14.96, the rupee recovered through the afternoon, and the session was the first run under SEBI's shortened closing auction, now 10 minutes from 3:30 PM. Two sessions into the week that began with a 50-basis-point repo hike to 6%, the Nifty is up 1.06% and the Sensex 1.33%. (NSE's index watch file for every level and percentage; The Hindu BusinessLine, Business Standard, CNBC-TV18, Business Today, Capital Market, Upstox, News18, eqmint, researchandinvest and Trendlyne for the benchmark closes and changes; Capital Market for the breadth counts; Angel One for the sector and constituent detail; LiveMint for the closing-auction change.)",
    stats: [
      "Nifty +0.87%",
      "Sensex +0.81%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
    },
    {
      date: "2026-12-07",
      label: "Mon 7 Dec",
      niftyClose: 25921.2,
      niftyChangePct: 0.87,
      sensexChangePct: 0.81,
      note: "A second straight gain, made in the afternoon and finished on the high. The Nifty rose 222.30 points or 0.87% to 25,921.20 — its high of the day — from a 25,726.90 open, having dipped to 25,677.00 in the morning; the Sensex rose 681.19 points or 0.81% to 84,478.13, between 83,694.59 and 84,505.04. Nifty IT was the whole story: 34,443.95, up 4.62% and 1,520.05 points, with all ten constituents higher and Coforge +6.13%, Tech Mahindra +5.38%, HCL Technologies +5.09%, LTIMindtree +4.92%, Mphasis +4.73%, TCS +4.66%, Infosys +4.32% and Persistent +3.91%. Pharma +1.66%, Consumer Durables +1.59%, Metal +1.48% and Healthcare +1.33% followed; Realty -2.04% with 2 of 10 up, and Private Bank -0.12% were the only two of the 18 large sector indices that fell. Breadth was positive but not emphatic: 1,913 NSE stocks up, 1,722 down, 124 unchanged. The broader market lagged the benchmark — Nifty 500 24,235.35, up 0.70%, Midcap 150 +0.44%, Smallcap 250 +0.70%, BSE SME -0.83% — and India VIX fell 0.66% to 14.96. The rupee recovered through the afternoon and the final hour carried the index from about 25,800 to the close. It was also the first session under SEBI's revised closing auction, cut from 20 minutes to 10 and run from 3:30 to 3:40 PM. Over the two sessions since the RBI's 50-basis-point hike the Nifty has gained 1.06% and the Sensex 1.33%. (NSE's index watch file for every index level, percentage, open, high, low and previous close above; The Hindu BusinessLine, Business Standard, CNBC-TV18, Business Today, Capital Market, Upstox, News18, eqmint and researchandinvest for the two benchmark closes and point changes; Angel One for the sector breadth counts and the IT constituent closes; Capital Market for the NSE breadth of 1,913/1,722/124; LiveMint and univest for the 10-minute closing auction; flashfinance for the Nifty 500 gainers table.)"
    }
  ],

  sectors: [
    {
      name: "Nifty IT",
      changePct: 4.62,
      note: "34,443.95, up 1,520.05 points or 4.62% — the best sector on the board by a distance, and all ten constituents closed higher. Coforge +6.13%, Tech Mahindra +5.38%, HCL Technologies +5.09%, LTIMindtree +4.92%, Mphasis +4.73%, TCS +4.66%, Infosys +4.32% and Persistent +3.91% were the leaders; Angel One's table puts the breadth at 10 up, 0 down, 0 unchanged. Nothing in the disclosures reviewed names a company event behind it. What the numbers do say is that this is a bounce in the cheapest large block rather than a re-rating: the index is still 12.08% down over twelve months and 14.5% below its 52-week high of 40,301.40, and it had fallen 2.24% on 2 December when the global AI trade reversed. (NSE's index watch file for the 34,443.95 close and the 4.62%; Capital Market's quick wrap and MarketOwl for the same pair; Angel One for the 10/0/0 breadth and the constituent closes; flashfinance's sector table for the one-year return.)"
    },
    {
      name: "Nifty MidSmall IT & Telecom",
      changePct: 3.39,
      note: "10,438.75, up 3.39%, with 15 constituents up, 4 down and 1 unchanged — the same trade as the large-cap IT index, one layer down the market-cap scale. It is the second-best index of the day and the reason the mid-cap and small-cap cards did better than their recent form: the IT services mid-caps that fell hardest on 2 December were the ones bought back hardest on 7 December, KPIT Technologies +7.14%, Tata Elxsi +6.85% and Coforge +6.13% among them. (Angel One's sectoral table for the 10,438.75 close, the 3.39% and the 15/4/1 breadth; NSE's index watch file and Capital Market for the same direction and magnitude; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty MidSmall Healthcare",
      changePct: 1.78,
      note: "57,851.70, up 1.78%, with 21 of 30 constituents higher — the small and mid pharma names that got the same bid as the large ones. It sat between the IT complex and large-cap pharma all session and finished third on the board, ahead of Nifty Pharma itself, which is unusual and says the buying was in the second line of the sector rather than the heavyweights. (Angel One's sectoral table for the 57,851.70 close, the 1.78% and the 21/9/0 breadth; NSE's index watch file and Capital Market for the direction.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 1.66,
      note: "30,337.15, up 1.66% — second of the 18 large sector indices and the second session in a row in which pharma led, after 1.67% on Friday. The close is above the 30,042.90 that NSE's file still shows in its 52-week-high column, so the index has set a new high and the column has not rolled yet; the level is 9.7% up over the month. Laurus Labs +6.17%, Sai Life Sciences +6.40%, Cohance Lifesciences +6.69%, Dr Reddy's +3.86% and Wockhardt +3.65% were the Nifty 500 names that carried it. (NSE's index watch file for the 30,337.15 close, the 1.66%, the 29,840.55 previous close and the 30,042.90 52-week-high print; Capital Market's quick wrap for the 1.66%; flashfinance's sector table for the one-month return; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: 1.59,
      note: "38,323.45, up 1.59%, closing at its high of the day after a 37,654.95 low. Dixon Technologies +5.41% to Rs 13,477.00 and Bosch +4.27% to Rs 56,300.00 were the two big names behind it, both in the Nifty 500's top 25 gainers. It is the fourth-best index on the board and the second consumer-facing index in the green after FMCG, which is the part of the day that had nothing to do with IT. (NSE's index watch file for the 38,323.45 close, the 1.59%, the 37,756.35 open, the 38,323.45 high, the 37,654.95 low and the 37,723.65 previous close; flashfinance's sector table for the same 1.59%; flashfinance's Nifty 500 gainers table for the two constituent closes.)"
    },
    {
      name: "Nifty Metal",
      changePct: 1.48,
      note: "11,975.55, up 1.48% and within 20 points of its high of the day. Vedanta +3.40% to Rs 246.00, JSW Steel +3.32% to Rs 1,346.90 and HEG Advanced Materials +3.25% led the Nifty 500 names in the sector. This is the third session in a row in which metal has risen even as it stays 5.5% down over the month, so it is a bounce inside a downtrend rather than a turn; the index is 14.0% below its 52-week high of 13,931.35. (NSE's index watch file for the 11,975.55 close, the 1.48%, the 11,800.65 open, the 11,975.55 high, the 11,768.70 low and the 11,801.20 previous close; flashfinance's sector table for the same 1.48% and the one-month return; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 1.33,
      note: "18,479.65, up 1.33% and closing on its high. With Pharma +1.66% and MidSmall Healthcare +1.78% above it, the whole healthcare family was in the green, which is the pattern of the last two sessions: defensives are being bought alongside the IT rebound rather than instead of it. Syngene +4.20%, Poly Medicure +3.73% and Global Health +3.10% were among the Nifty 500 gainers. (NSE's index watch file for the 18,479.65 close, the 1.33%, the 18,265.80 open, the 18,479.65 high and the 18,237.30 previous close; News18 for the 1.33%; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 1.08,
      note: "9,700.65, up 1.08%, with the index closing on its high of 9,700.65 after a 9,571.05 low. This is the third straight session of gains for the state lenders — 12 of 12 constituents up on Friday, and a further 1.08% today — which answers the question Thursday's 1.76% fall with 0 of 12 up had raised: the market has decided the 6% repo is not a mark-to-market problem for government-securities books, at least not yet. Bank of India +3.97% and City Union Bank +3.06% were the Nifty 500 leaders in the space. (NSE's index watch file for the 9,700.65 close, the 1.08%, the 9,601.70 open, the 9,700.65 high, the 9,571.05 low and the 9,596.70 previous close; flashfinance's sector table for the same move; flashfinance's Nifty 500 gainers table for the two constituent closes.)"
    },
    {
      name: "Nifty Chemicals",
      changePct: 0.86,
      note: "Up 0.86% — only the percentage is published here, because the level was not readable in the NSE extract available at the time of writing and a level is not something to guess. flashfinance's sector table is the single source, and it is a source that matched NSE exactly on every one of the twelve indices where both could be compared today, which is why the percentage is carried rather than dropped. PCBL Chemical +5.49%, Himadri Speciality +4.50% and Gujarat Fluorochemicals +3.66% were the Nifty 500 names behind it. (flashfinance's sector table for the 0.86% and the breadth; flashfinance's Nifty 500 gainers table for the three constituent closes; NSE's index watch file for the indices used to validate that source.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.84,
      note: "49,622.25, up 0.84%, closing at its high of the day after a 49,123.00 low. Avanti Feeds +3.79% and Cupid +3.19% led the Nifty 500 names in the sector, and the index has now risen in four of the last five sessions. It is still 11.3% down over twelve months, the worst one-year reading of any of the 16 sectors flashfinance tracks, so today's 0.84% is a stabilisation rather than a recovery. (NSE's index watch file for the 49,622.25 close, the 0.84%, the 49,269.60 open, the 49,622.25 high, the 49,123.00 low and the 49,210.10 previous close; flashfinance's sector table for the same 0.84% and the one-year return; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty Auto",
      changePct: 0.59,
      note: "28,119.35, up 0.59% — a positive close that hides the day's worst Nifty 500 stock. Ola Electric fell 5.28% to Rs 32.31, the biggest fall in the index, and Kirloskar Oil Engines lost 3.64%; Bosch +4.27% and Olectra Greentech +4.14% pulled the index the other way. The sector is 0.10% down over three months, which is the flat line it has been on since the November sales data disappointed. (NSE's index watch file for the 28,119.35 close, the 0.59%, the 27,914.05 open, the 28,206.70 high, the 27,833.70 low and the 27,954.10 previous close; flashfinance's sector table for the same 0.59% and the three-month return; flashfinance's Nifty 500 gainers and losers tables for the constituent closes.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: 0.55,
      note: "Up 0.55%, and like Chemicals only the percentage is published here because the level was not in the NSE extract we could read. flashfinance is the single source. The index rose while its largest constituents fell, which is the interesting part: Lodha -3.52%, Prestige Estates -3.16%, Nuvoco Vistas -3.41%, India Cements -2.86%, JSW Infrastructure -2.10% and Tejas Networks -3.57% were all among the Nifty 500's worst, so the gain came from the smaller and mid-sized names inside the 295 stocks the sector tracks. (flashfinance's sector table for the 0.55% and the 120/161 breadth; flashfinance's Nifty 500 losers table for the constituent closes.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: 0.43,
      note: "11,363.70, up 0.43%, closing at its high. The sector's two big falls were both refining and gas names rather than upstream: Chennai Petroleum -2.96% and Petronet LNG -2.35%, with Swan Corp +5.42% the sector's best. Brent's recent rise is a cost line for the downstream names and a revenue line for the upstream ones, and today the upstream side won. (NSE's index watch file for the 11,363.70 close, the 0.43%, the 11,326.85 open, the 11,378.25 high, the 11,231.90 low and the 11,315.05 previous close; flashfinance's sector table for the same 0.43%; flashfinance's Nifty 500 gainers and losers tables for the constituent closes.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 0.25,
      note: "28,805.40, up 0.25%, with 86 of the 227 stocks the sector tracks up against 137 down — an index gain on negative breadth, which is the signature of a day carried by two or three heavyweights. Bajaj Finance +2.45% and HDFC Bank +0.80% did that work; Kotak Mahindra Bank was among the Sensex laggards. Financial services were the largest single drag on the day relative to their weight, which is why the Sensex's 0.81% fell short of the Nifty's 0.87%. (NSE's index watch file for the 28,805.40 close, the 0.25%, the 28,773.25 open, the 28,811.60 high, the 28,470.20 low and the 28,733.40 previous close; flashfinance's sector table for the same 0.25% and the 86/137 breadth; The Hindu BusinessLine for the Sensex constituent moves.)"
    },
    {
      name: "Nifty Bank",
      changePct: 0.23,
      note: "64,265.60, up 146.85 points or 0.23%, between 63,698.35 and 64,277.00 — a full 567-point round trip that ended 11 points off the high. It is the weakest of the four financial indices on a day the benchmark rose 0.87%, and it is the reason to be careful with the headline: the banks, which did the work on Friday after the repo decision, gave most of it back intraday before recovering. flashfinance's breadth for the sector is 21 up and 20 down. (NSE's index watch file for the 64,265.60 close, the 0.23%, the 64,198.75 open, the 64,277.00 high, the 63,698.35 low and the 64,118.75 previous close; eqmint and researchandinvest for the same close and change; flashfinance's sector table for the 21/20 breadth.)"
    },
    {
      name: "Nifty Media",
      changePct: 0.0,
      note: "1,692.75, unchanged on the day — the only index on the board that closed exactly where it opened the session's comparison, from a 1,692.70 previous close and a 1,688.80 open, with a 1,706.25 high and a 1,685.70 low. Underneath the flat close, 27 of the 63 stocks the sector tracks were up and 32 down. It is the least informative number of the day and it is published for completeness. (NSE's index watch file for the 1,692.75 close, the 0.00%, the 1,688.80 open, the 1,706.25 high, the 1,685.70 low and the 1,692.70 previous close; flashfinance's sector table for the 27/32 breadth.)"
    },
    {
      name: "Nifty India Defence",
      changePct: -0.03,
      note: "Down 0.03% — flat, and the most telling flat line on the board. Defence was last week's best index at +4.59%, the one block with no cost-of-capital exposure to sell, and it gave back nothing today but took nothing either, with 9 of the 28 stocks the sector tracks up against 19 down. flashfinance's sector table is the single source for the percentage; the level was not in the NSE extract we could read. (flashfinance's sector table for the -0.03% and the 9/19 breadth; NSE's index watch file for the indices used to validate that source.)"
    },
    {
      name: "Nifty Cement",
      changePct: -0.07,
      note: "14,021.75, down 0.07% — a third of a point, but the third consecutive session of decline after -1.79% on Friday and -1.40% on Thursday. It traded between 13,937.75 and 14,059.90, so it spent the day near the flat line and never recovered the previous close. Cement is the sector most exposed to the 6% repo on both sides — it borrows to build capacity and it sells to developers who borrow — and last week's 3.98% weekly fall is the cleanest evidence in the market that the hike was priced as a demand event, not just a cost one. (NSE's index watch file for the 14,021.75 close, the -0.07%, the 14,039.25 open, the 14,059.90 high, the 13,937.75 low and the 14,031.65 previous close; flashfinance's sector table for the same -0.07%; Capital Market's weekly wrap for the 3.98% weekly fall.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.12,
      note: "31,809.10, down 0.12% — one of only two large sector indices in the red, and the one that decides the day's headline gap: the Sensex carries a heavier private-bank weight than the Nifty, which is why it gained 0.81% against the Nifty's 0.87% even though IT did the same work in both. Breadth was 6 up and 4 down on Angel One's count. Kotak Mahindra Bank was the Sensex's biggest laggard and IDFC First Bank fell 2.91% to Rs 83.98 in the Nifty 500. (NSE's index watch file for the 31,809.10 close, the -0.12%, the 31,868.95 open, the 31,897.00 high, the 31,529.30 low and the 31,846.10 previous close; Angel One for the 6/4 breadth; flashfinance's Nifty 500 losers table for the IDFC First Bank close.)"
    },
    {
      name: "Nifty REITs & Realty",
      changePct: -0.7,
      note: "1,932.25, down 0.70%, with 6 up, 8 down and 1 unchanged — the gentler version of the realty fall, because this index also carries the listed REITs, whose yields rise when the repo does and whose prices therefore hold better than the developers'. It is the fourth-worst index on the board and the second real-estate reading in the red. (NSE's index watch file for the 1,932.25 close, the -0.70%, the 1,941.45 open, the 1,942.10 high, the 1,922.45 low and the 1,945.95 previous close; Angel One for the 6/8/1 breadth.)"
    },
    {
      name: "Nifty Realty",
      changePct: -2.04,
      note: "935.40, down 19.45 points or 2.04% — the worst sector on the board and the only one down more than a percent, with just 2 of its 10 constituents higher. Lodha -3.52% to Rs 1,200.20, Prestige Estates -3.16% to Rs 1,752.80, Nuvoco Vistas -3.41% and India Cements -2.86% led the falls in the wider Nifty 500. The reported reason is the RBI's 50-basis-point hike to 6% on Friday being digested: developers are the most leveraged borrowers in the index and their buyers are the most rate-sensitive, so the sector is being repriced two days after the decision rather than on the day. The index is 6.8% below its 52-week high of 1,003.55. (NSE's index watch file for the 935.40 close, the -2.04%, the 950.30 open, the 950.65 high, the 928.40 low, the 954.85 previous close and the 1,003.55 52-week high; Capital Market's quick wrap and Angel One for the -2.04% and the 2/8 breadth; eqmint, citing India IPO and CNBC-TV18, for the link to the repo hike; flashfinance's Nifty 500 losers table for the constituent closes.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Black Box",
        changePct: 14.29,
        cap: "Smallcap",
        note: "Rs 1,040.00, up 14.29% — the biggest gain in the Nifty 500, on Rs 1,186 crore of traded value, and the second-largest traded value in the top five. Market cap Rs 13,950 crore, which is the small-cap band under the Rs 25,000 crore line used on this board. It is the company formerly listed as AGC Networks, and The Economic Times' Nifty 500 gainers table shows the same name change with the same move at its 12:28 IST snapshot, Rs 992.45 and +82.50. Nothing in the disclosures reviewed explains the size of the move; the price is the fact, the reason is not in the public record that could be verified."
      },
      {
        name: "Intellect Design Arena",
        changePct: 12.17,
        cap: "Smallcap",
        note: "Rs 595.00, up 12.17%, market cap Rs 7,965 crore — the smallest company in this list by value and the second-biggest gain. It is a banking-software products company, so it sits inside the IT bid that lifted Nifty IT 4.62% without being a member of that index, which is exactly why it outran every large IT name. Traded value Rs 1,165 crore. Strota prints the identical Rs 595.00 and +12.17%, and DSIJ names it first among the Nifty 500 gainers."
      },
      {
        name: "KPIT Technologies",
        changePct: 7.14,
        cap: "Smallcap",
        note: "Rs 547.90, up 7.14%, market cap Rs 14,397 crore, traded value Rs 542 crore — the engineering-research arm of the IT complex and the best of the mid-cap services names. This one carries the widest disagreement in the list: Strota prints Rs 546.90 and +6.94% for the same close, a 20-basis-point gap on a Rs 1 price difference, so treat the ranking as certain and the last decimal as approximate. (flashfinance's 16:00 table is the source used here.)"
      },
      {
        name: "Tata Elxsi",
        changePct: 6.85,
        cap: "Smallcap",
        note: "Rs 4,071.00, up 6.85%, market cap Rs 23,082 crore — just under the Rs 25,000 crore line, which is why it is banded small-cap rather than mid-cap. Traded value Rs 1,380 crore, the largest of the four IT names here. The same caveat as KPIT applies: Strota prints Rs 4,075.00 and +6.96%, a 10-basis-point difference, and ET's 12:28 IST snapshot had it at Rs 4,134.00 and +324.00 intraday, so the direction is agreed and the last tick is a snapshot question."
      },
      {
        name: "Cohance Lifesciences",
        changePct: 6.69,
        cap: "Smallcap",
        note: "Rs 550.10, up 6.69%, market cap Rs 17,668 crore — the only pharma name in the top five and the reason Nifty Pharma closed 1.66% higher with the small-cap end of the sector outperforming. Traded value Rs 258 crore, the thinnest of the five, which is worth knowing: a 6.69% move on a quarter of the turnover of Black Box is a thinner book. Both flashfinance and Strota print the identical Rs 550.10 and +6.69%."
      }
    ],
    losers: [
      {
        name: "Ola Electric Mobility",
        changePct: -5.28,
        cap: "Smallcap",
        note: "Rs 32.31, down 5.28% — the worst stock in the Nifty 500, on Rs 623 crore of traded value and a market cap of Rs 16,848 crore. It is the second consecutive session in which the stock has led the losers' list, and the fall takes it further below the Rs 33 mark it has been defending. Both flashfinance and Strota print the identical Rs 32.31 and -5.28%."
      },
      {
        name: "Brainbees Solutions (FirstCry)",
        changePct: -5.18,
        cap: "Smallcap",
        note: "Rs 163.70, down 5.18%, market cap Rs 8,300 crore — the smallest company in either list by value, and the second-worst fall. Traded value was only Rs 50 crore, so this is a thin book moving on little volume rather than an institutional exit. flashfinance and Strota agree to the paisa on Rs 163.70 and -5.18%; researchandinvest prints Rs 164.35 and -4.80% from a slightly earlier snapshot."
      },
      {
        name: "PTC Industries",
        changePct: -4.11,
        cap: "Midcap",
        note: "Rs 26,490.00, down 4.11% — the highest-priced stock on either list and, at Rs 36,900 crore of market cap, one of two mid-caps among the five losers. Rs 76 crore of traded value on a Rs 26,490 share means a very small number of shares changed hands: 4.11% here is a thinner move than 4.11% in a liquid large-cap. Both flashfinance and Strota print Rs 26,490.00 and -4.11%."
      },
      {
        name: "Triveni Turbine",
        changePct: -4.10,
        cap: "Smallcap",
        note: "Rs 459.95, down 4.10%, market cap Rs 14,843 crore, traded value Rs 37 crore — the thinnest of the five. It sits in the capital-goods complex that the day's rotation away from industrials and towards IT left behind, alongside Kirloskar Oil Engines -3.64% and Hitachi Energy India -3.13%. Both flashfinance and Strota print Rs 459.95 and -4.10%."
      },
      {
        name: "Urban Company",
        changePct: -4.09,
        cap: "Midcap",
        note: "Rs 189.35, down 4.09%, market cap Rs 25,369 crore — a mid-cap by 1.5%, since the band line is Rs 25,000 crore. Traded value Rs 103 crore. It is the second consumer-internet name in the list after FirstCry, and the two falling together is the pattern: the new-listing consumer platforms were sold while the old-economy consumer names, Dixon +5.41% and Bosch +4.27%, were bought. Both flashfinance and Strota print Rs 189.35 and -4.09%."
      }
    ],
    source: "flashfinance.news Nifty 500 top gainers (16:00 IST) and top losers (15:58 IST) tables for 7 December 2026, which also supply the traded value and market-cap columns used for the cap band; cross-read against Strota's Nifty 500 gainers and losers lists, researchandinvest's top movers table, DSIJ's Nifty 500 gainers list and The Economic Times' Nifty 500 gainers table. One name appears in flashfinance's losers table but not in Strota's and is therefore left out of the five: Sterlite Technologies, -5.00% at Rs 604.35, which would rank third. Where the two sources differ it is on KPIT Technologies (+7.14% against +6.94%) and Tata Elxsi (+6.85% against +6.96%), a 20-basis-point spread that does not change the ranking."
  },

  watch: [
    {
      title: "The 8 December expiry is the first settled under a 10-minute closing auction, and the Nifty closed exactly on its high",
      detail: "SEBI cut the closing auction session from 20 minutes to 10, running 3:30 to 3:40 PM, and 7 December was the first session under the new rules. The Nifty opened 28 points lower, fell to 25,677.00 and then rose 244 points into the close to finish at 25,921.20, its high of the day, with the rupee recovering at the same time. Two readings fit and they point the same way for now but not for long. Either the last hour was genuine demand for IT and pharma and the auction simply recorded it, or the shortened window concentrated the same buying into a narrower book and produced a close that overstates the day. The test is Tuesday: a session that holds above 25,900 without Nifty IT repeating 4.6% is the first reading; a gap-down open that gives back the last hour is the second. The 8 December weekly expiry settles through the same mechanism, so the closing print is now a traded number in a way it was not last week."
    },
    {
      title: "Nifty IT rose 4.62% with all ten constituents up, and it is still 12% down over twelve months — the follow-through matters more than the level",
      detail: "This was the index's best session since the global AI trade turned on 2 December, when it fell 2.24% with TCS -3.92%, HCL Tech -2.69% and Infosys -1.76%. Today's move reversed that and more, but it did so with no company news: the sector is 14.5% below its 52-week high of 40,301.40 and the one-year return is -12.08%. What is being tested over the next two sessions is whether this is a rotation into the cheapest large block — IT trades at a median P/E of 21.5 against pharma's 35.7 and defence's 64.8 — or short covering ahead of the US Federal Reserve's December decision, which HDFC Sky names as one of the uncertainties still in the price. A second up-day on lower volume is rotation; a give-back of half of today's 1,520 points is covering."
    },
    {
      title: "Realty fell 2.04% two sessions after the repo went to 6%, and it is the only sector that has not accepted the hike",
      detail: "The RBI raised the repo 50 basis points to 6% on Friday, and realty is the sector that has repriced after the event rather than around it: -2.04% today with 2 of 10 constituents up, after cement's -1.79% on Friday and small finance banks' -4.55% over the week. Lodha -3.52%, Prestige -3.16% and Nuvoco -3.41% are the names to watch, because they carry the most leverage on the developer side. The index is 6.8% below its 52-week high of 1,003.55 and has now fallen in two of the three sessions since the decision. The question for the rest of the week is whether the fall stays inside realty and cement — a cost-of-capital repricing that stops at the borrowers — or spreads to the banks that lent to them, which is the version that would matter for Nifty Bank at 64,265.60."
    },
    {
      title: "Breadth was 1,913 up to 1,722 down and the median Nifty 500 stock gained 0.17% against the index's 0.70% — the rally was thinner than the headline",
      detail: "Of the 496 priced Nifty 500 constituents, 271 rose, 224 fell and 1 was unchanged, and the median move was +0.17% — a quarter of the index's +0.70%. That gap is the day in one number: a handful of large IT names did the work and the typical stock did very little. The BSE SME index told the same story from the other end, down 0.83% with 85 advances to 104 declines. The flow question sits underneath it. Foreign investors bought a net Rs 12,733 crore of Indian equities in the first four sessions of December, according to DSIJ, after Rs 1.56 lakh crore in November, and Friday's provisional cash figure was a net sale of Rs 456.31 crore against domestic buying of Rs 743.19 crore; Monday's own FII and DII numbers had not been published when this was written. A week of net foreign selling with the index flat would say the December bid was the November index review finishing, not a new view."
    }
  ],

  reads: [
    {
      title: "Stock Market Highlights, Dec 7: Sensex rises 681 pts to close at 84,478, Nifty 50 jumps to 25,921; Tech Mahindra, HCL Tech top gainers",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-7-december-2026/article71783458.ece"
    },
    {
      title: "Stock Market Close: Sensex ends choppy trade 681 pts up on buying in IT stocks; Nifty at 25,921",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-7-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-today-126120700064_1.html"
    },
    {
      title: "Market wrap, Dec 7: NIFTY50, SENSEX end higher as IT stocks power gains; Tech Mahindra, HCL Tech, among top gainers",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/market-wrap-dec-7-nifty-50-sensex-end-higher-as-it-stocks-power-gains-tech-mahindra-hcl-tech-among-top-gainers/article-204601/"
    },
    {
      title: "CAS impact: Sensex, Nifty jump over 0.8% on 1st day of revised closing auction rules: Can markets turn positive in 2026?",
      source: "LiveMint",
      url: "https://www.livemint.com/market/stock-market-news/cas-impact-sensex-nifty-jump-over-0-8-on-1st-day-of-revised-closing-auction-rules-can-markets-turn-positive-in-2026-11796640127319.html"
    },
    {
      title: "Sensex jumps 681 points, Nifty reclaims 25,900 as IT stocks lead gains",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/post-session-news/sensex-jumps-681-points-nifty-reclaims-25-900-as-it-stocks-lead-gains/1753563"
    }
  ],

  ratio: {
    name: "Return on Equity",
    category: "Profitability / shareholder returns",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026 with the balance sheet as at that date. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 316 = PDF p. 286, printed p. 317 = PDF p. 287, printed p. 318 = PDF p. 288, printed p. 320 = PDF p. 290).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Return on equity = profit attributable to the owners of the Company ÷ average equity attributable to the owners of the Company, where the average is the opening balance plus the closing balance divided by two. It answers one question: for every Rs 100 the shareholders have left in the business, how many rupees of profit after tax did the business earn on it during the year.",
    formulaNote: "Five decisions sit inside this one division. (1) Numerator: profit attributable to the owners of the Company, Rs 29,440 crore — not the Rs 29,474 crore profit for the year, because the other Rs 34 crore belongs to non-controlling interests and the denominator is the owners' equity only. (2) Denominator: equity attributable to owners, Rs 92,852 crore at 31 March 2026 against Rs 95,818 crore a year earlier, averaged to Rs 94,335 crore, because the year's profit is earned across the year while the balance sheet is a single-day photograph and this year the two photographs are 2,966 crore apart. (3) Equity attributable to owners, not total equity of Rs 93,297 crore, for the same reason as (1): the numerator and the denominator must be the same claim. (4) Consolidated, not standalone: 97.1% of revenue is export revenue and the subsidiaries hold a material part of the equity, so a standalone return would describe the Indian legal entity and not the group. (5) And the one that decides whether the answer is 31.21% or 31.71%: average or closing equity. The textbook convention is the average; most data screens use the closing balance because it needs only one year of data. On a company that shrank its equity by 2,966 crore through a buyback and a dividend, that choice is worth half a percentage point, and both numbers are shown below so the reconciliation with the screens is exact rather than approximate.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit attributable to the owners of the Company, FY26 — the numerator",
        value: "Rs 29,440 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit attributable to equity holders of the Company"
      },
      {
        label: "Profit for the year, FY26 — including the non-controlling interests' share",
        value: "Rs 29,474 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, the line above the attribution"
      },
      {
        label: "Equity attributable to the owners of the Company, 31 March 2026 — the closing denominator",
        value: "Rs 92,852 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), equity share capital of Rs 2,024 crore plus other equity"
      },
      {
        label: "Equity attributable to the owners of the Company, 31 March 2025 — the opening denominator",
        value: "Rs 95,818 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same statement"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2026 — for the version that matches total profit",
        value: "Rs 93,297 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), total equity line"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2025",
        value: "Rs 96,203 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same line"
      },
      {
        label: "Total assets, 31 March 2026 — needed for the DuPont decomposition",
        value: "Rs 1,55,967 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, total assets"
      },
      {
        label: "Total assets, 31 March 2025 — the opening figure for the same",
        value: "Rs 1,48,903 crore",
        page: "p. 316 (PDF p. 286) — prior-year column of the same line"
      },
      {
        label: "Revenue from operations, FY26 — the first leg of the DuPont chain",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — first line of the Consolidated Statement of Profit and Loss"
      },
      {
        label: "Dividends paid, FY26 — the first of the two outflows that shrank the equity base",
        value: "Rs 18,653 crore",
        page: "p. 320 (PDF p. 290) — Consolidated Statement of Changes in Equity, retained earnings column"
      },
      {
        label: "Buyback of equity shares, FY26 — the second outflow, and the one that mechanically lifts the ratio",
        value: "Rs 16,346 crore",
        page: "p. 320 (PDF p. 290) — Consolidated Statement of Changes in Equity, retained earnings column"
      }
    ],
    working: "Step 1 — Average the equity: (92,852 + 95,818) ÷ 2 = Rs 94,335 crore (printed p. 317, PDF p. 287). Step 2 — Divide the profit that belongs to those shareholders by it: 29,440 ÷ 94,335 = 31.21% (profit, printed p. 318, PDF p. 288). Step 3 — The same sum on closing equity alone: 29,440 ÷ 92,852 = 31.71%, which is the number most screens print, and the 0.50-point gap between the two is entirely the buyback and the dividend shrinking the base. Step 4 — Make numerator and denominator the same claim by including the non-controlling interests: 29,474 ÷ ((93,297 + 96,203) ÷ 2 = 94,750) = 31.11%. Step 5 — Take it apart the way DuPont does, to see where the 31% comes from: net margin 29,474 ÷ 1,78,650 = 16.50% (printed p. 318); asset turnover 1,78,650 ÷ ((1,55,967 + 1,48,903) ÷ 2 = 1,52,435) = 1.17 times (printed p. 316); equity multiplier 1,52,435 ÷ 94,750 = 1.61 times. Multiply them back: 16.50% × 1.17 × 1.61 = 31.1%, which is step 4 to the first decimal, so the decomposition is exact and not a coincidence of rounding. Step 6 — Check that the equity base did what the arithmetic assumes: it fell from 95,818 to 92,852, a fall of 2,966 crore, in a year the company earned 29,440 crore, because it paid 18,653 crore of dividends and bought back 16,346 crore of shares (printed p. 320, PDF p. 290) — 35,026 crore out against 29,440 crore in, with the gap covered by the year's other comprehensive income.",
    result: "31.21% — Infosys earned Rs 31.21 of profit after tax for every Rs 100 of average shareholders' equity in FY26. On closing equity alone the number is 31.71%, which is the figure Screener, Trendlyne and Moneycontrol print; including non-controlling interests it is 31.11%.",
    meaning: "A return of 31% on book is not a leverage story, and the DuPont chain is the proof: the equity multiplier is 1.61 times, and even that is almost entirely lease liabilities of Rs 9,176 crore rather than borrowings, because Infosys carries no debt. The return comes from the other two legs — a 16.50% net margin and 1.17 turns of assets — which is what a services business with almost no fixed capital looks like when it works. Put against the cost of money it is a wide spread: a 31% return on equity against a cost of equity nearer 12% means the company creates about Rs 19 of value for every Rs 100 of book each year, and it is why the shares have historically carried a premium to book. Two cautions belong with the number. The first is that a buyback raises ROE without improving the business: 16,346 crore of shares were retired in FY26 and 18,653 crore of dividends were paid, so the denominator fell 3.1% while the numerator rose 10.2%, and about a third of the improvement is arithmetic rather than performance. The second is the price. At Rs 1,220 on 7 December, up 4.33% on the day, the shares trade at 15.7 times earnings and 4.8 times book (Screener, read at that close), so the market is paying 4.8 times the equity that produced the 31% — an earnings yield of 6.4% against a 10-year government bond near 6.5%. The 31% is real, and it is already in the price.",
    crossCheck: "Infosys publishes this ratio itself, which makes the reconciliation short and unusually exact. Its Additional Information document filed with the FY26 results prints return on equity of 31.6% for FY26, 29.0% for FY25 and 32.1% for FY24, defined there as PAT divided by average equity but computed in US dollars, which is why it lands 0.4 of a point below the 31.21% computed here in rupees — the difference is translation, not arithmetic. MarketDeck shows its working and gets 31.71% from exactly the two lines used above, 29,440 ÷ 92,852, which is the closing-equity convention. Moneycontrol prints 31.70% for March 2026 and 27.87% for March 2025, and that prior-year figure reconciles the convention: 26,713 ÷ 95,818 = 27.88%, so Moneycontrol is using closing equity too. Trendlyne shows ROE annual of 31.7% and Screener shows 31.9% at its 7 December close of Rs 1,220, alongside a book value of Rs 244, a P/E of 15.7 and an ROCE of 40.0%; the 0.7-point gap to 31.21% is the averaging convention plus, in Screener's case, a trailing-twelve-month profit that runs to the September 2026 quarter rather than to March 2026. Axis Direct's Q4FY26 result update prints ROE of 31% for FY26 against 29% and 32% for the two years before. The one genuine disagreement in the set is ROCE, where Screener says 40.0% and MarketDeck 44.91%; that is a different ratio with a different capital-employed definition and it is not reconciled here.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for total assets of Rs 1,55,967 crore and Rs 1,48,903 crore, and printed p. 317 (PDF p. 287) for equity share capital of Rs 2,024 crore, equity attributable to the owners of the Company of Rs 92,852 crore and Rs 95,818 crore, non-controlling interests of Rs 445 crore and Rs 385 crore, and total equity of Rs 93,297 crore and Rs 96,203 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, profit for the year of Rs 29,474 crore and profit attributable to the owners of the Company of Rs 29,440 crore; Consolidated Statement of Changes in Equity, printed p. 320 (PDF p. 290), for dividends of Rs 18,653 crore and the buyback of equity shares of Rs 16,346 crore. Corroboration: Infosys' Additional Information document for FY26 (return on equity 31.6% / 29.0% / 32.1%, US dollar terms), MarketDeck's FY26 ratio page (31.71%, with the 29,440 ÷ 92,852 trace shown), Moneycontrol's ratio table (31.70% for March 2026, 27.87% for March 2025), Trendlyne (ROE annual 31.7%), Screener.in's Infosys consolidated page read at the 7 December 2026 close of Rs 1,220 (ROE 31.9%, ROCE 40.0%, book value Rs 244, P/E 15.7) and Axis Direct's Q4FY26 result update (ROE 31% for FY26)."
  }

};
