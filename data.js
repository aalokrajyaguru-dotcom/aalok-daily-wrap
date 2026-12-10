const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Thursday, 10 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 10 December 2026 close (3:30 PM IST), the fourth session of the week; every day move is measured from the 9 December 2026 close and every week change from the 4 December 2026 close, which is the last close of the previous week. The five spark values are the closes of 4, 7, 8, 9 and 10 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25719.45,
      dayChange: -243.9,
      dayChangePct: -0.94,
      weekChangePct: 0.08, // measured from the 4 December close of 25,698.90 — the last close of the previous week
      spark: [25698.9, 25921.2, 25935.35, 25963.35, 25719.45], // the last five sessions: 4, 7, 8, 9 and 10 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,719.45, down 243.90 points or 0.94% from 25,963.35 — the four-day winning run ended, and it ended in the two places that had built it. The index ran to 26,008.25 in the morning and then fell 303.85 points from that high to a low of 25,704.40, closing 15 points above the low and 2.5% under its 52-week high. The cause was a hawkish Federal Reserve: a 25-basis-point hike to 4.00-4.25% on Wednesday night, unanimous at 12-0, with the median 2027 projection raised to 4.6% from 4.1%. Nifty IT, up 8.85% across the previous four sessions, gave back 1.85% to 34,495.10, with HCL Technologies -3.00% and Infosys -1.98% among the five worst; Reliance Industries -3.48% to Rs 1,278.80 fell for a fourth straight session; JSW Steel -3.21% and Hindalco -1.92% completed the list. The five best were domestic cyclicals — Bharat Electronics +1.85%, Mahindra & Mahindra +1.19%, Maruti Suzuki +1.18%, Eternal +1.07% and Grasim +1.02% — and 13 of the 50 closed up, but that was not enough against a 3.5% fall in the largest stock in the index. The Sensex fell 672.68 points or 0.80% to 83,839.77, having dropped 1,012 points from its high to 83,792.71. Breadth on the NSE was 1,306 advances to 2,297 declines out of 3,709 traded. India VIX rose 0.48% to 14.52. (Upstox's index page for the 25,719.45 close, the 25,704.40 low, the 303.85-point fall from the high and the 1,306/2,297/106 breadth; Capital Market, Moneycontrol, The Hindu BusinessLine, The Hindu, CNBC-TV18, Business Today and indmoney for the identical close, the -243.90 points and the -0.94%; 5paisa's index table for the 26,008.25 high; flashfinance, Upstox, Alphave and researchandinvest for the VIX at 14.52 and +0.48%; Upstox for the Nifty 50 constituent closes and the Sensex low.)"
    },
    {
      name: "Nifty Next 50",
      close: 73414.5,
      dayChange: -264.25,
      dayChangePct: -0.36,
      weekChangePct: -0.03, // measured from the 4 December close of 73,433.60
      spark: [73433.6, 73719.55, 73773.25, 73678.75, 73414.5], // the last five sessions: 4, 7, 8, 9 and 10 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,414.50, down 264.25 points or 0.36% from 73,678.75 — the best-behaved of the five cards on a day when everything fell, and the only one that beat the benchmark by a wide margin. It opened at 73,789.55, ran to 74,213.90, then gave back the whole of it to a low of 73,320.80 before closing 94 points above it. The reason it held is composition: this basket has no Reliance Industries, which fell 3.48% and did most of the damage to the Nifty, and it holds Bharat Electronics +1.85%, Maruti Suzuki +1.18%, Grasim +1.02% and Pidilite +2.55%, four of the day's steadier names. 17 of its 50 constituents rose against 33 that fell on The Economic Times' count. It is 2.1% below its 52-week high of 75,000.40, the smallest gap of the five cards, and 8.65% higher over twelve months against the Nifty's -0.1%. (Upstox's Nifty Next 50 page for the 73,414.50 close, the -264.25 points, the -0.36%, the 73,789.55 open, the 74,213.90 high, the 73,320.80 low, the 73,678.75 previous close and the 75,000.40 52-week high; flashfinance's indices page for the same close and percentage; The Economic Times' index strip for 73,415, -0.36%, the 17/33 advance-decline and the 8.65% one-year return; 5paisa for the 73,401.10 alternative low.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22787.6,
      dayChange: -177.6,
      dayChangePct: -0.77,
      weekChangePct: 0.36, // measured from the 4 December close of 22,706.25
      spark: [22706.25, 22811.05, 22980.35, 22965.2, 22787.6], // the last five sessions: 4, 7, 8, 9 and 10 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,787.60, down 177.60 points or 0.77% from 22,965.20 — a second straight fall, and a bigger one than the benchmark's broader cousins. It opened at 22,951.25, made 22,997.70 and a low of 22,766.15, so it spent the session in a 1.01% range and closed 21 points above the low. The ordering inside the band was consistent with the market rather than against it: Midcap 100 fell 0.88% to 62,282.25 and Midcap 50 0.79% to 17,991.35, so the largest mid-caps — the ones closest in behaviour to the Nifty — fell most. Both extremes of the day were mid-cap sized rather than small: JSW Infrastructure -5.75% at a Rs 74,156 crore market cap was the second-worst stock in the Nifty 500, and Swiggy +5.75% at Rs 47,933 crore the fourth-best, which is why a band of 150 stocks averaged out to a 0.77% fall rather than the 0.94% of the Nifty. At 28.51 times earnings and 4.03 times book it is still dearer than the benchmark's 21.15. (Upstox's Nifty Midcap 150 page for the 22,787.60 close, the -177.60 points, the -0.77%, the 22,951.25 open, the 22,997.70 high, the 22,766.15 low and the 22,965.20 previous close; flashfinance's indices page for the same close, the 28.51 P/E, the 4.03 P/B and the Midcap 100 and Midcap 50 closes; The Economic Times for 22,788 and -0.77%; 5paisa for the 22,777.05 alternative low; flashfinance's Nifty 500 losers table for JSW Infrastructure.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18130.7,
      dayChange: -122.4,
      dayChangePct: -0.67,
      weekChangePct: 0.69, // measured from the 4 December close of 18,005.75
      spark: [18005.75, 18134.5, 18167.9, 18253.1, 18130.7], // the last five sessions: 4, 7, 8, 9 and 10 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,130.70, down 122.40 points or 0.67% from 18,253.10 — a first fall after two gains, and one that leaves the band still 0.69% higher on the week, the best weekly showing of the five cards. It opened at 18,253.85, made a high of 18,306.45 and a low of 18,115.70, a 1.04% range, and closed 15 points above the low. Inside the band the larger names were hit harder: Smallcap 100 fell 0.88% to 19,923.70 and Smallcap 50 0.96% to 10,145.50, while the 250-stock cut fell 0.67%, which is the reverse of yesterday and says the selling was in the liquid names rather than a broad exit. The extremes were still wide: Trident +10.29% and KEC International +8.52% were the two best stocks in the whole Nifty 500, while Sagility -4.90%, IGIL -4.93% and Sigma Advanced Systems -5.00% were among the five worst. (Upstox's Nifty Smallcap 250 page for the 18,130.70 close, the -122.40 points, the -0.67%, the 18,253.85 open, the 18,306.45 high, the 18,115.70 low and the 18,253.10 previous close; flashfinance's indices page for the same close, the 32.95 P/E, the 3.52 P/B and the Smallcap 100 and Smallcap 50 closes; The Economic Times for 18,131 and -0.67%; flashfinance's Nifty 500 gainers and losers tables for Trident, KEC, Sagility, IGIL and Sigma Advanced Systems.)"
    },
    {
      name: "BSE SME Index",
      close: 113426.44,
      dayChange: -804.88,
      dayChangePct: -0.7,
      weekChangePct: -0.98, // measured from the 4 December close of 1,14,551.69
      spark: [114551.69, 113598.22, 113748.28, 114231.32, 113426.44], // the last five sessions: 4, 7, 8, 9 and 10 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,426.44, down 804.88 points or 0.70% from 1,14,231.32 — the biggest fall of the five cards in points and the second-biggest in percentage, and the print is now an end-of-day figure rather than the timestamped one this page had to use yesterday. It opened at 1,14,387.13, made a high of 1,14,869.18 and a low of 1,13,375.78, a 1.31% range, and closed 51 points above the low. One correction to yesterday's card: the 9 December close was 1,14,231.32, not the 1,14,300.22 that LiveMint's 15:42 feed carried, and that is the previous close every source now agrees on, so the spark above is the official line. The platform has now fallen in three of the last five sessions and sits 0.98% lower on the week and 8.1% below its 52-week high of 1,23,353.65. (The Economic Times' BSE SME IPO page and LiveMint's two BSE SME pages for the 1,13,426.44 close, the -804.88 points, the -0.70%, the 1,14,387.13 open, the 1,14,869.18 high, the 1,13,375.78 low, the 1,14,231.32 previous close and the 1,23,353.65 52-week high; Goodreturns' BSE sector watch for 1,13,464.74 and -0.67% and the same previous close; Upstox's BSE SME IPO page for the same previous close and the 1,13,756.46 intraday low at 13:11 IST.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty falls 243.90 points to 25,719.45 and the Sensex 672.68 to 83,839.77 as a hawkish Fed ends a four-day run, with IT down 1.85%, Reliance down 3.48% and every Nifty sector but chemicals in the red",
    summary: "The rally ended the morning after the decision that was supposed to end it. The Nifty opened lower, ran to 26,008.25, then fell 303.85 points from that high to a low of 25,704.40 and closed at 25,719.45, down 243.90 points or 0.94% — its first fall in five sessions and the whole of Tuesday's and Wednesday's gains given back in one. The Sensex fell 672.68 points or 0.80% to 83,839.77, having dropped 1,012 points from its intraday high to 83,792.71. The trigger was the US Federal Reserve: a 25-basis-point hike to 4.00-4.25% on Wednesday night, unanimous at 12-0, with the median 2027 projection lifted to 4.6% from 4.1% and Chair Kevin Warsh saying inflation was still too high. The market took it out of the two trades that had carried the week. Nifty IT fell 1.85% to 34,495.10, having risen 8.85% across the previous four sessions, with HCL Technologies -3.00% to Rs 1,556.50 and Infosys -1.98% among the five worst Nifty stocks and Tata Elxsi -3.49%, Hexaware -3.16% and Zensar -2.86% behind them. Reliance Industries fell 3.48% to Rs 1,278.80 on Rs 2,685 crore of traded value, its fourth straight decline, and at a Rs 16.1 lakh crore market cap it is the single largest weight in the index. The metal complex followed JSW Steel -3.21% and Hindalco -1.92% down to a 1.62% fall in Nifty Metal. What held was domestic and cheap: Bharat Electronics +1.85%, Mahindra & Mahindra +1.19%, Maruti Suzuki +1.18%, Eternal +1.07% and Grasim +1.02% were the five best Nifty stocks, and 13 of the 50 rose. On the sector board only Nifty Chemicals closed green, up 0.03% to 29,832.05, with Defence +0.35% and Transport & Logistics +0.01% the only other positive marks; Media -1.91%, IT -1.85%, Metal -1.62%, Oil & Gas -1.46% and Infrastructure -1.33% led the falls. The striking part of the day is which size band did worst: the Nifty 50's 0.94% fall was deeper than the Next 50's 0.36%, the Midcap 150's 0.77% and the Smallcap 250's 0.67%, so this was a sell-off in the heaviest weights, not a retreat from risk. The Nifty 500 closed 0.81% lower at 24,111.90 with only 146 of its 497 stocks up against 351 down and the median stock 0.71% lower, while the wider NSE tape read 1,306 advances to 2,297 declines and 106 unchanged out of 3,709 traded. India VIX rose 0.48% to 14.52, a second consecutive rise but still a low number. Foreign institutions bought Rs 3,412 crore on 9 December and domestic institutions sold Rs 654 crore, the rupee closed at 92.72 against the dollar and the 10-year G-sec at 7.251%. (Upstox for the 25,719.45 and 83,839.77 closes, the 25,704.40 and 83,792.71 lows, the 303.85- and 1,012-point falls from the highs, the 1,306/2,297/106 breadth and the constituent closes; Capital Market for the Fed decision, the 12-0 vote, the 4.6% 2027 median, the 4.00-4.25% range, the 92.72 rupee and the 7.251% yield; Moneycontrol, The Hindu BusinessLine, The Hindu, CNBC-TV18, Business Today and indmoney for the two benchmark closes and point changes; flashfinance for the sector percentages, the Nifty 500 close, the 146/351 breadth and the -0.71% median; Upstox, Alphave, researchandinvest and flashfinance for the VIX; Upstox and The Hindu BusinessLine for the FII and DII flows.)",
    stats: [
      "Nifty -0.94%",
      "Sensex -0.80%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
    },
    {
      date: "2026-12-10",
      label: "Thu 10 Dec",
      niftyClose: 25719.45,
      niftyChangePct: -0.94,
      sensexChangePct: -0.8,
      note: "The four-day winning run ended the morning after the Fed raised rates, and it ended in the two places the run had been built. The Nifty opened lower, ran to 26,008.25, and then fell 303.85 points from that high to a low of 25,704.40 before closing at 25,719.45, down 243.90 points or 0.94% and 15 points off the low. The Sensex fell 672.68 points or 0.80% to 83,839.77, having dropped 1,012 points from its intraday high to 83,792.71. The US Federal Reserve raised its benchmark rate 25 basis points to 4.00-4.25% on Wednesday night in a unanimous 12-0 vote and lifted its median 2027 projection to 4.6% from 4.1%, and Chair Kevin Warsh said inflation was still too high; the IT stocks that had risen 8.85% over the previous four sessions gave back part of it, with HCL Technologies -3.00%, Infosys -1.98%, TCS and Tech Mahindra also lower and Nifty IT down 1.85% to 34,495.10. Reliance Industries fell 3.48% to Rs 1,278.80, its fourth consecutive fall, and JSW Steel -3.21% and Hindalco -1.92% fell with the metal complex, Nifty Metal -1.62% to 11,744.85. The five best Nifty stocks were all domestic cyclicals: Bharat Electronics +1.85%, Mahindra & Mahindra +1.19%, Maruti Suzuki +1.18%, Eternal +1.07% and Grasim +1.02%, and 13 of the 50 closed higher. Every NSE sectoral index except Chemicals, up 0.03% to 29,832.05, closed in the red: Defence +0.35% and Transport +0.01% were the only other green marks on flashfinance's board, while Media -1.91%, IT -1.85%, Metal -1.62%, Oil & Gas -1.46% and Infrastructure -1.33% were the worst. The benchmark was the weakest size band of the day, not the strongest: Next 50 -0.36% to 73,414.50, Smallcap 250 -0.67% to 18,130.70 and Midcap 150 -0.77% to 22,787.60 all fell less than the Nifty, because the selling was concentrated in its heaviest weights. Breadth was poor: 1,306 NSE stocks rose against 2,297 that fell, 106 were unchanged, and within the Nifty 500 only 146 of 497 rose against 351 down with the median stock 0.71% lower. India VIX rose 0.48% to 14.52, its second consecutive rise. Foreign institutions bought Rs 3,412 crore of equities on 9 December and domestic institutions sold Rs 654 crore; the rupee closed at 92.72 against the dollar and the 10-year G-sec yield at 7.251%. (Upstox's index page for the 25,719.45 close, the 25,704.40 low, the 303.85-point fall from the high, the 1,306/2,297/106 breadth and the Sensex low of 83,792.71; Capital Market, Moneycontrol, The Hindu BusinessLine, The Hindu, CNBC-TV18, Business Today, Upstox, NDTV and indmoney for the two benchmark closes, the point changes and the percentages; Capital Market for the Fed decision, the 12-0 vote, the 4.6% 2027 median, the 92.72 rupee, the 7.251% G-sec yield and the 4.00-4.25% range; flashfinance for the sector table, the Nifty 500 close of 24,111.90 and the 146/351 breadth and -0.71% median; Upstox and Alphave for the VIX at 14.52 and 14.45 previous close; Upstox and The Hindu BusinessLine for the FII and DII flows.)"
    }
  ],

  sectors: [
    {
      name: "Nifty Chemicals",
      changePct: 0.03,
      note: "29,832.05, up 0.03% — the only one of the 21 NSE sectoral indices in the green, and it got there in the last hour rather than leading. The bid was narrow and stock-specific: Pidilite Industries +2.55% to Rs 1,599.80 on Rs 303 crore of traded value, Coromandel International +2.15% and United Breweries-adjacent specialty names higher, against Deepak Nitrite -2.42%. The sector is 6.6% up over a month and 5.6% over a year, 6.5% below its 52-week high and the most expensive large cyclical on the board at 43.07 times earnings, so a flat close on a day like this is a defensive outcome rather than a vote of confidence. (flashfinance's indices page for the 29,832.05, the 0.03%, the 43.07 P/E, the 0.51% yield, the one-month and one-year returns and the 6.5% gap to the 52-week high; 5paisa's index table for 29,823.00 and +0.02%; flashfinance's Nifty 500 gainers and losers tables for Pidilite, Coromandel and Deepak Nitrite.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.08,
      note: "28,235.90, down 0.08% — the best-performing large sector of the day and one of only two sectoral indices that fell less than 0.1%, on a day when the benchmark lost 0.94%. Two of the five best Nifty stocks were autos: Mahindra & Mahindra +1.19% and Maruti Suzuki +1.18%, with Exide Industries +1.75%, Shriram Pistons +2.52% and Tenneco Clean Air +2.22% behind them in the broader market. The sector is 5.5% below its 52-week high, the widest gap of the large cyclicals after cement, and has returned 3.2% over twelve months against the Nifty's -0.1%, so it is being bought as a domestic-earnings hedge against a dollar-and-Fed story. (flashfinance's indices page for the 28,235.90, the -0.08%, the 30.85 P/E, the 4.41 P/B, the 1.03% yield and the one-year return; The Economic Times' index strip for 28,236, -0.08% and the 28,259 previous close; Upstox for the M&M, Maruti and Grasim closes; flashfinance's Nifty 500 gainers table for Exide, Shriram Pistons and Tenneco.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -0.09,
      note: "9,790, down 0.09% — a pause after two strong sessions rather than a reversal, and the second-best sector on the board. The state banks have been the year's quiet winner on the back of the 6% repo rate: the index is 4.0% up on the week, 9.94% over a month and 19.49% over a year, against the Nifty's -0.1%. Today the internal split was wide — Central Bank of India +5.59% to Rs 35.87 and Indian Overseas Bank +4.01% and UCO Bank +2.85% rose, while the larger names drifted — which is why the index closed flat with 6 of its 12 constituents up. It remains the cheapest large sector on the board: flashfinance prints a P/E of 8.4 and The Economic Times 9.44, a trailing-versus-consolidated earnings difference rather than a disagreement about the price. (The Economic Times' index strip for 9,790, -0.09%, the 9,799 previous close, the 6/12 advance-decline, the 9.44 P/E and the one-month and one-year returns; Capital Market's closing note for the 0.09% and its place among the day's outperformers; flashfinance's indices page for the 8.4 P/E, the 2.13% yield and the 4.00% weekly return; flashfinance's Nifty 500 gainers table for Central Bank, IOB and UCO Bank.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -0.44,
      note: "30,259, down 0.44% — a fall after Wednesday's gain, and the defensive that did not defend on a day when the market needed one. It is still the best large sector over twelve months by a distance, 34.12% up against the Nifty's -0.1%, and only 1.2% below its 52-week high, but at 49.02 times earnings there is no valuation cushion, and today the small-cap end of the book was sold: Gland Pharma -3.49% and Glenmark -2.22% were among the fifty worst stocks in the Nifty 500 while Jubilant Pharmova +8.05% was the single best stock on the NSE — outside the Nifty 500, which is why it does not appear in this page's movers. (The Economic Times' index strip for 30,259, -0.44%, the 30,392 previous close, the 49.02 P/E, the 8/12 advance-decline and the 34.12% one-year return; Capital Market for the 0.44% and its place among the outperformers; flashfinance's Nifty 500 losers table for Gland Pharma and Glenmark; flashfinance's market-today page for Jubilant Pharmova at +8.05%.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.46,
      note: "49,034.35, down 0.46% — a second straight fall after Wednesday's 0.83%, and the sector with the worst twelve-month record on the board, 10.04% lower over a year and 11.7% below its 52-week high. It is also the highest-yielding large sector at 2.34%, which normally cushions days like this and did not today: the selling was in the heavyweights, with Varun Beverages -2.61% and Vishal Mega Mart -3.11% among the fifty worst Nifty 500 stocks, against United Breweries +2.47% and LT Foods +1.74% at the small end. At 34.59 times earnings on flashfinance's count and 36.48 on The Economic Times' it is not cheap enough to be a hiding place. (flashfinance's indices page for the 49,034.35, the -0.46%, the 34.59 P/E, the 8.18 P/B, the 2.34% yield, the -10.0% one-year return and the 11.7% gap to the 52-week high; The Economic Times' index strip for 49,034, -0.46%, the 49,262 previous close, the 4/11 advance-decline and the 36.48 P/E; flashfinance's Nifty 500 gainers and losers tables for Varun Beverages, Vishal Mega Mart, United Breweries and LT Foods.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.57,
      note: "36,734, down 0.57% — a second consecutive fall after Wednesday's 0.60%, and the sector where the day's single biggest drag sits. Reliance Industries fell 3.48% to Rs 1,278.80 on Rs 2,685 crore of traded value, the largest turnover of any loser and its fourth straight decline, and at a Rs 16.1 lakh crore market cap it outweighs everything else in this index. Adani Power +2.05% on Rs 1,473 crore and Adani Energy Solutions +2.93% went the other way, which is why the sector lost only 0.57% while its largest constituent lost 3.48%. The index is 1.40% down on the week and 5.69% below its 52-week high. (The Economic Times' index strip for 36,734, -0.57%, the 36,945 previous close, the 14/26 advance-decline and the -1.40% weekly return; flashfinance's Nifty 500 losers table for Reliance at Rs 1,278.80 and -3.48% on Rs 2,685 crore; flashfinance's Nifty 500 gainers table for Adani Power and Adani Energy Solutions.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: -0.58,
      note: "18,401.70, down 0.58% — the smaller sibling of pharma, down with it and by more, and the only large sector still within 1.0% of its 52-week high after today. Its 49.99 times earnings is the second-highest on the board and 26.2% is its one-year return, so the sector has been the year's best defensive holding; today it simply followed pharma and the small-cap healthcare names lower rather than leading anything. Poly Medicure -2.73% was among the fifty worst stocks in the Nifty 500. (flashfinance's indices page for the 18,401.70, the -0.58%, the 49.99 P/E, the 6.12 P/B, the 26.2% one-year return and the 1.0% gap to the 52-week high; flashfinance's Nifty 500 losers table for Poly Medicure; The Economic Times' index strip for the healthcare and pharma pairing.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.64,
      note: "936.00, down 0.64% — a second straight fall after Wednesday's 1.25% drop, and a third in four sessions, which is the cleanest read on what a 6% repo rate and a hawkish Fed do to the most leveraged end of the market. The sector traded at 40.07 times earnings and 4.16 times book on Wednesday's valuation screen, the second-richest of the cyclicals, which leaves it the least room when rates rise. There was no single large mover today; the fall was spread across the ten constituents, which is what a rate-driven de-rating looks like. (The Economic Times' index strip for 936.00, -0.64% and the 942.05 previous close; flashfinance's indices page for the sector's P/E and P/B on Wednesday's close; Alphave and The Economic Times for the identical close and percentage.)"
    },
    {
      name: "Nifty Bank",
      changePct: -0.66,
      note: "63,869.55, down 0.66% and 426.40 points — a fall after Wednesday's 0.22% gain, and a modest one given the day. The internal split is the story: PSU Bank -0.09% held while Private Bank -0.76% to 31,461 fell, so the cheap half of Indian banking was again left alone and the expensive half was sold. At 14.21 times earnings, 1.94 times book and a 0.97% yield the index is 2.0% below its 52-week high and still 8.3% higher over twelve months, the best one-year record of any large sector apart from pharma and healthcare. HDFC Bank, ICICI Bank and Kotak Mahindra Bank were all among the Nifty 50 losers on The Hindu's list. (flashfinance's indices page for the 63,869.55, the -0.66%, the 14.21 P/E, the 1.94 P/B, the 0.97% yield and the 8.3% one-year return; The Economic Times' index strip for 63,870, -0.66% and the 2.0% gap to the 52-week high; The Hindu for HDFC Bank, ICICI Bank and Kotak among the losers; Upstox's market wrap for the 0.66%.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -0.67,
      note: "38,247.20, down 0.67% — a second consecutive fall after Wednesday's 1.67%, and a much smaller one, which is the surprise given that this is the most expensive large sector on the board at 58.94 times earnings and 9.92 times book. Dixon Technologies, which led yesterday's 5.64% collapse in the sector, fell another 2.68% to Rs 12,550.00 on Rs 567 crore, and PC Jeweller -3.62% and Amber Enterprises -2.73% joined it, while Eternal +1.07%, one of the five best Nifty stocks, held the index up. The sector is 6.6% below its 52-week high and 6.4% higher over twelve months. (flashfinance's indices page for the 38,247.20, the -0.67%, the 58.94 P/E, the 9.92 P/B, the 0.45% yield, the 6.4% one-year return and the 6.6% gap to the 52-week high; flashfinance's Nifty 500 losers table for Dixon at Rs 12,550.00 and -2.68%, PC Jeweller and Amber Enterprises; Upstox for Eternal and Titan among the Nifty gainers.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.76,
      note: "31,461, down 0.76% — a fourth consecutive fall, and the clearest expression of the rotation that has defined this month: money that wants Indian banks is going to the state-owned ones, which fell 0.09% today and are up 19.49% over a year, not to these, which have barely moved over twelve months and trade at more than twice their earnings multiple. The ex-bank financial index fell 0.92% to 31,972.10, so the non-bank lenders and insurers were sold harder than the banks. (The Economic Times' index strip for 31,461, -0.76% and the 31,702.90 previous close; flashfinance's indices page for the ex-bank index at 31,972.10 and -0.92% and its 20.81 P/E; Capital Market for the 0.76% in its underperformers list.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.88,
      note: "28,524.75, down 0.88% — worse than the Bank index it contains, which tells you the fall was in the non-bank lenders rather than the banks: the ex-bank version fell 0.92% to 31,972.10. LIC Housing Finance -2.51%, SBI Cards -2.31% and Aadhar Housing +1.30% were the visible movers, with Aavas Financiers +6.08% and Sundaram Finance +4.39% the exceptions that kept the damage under a full point. The index is 2.2% below its 52-week high, 4.1% up over a year and trades at 16.94 times earnings. (flashfinance's indices page for the 28,524.75, the -0.88%, the 16.94 P/E, the 2.66 P/B, the 0.87% yield and the 4.1% one-year return; The Economic Times' index strip for 28,525, -0.88% and the 2.2% gap to the 52-week high; flashfinance's Nifty 500 gainers and losers tables for LIC Housing, SBI Cards, Aadhar Housing, Aavas and Sundaram Finance.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: -1.33,
      note: "9,312, down 1.33% — the worst of the second tier, and the sector where two of the day's five worst stocks live: The Great Eastern Shipping -5.85% to Rs 1,624.90 and JSW Infrastructure -5.75% to Rs 328.55, the two biggest falls in the whole Nifty 500, plus Engineers India -2.44% and R R Kabel -3.07%. That is a capital-goods and shipping de-rating rather than a market-wide one, and it is why this index lost twice what the Nifty did. (The Economic Times' index strip for 9,312 and -1.33%; flashfinance's Nifty 500 losers table for The Great Eastern Shipping, JSW Infrastructure, Engineers India and R R Kabel; flashfinance's market-today page for the -1.33% in its worst-sectors table.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -1.46,
      note: "11,200.90, down 1.46% — a second consecutive fall and the third-worst sector of the day, and almost all of it is one stock: Reliance Industries -3.48% to Rs 1,278.80, the largest weight in the index and the biggest Nifty loser. The rest of the complex was mixed, with GAIL +1.45% and Chennai Petroleum -3.34%, and Brent at $90.13 a barrel was up 0.48% on the day, so this was not a crude move. The index is 7.3% down over a month and 15.7% below its 52-week high, the widest gap of any large sector on the board. (flashfinance's indices page for the 11,200.90, the -1.46%, the 14.12 P/E, the 1.52% yield, the -7.3% one-month return and the 15.7% gap to the 52-week high; The Economic Times' index strip for 11,201 and -1.46%; flashfinance's Nifty 500 gainers and losers tables for Reliance, GAIL and Chennai Petroleum; Capital Market for Brent at $90.13, up 0.48%.)"
    },
    {
      name: "Nifty Metal",
      changePct: -1.62,
      note: "11,744.85, down 1.62% — the second-worst sector of the day, and the one where the falls were largest among the Nifty's heavyweights: JSW Steel -3.21% to Rs 1,315.00 and Hindalco Industries -1.92% were the second and fifth biggest Nifty losers. Below them Jindal Saw -4.27%, Welspun Corp -3.21%, Hindustan Zinc -2.70%, Vedanta -2.36%, Jindal Steel -2.28% and Sarda Energy -2.25% made the metal complex the most uniformly red block on the board, with PTC Industries +2.82% and Lloyds Metals +2.72% the only real exceptions. It trades at 14.12 times earnings with a 1.52% yield and sits 15.7% below its 52-week high. (flashfinance's indices page for the 11,744.85, the -1.62%, the 14.12 P/E, the 1.52% yield and the 15.7% gap to the 52-week high; The Economic Times' index strip for 11,745 and -1.62%; Upstox's market wrap for JSW Steel at -3.21% and Hindalco at -1.92%; flashfinance's Nifty 500 losers table for Jindal Saw, Welspun, Hindustan Zinc, Vedanta, Jindal Steel and Sarda, and its gainers table for PTC Industries and Lloyds Metals.)"
    },
    {
      name: "Nifty IT",
      changePct: -1.85,
      note: "34,495.10, down 1.85% — the worst large sector of the day and a direct give-back of part of the four-day run that had lifted it 8.85%. The cause was the Federal Reserve: a 25-basis-point hike to 4.00-4.25% and a median 2027 projection raised to 4.6% is a tighter dollar and a slower US demand picture at once, and the sector bills in dollars. HCL Technologies -3.00% to Rs 1,556.50 and Infosys -1.98% were the third and fourth biggest Nifty losers, with Tata Elxsi -3.49%, Hexaware -3.16%, Zensar -2.86%, ESDS -4.37%, Sagility -4.90% and Inventurus -3.85% behind them. At 21.45 times earnings with a 3.27% dividend yield it is still the second-cheapest large sector on the board and 14.4% below its 52-week high, which is why the fall was an unwind rather than a collapse. (flashfinance's indices page for the 34,495.10, the -1.85%, the 21.45 P/E, the 6.13 P/B, the 3.27% yield, the 6.2% one-month return, the -8.7% one-year return and the 14.4% gap to the 52-week high; The Economic Times' index strip for 34,495 and -1.85%; Upstox's market wrap for HCL Technologies, Infosys, Tata Elxsi and the sector's 1.85%; flashfinance's Nifty 500 losers table for Hexaware, Zensar, ESDS, Sagility and Inventurus.)"
    },
    {
      name: "Nifty Media",
      changePct: -1.91,
      note: "1,646.75, down 1.91% — the worst sector on the board, and small enough that one stock can do it: Sun TV Network fell 4.34% to Rs 614.00, and the media and entertainment complex has been the year's most volatile corner, 16.6% up over twelve months but 8.6% below its 52-week high and 3.5% down over a month. At 38.93 times earnings with a 1.82 times book it is the cheapest of the consumer-facing blocks, which has not helped it. (flashfinance's indices page for the 1,646.75, the -1.91%, the 38.93 P/E, the 1.82 P/B, the 0.84% yield, the 16.6% one-year return and the 8.6% gap to the 52-week high; The Economic Times' index strip for 1,647 and -1.91%; flashfinance's Nifty 500 losers table for Sun TV at Rs 614.00 and -4.34%; Upstox's market wrap for the -1.91%.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Trident",
        changePct: 10.29,
        cap: "Smallcap",
        note: "Rs 27.86, up 10.29% — the biggest gain in the Nifty 500, on Rs 1,061 crore of traded value and a Rs 11,862 crore market cap that puts it firmly in the small-cap band. It is a Punjab-based home-textiles and paper maker, and there was no company-specific news in the coverage checked: the bid was in the cheap end of the consumer-textile complex, with Vardhman Textiles +2.13% and K.P.R. Mill +1.41% behind it, on a day when the Nifty's consumer durables and FMCG indices both fell. That divergence is the whole story of the stock today. (flashfinance's Nifty 500 top-gainers table for the Rs 27.86, the +10.29%, the Rs 1,061 crore traded value and the Rs 11,862 crore market cap; the same table for Vardhman Textiles and K.P.R. Mill; Strota's Nifty 500 page, which prints Trident as the top gainer at +10.25% on a slightly earlier snapshot.)"
      },
      {
        name: "KEC International",
        changePct: 8.52,
        cap: "Smallcap",
        note: "Rs 318.50, up 8.52% on Rs 900 crore of traded value, market cap Rs 8,787 crore — the smallest company in either list by value and the second-best stock in the index. It is the RPG group's transmission-tower and railway-electrification contractor, and it rose on a day when the broader infrastructure index fell 1.33% and Engineers India lost 2.44%, so this was stock-specific rather than a sector bid. On a Rs 8,787 crore company, Rs 900 crore of turnover is about a tenth of the market cap changing hands, which is why the move is this large. (flashfinance's Nifty 500 top-gainers table for the Rs 318.50, the +8.52%, the Rs 900 crore traded value and the Rs 8,787 crore market cap; the same source for Engineers India and the infrastructure sector's -1.33%; Strota's Nifty 500 page for +8.47% on its snapshot.)"
      },
      {
        name: "Aavas Financiers",
        changePct: 6.08,
        cap: "Smallcap",
        note: "Rs 1,121.90, up 6.08% on Rs 75 crore of traded value and a Rs 9,345 crore market cap — the third-best stock in the index and the only affordable-housing lender in either list, rising on a day when LIC Housing Finance fell 2.51% and SBI Cards 2.31%. That makes it a stock call rather than a sector call: the non-bank lenders as a group were sold, and this one was bought. Thin turnover relative to the move is worth noting before reading much into it. (flashfinance's Nifty 500 top-gainers table for the Rs 1,121.90, the +6.08%, the Rs 75 crore traded value and the Rs 9,345 crore market cap; the same source for LIC Housing and SBI Cards in its losers table; Strota's Nifty 500 page for +5.86% on its snapshot.)"
      },
      {
        name: "Swiggy",
        changePct: 5.75,
        cap: "Midcap",
        note: "Rs 192.80, up 5.75% on Rs 1,768 crore of traded value — the second-highest turnover of any gainer — with a Rs 47,933 crore market cap that makes it a mid-cap on this page's bands. It is the second consecutive strong session for the quick-commerce names after Wednesday's reports that Instamart would pull back from about ten tier-II and tier-III cities, and it rose again on a day when the Nifty fell 0.94%, which is the market paying for cost discipline in a category it had been valuing on growth. Eternal, the other listed pure-play, added 1.07% and was among the five best Nifty stocks. (flashfinance's Nifty 500 top-gainers table for the Rs 192.80, the +5.75%, the Rs 1,768 crore traded value and the Rs 47,933 crore market cap; Upstox and The Hindu BusinessLine for the Instamart reports; Upstox for Eternal at +1.07% among the Nifty gainers; Strota's Nifty 500 page for +6.03% on its snapshot.)"
      },
      {
        name: "Central Bank of India",
        changePct: 5.59,
        cap: "Midcap",
        note: "Rs 35.87, up 5.59% on Rs 264 crore of traded value, market cap Rs 27,543 crore — the largest gainer in the state-bank complex on a day when Nifty PSU Bank fell only 0.09% while the private banks lost 0.76%. Indian Overseas Bank +4.01%, UCO Bank +2.85% and Punjab & Sind Bank +4.23% rose with it, so this was a sector bid inside the cheapest part of Indian banking rather than a single-stock story. At Rs 27,543 crore it sits just above the Rs 25,000 crore line this page uses for small-caps. (flashfinance's Nifty 500 top-gainers table for the Rs 35.87, the +5.59%, the Rs 264 crore traded value and the Rs 27,543 crore market cap; the same source for Indian Overseas Bank and UCO Bank; flashfinance's market-today page for Punjab & Sind Bank at +4.23%; The Economic Times for the PSU Bank and Private Bank closes.)"
      }
    ],
    losers: [
      {
        name: "The Great Eastern Shipping Company",
        changePct: -5.85,
        cap: "Smallcap",
        note: "Rs 1,624.90, down 5.85% on Rs 115 crore of traded value, market cap Rs 21,164 crore — the worst stock in the Nifty 500, and the largest single fall on a day when the shipping and infrastructure names were sold together: JSW Infrastructure fell 5.75%, Engineers India 2.44% and R R Kabel 3.07%. Brent at $90.13, up 0.48%, is not a freight-rate signal either way, so the move looks like a de-rating of the whole capital-goods and transport block rather than news in the company. (flashfinance's Nifty 500 top-losers table for the Rs 1,624.90, the -5.85%, the Rs 115 crore traded value and the Rs 21,164 crore market cap; the same table for JSW Infrastructure, Engineers India and R R Kabel; Capital Market for Brent at $90.13; Strota's Nifty 500 page for -5.44% on its snapshot.)"
      },
      {
        name: "JSW Infrastructure",
        changePct: -5.75,
        cap: "Midcap",
        note: "Rs 328.55, down 5.75% on Rs 259 crore of traded value, market cap Rs 74,156 crore — the second-worst stock in the index and, at that size, the largest company in either list. It is the ports arm of the JSW group and it fell with JSW Steel -3.21% and with the whole capital-goods complex, which is the pattern of the day: the group's two listed industrials were among the five worst Nifty 500 stocks and the second- and third-biggest Nifty losers between them. (flashfinance's Nifty 500 top-losers table for the Rs 328.55, the -5.75%, the Rs 259 crore traded value and the Rs 74,156 crore market cap; the same table for JSW Steel at -3.21%; Upstox's market wrap for JSW Steel among the top Nifty losers; Strota's Nifty 500 page for -5.31% on its snapshot.)"
      },
      {
        name: "Sigma Advanced Systems",
        changePct: -5.0,
        cap: "Smallcap",
        note: "Rs 1,007.30, down 5.00% on Rs 38 crore of traded value, market cap Rs 18,338 crore — a defence-electronics name, and it fell on a day when the defence index actually rose 0.35% to 9,773, which makes this stock-specific rather than sector-driven. The turnover is thin: Rs 38 crore on an Rs 18,338 crore company is a fifth of a percent, so a 5% move here is a handful of orders rather than a repricing. (flashfinance's Nifty 500 top-losers table for the Rs 1,007.30, the -5.00%, the Rs 38 crore traded value and the Rs 18,338 crore market cap; The Economic Times' index strip for Nifty India Defence at 9,773 and +0.35%; flashfinance's market-today page for the same defence figure.)"
      },
      {
        name: "International Gemmological Institute (India)",
        changePct: -4.93,
        cap: "Smallcap",
        note: "Rs 463.30, down 4.93% on Rs 87 crore of traded value, market cap Rs 16,303 crore — the diamond-certification business, and the fourth-worst stock in the index on a day when the consumer-facing blocks were the weakest part of the market: Nifty Consumer Durables -0.67%, FMCG -0.46% and PC Jeweller -3.62%. It is a certification and business-services company rather than a jeweller, so the link is sentiment rather than revenue, but the direction was the same. (flashfinance's Nifty 500 top-losers table for the Rs 463.30, the -4.93%, the Rs 87 crore traded value and the Rs 16,303 crore market cap; the same table for PC Jeweller at -3.62%; flashfinance's indices page for the consumer durables and FMCG closes; Strota's Nifty 500 page for -4.60% on its snapshot.)"
      },
      {
        name: "Sagility",
        changePct: -4.9,
        cap: "Smallcap",
        note: "Rs 44.63, down 4.90% on Rs 138 crore of traded value, market cap Rs 20,350 crore — a healthcare-outsourcing and IT-services name, and the fifth-worst stock in the index on the day Nifty IT fell 1.85%. It is one of five IT names in the bottom ten of the Nifty 500, with ESDS -4.37%, Inventurus -3.85%, Tata Elxsi -3.49% and Hexaware -3.16%, which is the cleanest evidence that the Fed-driven selling was a sector move rather than a stock-specific one. (flashfinance's Nifty 500 top-losers table for the Rs 44.63, the -4.90%, the Rs 138 crore traded value and the Rs 20,350 crore market cap; the same table for ESDS, Inventurus, Tata Elxsi and Hexaware; flashfinance's indices page for Nifty IT at -1.85%; Strota's Nifty 500 page for -5.05% on its snapshot.)"
      }
    ],
    source: "flashfinance.news Nifty 500 top gainers and top losers tables (15:50 IST) for 10 December 2026, which also supply the price, traded-value and market-cap columns used for the cap bands, plus its market-today page for the 146/351 breadth, the -0.71% median move and the sector table; cross-read against Strota's Nifty 500 constituents page, which prints the same five gainers (Trident, KEC International, Aavas Financiers, Swiggy, Central Bank of India) and the same top three losers (The Great Eastern Shipping -5.44%, JSW Infrastructure -5.31%, Sagility -5.05%) on a slightly earlier snapshot, and against flashfinance's own home page (15:20 IST), which carried the same three losers. Every stock in both lists is a Nifty 500 constituent, which is the universe this page uses — Jubilant Pharmova (+8.05%), the biggest rise on the NSE, is outside it and therefore does not appear here."
  },

  watch: [
    {
      title: "The 2027 dot plot, not the hike, is what broke the four-day run",
      detail: "The Fed did what the market expected on Wednesday night — 25 basis points, unanimous at 12-0, to 4.00-4.25% — and then told it something it had not priced: the median projection for 2027 went to 4.6% from 4.1% in September, with 4.1% for 2028 and 3.6% for 2029, and Chair Kevin Warsh said inflation was still too high. That is why the Nifty fell 0.94% and the IT index 1.85% rather than the flat-to-modest decline a fully priced hike would have produced. Watch two things on Friday. First, Nifty IT at 34,495.10: it gave back 1.85% of the 8.85% it had made in four sessions, it is still 14.4% below its 52-week high and it trades at 21.45 times earnings with a 3.27% yield, so the question is whether the unwind stops here or continues into the weekend. Second, the rupee at 92.72 and the 10-year G-sec at 7.251%: a tighter dollar path presses both, and a currency that keeps sliding changes the arithmetic for foreign inflows even if the Fed is done for this year. The US November inflation report, awaited on Friday, is the next data point that can move the 2027 path."
    },
    {
      title: "Reliance has now fallen four sessions running, and it is why the Nifty did worse than every other size band",
      detail: "The odd fact of Thursday is that the Nifty 50 fell 0.94% while the Next 50 fell 0.36%, the Midcap 150 0.77% and the Smallcap 250 0.67%. A benchmark does not normally lead a sell-off down; it does when its heaviest weights are the ones being sold. Reliance Industries fell 3.48% to Rs 1,278.80 on Rs 2,685 crore of traded value — the largest turnover of any stock in the Nifty 500 — for a fourth consecutive decline, and at a Rs 16.1 lakh crore market cap it is the largest single weight in the index. JSW Steel -3.21% and HCL Technologies -3.00% were the next two. Watch whether Reliance holds Rs 1,275 into Friday: it is the one stock where an Indian earnings story and a global risk-off story meet, and a fifth down day would mean the index's largest position is now in a downtrend while the rest of the market is merely flat."
    },
    {
      title: "Breadth is thinning at the bottom of the index, and the small-cap bid is now only in the cheapest names",
      detail: "Within the Nifty 500, 146 stocks rose and 351 fell, and the median stock lost 0.71% — slightly less than the index's 0.81%, which is unusual and tells you the fall was concentrated rather than broad. The names that rose are the ones with no valuation cushion to lose: Trident +10.29% at Rs 11,862 crore, KEC International +8.52% at Rs 8,787 crore, Aavas Financiers +6.08% at Rs 9,345 crore and Central Bank of India +5.59% at 8-9 times earnings, against Sagility -4.90%, IGIL -4.93% and Sigma Advanced Systems -5.00% at the other end. Watch the advance-decline line rather than the index level into the weekend: 1,306 up to 2,297 down on the NSE is a weak tape, and the November equity mutual-fund inflow data that The Hindu BusinessLine flagged as sharply lower is the reason domestic money may not be there to absorb a second day of foreign selling — FIIs bought Rs 3,412 crore on 9 December, but that was a single session in a month of outflows."
    }
  ],

  reads: [
    {
      title: "Closing Bell: Nifty below 25,750, Sensex sheds 673 pts; IT, metal, media top drag",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/stock-market-live-updates-nifty50-share-price-sensex-share-price-crude-fii-gift-nifty-rupee-latest-updates-10-12-2026-alpha-liveblog-14100240.html"
    },
    {
      title: "Nifty breaks 4-day winning streak as US Fed's hawkish outlook and IT sell-off weigh, Reliance, JSW Steel top losers",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/nifty-breaks-4-day-winning-streak-as-us-feds-hawkish-outlook-it-sell-off-weigh-reliance-jsw-steel-top-losers/article71799361.ece"
    },
    {
      title: "Market wrap, Dec 10: SENSEX declines 673 pts, NIFTY50 ends at 25,719 as IT, metal stocks drag; RIL dips 3%",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/market-wrap-dec-10-sensex-declines-673-pts-nifty-50-ends-at-25-719-as-it-metal-stocks-drag-ril-dips-3/article-204829/"
    },
    {
      title: "BT Closing Bell: Sensex, Nifty slide as tech, metal shares drag; what's ahead?",
      source: "Business Today",
      url: "https://www.businesstoday.in/markets/stocks/story/bt-closing-bell-sensex-nifty-slide-as-tech-metal-shares-drag-whats-ahead-572425-2026-12-10"
    },
    {
      title: "India VIX Rises 0.69% Today as IT Sell-Off and Rupee Weakness Increase Volatility",
      source: "HDFC Sky",
      url: "https://hdfcsky.com/news/india-vix-rises-0-69percent-today-as-it-sell-off-and-rupee-weakness-increase-volatility-dec-10-2026"
    }
  ],

  ratio: {
    name: "Equity Multiplier",
    category: "Leverage / solvency",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026 with the balance sheet as at that date. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 316 = PDF p. 286, printed p. 317 = PDF p. 287, printed p. 318 = PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Equity multiplier = total assets ÷ total equity. It is the third term in the DuPont decomposition of return on equity, and it answers a question that a debt-to-equity ratio does not: for every rupee the owners have put into the business, how many rupees of assets is the business running? A multiplier of 1.61 means Rs 1.61 of assets for each Re 1 of equity, so Rs 0.61 of every rupee of assets is funded by somebody other than the shareholders — lenders, lessors, suppliers and the tax authorities. The higher the multiplier, the smaller the equity cushion and the more a given return on assets is magnified into a return on equity.",
    formulaNote: "Three choices sit inside this one division, and each moves the answer. (1) Average or closing balances. The answer below uses the average of the 31 March 2026 and 31 March 2025 balance sheets, because a ratio that is going to be multiplied by a full year's return on assets has to describe the assets that were there during the year, not the ones there on the last day. On closing balances the multiplier is 1.67 instead of 1.61, and that is the single biggest convention gap on this ratio. (2) Total equity including non-controlling interests, Rs 93,297 crore, or equity attributable to the owners of the Company, Rs 92,852 crore. We use the larger figure because total assets include the subsidiaries those minority holders part-own; dividing group assets by owners-only equity would mix two different perimeters. On owners' equity the closing multiplier is 1.68. (3) Consolidated, not standalone: 97.1% of revenue is export revenue and the subsidiaries hold a material share of the assets, so a standalone multiplier would describe the Indian legal entity rather than the group. One more thing worth saying plainly: this is not a debt ratio. Infosys carries lease liabilities of Rs 9,176 crore on the balance sheet, and the rest of the Rs 62,670 crore by which assets exceed equity is trade payables, provisions, unpaid dividends and other liabilities — the working capital of a business that bills its customers monthly and pays its staff monthly. A multiplier of 1.61 for a company with almost no borrowings is the clearest illustration of why debt-to-equity and the equity multiplier are not the same test.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Total assets, 31 March 2026 — the numerator, closing balance",
        value: "Rs 1,55,967 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, total assets"
      },
      {
        label: "Total assets, 31 March 2025 — the opening balance for the average",
        value: "Rs 1,48,903 crore",
        page: "p. 316 (PDF p. 286) — prior-year column of the same line"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2026 — the denominator, closing balance",
        value: "Rs 93,297 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), total equity"
      },
      {
        label: "Total equity including non-controlling interests, 31 March 2025 — the opening balance for the average",
        value: "Rs 96,203 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same line"
      },
      {
        label: "Equity attributable to the owners of the Company, 31 March 2026 — used for the owners-only variant",
        value: "Rs 92,852 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), equity attributable to owners"
      },
      {
        label: "Lease liabilities, 31 March 2026 — the part of the liability side that is real borrowing",
        value: "Rs 9,176 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), non-current and current lease liabilities"
      },
      {
        label: "Revenue from operations, FY26 — needed to turn the multiplier into a return on equity",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Profit for the year, FY26 — the other half of that final step",
        value: "Rs 29,474 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit for the year"
      }
    ],
    working: "Step 1 — Average the two balance sheets. Total assets: (1,55,967 + 1,48,903) ÷ 2 = 1,52,435 (both printed p. 316, PDF p. 286). Step 2 — Average the equity the same way: (93,297 + 96,203) ÷ 2 = 94,750 (both printed p. 317, PDF p. 287). Step 3 — Divide: 1,52,435 ÷ 94,750 = 1.6088, or 1.61 times. Read it per rupee: each Re 1 of shareholders' money is running Rs 1.61 of assets, so Rs 0.61 is funded by liabilities. Step 4 — On closing balances, the same division gives 1,55,967 ÷ 93,297 = 1.6717, or 1.67 times, which is the version most screens print. Step 5 — Check the liability side adds up: 1,55,967 − 93,297 = 62,670 of liabilities, of which lease liabilities are 9,176 (printed p. 317, PDF p. 287), so about Rs 53,500 crore is trade payables, provisions and other liabilities rather than borrowing. Step 6 — Use it the way DuPont does. Net profit margin is 29,474 ÷ 1,78,650 = 16.50%, asset turnover is 1,78,650 ÷ 1,52,435 = 1.1720, and 16.50% × 1.1720 × 1.6088 = 31.11%, which is the return on equity. Two checks on that: the owners-only variant divides the same profit of Rs 29,440 crore and gives 31.07%, and the closing-balance variant gives 16.50% × 1.1720 × 1.6717 = 32.32%, so the choice in Step 4 is worth 1.2 percentage points of ROE and nothing else.",
    result: "1.61 times — every Re 1 of Infosys' FY26 equity supports Rs 1.61 of assets, so 62% of the balance sheet is funded by the owners and 38% by liabilities, of which only Rs 9,176 crore is lease debt. On closing balances the multiplier is 1.67 times, and either way it is the term that turns a 19.34% return on assets into a 31.11% return on equity.",
    meaning: "An equity multiplier of 1.61 is what leverage looks like in a business that has no debt. Infosys earns 19.34% on its assets and 31.11% on its equity, and the whole of the 11.8-point gap is this ratio: it is not borrowing to magnify returns, it is running a balance sheet where suppliers and employees are paid after the customer pays. The number also explains why the stock holds a 17-18 times multiple while the balance sheet stays boring: a company that needs 1.17 rupees of assets to make a rupee of revenue and funds 62% of those assets from its own equity can grow revenue faster than it grows its balance sheet, which is what happened this year — assets up 4.7%, revenue up 9.6% — and return the difference as dividends and buybacks. The risk sits in the same place. Because the multiplier is small, the return on equity cannot be dressed up by adding leverage; every point of ROE has to come from margin or asset turnover, which is why the market watches pricing and utilisation rather than the capital structure. A multiplier of 1.61 also means a 10% fall in asset values would wipe out about 16% of equity, the ordinary arithmetic of a 1.6-times balance sheet, and it is worth remembering that the largest slice of those liabilities is money owed to suppliers within 30 to 60 days, not money owed to banks.",
    crossCheck: "The screens agree on the answer even where they disagree on the convention. Trendlyne and Screener.in both show Infosys' March 2026 return on equity at about 31%, and dividing that by the 19.34% return on assets this page derived two editions ago implies a multiplier of 1.62 — within a rounding of the 1.61 computed here, which is the cross-check that matters because it tests the multiplier against two independent ratios rather than against another copy of the same balance sheet. stockanalysis.com, carrying S&P Global Market Intelligence data, shows a return on equity of 31.44% and asset turnover of 1.19, which on this page's return on assets of 19.34% implies 1.63. The genuine gaps are all convention, not arithmetic: Screener.in's debt-to-equity for Infosys is close to zero because it counts only borrowings and not lease liabilities or payables, while this multiplier counts everything on the liability side, which is why the two numbers can both be right about the same company. Moneycontrol's ratio table prints leverage on closing balances and therefore sits nearer 1.67, and any screen that divides total assets by owners-only equity of Rs 92,852 crore will print 1.68. No source checked puts Infosys' total-assets-to-total-equity ratio outside 1.60 to 1.68.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for total assets of Rs 1,55,967 crore and Rs 1,48,903 crore; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for total equity including non-controlling interests of Rs 93,297 crore and Rs 96,203 crore, equity attributable to the owners of the Company of Rs 92,852 crore and lease liabilities of Rs 9,176 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore and profit for the year of Rs 29,474 crore. Corroboration: Trendlyne's and Screener.in's profitability screens (return on equity near 31% for March 2026 and debt-to-equity near zero on a borrowings-only definition), Moneycontrol's Infosys ratio table, and stockanalysis.com's ratios page (return on equity 31.44%, asset turnover 1.19)."
  }

};
