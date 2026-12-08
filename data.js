const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Tuesday, 8 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 8 December 2026 close (3:30 PM IST), the second session of the week; every day move is measured from the 7 December 2026 close and every week change from the 4 December 2026 close, which is the last close of the previous week. The five spark values are the closes of 2, 3, 4, 7 and 8 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25935.35,
      dayChange: 14.15,
      dayChangePct: 0.05,
      weekChangePct: 0.92, // measured from the 4 December close of 25,698.90 — the last close of the previous week
      spark: [25670.0, 25648.5, 25698.9, 25921.2, 25935.35], // the last five sessions: 2, 3, 4, 7 and 8 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,935.35, up 14.15 points or 0.05% from 25,921.20 — a third straight gain, but only just, and the smallest of the three. The session was much stronger at lunchtime than at the close: the index opened at 25,885.15, dipped to 25,873.95, ran to 26,142.05 (0.85% above Monday's close) and then gave back almost all of it in the second half. The Sensex could not hold the flat line at all and closed 71.19 points or 0.08% lower at 84,406.94 after touching 85,230.97, because it carries the heavier private-bank and FMCG weights and both closed in the red. Nifty Consumer Durables +2.18%, Realty +2.03% and Chemicals +1.76% led; CPSE -1.13% and Media -0.98% were the worst of the 18 large sector indices. Breadth stayed positive: 1,882 NSE stocks up, 1,752 down, 114 unchanged at the 15:50 snapshot, with Capital Market's wider count at 2,255 up and 2,176 down. The Nifty 500 closed at 24,287.60, up 0.21%, the mid-cap and small-cap bands beat the benchmark, and India VIX fell 3.59% to 14.42, its lowest close of the month. (NSE's index watch file for the 25,935.35 close, the 14.15 point change, the 0.05%, the 25,885.15 open, the 26,142.05 high, the 25,873.95 low, the 25,921.20 previous close, the Nifty 500 level, the India VIX level and every sector percentage; Capital Market, India Today, Moneycontrol, The Hindu BusinessLine, Upstox, NDTV Profit, Trendlyne, Kotak Neo and Business Today for the identical closes, point changes and percentages; Capital Market and Upstox for the breadth counts.)"
    },
    {
      name: "Nifty Next 50",
      close: 73773.25,
      dayChange: 53.7,
      dayChangePct: 0.07,
      weekChangePct: 0.46, // measured from the 4 December close of 73,433.60
      spark: [73433.0, 73410.85, 73433.6, 73719.55, 73773.25], // the last five sessions: 2, 3, 4, 7 and 8 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,773.25, up 53.70 points or 0.07% from 73,719.55 — level with the benchmark and a fraction of the mid-cap band's 0.74%, which is the same composition story as yesterday. This basket holds the large non-Nifty names in capital goods, cement, utilities and consumer, and today's leaders were one layer below it: the engineering and electrical names in the mid-cap and small-cap bands, Polycab +4.64%, KEI Industries +4.80%, Godrej Properties +4.58% and Afcons +4.35%. It opened at 73,661.80, made 74,103.75 and a low of 73,556.95, so the day's range was 0.74% wide and it finished in the middle of it. One convention note: NSE's own file prints 0.06% while Groww, Upstox, The Economic Times and researchandinvest print 0.07% for the same 53.70 points, which is a rounding difference on 0.0728%; the previous edition carried 73,716.50 as the 7 December close from an intraday extract, and NSE's end-of-day snapshot puts that close at 73,719.55, which is the figure used here. (NSE's index watch file for the 73,773.25 close, the 73,661.80 open, the 74,103.75 high, the 73,556.95 low and the 73,719.55 previous close; Groww, Upstox and researchandinvest for the 53.70 points and the 0.07%; NSE's 7 December daily snapshot for the 73,719.55 prior close; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22980.35,
      dayChange: 169.3,
      dayChangePct: 0.74,
      weekChangePct: 1.21, // measured from the 4 December close of 22,706.25
      spark: [22715.55, 22725.3, 22706.25, 22811.05, 22980.35], // the last five sessions: 2, 3, 4, 7 and 8 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,980.35, up 169.30 points or 0.74% from 22,811.05 — fourteen times the benchmark's gain and the best of the five cards on a percentage basis. It opened at 22,842.95, made a low of 22,835.75 and a high of 23,016.90, and unlike the Nifty it kept its gains into the close. The reason is visible in the movers' list: Aditya Infotech +7.32%, Bharat Forge +6.80%, Star Health +4.04% and Polycab +4.64% are all mid-caps, and Himadri Speciality at a Rs 25,436 crore market cap sits just inside this band. Nifty Midcap 100 closed 0.83% higher at 62,913.05 and Nifty Midcap 50 0.90% at 18,189.05, so the smaller the mid-cap the better it did. flashfinance prints 22,977.90 and +0.73% from its 15:50 feed; NSE's end-of-day file, Groww, The Economic Times and researchandinvest all print 22,980.35 and 0.74%, which is the figure used here. (NSE's index watch file for the 22,980.35 close, the 0.73%, the 22,842.95 open, the 23,016.90 high, the 22,835.75 low and the 22,811.05 previous close; Groww, The Economic Times, researchandinvest and MarketPing for the same close and 0.74%; flashfinance for the 22,977.90 and +0.73% alternative; flashfinance's Nifty 500 gainers table for the constituent closes and market caps.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18167.9,
      dayChange: 33.4,
      dayChangePct: 0.18,
      weekChangePct: 0.9, // measured from the 4 December close of 18,005.75
      spark: [18015.3, 18051.1, 18005.75, 18134.5, 18167.9], // the last five sessions: 2, 3, 4, 7 and 8 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,167.90, up 33.40 points or 0.18% from 18,134.50 — fourth of the five cards, behind the benchmark and well behind the mid-caps, and the honest read of a day when the small-cap index's own big winners were a handful of names rather than the band. It opened at 18,157.80, never traded below 18,156.35 and made 18,244.85, so it spent the session in a 0.49% range. The dispersion inside it was wide: Data Patterns +9.61%, R R Kabel +7.72%, Force Motors +6.47% and Asahi India Glass +5.37% on one side, Anthem Biosciences -7.68%, Tata Elxsi -3.54% and Ola Electric -3.01% on the other. Nifty Smallcap 100 closed 0.16% higher at 19,950.20 and Smallcap 50 0.03% at 10,176.70, which is the reverse of yesterday's ordering and says the bid was in individual mid-sized names, not across the band. (NSE's index watch file for the 18,167.90 close, the 0.18%, the 18,157.80 open, the 18,244.85 high, the 18,156.35 low and the 18,134.50 previous close; Groww, The Economic Times, researchandinvest and MarketPing for the same close and percentage; flashfinance and researchandinvest for the Smallcap 100 and Smallcap 50 closes; flashfinance's Nifty 500 gainers and losers tables for the constituent closes.)"
    },
    {
      name: "BSE SME Index",
      close: 113748.28,
      dayChange: 150.07,
      dayChangePct: 0.13,
      weekChangePct: -0.7, // measured from the 4 December close of 1,14,551.69
      spark: [114174.93, 114743.33, 114551.69, 113598.22, 113748.28], // the last five sessions: 2, 3, 4, 7 and 8 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,748.28, up 150.07 points or 0.13% from 1,13,598.21 — the smallest gain of the five cards, and a recovery of a sixth of yesterday's 953-point fall. It opened at 1,13,498.72, made a low of 1,13,307.25 early and a high of 1,14,369.65, so it was 0.94% up at the best point of the day before settling 0.13% higher. This is the one card where the source is the exchange itself rather than an aggregator: BSE's index summary file for 8 December carries previous close 1,13,598.21, open 1,13,498.72, high 1,14,369.65, low 1,13,307.25 and close 1,13,748.28, and The Economic Times and LiveMint print the same close and a 0.13% change. LiveMint's 15:28 snapshot showed 1,13,587.38 and -0.01%, which is an intraday print taken before the close, not a disagreement. The index is 7.8% below its 52-week high of 1,23,353.65 and 54.0% above its low of 73,866.86. (BSE's INDEXSummary_08122026.csv for the close, open, high, low and previous close; The Economic Times' BSE SME IPO page and LiveMint's index page for the 1,13,748.28 close, the 150.06 point change and the 0.13%; BSE Indices and upstox for the 1 to 4 December series in the spark; LiveMint for the 1,13,587.38 and -0.01% intraday snapshot.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty ends at 25,935.35, up 0.05%, and the Sensex at 84,406.94, down 0.08%, as a 0.85% intraday rally is sold into the close while realty and consumer durables lead and the banks drag",
    summary: "The market spent the day going up and the afternoon giving it back. The Nifty opened at 25,885.15, dipped to 25,873.95 and then rallied to 26,142.05 — 0.85% above Monday's close — before profit booking took it back to 25,935.35 for a gain of 14.15 points or 0.05%, its third straight rise. The Sensex never held the flat line after lunch and closed 71.19 points or 0.08% lower at 84,406.94, having touched 85,230.97, which is the clearest statement of what happened: the private banks and FMCG names that carry more weight in the 30-share index were sold, and the Nifty's broader base absorbed it. The leadership was entirely domestic-facing. Nifty Consumer Durables rose 2.18% to 39,159.30, Realty 2.03% to 953.95 — its best session in a week, two sessions after the RBI took the repo to 6% — and Chemicals 1.76% to 29,942.75, with Auto +1.02%, IT +0.62% and Oil & Gas +0.33% behind them. On the losing side, Nifty CPSE fell 1.13%, Media 0.98%, PSU Bank 0.35%, Private Bank 0.24% and Bank 0.17% to 64,155.65, and Pharma and Healthcare slipped 0.11% and 0.08% after leading for two sessions. The broader market beat the benchmark all day: Nifty 500 24,287.60 (+0.21%), Midcap 150 22,980.35 (+0.74%), Smallcap 250 18,167.90 (+0.18%) and the BSE SME index 1,13,748.28 (+0.13%). Breadth was positive but thin at the margin — 1,882 NSE stocks up against 1,752 down, and the median Nifty 500 stock up 0.19% against the index's 0.21% — while India VIX fell 3.59% to 14.42, its calmest close this month, on a day Brent traded below $90 a barrel. Over the three sessions since the RBI's 50-basis-point hike the Nifty is up 0.92% and the Sensex 0.73%. (NSE's index watch file for every level and percentage above; Capital Market, India Today, Moneycontrol, The Hindu BusinessLine, The Times of India, Upstox, NDTV Profit, Trendlyne, Kotak Neo and Business Today for the two benchmark closes and point changes; flashfinance for the sector percentages, the breadth and the median move; researchandinvest and MarketPing for the sector levels.)",
    stats: [
      "Nifty +0.05%",
      "Sensex -0.08%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
    }
  ],

  sectors: [
    {
      name: "Nifty Consumer Durables",
      changePct: 2.18,
      note: "39,159.30, up 2.18% — the best sector on the board, and it closed within 190 points of its high of 39,349.80 after a 38,329.70 low. Titan +3.43% to Rs 4,828.70, Voltas +3.83%, Kalyan Jewellers +2.45% and Thangamayil Jewellery +3.34% carried it, with 10 constituents up and 4 down. This is the block that was hit hardest on policy day, -1.20% with 2 of 14 up on 4 December, so today's move is a give-back of that repricing rather than new information; the sector is still only 1.17% up over twelve months and 3.35% down over three months. (finduniya's and researchandinvest's sector tables for the 39,159.30 close and the 2.18%; flashfinance, HDFC Sky, MarketPing and screenercharts for the same 2.18% or 2.19%; flashfinance's breadth of 68/66 across the 136 tracked stocks; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty Realty",
      changePct: 2.03,
      note: "953.95, up 18.95 points or 2.03%, between 936.55 and 959.25 — the sharpest one-day reversal on the board. Two sessions ago this was the worst sector in the market, down 2.04% as the market worked out what a 6% repo means for developers; today it led, with 7 of its 10 constituents higher, DLF +2.2%, Phoenix Mills +3.3%, Prestige Estates +2.1% and Oberoi Realty +0.8%, while Lodha slipped 0.2%. Godrej Properties +4.58% and Brigade +3.77% in the wider Nifty 500 did the heavier lifting. The index is still 4.9% below its 52-week high of 1,003.55, so treat this as a bounce inside a two-week downtrend until it closes above 980. (researchandinvest and The Economic Times for the 953.95 close and the 2.03%; finduniya for 953.70 and 2.00% and the 936.55 to 959.25 range; MarketPing and screenercharts for the same 2.03%; HDFC Sky and flashfinance for the 2.00% and the sector breadth of 7 up to 9 down across 18 tracked stocks; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty Chemicals",
      changePct: 1.76,
      note: "29,942.75, up 1.76% — the third-best index and the one with the deepest single-stock moves behind it. Himadri Speciality Chemical +8.88% to Rs 614.10 was the second-biggest gain in the Nifty 500, SRF +3.81%, Navin Fluorine +3.27% and Aether Industries +5.01% followed. The index has now risen in three of the last four sessions and is 13.80% up over three months, which is the best three-month reading of any sector on the board — the chemical cycle, not the rate cycle, is what is being bought here. (finduniya's sector table for the 29,942.75 close and the 1.76%; flashfinance and HDFC Sky for the same 1.76%; flashfinance's sector page for the 13.80% three-month return; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty India Defence",
      changePct: 1.14,
      note: "Up 1.14% — only the percentage is published here, because the level was not in the exchange extract we could read and a level is not something to guess. Data Patterns +9.61% to Rs 4,812.00, the biggest gain in the Nifty 500 on Rs 2,457 crore of traded value, is the name that did it, with Bharat Forge +6.80% adding from the wider capital-goods complex. The interesting part is that this index fell only 0.03% yesterday while the market rallied 0.87%, so it has now outperformed on a down day and a flat day in the same week — the pattern of money rotating out of banks and into order-book stories. (flashfinance's sector table for the 1.14% and the breadth; HDFC Sky for defence among the sectors that ended higher; flashfinance's Nifty 500 gainers table for the Data Patterns and Bharat Forge closes.)"
    },
    {
      name: "Nifty Auto",
      changePct: 1.02,
      note: "28,404.80, up 1.02%, between 28,194.35 and 28,667.45 — a full session in the green after yesterday's 0.59%, and the best two-day run the sector has had since the November sales data. Force Motors +6.47% to Rs 24,190.00, Gabriel India +4.53%, Ather Energy +4.97% and Tenneco Clean Air +4.21% led the Nifty 500 names; the large-cap auto weights were quieter, which is why the index gained a point and not two. (researchandinvest and finduniya for the 28,404.80 close, the 1.02%, the 28,667.45 high, the 28,194.35 low and the 28,119.35 previous close; flashfinance, HDFC Sky, MarketPing and screenercharts for the same 1.02%; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty IT",
      changePct: 0.62,
      note: "34,655.90, up 0.62% — a sixth of yesterday's 4.62%, and the number that answers Monday's question. The index opened at 33,822.05, ran to 35,045.15 and closed 390 points off that high, so the follow-through came and then went. HCL Technologies +2.84% to Rs 1,555.00 and Infosys +2.63% to Rs 1,254.00 did the work; Tata Elxsi -3.54% to Rs 3,927.00 was the sector's worst Nifty 500 name, giving back part of its 6.85% on Monday. Two up-days in a row is a rotation by the test set yesterday; a 0.62% second day on a 0.85% intraday peak is closer to short covering that ran out of buyers. (researchandinvest and finduniya for the 34,655.90 close, the 0.62%, the 35,045.15 high, the 33,822.05 low and the 34,443.95 previous close; flashfinance, HDFC Sky, MarketPing and screenercharts for the same 0.62%; stockanalysis and flashfinance's Nifty 500 tables for the HCL Tech, Infosys and Tata Elxsi closes.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: 0.33,
      note: "11,401.25, up 0.33% — a third session of gains with Brent below $90 a barrel, which is the reverse of the usual relationship and worth naming: cheaper crude is a cost saving for the downstream refiners and a revenue loss for the upstream producers, and today the downstream side won. The index is 2.66% down over three months and only 4.44% up over twelve, so it is the least extended of the cyclical blocks. (finduniya for the 11,401.25 close, the 0.33% and the level; MarketPing for the same 0.33% and 11,401; India Today and Capital Market for Brent trading below $90.)"
    },
    {
      name: "Nifty Metal",
      changePct: 0.18,
      note: "11,999.20, up 0.18%, between 11,957.00 and 12,048.05 — a fourth straight gain, but the smallest, and the first in the run that did not come with broad participation: 7 of the index's 15 constituents rose and 8 fell. Jindal Steel +3.77%, Bharat Forge +6.80% and Vedanta Aluminium -3.11% were the big moves inside the wider Nifty 500. The index is still 4.92% down over the month and 9.11% down over three months, so this remains a bounce inside a downtrend. One source disagreement: finduniya prints 11,992.60 and +0.13% from its 15:40 snapshot against NSE's end-of-day 11,999.20 and +0.18%. (researchandinvest for the 11,999.20 close, the 0.18%, the 12,048.05 high, the 11,957.00 low and the 11,977.40 previous close; The Economic Times and MarketPing for the same 11,999 and 0.18%; finduniya for the 11,992.60 and +0.13% alternative and the 7/8 breadth; flashfinance's sector page for the one-month and three-month returns.)"
    },
    {
      name: "Nifty Energy",
      changePct: 0.11,
      note: "37,168.00, up 0.11%, between 36,973.20 and 37,173.60 — a 200-point range and a close on the high. Only 7% of the 33 stocks the sector tracks sit above their 200-day average, the lowest reading of any sector on the board, which is why a flat close here is better than it looks: the block is cheap and unloved and is not being sold. (researchandinvest for the 37,168.00 close, the 0.11%, the 37,173.60 high, the 36,973.20 low and the 37,127.95 previous close; finduniya and MarketPing for the same 0.11%; flashfinance's sector page for the 7% above the 200-day average.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.11,
      note: "49,675.60, up 0.11% after trading between 49,558.15 and 50,291.30 — a 733-point range and a close near the bottom of it. Breadth was negative, 6 up and 8 down on the index count and 67 up to 81 down across the 151 stocks flashfinance tracks, and Godrej Consumer Products -2.84% to Rs 898.70 was among the Nifty 500's worst. The sector is still the weakest one-year reading on the board at -10.74%. (researchandinvest for the 49,675.60 close, the 0.11%, the 50,291.30 high, the 49,558.15 low and the 49,623.45 previous close; finduniya and MarketPing for the same 0.11%; flashfinance's sector page for the 67/81 breadth and the -10.74% one-year return; flashfinance's Nifty 500 losers table for Godrej Consumer.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: -0.08,
      note: "18,464.05, down 0.08% — the first red close for the healthcare family after two sessions in which it led, and a small one. It traded as high as 18,594.95 and as low as 18,429.80, with 14 constituents up and 6 down, so the index fell while the majority of its stocks rose: Sun Pharmaceutical +0.3% and Apollo Hospitals flat did nothing, and Divi's Laboratories -1.3% and Torrent Pharmaceuticals -1.5% did the damage. (finduniya for the 18,464.05 close, the -0.08%, the 18,594.95 high, the 18,429.80 low and the 14/6 breadth; flashfinance for the -0.08% and its 23/22 count across 45 tracked stocks; screenercharts for the constituent closes.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.1,
      note: "28,775.40, down 0.10%, between 28,762.00 and 29,071.80 — the index that explains the gap between the two benchmarks. Financial services carry more weight in the Sensex than in the Nifty, so a small fall here is enough to take 71 points off the 30-share index while the 50-share index still closes 14 points up. Private banks fell 0.24% and PSU banks 0.35% inside it; Star Health +4.04% and Capri Global +3.52% were the Nifty 500 names that rose. (researchandinvest for the 28,775.40 close, the -0.10%, the 29,071.80 high, the 28,762.00 low and the 28,805.40 previous close; finduniya and MarketPing for the same -0.10%; flashfinance's Nifty 500 gainers table for the constituent closes.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -0.11,
      note: "30,304.95, down 0.11% after a 30,565.70 high and a 30,211.25 low — the first fall after two sessions of leadership, and a narrow one: 13 of the index's 20 constituents rose. Anthem Biosciences -7.68% to Rs 1,017.00, the worst stock in the Nifty 500, and Wockhardt -4.02% to Rs 2,401.60 were the drags, both of them small-cap names that had run hard; the large-cap pharma weights were flat to slightly higher. The sector is still 9.89% up over the month and 31.91% up over twelve, the best one-year reading on the board. (researchandinvest for the 30,304.95 close, the -0.11%, the 30,565.70 high, the 30,211.25 low and the 30,338.60 previous close; finduniya for 30,308.35 and -0.10% and the 13/7 breadth; flashfinance for the -0.10% and the 9.89% one-month and 31.91% one-year returns; flashfinance's Nifty 500 losers table for the Anthem and Wockhardt closes.)"
    },
    {
      name: "Nifty Bank",
      changePct: -0.17,
      note: "64,155.65, down 109.95 points or 0.17%, between 64,708.75 and 64,097.90 — a 611-point range and a close 58 points off the low. This is the sector that decided the day's headline: it was up 0.23% on Monday, gave all of that back and more today, and Axis Bank -1.82% and Kotak Mahindra Bank were the Sensex laggards that turned a positive Nifty into a negative Sensex. The index is still 7.7% up this year against the Nifty's -0.7%, which is the whole story of 2026 in one pair of numbers. (researchandinvest for the 64,155.65 close, the -0.17%, the 64,708.75 high, the 64,097.90 low and the 64,265.60 previous close; NDTV Profit, Business Today, screenercharts and flashfinance for the same close and -0.17%; India Today for the Axis Bank and Kotak constituent moves.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: -0.2,
      note: "9,457.30, down 0.20% — and the most misleading number on the board, because 149 of the 297 stocks the sector tracks rose against 133 that fell. The index fell because its largest members did: Adani Ports and Power Grid were among the Sensex laggards, and Adani Power -5.47% to Rs 186.94 in the wider Nifty 500 was the third-worst stock of the day. (researchandinvest for the 9,457.30 close, the -0.20% and the level; MarketPing for the same -0.20%; flashfinance's sector page for the 149/133 breadth across 297 stocks; flashfinance's Nifty 500 losers table for the Adani Power close.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.24,
      note: "31,731.20, down 0.24%, between 32,056.30 and 31,702.15 — the second-worst of the large financial indices and the sector that carried the day's profit booking. It rose 1.44% on policy day and has now given 0.12% and 0.24% back in the two sessions since, which is a slow bleed rather than a reversal. Axis Bank -1.82% and Kotak Mahindra Bank led the falls; Karur Vysya Bank -2.87% and J&K Bank -2.56% were the Nifty 500 names that fell hardest in the wider banking complex. (researchandinvest for the 31,731.20 close, the -0.24%, the 32,056.30 high, the 31,702.15 low and the 31,809.10 previous close; finduniya, MarketPing and flashfinance for the same -0.24%; India Today and flashfinance's Nifty 500 losers table for the constituent closes.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -0.35,
      note: "9,667.50, down 0.35% after a 9,887.50 high and a 9,653.15 low — the fourth-worst index of the day and a clean end to the three-session run that followed the repo hike. It had gained 1.94% on policy day and 1.08% on Monday; today it gave back a third of that. Nifty CPSE -1.13% and Nifty PSE -0.25% fell with it, so the whole state-owned complex was sold, which is a different trade from the private banks' drift. (researchandinvest for the 9,667.50 close, the -0.35%, the 9,887.50 high, the 9,653.15 low and the 9,701.05 previous close; finduniya for 9,667.90 and -0.34%; MarketPing and flashfinance for -0.35%; researchandinvest for the CPSE and PSE closes.)"
    },
    {
      name: "Nifty Media",
      changePct: -0.98,
      note: "1,679.05, down 0.98% — the second-worst index and the second session in a row at the bottom of the board, after -1.04% on Monday. Sun TV Network -3.52% to Rs 635.00 and Prime Focus +5.29% were the two big moves inside it, and the index closed 4 points off its low of 1,675.85. One source prints -1.04%: finduniya's 15:40 snapshot has 1,677.95, while researchandinvest's 16:08 end-of-day table, MarketPing and screenercharts all have 1,679.05 and -0.98%, which is the figure used here. (researchandinvest for the 1,679.05 close, the -0.98%, the 1,694.25 high, the 1,675.85 low and the 1,695.60 previous close; MarketPing and screenercharts for the same -0.98%; finduniya for 1,677.95 and -1.04%; flashfinance's Nifty 500 tables for the Sun TV and Prime Focus closes.)"
    },
    {
      name: "Nifty CPSE",
      changePct: -1.13,
      note: "6,260.80, down 1.13%, between 6,296.90 and 6,229.75 — the worst index on the board and the only one down more than a percent. It is the purest state-owned basket on the exchange, and its fall on a day the Nifty rose is the day's most under-reported move: the money that went into consumer durables, realty and chemicals came out of public-sector energy and defence-adjacent names. (researchandinvest for the 6,260.80 close, the -1.13%, the 6,296.90 high, the 6,229.75 low and the 6,332.40 previous close; flashfinance's sector table for the same -1.13% and its rank as the worst sector.)"
    }

  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Data Patterns (India)",
        changePct: 9.61,
        cap: "Smallcap",
        note: "Rs 4,812.00, up 9.61% — the biggest gain in the Nifty 500, on Rs 2,457 crore of traded value, the second-highest turnover in the top five. Market cap Rs 21,928 crore, which puts it in the small-cap band under the Rs 25,000 crore line used on this board. It is a defence-electronics company and the move is the reason Nifty India Defence closed 1.14% higher on a day the Nifty rose 0.05%; Business Today links the sector bid to an order win at Bharat Forge. flashfinance, Strota and researchandinvest all print the same Rs 4,812.00 and +9.61%; Alphave's 12:24 snapshot had it at Rs 4,867.30 and +10.87%, so it faded into the close."
      },
      {
        name: "Himadri Speciality Chemical",
        changePct: 8.88,
        cap: "Midcap",
        note: "Rs 614.10, up 8.88% on Rs 2,291 crore of traded value — the largest turnover of any gainer, and a Rs 25,436 crore market cap that puts it just inside the mid-cap band, a 1.7% margin over the line. It is the stock behind Nifty Chemicals' 1.76%, the third-best sector of the day, alongside SRF +3.81% and Navin Fluorine +3.27%. flashfinance, Strota and researchandinvest print identical figures; Alphave's intraday snapshot had Rs 624.60 and +10.74%, so the stock also gave back a fifth of its move in the afternoon."
      },
      {
        name: "R R Kabel",
        changePct: 7.72,
        cap: "Smallcap",
        note: "Rs 1,780.00, up 7.72%, market cap Rs 24,395 crore — under the Rs 25,000 crore line by 2.4%, so a small-cap by the band used here. Traded value was only Rs 282 crore, which is thin for a move of this size and worth knowing: the cables and wires complex was the day's quiet winner, with KEI Industries +4.80% and Polycab +4.64% behind it. flashfinance, Strota and upstox print Rs 1,780.00 and +7.72%; researchandinvest prints Rs 1,793.50 and +8.53%, a 0.8-point spread that does not change the ranking."
      },
      {
        name: "Aditya Infotech (CP PLUS)",
        changePct: 7.32,
        cap: "Midcap",
        note: "Rs 4,535.00, up 7.32%, market cap Rs 47,877 crore — a mid-cap, and the largest company in this list by value. Traded value Rs 186 crore, the thinnest of the five, so this is a move on a small book. It makes video surveillance and security hardware, which is why it sits with the engineering and capital-goods names that led rather than with IT services. flashfinance and Strota print Rs 4,535.00 and +7.32%; researchandinvest prints Rs 4,524.60 and +7.08%, a quarter of a point apart."
      },
      {
        name: "Bharat Forge",
        changePct: 6.8,
        cap: "Largecap",
        note: "Rs 1,967.20, up 6.80% on Rs 2,329 crore of traded value — the largest company in either list at a Rs 86,690 crore market cap and a Nifty 50 constituent, which makes this the day's only large-cap in the top five. Business Today attributes the defence and capital-goods bid to an order win involving the company, and it is the same trade that lifted Data Patterns. flashfinance and researchandinvest print Rs 1,967.20 and +6.80%; Strota has Rs 1,966.00 and +6.73%, Alphave Rs 1,989.80 and +8.02% intraday."
      }
    ],
    losers: [
      {
        name: "Anthem Biosciences",
        changePct: -7.68,
        cap: "Midcap",
        note: "Rs 1,017.00, down 7.68% — the worst stock in the Nifty 500, on Rs 1,033 crore of traded value and a Rs 49,142 crore market cap that makes it the largest company in either list. It is a contract research and manufacturing company, and the fall is the reason Nifty Pharma closed 0.11% lower after two sessions of leadership; Wockhardt -4.02% fell with it. flashfinance and Strota print Rs 1,017.00 and -7.68%; researchandinvest and LiveMint print Rs 1,018.10 and -7.58%, a tenth of a point apart."
      },
      {
        name: "PTC Industries",
        changePct: -6.37,
        cap: "Midcap",
        note: "Rs 24,915.00, down 6.37% — the highest-priced stock on either list, with a Rs 36,900 crore market cap and only Rs 216 crore of traded value, so a very small number of shares produced the move. It is an aerospace and defence castings company, and its fall on a day defence rose 1.14% is the dispersion inside that trade rather than a verdict on it. flashfinance and Strota print Rs 24,915.00 and -6.37%; researchandinvest prints Rs 24,815.00 and -6.75%."
      },
      {
        name: "Adani Power",
        changePct: -5.47,
        cap: "Largecap",
        note: "Rs 186.94, down 5.47% on Rs 21,445 crore of traded value — by far the largest turnover of any stock on this page and the heaviest single drag on the market, worth about 0.029 percentage points of the Nifty 500 on Alphave's attribution. Market cap Rs 3,60,431 crore, a Nifty 50 constituent. It is the reason Nifty CPSE fell 1.13% and Nifty Infrastructure 0.20% even though 149 of that sector's 297 stocks rose. flashfinance, researchandinvest and Strota print Rs 186.94 to Rs 186.60 and -5.47% to -5.64%."
      },
      {
        name: "Wockhardt",
        changePct: -4.02,
        cap: "Midcap",
        note: "Rs 2,401.60, down 4.02%, market cap Rs 33,000 crore, traded value Rs 521 crore — the second pharma name in the list, and the one that had risen 3.65% on Monday. The pair of falls is the whole of the sector's 0.11% decline: the small-cap pharma names that ran hardest over the past two sessions were sold while the large-cap weights held. flashfinance and Strota print Rs 2,401.60 and -4.02%; researchandinvest prints Rs 2,398.20 and -4.15%."
      },
      {
        name: "Great Eastern Shipping",
        changePct: -3.82,
        cap: "Smallcap",
        note: "Rs 1,656.90, down 3.82%, market cap Rs 21,164 crore — the only small-cap in the list and the smallest company in it by value. Traded value Rs 139 crore. It is a shipping and offshore operator, so it sits at the point where cheaper Brent cuts both ways: lower fuel costs help, and lower oil volumes and freight rates hurt, and today the market chose the second reading. flashfinance and Strota print Rs 1,656.90 and -3.82%; researchandinvest prints Rs 1,656.20 and -3.86%."
      }
    ],
    source: "flashfinance.news Nifty 500 top gainers and top losers tables (15:50 IST) and its sector page for 8 December 2026, which also supply the traded value and market-cap columns used for the cap band; cross-read against Strota's Nifty 500 gainers and losers lists, researchandinvest's top movers table (16:08 IST), LiveMint's Nifty 500 contributors, Alphave's intraday attribution, upstox's Smallcap 100 gainers list and The Economic Times' index strip. The five gainers are the top five on all three of flashfinance, Strota and researchandinvest, in the same order. The five losers agree on the names and the order; the differences are in the last decimals, from PTC Industries (+/- 0.38 of a point), Adani Power (0.17) and Wockhardt (0.13), none of which changes a rank. Anthem Biosciences is the day's worst stock on every source checked."
  },

  watch: [
    {
      title: "The US Federal Reserve decides on 9 December, and the market has already spent the week's good news ahead of it",
      detail: "The Fed's policy decision is due on Wednesday 9 December, and every report on today's session names it as the reason the afternoon's 207-point rally in the Nifty was sold. That is the mechanical part. The interesting part is what the market has already priced: India VIX at 14.42, down 3.59% today and down from 15.88 at the start of the month, is the calmest close since late November, and the Nifty is 0.92% up over the three sessions since the RBI's own 50-basis-point hike. A hawkish Fed would test the two trades that did the work this week — the IT rebound, which needs US demand and a softer dollar, and the mid-cap and small-cap rotation, which needs global risk appetite. A dovish one would let Nifty IT take a third run at the 35,045 intraday high it failed to hold today. Watch Nifty Bank at 64,155.65 into the event: it is the index with the most to lose from higher US yields, and it has now fallen in two of the three sessions since the repo went to 6%."
    },
    {
      title: "The first expiry settled under the 10-minute closing auction is done, and the close was sold rather than bought",
      detail: "Monday was the first session under SEBI's shortened closing auction, cut from 20 minutes to 10 and run from 3:30 to 3:40 PM, and the Nifty closed on its high that day. Today was the first weekly expiry settled through the same mechanism, and the result was the opposite: the index peaked at 26,142.05 in the afternoon and finished 207 points below it, while the Sensex touched 85,230.97 and closed 824 points lower. Two readings are available and they matter for every Friday from here. Either the closing auction is now a genuine price-discovery window in which sellers can meet buyers without moving the tape, or the shortened window is too thin to absorb expiry-day flow and the last print is a liquidity number rather than a value. The test is next Thursday's expiry: if the close again diverges from the afternoon high by more than half a percent, the second reading is the right one and the 3:30 PM print on this page carries a caveat it did not carry last month."
    },
    {
      title: "Realty rose 2.03% two sessions after falling 2.04% on the repo hike — the bounce is real, the trend is not yet",
      detail: "This is the cleanest reversal on the board. On Monday realty was the worst sector, down 2.04% with 2 of its 10 constituents up, as the market worked out what a 6% repo means for the most leveraged borrowers in the index. Today it was the second-best, up 2.03% with 7 of 10 up, and DLF +2.2%, Phoenix Mills +3.3% and Prestige Estates +2.1% led. Nothing in the disclosures reviewed explains the turn, which is why the level matters more than the percentage: the index closed at 953.95 and is still 4.9% below its 52-week high of 1,003.55. A close above 980 would say the hike has been absorbed; a fall back below 940 tomorrow would say today was a bounce in an oversold sector. Cement, which fell 1.79% on policy day and 1.40% the day before, has not joined the bounce yet, and the two usually move together."
    },
    {
      title: "The Nifty 500's median stock rose 0.19% against the index's 0.21% — the broadest day of the week, and it came from the mid-caps",
      detail: "Unlike Monday, when the median Nifty 500 stock gained 0.17% against an index that rose 0.70%, today the median and the index moved together: 280 of the 497 priced constituents rose, 215 fell, and the middle stock matched the index. That is what a rotation looks like rather than a squeeze. The shape of it is clear in the cards: Midcap 150 +0.74% and Smallcap 250 +0.18% against the Nifty's 0.05%, while Nifty CPSE -1.13% and Nifty PSU Bank -0.35% gave up the ground they took after the repo decision. The flow question sits underneath. Foreign investors bought a net Rs 684 crore of Indian equities in the cash market on Monday and domestic institutions Rs 3,345 crore, according to flashfinance, and Monday's numbers were the last published when this was written; a week of net foreign buying into mid-caps with the benchmark flat would confirm the rotation, while a week of selling would say today's breadth was domestic money repositioning inside a range."
    }
  ],

  reads: [
    {
      title: "Stock Market Today Live, December 8: Sensex drops 71 pts on profit taking in banking, pharma shares ahead of US Fed decision",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-8-december-2026/article71787635.ece"
    },
    {
      title: "Closing Bell: Markets end flat after profit booking; realty shines, media stocks drag",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/stock-market-live-updates-nifty50-share-price-sensex-share-price-crude-fii-gift-nifty-rupee-latest-updates-08-12-2026-alpha-liveblog-14098313.html"
    },
    {
      title: "Market wrap, Dec 8: NIFTY50 ends in green and SENSEX in red as profit booking emerges at higher levels",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/trading/market-wrap-nifty-50-ends-in-green-and-sensex-in-red-as-profit-booking-emerges-at-higher-levels/article-204674/"
    },
    {
      title: "Sensex, Nifty close mixed as realty and auto stocks gain ahead of Fed decision",
      source: "India Today",
      url: "https://www.indiatoday.in/business/market/story/sensex-nifty-close-mixed-realty-auto-stocks-gain-ahead-of-fed-decision-3056819-2026-12-08"
    },
    {
      title: "Sensex ends lower, Nifty closes above 25,900 as investors await Fed policy decision",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/live-news/sensex-ends-lower-nifty-closes-above-25-900-as-investors-await-fed-policy-decision/1753776"
    }
  ],

  ratio: {
    name: "Return on Assets",
    category: "Profitability / asset efficiency",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026 with the balance sheet as at that date. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 316 = PDF p. 286, printed p. 317 = PDF p. 287, printed p. 318 = PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Return on assets = profit for the year ÷ average total assets, where the average is the opening balance sheet's total assets plus the closing balance sheet's total assets, divided by two. It answers a question the return on equity cannot: forget how the business was financed and ask what every rupee of the asset base — the receivables, the cash, the computers, the leases — actually earned during the year.",
    formulaNote: "Three decisions sit inside this one division, and each one moves the answer. (1) The numerator. We use profit for the year, Rs 29,474 crore, which includes the Rs 34 crore belonging to non-controlling interests, because total assets include the subsidiaries those interests part-own. Use only the Rs 29,440 crore attributable to the owners and the answer drops 0.03 of a point to 19.31% — small here, but the reason most screens and this page disagree. (2) The denominator. Average total assets of Rs 1,52,435 crore, not the closing Rs 1,55,967 crore, because the profit was earned across the year while the balance sheet is a photograph taken on 31 March. On closing assets alone the answer is 18.90%. (3) Consolidated, not standalone: 97.1% of revenue is export revenue and the subsidiaries hold a material share of the assets, so a standalone return would describe the Indian legal entity, not the group. The one thing that does not change the answer much is Infosys' capital structure — with no borrowings to speak of, the gap between return on assets and return on equity is almost entirely the equity multiplier of 1.61 times, and that multiplier is lease liabilities rather than debt.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit for the year, FY26 — the numerator",
        value: "Rs 29,474 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit for the year"
      },
      {
        label: "Profit attributable to the owners of the Company, FY26 — the narrower numerator, used for the reconciliation",
        value: "Rs 29,440 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, the line below profit for the year"
      },
      {
        label: "Total assets, 31 March 2026 — the closing denominator",
        value: "Rs 1,55,967 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, total assets"
      },
      {
        label: "Total assets, 31 March 2025 — the opening denominator",
        value: "Rs 1,48,903 crore",
        page: "p. 316 (PDF p. 286) — prior-year column of the same line"
      },
      {
        label: "Revenue from operations, FY26 — needed to split the return into margin and turnover",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — first line of the Consolidated Statement of Profit and Loss"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2026 — needed for the equity multiplier",
        value: "Rs 93,297 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), total equity"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2025",
        value: "Rs 96,203 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same line"
      },
      {
        label: "Equity attributable to the owners of the Company, 31 March 2026 — for the owners-only variant",
        value: "Rs 92,852 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), equity share capital of Rs 2,024 crore plus other equity"
      },
      {
        label: "Lease liabilities, 31 March 2026 — the only material liability standing between assets and equity",
        value: "Rs 9,176 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), non-current and current lease liabilities"
      }
    ],
    working: "Step 1 — Average the asset base: (1,55,967 + 1,48,903) ÷ 2 = Rs 1,52,435 crore (printed p. 316, PDF p. 286). Step 2 — Divide the year's total profit by it: 29,474 ÷ 1,52,435 = 19.34%. Step 3 — The owners-only variant, which is the number this page treats as its answer because it matches the profit that belongs to the shareholders: 29,440 ÷ 1,52,435 = 19.31%. Step 4 — The closing-asset variant, which is what most screens print: 29,474 ÷ 1,55,967 = 18.90%, and 29,440 ÷ 1,55,967 = 18.88%. The 0.44-point gap between step 2 and step 4 is entirely the 7,064 crore by which the asset base grew during the year. Step 5 — Split the 19.34% into its two parts the way DuPont does: net margin 29,474 ÷ 1,78,650 = 16.50% (printed p. 318), and asset turnover 1,78,650 ÷ 1,52,435 = 1.17 times (printed p. 316). Multiply them: 16.50% × 1.17 = 19.3%, which is step 2, so the decomposition is exact and not a coincidence of rounding. Step 6 — Check the bridge from return on assets to return on equity: equity multiplier 1,52,435 ÷ ((93,297 + 96,203) ÷ 2 = 94,750) = 1.61 times (printed p. 317), and 19.34% × 1.61 = 31.1%, which is the 31.11% return on equity on total equity worked out in an earlier edition of this page. Step 7 — Confirm the multiplier is not leverage in any ordinary sense: total assets exceed total equity by 62,670 crore, of which 9,176 crore is lease liabilities and the rest is trade payables, provisions and other current liabilities that a services business funds out of its own operations (printed p. 317). There is no borrowing to service.",
    result: "19.31% — every Rs 100 of Infosys' average asset base earned Rs 19.31 of profit after tax in FY26. On total profit including non-controlling interests it is 19.34%, on closing assets alone 18.90%, and the return on equity it produces through a 1.61-times equity multiplier is 31.11%.",
    meaning: "The number is interesting because of what it is not. A 19% return on assets would be extraordinary for a manufacturer and is ordinary for a services company, because Infosys' asset base is mostly receivables, cash and intangibles rather than plant — the business earns its return on people, and people do not appear on the balance sheet. Two lines carry the whole result: a 16.50% net margin and 1.17 turns of the asset base. The margin is the part that has been under pressure — it was 17.1% in FY24 and 16.4% in FY25 — and the turnover is the part that has been improving, from 1.12 times in FY24 to 1.17 in FY26, as revenue grew 9.6% while assets grew 4.7%. That is the shape of a company growing faster than the capital it needs, which is why the return on assets has held near 19% even as pricing got harder. The caution is that 1.17 turns means the balance sheet is not the constraint; demand is. At Rs 1,254 on 8 December, up 2.63% on the day, the shares trade at about 17.5 times FY26 earnings of Rs 71.46, and the 19.31% return on assets is what justifies that multiple against a 10-year government bond near 6.5% — an earnings yield of 5.7% on a business that compounds its asset base slowly and returns the rest as dividends and buybacks.",
    crossCheck: "Four screens print this ratio and they disagree by 0.7 of a point, all of it convention. Moneycontrol's ratio table shows return on assets of 18.87% for March 2026 and 17.93% for March 2025; 29,474 ÷ 1,55,967 = 18.90% reproduces it, so Moneycontrol divides total profit by closing assets. Trendlyne's ROA screen shows Infosys at 18.9 annual, the same convention. stockanalysis.com, carrying S&P Global Market Intelligence data, shows 19.57% for FY2026 and 18.61% for FY2025, alongside a return on equity of 31.44% and asset turnover of 1.19 — a slightly different asset base and a slightly different profit line, and its FY25 figure of 18.61% is close to the 18.76% that smart-investing prints for the same year, so the two are using one method and Moneycontrol another. smart-investing shows 19.55% for March 2026 against 18.76% for March 2025. Mool's FY26 table, computed as net profit to owners over average total assets, shows 19.3%, which is this page's 19.31% to the decimal. The reconciliation is therefore clean: 19.31% here (owners' profit, average assets), 19.34% (total profit, average assets), 18.90% (total profit, closing assets, which is Moneycontrol and Trendlyne), 19.55% to 19.57% (the S&P-derived screens). The one figure that does not fit any of those is Moneycontrol's 17.93% for FY25 against this method's 18.61%: that is a trailing-twelve-month restatement, not a definitional gap.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for total assets of Rs 1,55,967 crore and Rs 1,48,903 crore; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for total equity of Rs 93,297 crore and Rs 96,203 crore, equity attributable to the owners of the Company of Rs 92,852 crore, equity share capital of Rs 2,024 crore and lease liabilities of Rs 9,176 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, profit for the year of Rs 29,474 crore and profit attributable to the owners of the Company of Rs 29,440 crore. Corroboration: Moneycontrol's Infosys ratio table (return on assets 18.87% for March 2026, 17.93% for March 2025, with return on equity 31.70% and return on capital employed 40.23% for the same year), Trendlyne's highest-ROA-in-Nifty-50 screen (18.9 annual, read 4 December 2026), stockanalysis.com's ratios page (return on assets 19.57% for FY2026, 18.61% for FY2025, return on equity 31.44%, asset turnover 1.19, and a 8 December NSE price of Rs 1,254.00), smart-investing's ROA history (19.55% for March 2026, 18.76% for March 2025) and Mool's Infosys research page (return on assets 19.3% for FY26, diluted EPS of Rs 71.46, dividend payout 63.4%)."
  }

};
