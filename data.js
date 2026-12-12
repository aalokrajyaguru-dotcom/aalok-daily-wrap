const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Saturday, 12 December 2026, 5:30 PM IST — Weekly Wrap (markets closed for the weekend)",
  asOfLabel: "Closing levels as of the 11 December 2026 close (3:30 PM IST), the last of the week's five sessions, which ran from Monday 7 December to Friday 11 December 2026; the exchanges were shut on Saturday 12 December. Every week change is measured from the 4 December 2026 close, the last close of the previous week, and every day move shown on an index card is Friday's, measured from the 10 December 2026 close. The five spark values are the closes of 7, 8, 9, 10 and 11 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25921.8,
      dayChange: 202.35,
      dayChangePct: 0.79,
      weekChangePct: 0.87, // measured from the 4 December close of 25,698.90 — the last close of the previous week
      spark: [25921.2, 25935.35, 25963.35, 25719.45, 25921.8], // the week's five closes: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,921.80, up 222.90 points or 0.87% from 25,698.90 on 4 December — a second straight weekly gain, and almost all of it was made on the first morning. Monday rose 222.30 points or 0.87% to 25,921.20 on a 4.62% jump in Nifty IT; Tuesday added 14.15 points and Wednesday 28.00 to the week's highest close of 25,963.35; the Fed's 25-basis-point hike on Wednesday night then cost Thursday 243.90 points or 0.94%, to 25,719.45; Friday's 202.35-point recovery did the rest. The intraweek range was 592 points, from Tuesday's 26,142.05 to Friday's 25,549.90, and the index closed below 26,000 for another week — it is 1.7% under its 52-week high of 26,373.20 and has gained 2.64% in 30 days. Four of the five sessions closed higher. The week's best Nifty 50 stocks were Eternal +9.84%, HCL Technologies +6.76%, Titan +5.18%, Bajaj Finserv +4.98% and InterGlobe Aviation +4.61%; the worst were Adani Enterprises -5.26%, Reliance Industries -4.24%, Trent -3.85%, Adani Ports -2.32% and SBI Life -2.10%. (NSE's weekly index file for the 25,921.80 close, the 222.90 points and the 0.87%; Capital Market, MarketCue, Business Standard, Moneycontrol, Zee Business, Upstox and Marketcalls for the identical weekly close, points and percentage; MarketCue for the 592-point range and the 26,142.05 prior-week high; Business Standard for the 52-week high and the 2.64% 30-day gain; Marketcalls and Oquilia for the constituent weekly moves.)"
    },
    {
      name: "Nifty Next 50",
      close: 73612.55,
      dayChange: 198.05,
      dayChangePct: 0.27,
      weekChangePct: 0.24, // measured from the 4 December close of 73,433.60
      spark: [73719.55, 73773.25, 73678.75, 73414.5, 73612.55], // the week's five closes: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,612.55, up 178.95 points or 0.24% from 73,433.60 — a gain, but only a quarter of the Nifty's 0.87%, and the weakest of the four NSE size bands that ended the week higher. The path was Monday 73,719.55, Tuesday 73,773.25, Wednesday 73,678.75, Thursday 73,414.50 and Friday 73,612.55, so the week gave back Monday's opening gain and then recovered half of Thursday's fall. The reason is composition: the basket holds no Reliance Industries and little IT weight of consequence, so it neither took Monday's 4.62% IT rally nor Friday's bank-led recovery in full. It is 1.85% below its 52-week high of 75,000.40 and 8.9% higher than a year ago, against the Nifty's 0.6%. (NSE's weekly index file for the 73,612.55 close and the +0.24%; MarketCue for the same close and percentage and for the Nifty Next 50 in the broad-market table; the five daily closes are NSE's own closing values, carried in this page's session rows for 7 to 11 December.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22816.8,
      dayChange: 29.2,
      dayChangePct: 0.13,
      weekChangePct: 0.49, // measured from the 4 December close of 22,706.25
      spark: [22811.05, 22980.35, 22965.2, 22787.6, 22816.8], // the week's five closes: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,816.80, up 110.55 points or 0.49% from 22,706.25 — ahead of the Smallcap 250 and behind the Nifty, the same ordering as the two previous weeks. Monday +0.46% to 22,811.05, Tuesday +0.74% to 22,980.35, the week's highest close, Wednesday -0.07%, Thursday -0.77% to 22,787.60 and Friday +0.13%. Inside the band the smaller half did better over the week: Midcap 100 rose 0.52% and Midcap Select 1.13% against 0.49% for the 150-stock cut, and Moneycontrol's Midcap 100 contributors were Swiggy, KPIT Technologies, Biocon, Coforge, Bank of India, Nykaa and IndusInd Bank. Two of the week's extremes live here and they cancelled: PI Industries -16.62% was the worst stock in the Nifty 500 and Craftsman Automation +11.85% was its fifth best. It is 3.5% below its 52-week high of 23,647.50. (NSE's weekly index file for the 22,816.80 close and the +0.49%; MarketCue for the same close and percentage and for the Midcap 100 and Midcap Select weekly changes; Moneycontrol for the Midcap 100 contributors; Oquilia for the PI Industries and Craftsman weekly returns.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18086.95,
      dayChange: -43.75,
      dayChangePct: -0.24,
      weekChangePct: 0.45, // measured from the 4 December close of 18,005.75
      spark: [18134.5, 18167.9, 18253.1, 18130.7, 18086.95], // the week's five closes: 7, 8, 9, 10 and 11 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,086.95, up 81.20 points or 0.45% from 18,005.75 — a third straight weekly gain, and the weakest of the three NSE size bands that rose. All of it was made by Wednesday: 18,134.50 on Monday, 18,167.90 on Tuesday, 18,253.10 on Wednesday, the week's highest close, then 18,130.70 on Thursday and 18,086.95 on Friday, so the last two sessions gave back 166 points. The fall widened as the size fell inside the band, with Smallcap 100 up 0.64% for the week against 0.45% for the 250-stock cut and Microcap 250 up 0.02%, so the most liquid small-caps led and the tail did nothing. It is 2.5% below its 52-week high of 18,551.00. (NSE's weekly index file for the 18,086.95 close and the +0.45%; MarketCue for the same close and percentage and for the Smallcap 100 and Microcap 250 weekly changes; Marketcalls for the Smallcap 100 at +0.64%; the five daily closes are NSE's own closing values, carried in this page's session rows for 7 to 11 December.)"
    },
    {
      name: "BSE SME Index",
      close: 113673.44,
      dayChange: 247.0,
      dayChangePct: 0.22,
      weekChangePct: -0.77, // measured from the 4 December close of 1,14,551.69
      spark: [113598.22, 113748.28, 114231.32, 113426.44, 113673.44], // the week's five closes: 7, 8, 9, 10 and 11 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,673.44, down 878.25 points or 0.77% from 1,14,551.69 — the only one of the five cards lower on the week, and the second weekly fall in three. The path was 1,13,598.22 on Monday (-0.83%), 1,13,748.28 on Tuesday (+0.13%), 1,14,231.32 on Wednesday (+0.42%, the week's highest close), 1,13,426.44 on Thursday (-0.70%) and 1,13,673.44 on Friday (+0.22%), so the platform lost ground on the two days the main market also fell hardest and never recovered Thursday's 805-point drop. Friday's breadth was positive for a change — 60 advances to 82 declines on INDmoney's constituent count, with Wiscon Industries +12.12% and Vahh Chemicals -12.90% the two extremes. It is 7.8% below its 52-week high of 1,23,353.65 and 3.39% lower over a month. (Upstox's BSE SMEIPO page for the 1,13,673.44 close, the +247.00, the +0.22%, the five daily closes and opens, the 4 December close of 1,14,551.69, the 1-week -0.77%, the 1-month -3.39% and the 52-week high and low; BSE Indices' index-details page for the 7, 8, 9 and 10 December values; LiveMint, INDmoney, Goodreturns and The Economic Times for the same Friday close and the day's percentage; INDmoney for the 60/82 breadth and the two constituent extremes.)"
    }
  ],

  dailyWrap: null,

  weeklyWrap: {
    label: "The Week That Was",
    kicker: "Weekly Wrap",
    headline: "Nifty ends the week 222.90 points or 0.87% up at 25,921.80 and the Sensex 808.25 points or 0.96% at 84,605.19, a second straight weekly gain made on Monday's IT rally and rescued on Friday by crude's 7.5% slide, after the Fed's rate hike had cost Thursday 0.94%",
    summary: "Five sessions produced one gain worth having, and it arrived on the first of them. The Nifty rose 222.90 points or 0.87% over the week to 25,921.80 and the Sensex 808.25 points or 0.96% to 84,605.19, but Monday alone accounted for 222.30 points of the Nifty's advance: Nifty IT jumped 4.62% that day, its ten constituents all higher, with Coforge +6.13%, Tech Mahindra +5.38% and HCL Technologies +5.09% leading, as overseas money rotated out of AI hardware and into asset-light service providers. Tuesday added 14.15 points and Wednesday 28.00 to the week's highest close of 25,963.35; the index never closed above 26,000. Then the US Federal Reserve raised its benchmark rate 25 basis points to 4.00-4.25% on a unanimous 12-0 vote on Wednesday night, lifted its median 2027 projection to 4.6% from 4.1%, and Thursday took 243.90 points or 0.94% off the Nifty, with Reliance Industries -3.48%, HCL Technologies -3.00% and Nifty IT -1.85%. Friday rescued the week: the Nifty opened at 25,590.35, fell to 25,549.90 and then climbed 404 points to close 202.35 points or 0.79% higher, and the Sensex turned a 522.32-point opening loss into a 765.42-point gain, because Brent fell 4.58% in the session and about 7.5% over the week to $84.77, its first close below $85 since August. The leadership was narrow and it was IT's: Nifty IT finished the week up 3.85% to 34,191.60, still about 15% below its 52-week high of 40,301.40, with Auto +2.67% and PSU Bank +2.63% behind it and Consumer Durables +1.33%, Pharma +1.29% and Defence +1.00% each about a per cent. Nifty Media was the week's worst at -3.10%, with Metal -1.35%, Energy -0.88% and Realty -0.87% also lower. The broader market lagged the benchmark all week: the Nifty 500 rose 0.67%, the Midcap 150 0.49%, the Smallcap 250 0.45% and the Next 50 0.24%, and the BSE SME index fell 0.77%. Breadth was a coin toss — 249 of the 497 Nifty 500 stocks rose and 248 fell, and the median stock was flat. The money told a cleaner story: foreign investors sold Rs 1,593.41 crore of Indian equities over the week, ending a six-week buying streak, while domestic institutions bought Rs 22,786.27 crore, their third straight week of purchases, and the rupee firmed about 55 paise to 92.43 to the dollar. Swiggy was the Nifty 500's best stock at +22.48% and PI Industries its worst at -16.62%. India VIX eased 1.39% to 14.85. The week's gain is 1.7% short of the 52-week high of 26,373.20, and the next test is Monday's November CPI, the first full inflation print after the RBI's 50-basis-point hike to 6% on 4 December.",
    stats: [
      "Nifty +0.87%",
      "Sensex +0.96%"
    ],
    statsLabel: "Five sessions"
  },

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
      note: "A rally sold into the close, and the third straight gain for the Nifty but only by 14 points. The index opened at 25,885.15, fell to 25,873.95 and then ran to 26,142.05 — 0.85% up, and the week's high — before the afternoon took it back to 25,935.35, a gain of 14.15 points or 0.05%. The Sensex never held the flat line after lunch and closed 71.19 points or 0.08% lower at 84,406.94, after touching 85,230.97; it opened at 84,438.34 against a 84,478.13 previous close. The leadership was domestic: Consumer Durables +2.18% to 39,159.30, Realty +2.03% to 953.95, Chemicals +1.76% to 29,942.75, Defence +1.14%, Auto +1.02% to 28,404.80 and IT +0.62% to 34,655.90. The drags were the state and financial names: CPSE -1.13% to 6,260.80, Media -0.98% to 1,679.05, PSU Bank -0.35% to 9,667.50, PSE -0.25%, Private Bank -0.24% to 31,731.20, Infrastructure -0.20% to 9,457.30 and Bank -0.17% to 64,155.65. Titan +3.43% and HCL Tech +2.84% were the largest Nifty 50 gainers, Bharat Electronics -2.77% and Axis Bank -1.82% the largest falls. The broader market beat the benchmark: Nifty 500 24,287.60 (+0.21%), Midcap 150 22,980.35 (+0.74%), Smallcap 250 18,167.90 (+0.18%), BSE SME 1,13,748.28 (+0.13%). Breadth was 1,882 up to 1,752 down on NSE, the median Nifty 500 stock gained 0.19%, and India VIX fell 3.59% to 14.42. It was the first weekly expiry settled under the new closing auction and the day before the US Federal Reserve's decision. (NSE's index watch file for every index level, percentage, open, high, low and previous close above; Capital Market, India Today, Moneycontrol, The Hindu BusinessLine, The Times of India, Upstox, NDTV Profit, Trendlyne, Kotak Neo and Business Today for the two benchmark closes and point changes; flashfinance for the sector percentages, the breadth, the median move and the constituent closes; researchandinvest and MarketPing for the sector levels; BSE's index summary file for the BSE SME close.)"
    },

    {
      date: "2026-12-09",
      label: "Wed 9 Dec",
      niftyClose: 25963.35,
      niftyChangePct: 0.11,
      sensexChangePct: 0.13,
      note: "A fourth straight gain for the Nifty, the smallest of the run, and one that was twice as big at ten in the morning. The index opened at 25,937.90, ran to 26,041.85 and closed at 25,963.35, up 28.00 points or 0.11%, 78.50 points under the high and 123 points above the 25,840.20 low — the week's highest close. The Sensex opened 344.70 points higher at 84,751.64, touched 84,925.69 and closed at 84,512.45, up 105.51 points or 0.13%, having traded down to 84,383.00. One sector carried it and the rest of the board did not: Nifty IT +1.41% to 35,143.75, a fourth consecutive gain and 8.85% across the four, with Eternal +6.05% at a 52-week high on reports of an Instamart retreat from smaller cities, HCL Technologies +3.19%, Power Grid +2.44%, Infosys +1.94% and TCS +0.92%; PSU Bank +1.36% to 9,798.75 and Pharma +0.28% were the only other gainers of size. The consumer block was sold: Consumer Durables -1.67% to 38,509.15, Realty -1.25% to 942.05, FMCG -0.83% to 49,262.65, Cement -0.78%, Auto -0.51% and Metal -0.51%, and Adani Enterprises -2.06%, ONGC -1.52% and NTPC -1.46% were the largest Nifty 50 falls. The broader market split along the same line: Nifty 500 24,307.75 (+0.08%), Smallcap 250 18,253.10 (+0.47%), Midcap 150 22,965.20 (-0.07%) and Next 50 73,678.75 (-0.13%), with only 230 of 497 Nifty 500 stocks up, 267 down and the median stock 0.16% lower. NSE breadth was 1,669 advances to 1,948 declines. India VIX closed 0.14% higher at 14.45, its first rise in four sessions. Foreign investors sold Rs 10,230 crore on 8 December and domestic institutions bought Rs 14,879 crore, and the US Federal Reserve's decision was due after the Indian close. (researchandinvest's index table for the 25,963.35 close, the 26,041.85 high, the 25,840.20 low and the 25,935.35 previous close; NDTV Profit, Moneycontrol, The Hindu BusinessLine, Business Standard, The Tribune, Hindustan Times, India Today, CNBC-TV18, Trendlyne, Capital Market, Upstox and Angel One for the two benchmark closes and point changes; flashfinance for the sector percentages, the breadth, the median move and the constituent closes; Capital Market and Business Standard for the NSE breadth; the NSE FII and DII page and Marketcalls for the 8 December flows; BSE's index summary file for the BSE SME close.)"
    },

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
    }
  ],

  sectors: [
    {
      name: "Nifty IT",
      changePct: 3.85,
      note: "34,191.60, up 3.85% for the week — the best sector on the board, and a third straight weekly gain. Almost all of it was Monday's 4.62% to 34,443.95, with all ten constituents higher; Tuesday added 0.62%, Wednesday 1.41% to 35,143.75, a fourth consecutive gain and 8.85% across the four, before Thursday's 1.85% fall after the Fed and Friday's 0.88% fall with the global AI trade. The driver was rotation, not an Indian order book: overseas funds moved from AI hardware into asset-light service providers, which is how Nifty IT rose 3.85% in a week when Nasdaq fell 3.03% on Thursday alone. The constituents did the work — HCL Technologies +6.76%, Coforge +6.93%, KPIT Technologies +9.21%, Tech Mahindra +4.55%, TCS +3.95% and Infosys +2.79% — and the index is still about 15% below its 52-week high of 40,301.40. (Business Standard for the 34,191.60 close, the +3.85%, the best-sector tag and the 15% gap to the 40,301.40 high; MarketCue and Marketcalls for the same +3.85% at the top of the weekly sector table; flashfinance for the daily sector percentages; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Auto",
      changePct: 2.67,
      note: "Up 2.67% for the week, second on the board and the cleanest read on crude. Brent's 7.5% weekly fall to $84.77 lowers freight, paint, tyre and fuel input costs and eases the inflation worry the RBI's 50-basis-point hike to 6% on 4 December created. The week was uneven: Tuesday +1.02% to 28,404.80, Wednesday -0.51%, a fall with the benchmark on Thursday, and Friday +1.64% to 28,700.35 as the recovery ran. The Nifty 500's auto names were among the week's best performers of any sector: Craftsman Automation +11.85%, Apollo Tyres +11.05%, Endurance Technologies +9.01%, Ceat +7.25% and Force Motors +7.30%, with Bajaj Auto +4.22%, Mahindra & Mahindra +2.81%, Tata Motors PV +2.95% and Maruti Suzuki +1.69% from the benchmark. (MarketCue and Marketcalls for the +2.67%; flashfinance for the daily sector percentages and the 28,700.35 Friday level; Oquilia for the constituent weekly returns; Business Standard for Vinod Nair's comment that autos gained on lower input costs.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 2.63,
      note: "Up 2.63% for the week, third on the board and the week's quiet winner. It fell 0.35% on Tuesday to 9,667.50, then rose 1.36% on Wednesday to 9,798.75 while the rest of the financial board was flat. Geojit's Vinod Nair put it down to robust credit growth, healthy asset quality and the margin tailwind of higher rates — the one part of the market the Fed's hike and the RBI's 4 December hike helped rather than hurt. Bank of India was among Moneycontrol's top contributors to the Nifty Midcap 100's 0.5% weekly gain, and Central Bank of India +8.24% and Bank of Maharashtra +7.17% were among the Nifty 500's twenty best stocks of the week. (MarketCue and Marketcalls for the +2.63%; flashfinance for the daily sector levels; Business Standard for the Geojit comment; Moneycontrol for the Midcap 100 contributors; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Chemicals",
      changePct: 1.86,
      note: "Up 1.86% for the week, fourth on the board, and the only NSE sectoral index that rose on Thursday, by 0.03% to 29,832.05, when Defence +0.35% and Transport +0.01% were the only other green marks on flashfinance's board. The gains were in the speciality end rather than the commodity one: Swan Corp +12.22%, Himadri Speciality Chemical +11.19%, Gujarat Fluorochemicals +9.41% and Jubilant Ingrevia, which gave back 2.67% on Friday, were the names that set the pace. Tuesday was the big day, +1.76% to 29,942.75, when the whole domestic-cyclical block was bid. (MarketCue for the +1.86%; flashfinance for the Thursday sector board and the 29,832.05 level; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Services Sector",
      changePct: 1.82,
      note: "Up 1.82% for the week. This is the index that holds the consumer and travel services names, and it did well for the same reason autos did: fuel. InterGlobe Aviation rose 4.61% over the week to Rs 5,820.00, a fresh 52-week high, with Friday's 2.75% gain the fifth-best in the Nifty 50, because jet fuel is an airline's largest cost after aircraft and Brent closed below $85 for the first time since August. (MarketCue for the +1.82%; Oquilia for the InterGlobe weekly return and the 52-week-high reading; NSE's index watch for the Friday close of Rs 5,820.00.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: 1.33,
      note: "Up 1.33% for the week, and the most volatile sector on the board: +2.18% on Tuesday to 39,159.30 and -1.67% on Wednesday to 38,509.15. Titan carried it, rising 5.18% over the week to Rs 4,811.80 as falling gold prices revived jewellery buying ahead of the wedding season, and it was the third-best stock in the Nifty 50. Crompton Greaves Consumer Electricals +4.97% on Friday was the sector's best single session. Berger Paints -7.60% was the week's eighth-worst Nifty 500 stock, so the sector's 1.33% hides a wide spread. (MarketCue and Moneycontrol for the +1.33% and the ~1% consumer-durables gain; flashfinance for the daily levels; Marketcalls and Oquilia for Titan's 5.18%; Oquilia for Berger Paints at -7.60%.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 1.29,
      note: "Up 1.29% for the week, with the gains spread across the mid and small pharma names rather than the large ones: Cohance Lifesciences +11.16%, Sai Life Sciences +8.01% and Biocon +7.90% were all among the Nifty 500's twenty best stocks of the week. Monday's 1.66% was the sector's big session, and it held through Thursday when 16 of the 18 large sector indices fell. Dr Reddy's Laboratories -3.47% on Friday to Rs 1,367.80 and -1.14% over the week was the exception, and it was the worst Nifty 50 stock on Friday. (MarketCue and Moneycontrol for the +1.29%; flashfinance for Monday's 1.66% and Friday's sector board; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty India Defence",
      changePct: 1.0,
      note: "Up 1.00% for the week, in line with Moneycontrol's read that the defence index advanced around a per cent. It rose 1.14% on Tuesday and 0.35% on Thursday, when almost everything else fell. Bharat Electronics +1.85% on Thursday and +0.11% over the week was the benchmark's defence proxy, and Data Patterns +2.31% on Friday was the sector's best session of the last day. (MarketCue for the +1.00%; Moneycontrol for the ~1% defence gain; flashfinance for the daily percentages; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 0.97,
      note: "Up 0.97% for the week, just behind pharma and for the same reason — the hospital and diagnostics names did less than the drug makers. It rose 1.33% on Monday and held through Thursday. The week's healthcare winners were in the smaller names: Cohance Lifesciences +11.16%, Sai Life Sciences +8.01% and Biocon +7.90%, while Max Healthcare fell 0.54% over the week despite a 16.55% one-month gain. (MarketCue for the +0.97%; flashfinance for Monday's 1.33%; Oquilia for the constituent weekly and monthly returns.)"
    },
    {
      name: "Nifty Bank",
      changePct: 0.68,
      note: "64,552.90, up 0.68% for the week, and the sector that did the most for the Sensex on the last day: the five banks in the Nifty 50 added Rs 64,775 crore of market value on Friday, 50.6% of the index's Rs 1.28 trillion gain that session, against 16% the previous week. The week itself was thin — Bank -0.17% on Tuesday to 64,155.65, flat through the Fed, and then Friday's 1.07% gain. Axis Bank +1.70% over the week to Rs 1,467.50, a 52-week high, and HDFC Bank +0.64% and ICICI Bank +0.66% were the leaders. (Marketcalls for the 64,552.90 close and the +0.68%; Business Standard for the Rs 64,775 crore and 50.6% figures; flashfinance for the daily levels; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 0.65,
      note: "Up 0.65% for the week, a little behind the banks it contains, because the insurance and capital-market names inside it lagged. Friday was its day: +1.39% from 28,524.75 to 28,920.05 as foreign money bought the financials. Over the week the winners were Bajaj Finserv +4.98%, HDFC Life +2.77% and Bajaj Finance +3.35%, against SBI Life -2.10%, Kotak Mahindra Bank -1.78% and Jio Financial -1.57%, so the sector's small gain was a sum of offsetting moves. (MarketCue for the +0.65%; NSE's index watch for Friday's 28,920.05 close and the +1.39%; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: 0.27,
      note: "31,932.85 on Friday, up 1.50% in that session, but only 0.27% for the week — the sector gave back on Tuesday and Wednesday what it made on Friday. Private Bank -0.12% on Monday, -0.24% on Tuesday to 31,731.20, and then the Friday reversal, led by Axis Bank +3.05% to Rs 1,467.50, Bajaj Finance +2.11%, Kotak Mahindra Bank +2.06%, HDFC Bank +2.03% and Bajaj Finserv +1.61%. It closed 0.4% below its 52-week high of 32,056.30, the tightest gap to a high of any sector this week. (MarketCue for the +0.27%; NSE's index watch for the Friday close, the +1.50% and the 52-week high; flashfinance for the daily levels; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Capital Markets",
      changePct: 0.15,
      note: "Up 0.15% for the week, the last of the gainers and a thin one. The exchange and depository names that dominate it had a mixed week: CDSL fell 2.98% on Friday and BSE Ltd 0.88% over the week, while the broking and wealth names were flat to higher. It is the smallest move on the board among the positive sectors and it says as much about the absence of news as about the bid. (MarketCue for the +0.15%; flashfinance for the daily constituent moves; Oquilia for the BSE Ltd weekly return.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.12,
      note: "Down 0.12% for the week, the first of the losers and barely one. Wednesday was the damage — -0.83% to 49,262.65 as the consumer block was sold after the Fed — and the sector never fully recovered it. Patanjali Foods -15.14% was the week's second-worst Nifty 500 stock and did most of the arithmetic, while Hindustan Unilever -0.37%, Nestle India -0.50% and ITC +1.11% cancelled each other out. (MarketCue for the -0.12%; flashfinance for Wednesday's 49,262.65 close and the -0.83%; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -0.48,
      note: "Down 0.48% for the week, which is the paradox of a week in which crude fell 7.5%: cheaper crude helps the refiners' margins on paper but marks down the upstream producers and the gas price realisations. Thursday was the worst day, -1.46%, with ONGC -1.52% and Reliance Industries -3.48%; Friday's 3.11% gain in BPCL and 2.26% in HPCL were the refiners' rebound. Reliance Industries ended the week 4.24% lower at Rs 1,284.70 after it agreed to settle the KG-D6 gas migration claims with the government for Rs 16,371 crore. (MarketCue for the -0.48%; flashfinance for Thursday's -1.46% and Friday's constituent moves; Oquilia and Marketcalls for Reliance's -4.24% and the KG-D6 settlement.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: -0.52,
      note: "Down 0.52% for the week, with the damage in the capital-goods and power names rather than the builders. It fell 0.20% on Tuesday to 9,457.30 and 1.33% on Thursday, the fifth-worst sector that day, as the electrical-equipment complex was sold with the global AI capital-spending trade: GE Vernova T&D -4.04% and Hitachi Energy India -3.49% on Friday alone, Adani Ports -2.32% over the week and NTPC -1.18%. (MarketCue for the -0.52%; flashfinance for Tuesday's 9,457.30 close and Thursday's -1.33%; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.87,
      note: "Down 0.87% for the week despite rising 1.13% on Friday — the sector's problem was the two days either side of it. Realty fell 2.04% on Monday with only 2 of its 10 constituents up, the worst sector of the first session, then rose 2.03% on Tuesday to 953.95, fell 1.25% on Wednesday to 942.05 and recovered 1.13% on Friday. A rate-sensitive sector with a 50-basis-point RBI hike on 4 December and a 25-basis-point Fed hike on Wednesday night has no reason to lead, and it did not. (MarketCue for the -0.87%; flashfinance for the daily sector percentages and the 942.05 and 953.95 closes; Angel One for Monday's 2-of-10 breadth.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.88,
      note: "Down 0.88% for the week, and one name explains most of it: Reliance Industries, the index's heaviest weight, fell 4.24% over the five sessions to Rs 1,284.70 after the Rs 16,371 crore KG-D6 settlement with the government, payable in two instalments, and its fourth consecutive fall on Thursday. The power names did better — Power Grid +1.49% over the week — but not enough to offset it. (MarketCue for the -0.88%; Marketcalls and Oquilia for Reliance's -4.24% and the settlement; Oquilia for Power Grid's +1.49%.)"
    },
    {
      name: "Nifty Metal",
      changePct: -1.35,
      note: "Down 1.35% for the week and 1.62% on Thursday alone, to 11,744.85, the day the Fed raised rates and the dollar trade turned: JSW Steel -3.21%, Hindalco -1.92%, and Tata Steel -0.37% over the week. Friday brought no relief, -0.87%, as the AI-linked selling spread to anything cyclical. PTC Industries -9.68% and Vedanta Aluminium -7.83% were the week's third and seventh-worst Nifty 500 stocks. (MarketCue for the -1.35%; flashfinance for Thursday's 11,744.85 close, the -1.62% and Friday's -0.87%; Oquilia for the constituent weekly returns.)"
    },
    {
      name: "Nifty Media",
      changePct: -3.10,
      note: "The week's worst sector by a distance, down 3.10%. It fell 0.98% on Tuesday to 1,679.05, 1.91% on Thursday — the worst sector that day — and kept falling on Friday, when Sun TV Network lost 2.49% to Rs 600.00 and ended the week 6.99% lower, the ninth-worst stock in the Nifty 500. Prime Focus +4.94% on Friday was the exception in an index that has no bid. (MarketCue for the -3.10%; flashfinance for the daily sector percentages, Thursday's -1.91% and the 1,679.05 close; Oquilia for Sun TV's -6.99% weekly and Prime Focus's Friday move.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "week",
    gainers: [
      {
        name: "Swiggy",
        changePct: 22.48,
        cap: "Midcap",
        note: "Rs 217.23, up 22.48% over the five sessions from the 4 December close — the biggest weekly gain in the Nifty 500, on a Rs 47,933 crore market cap that puts it in the mid-cap band, and Rs 5,264 crore of traded value on Friday alone, the highest turnover of any gainer that session. It was the index's best stock on Friday too, +12.67%, its third straight session of gains and about 24% across the three. Moneycontrol lists it first among the top contributors to the Nifty Midcap 100's 0.5% weekly gain, which is the clearest statement of what the week's rotation into consumer-internet names did for it. (Oquilia's Nifty 500 top-gainers table for the +22.48% and the Rs 217.23 close; flashfinance for the Friday close, the Rs 5,264 crore traded value and the Rs 47,933 crore market cap; Moneycontrol for the Midcap 100 contribution; Zee Business lists Swiggy first among the Nifty 500's weekly leaders.)"
      },
      {
        name: "Black Box",
        changePct: 18.26,
        cap: "Smallcap",
        note: "Rs 1,076.10, up 18.26% for the week on a Rs 13,950 crore market cap and Rs 205 crore of traded value on Friday — the second-biggest weekly gain in the Nifty 500, and an IT services name in a week when Nifty IT rose 3.85%, so it ran roughly five times its sector. The shape is unusual: it fell 4.44% on Friday, which means the whole gain was made between Monday and Thursday, and it sits 4.4% below its 52-week high, the closest of any stock on either of this week's lists. (Oquilia's Nifty 500 top-gainers table for the +18.26% and the Rs 1,076.10 close; flashfinance for the Friday -4.44%, the Rs 205 crore traded value and the Rs 13,950 crore market cap; Business Standard and LiveMint for the rotation into IT services that lifted the sector 3.85%.)"
      },
      {
        name: "Capri Global Capital",
        changePct: 14.90,
        cap: "Midcap",
        note: "Rs 247.25, up 14.90% for the week on a Rs 22,951 crore market cap, with Rs 149 crore traded on Friday and a 3.03% gain that session — the third-biggest weekly gain in the Nifty 500 and the best of the financial names. It sits 11.7% below its 52-week high and is up just 1.19% over a month, so the week's move is a break from a flat month rather than the top of a run; no company-specific trigger was found in the coverage checked. (Oquilia's Nifty 500 top-gainers table for the +14.90%, the Rs 247.25 close and the 1-month and 52-week-high columns; flashfinance for the Friday +3.03%, the Rs 149 crore traded value and the Rs 22,951 crore market cap; Zee Business names Capri Global among the Nifty 500's weekly leaders.)"
      },
      {
        name: "Swan Corp",
        changePct: 12.22,
        cap: "Smallcap",
        note: "Rs 269.01, up 12.22% for the week on a Rs 8,429 crore market cap, the smallest company in either of this week's lists, with Rs 45 crore traded on Friday and a 3.25% gain that session. It is a chemicals and oil-and-gas name and it rose 12.22% in a week when Nifty Oil & Gas fell 0.48% and Nifty Chemicals rose 1.86%, so it moved on its own account rather than with either sector; the trigger was not identified in the coverage checked. It is 43.6% below its 52-week high. (Oquilia's Nifty 500 top-gainers table for the +12.22%, the Rs 269.01 close and the 52-week-high column; flashfinance for the Friday +3.25%, the Rs 45 crore traded value and the Rs 8,429 crore market cap, which lists it under Oil & Gas against Oquilia's Chemicals; MarketCue for the sector week changes.)"
      },
      {
        name: "Craftsman Automation",
        changePct: 11.85,
        cap: "Midcap",
        note: "Rs 13,606.00, up 11.85% for the week to a fresh 52-week high — the only stock on either list at its high — on a Rs 28,741 crore market cap and Rs 283 crore of traded value on Friday, when it rose 6.81%. It is the Coimbatore auto-ancillary and precision-components maker, and the week gave it both of its tailwinds: Nifty Auto rose 2.67% and Brent fell 7.5% to $84.77, which lowers the cost of everything it buys. It is up 27.47% in a month. (Oquilia's Nifty 500 top-gainers table for the +11.85%, the Rs 13,606.00 close, the 0.00% gap to the 52-week high and the 1-month +27.47%; flashfinance for the Friday +6.81%, the Rs 283 crore traded value and the Rs 28,741 crore market cap; MarketCue for the Auto sector's +2.67%.)"
      }
    ],
    losers: [
      {
        name: "PI Industries",
        changePct: -16.62,
        cap: "Midcap",
        note: "Rs 1,348.10, down 16.62% over the week from the 4 December close — the worst stock in the Nifty 500, on a Rs 30,699 crore market cap and Rs 1,121 crore of traded value on Friday, when it fell 15.27% in a single session. Two brokerage notes landed on the same molecule: BofA Securities cut the stock to Underperform from Buy, and a 360 ONE WAM note questioned the pricing of its Axeev pipeline. It is down 23.45% over a month and 59.3% below its 52-week high, so the week accelerated an existing de-rating rather than starting one. (Oquilia's Nifty 500 top-losers table for the -16.62%, the Rs 1,348.10 close, the 1-month -23.45% and the 52-week-high -59.3%; flashfinance for the Friday -15.27%, the Rs 1,121 crore traded value and the Rs 30,699 crore market cap; the BofA downgrade and the 360 ONE WAM note as reported on 11 December.)"
      },
      {
        name: "Patanjali Foods",
        changePct: -15.14,
        cap: "Midcap",
        note: "Rs 333.50, down 15.14% for the week on a Rs 37,681 crore market cap, with Rs 589 crore traded on Friday, when it fell 15.47% — the biggest single-session fall in the Nifty 500 — on volume 6.8 times its 20-day average. No confirmed company-specific trigger appeared in the coverage checked, which is why the week's second-worst stock is also its least explained. It opened Friday at Rs 394.35 and closed at Rs 333.50, and it is down 22.44% over a month. (Oquilia's Nifty 500 top-losers table for the -15.14%, the Rs 333.50 close and the 1-month -22.44%; flashfinance for the Friday -15.47%, the Rs 589 crore traded value and the Rs 37,681 crore market cap; the volume multiple and the Rs 394.35 open from the 11 December session coverage.)"
      },
      {
        name: "PTC Industries",
        changePct: -9.68,
        cap: "Midcap",
        note: "Rs 24,950.00, down 9.68% for the week on a Rs 36,900 crore market cap, with Rs 148 crore traded on Friday, when it rose 2.19% — so, like Black Box on the other side of the table, the whole move happened between Monday and Thursday. It is a precision-casting name classified under metals and capital goods, and the week was bad for both: Nifty Metal fell 1.35% and the capital-goods complex was sold with the AI spending trade. It sits 9.7% below its 52-week high and is still up 3.44% over a month. (Oquilia's Nifty 500 top-losers table for the -9.68%, the Rs 24,950.00 close, the 1-month +3.44% and the 52-week-high -9.68%; flashfinance for the Friday +2.19%, the Rs 148 crore traded value and the Rs 36,900 crore market cap; MarketCue for the Metal sector's -1.35%.)"
      },
      {
        name: "Chennai Petroleum Corporation",
        changePct: -8.39,
        cap: "Smallcap",
        note: "Rs 1,174.80, down 8.39% for the week on a market cap of about Rs 17,500 crore, with Rs 200 crore of turnover on Friday, when it fell 1.62% to close 1.6% below its own VWAP. It is a refiner, and the week marked crude down hard — Brent's 7.5% fall to $84.77 was the biggest single force in the Indian market — so the stock moved against the benchmark while its sector, Oil & Gas, fell only 0.48%. It is down 19.77% over a month and 27.77% below its 52-week high, with a 13% dividend yield at this price. (Oquilia's Nifty 500 top-losers table for the -8.39%, the Rs 1,174.80 close, the 1-month -19.77% and the 52-week-high -27.77%; Business Standard and Screener.in for the market cap of Rs 17,506 crore and Rs 17,494 crore; oicharts for the Rs 200 crore turnover, the VWAP comparison and the dividend yield; Marketcalls for Brent at $84.77.)"
      },
      {
        name: "Sterlite Technologies",
        changePct: -8.06,
        cap: "Midcap",
        note: "Rs 584.90, down 8.06% for the week on a Rs 51,665 crore market cap and Rs 103 crore of traded value on Friday, when it fell 4.99% — the third-worst stock in the index that session. It makes optical fibre and cables, which puts it inside the electrical-equipment and data-centre supply chain that was sold all week as the global AI capital-spending trade unwound: GE Vernova T&D -4.04% and Hitachi Energy India -3.49% fell with it on Friday. It is down 16.97% over a month and 42.5% below its 52-week high. (Oquilia's Nifty 500 top-losers table for the -8.06%, the Rs 584.90 close, the 1-month -16.97% and the 52-week-high -42.5%; flashfinance for the Friday -4.99%, the Rs 103 crore traded value and the Rs 51,665 crore market cap; flashfinance's Friday loser table for the GE Vernova and Hitachi Energy falls.)"
      }
    ],
    source: "Oquilia's Nifty 500 top-gainers and top-losers tables for the week of 7 December 2026, which chain-link NSE closing prices from the 4 December 2026 close to the 11 December 2026 close, adjusted on each ex-date for splits, bonuses and rights, and rank all 497 traded Nifty 500 constituents — the full 500-stock universe, not the Nifty 50, Midcap 100 or Smallcap 100, which is how names outside those sub-indices such as Sun TV Network (-6.99%, ninth-worst) and Swan Corp (+12.22%, fourth-best) make the scan. Zee Business independently names Swiggy, Capri Global and Craftsman Auto among the same five weekly leaders and PI Industries, Patanjali Foods, PTC Industries, Chennai Petroleum and Sterlite Tech as the five laggards. Prices, Friday's traded value and the market caps used for the cap bands are from flashfinance's Nifty 500 tables at the 11 December close, cross-read against INDmoney and Upstox; the 249-of-497 breadth and the flat median come from Oquilia. Market caps of Rs 22,000 crore and above are shown as mid-cap and below that as small-cap, the same cut this page used on Friday."
  },

  watch: [
    {
      title: "Monday's November CPI is the week's real event, and it lands after a 50-basis-point RBI hike",
      detail: "India's November consumer price index is due on Monday 14 December, the first full inflation print after the RBI raised its repo rate 50 basis points to 6% on 4 December. The week's equity story was crude — Brent down 7.5% to $84.77, its first close below $85 since August — and cheaper crude feeds into the inflation number with a lag of one to two months, so Monday's print is the first chance to see whether the RBI's hike looks early or late. A hot number reopens the question of a second hike in February; a soft one lets the market go back to testing 26,000, which it has failed to close above for a month."
    },
    {
      title: "The Nifty has now spent a month under 26,000 — the fifth attempt comes with a 25,669-26,215 options range",
      detail: "The week's highest close was 25,963.35 on Wednesday and its highest intraday level 26,142.05 on Tuesday, and the index still finished 1.7% below its 52-week high of 26,373.20. MarketCue's straddle-implied range for Tuesday 15 December's weekly expiry is 25,669 to 26,215, or plus or minus 1.05%, which is the options market saying the same thing the cash market has said for four weeks: no breakout, no breakdown. LiveMint's read is that the range reflects a tug of war between resilient domestic fundamentals and tighter financial conditions, elevated inflation and a deluge of fresh equity supply — equity mutual fund inflows fell about 80% in November to roughly Rs 7,000 crore while IPOs raised $4.6 billion, with more than 20 companies eyeing December listings."
    },
    {
      title: "Foreign money has stopped buying, and the week's Rs 22,786 crore of DII money is what held the market up",
      detail: "FIIs sold Rs 1,593.41 crore of Indian equities over the week, ending a six-week buying streak, and sold Rs 444 crore on Friday alone; DIIs bought Rs 22,786.27 crore, their third straight week of net purchases, and Rs 1,272 crore of it on Friday. That is the single most important thing to watch next week: the market rose 0.87% while foreign money was leaving, and it rose because domestic institutions absorbed the exit — including Tuesday's Rs 10,230 crore FII sale, which DIIs covered with Rs 14,879 crore. If the DII bid thins while FIIs keep selling, the 25,669 level on the options range becomes the number that matters."
    },
    {
      title: "IT is up 3.85% in a week when Nasdaq fell 3.16% — the rotation is the trade, and it is not an Indian one",
      detail: "Nifty IT was the week's best sector at +3.85% to 34,191.60 and is still about 15% below its 52-week high of 40,301.40, while the S&P 500 fell 3.16% and the Nikkei 3.97% over the same five sessions. Geojit's Vinod Nair attributes it to overseas funds rotating from AI hardware towards asset-light service providers, which is a positioning trade rather than an earnings one — no Nifty 50 company reports next week. The test is whether the rotation survives another global sell-off: it did on Monday, when IT rose 4.62% while the AI trade was being sold, and it did not on Thursday and Friday, when the same stocks gave back 2.7%."
    },
    {
      title: "The BSE SME index has fallen two of the last three weeks and is 7.8% off its high — the small platform is the market's weakest corner",
      detail: "The BSE SME index closed the week at 1,13,673.44, down 0.77%, the only one of this page's five cards lower on the week, and it is 7.8% below its 52-week high of 1,23,353.65 and 3.39% lower over a month. Friday's breadth was positive — 60 advances to 82 declines on INDmoney's count — but that came after a 0.70% fall on Thursday and an 0.83% fall on Monday. When the main market is being carried by large-cap IT and banks and the SME platform is falling, the marginal buyer is absent; the November CPI and the December IPO calendar are the two things most likely to change that."
    }
  ],

  reads: [
    {
      title: "Indices end higher after a volatile week",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/the-week-that-was-news/indices-end-higher-after-a-volatile-week/1754242"
    },
    {
      title: "Markets log weekly gains amid inflation concerns as oil prices decline",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/markets-log-weekly-gains-amid-inflation-concerns-as-oil-prices-decline-126121101327_1.html"
    },
    {
      title: "Market extends winning streak for second week; rupee gains, IT stocks shine",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/photos/business/stocks/market-extends-winning-streak-for-second-week-rupee-gains-it-stocks-shine-14102123.html"
    },
    {
      title: "Pulse of the Street: Nifty defies global sell-off to gain 1% this week but struggles to cross 26,000",
      source: "LiveMint",
      url: "https://www.livemint.com/market/stock-market-news/pulse-of-the-street-nifty-global-selloff-it-stocks-ai-spending-sticky-inflation-fresh-listings-range-bound-11796992685615.html"
    },
    {
      title: "Nifty50 logs 2nd weekly gain as crude oil cools; Sandeep Jain, Shivangi Sarda share picks for Monday",
      source: "Zee Business",
      url: "https://www.zeebiz.com/market-news/news-share-market-weekly-wrap-nifty50-sensex-log-2nd-weekly-gain-amid-falling-crude-sandeep-jain-shivangi-sarda-recommendations-for-monday-trade-dec-14-406908"
    }
  ],

  ratio: {
    name: "Cash Conversion Ratio",
    category: "Cash quality / earnings",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 325 is PDF p. 295, and printed p. 318 is PDF p. 288 — so in the PDF every page cited below is 30 lower than the printed page. Same company as last week, a new ratio: this is the third in the series on Infosys, and it stays on the same audited statements so the numbers can be read against each other.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Cash conversion ratio = net cash generated by operating activities ÷ profit for the year. It answers one question: for every Rs 100 of accounting profit the company reported, how many rupees of actual operating cash did it collect? A ratio of 100% means the profit was real cash; below 100% means profit sits in receivables, inventory or unbilled work; above 100% is normal for an asset-light business and comes from the non-cash charges — depreciation and amortisation, stock compensation — that are subtracted in the profit line and added back in the cash flow. The variant below the main answer swaps the numerator for free cash flow, which is operating cash less capital expenditure, and that is the number that pays dividends and buybacks.",
    formulaNote: "Two choices sit inside this one division. (1) Which profit. The answer uses profit for the year, which is after the Rs 1,289 crore exceptional charge for the Labour Codes, because that charge is a real cost incurred in FY26 and it is the line the cash flow statement starts from; the pre-exceptional profit before tax is a different ratio and is not used here. (2) Which cash. Net cash generated by operating activities is after income taxes paid — Rs 8,648 crore in FY26 against Rs 5,602 crore in FY25 — so the ratio already carries the tax the company actually wrote out, which is why it fell even though profit rose. One warning on the free-cash-flow variant: the report's own headline FCF chart (Rs 33,097 crore in FY26, shown as 112.3% of net profit) is defined on the IFRS cash flow statement, not the Ind AS one, so it does not equal Ind AS operating cash of 33,986 less the Ind AS capex of 2,727. This page uses the Ind AS statements throughout, and Screener.in's free-cash-flow row agrees with that Ind AS arithmetic to the rupee.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Net cash generated by operating activities, FY26 — the numerator",
        value: "Rs 33,986 crore",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows, after income taxes paid"
      },
      {
        label: "Profit for the year, FY26 — the denominator",
        value: "Rs 29,474 crore",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows, first line; the same figure closes the Consolidated Statement of Profit and Loss, p. 318 (PDF p. 288)"
      },
      {
        label: "Net cash generated by operating activities, FY25 — prior-year column, for the year-on-year comparison",
        value: "Rs 35,694 crore",
        page: "p. 325 (PDF p. 295) — prior-year column of the same line"
      },
      {
        label: "Profit for the year, FY25 — prior-year column",
        value: "Rs 26,750 crore",
        page: "p. 325 (PDF p. 295) — prior-year column of the first line"
      },
      {
        label: "Depreciation and amortisation, FY26 — the largest non-cash add-back, and why the ratio can exceed 100%",
        value: "Rs 4,902 crore",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows, adjustments to reconcile net profit"
      },
      {
        label: "Stock compensation expense, FY26 — the other non-cash add-back",
        value: "Rs 952 crore",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows, adjustments to reconcile net profit"
      },
      {
        label: "Income taxes paid, FY26 — the line that turns cash generated from operations into operating cash",
        value: "Rs 8,648 crore",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows; cash generated from operations before it is Rs 42,634 crore"
      },
      {
        label: "Trade receivables and unbilled revenue, change in FY26 — the working-capital drag",
        value: "Rs (5,177) crore",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows, changes in assets and liabilities"
      },
      {
        label: "Expenditure on property, plant and equipment and intangibles, net of sale proceeds, FY26 — capital expenditure for the free-cash-flow variant",
        value: "Rs 2,727 crore",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows, cash flows from investing activities, first line"
      },
      {
        label: "The same capital expenditure, FY25 — for the prior-year free-cash-flow variant",
        value: "Rs 2,237 crore",
        page: "p. 325 (PDF p. 295) — prior-year column of the same line"
      },
      {
        label: "Revenue from operations, FY26 — to express the operating cash as a share of the top line",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      }
    ],
    working: "Step 1 — Divide operating cash by profit for the year, FY26: 33,986 ÷ 29,474 = 1.1531, so 115.31% (both printed p. 325, PDF p. 295). Step 2 — Do the same for FY25: 35,694 ÷ 26,750 = 1.3344, so 133.44%. The ratio fell 18.13 percentage points in a year in which profit rose 10.2%. Step 3 — Build the free-cash-flow variant: 33,986 − 2,727 = 31,259, and 31,259 ÷ 29,474 = 1.0606, so 106.06%; for FY25, 35,694 − 2,237 = 33,457, and 33,457 ÷ 26,750 = 1.2507, so 125.07%. Step 4 — Check the numerator is complete: cash generated from operations of 42,634 less income taxes paid of 8,648 gives 33,986, and that 42,634 is 29,474 of profit plus 10,521 of tax expense, 4,902 of depreciation, 952 of stock compensation, 954 of exchange differences and 881 of other adjustments, less 2,630 of interest and dividend income, plus a net 2,639 outflow on working capital (receivables and unbilled revenue −5,177, loans and other assets −2,645, trade payables −26, other liabilities and provisions +5,209). Step 5 — Express the operating cash against the top line: 33,986 ÷ 1,78,650 = 19.02%, against 35,694 ÷ 1,62,990 = 21.90% in FY25.",
    result: "115.31% — for every Rs 100 of FY26 accounting profit, Infosys collected Rs 115.31 of operating cash. On the free-cash-flow variant the answer is 106.06%, which means the business still funded all of its capital spending out of the year's operations and had Rs 31,259 crore left over. Both numbers fell from FY25's 133.44% and 125.07%, and most of the fall is explained by two lines: income taxes paid rose from Rs 5,602 crore to Rs 8,648 crore, and the net working-capital outflow widened from Rs 295 crore to Rs 2,639 crore as receivables and unbilled revenue absorbed Rs 5,177 crore against Rs 1,769 crore the year before.",
    meaning: "A cash conversion ratio above 100% is what an asset-light services business should print, and Infosys does: the profit line has already subtracted Rs 4,902 crore of depreciation on offices and computers and Rs 952 crore of stock compensation, neither of which is cash, so the operating cash line is structurally larger than the profit line. What matters is the direction, and this year it went the wrong way — 133.44% to 115.31% — for reasons that are visible in the statement rather than hidden in an accounting policy. Tax paid rose 54% because FY25 had carried higher income-tax refunds, and receivables and unbilled revenue absorbed nearly three times as much cash as the year before, which is what happens when revenue grows 9.6% and collections lag it. A ratio in the 110s is still comfortable: it funds the dividend of Rs 18,653 crore and the buyback of Rs 18,058 crore that the financing section records, and it is the reason the balance sheet carries no borrowings. The warning line would be a ratio below 100% with receivables still rising, because that is the combination in which reported profit and collected cash start to diverge.",
    crossCheck: "Screener.in's consolidated cash-flow table carries the same two lines to the rupee — Cash from Operating Activity of Rs 33,986 crore for Mar 2026 and Rs 35,694 crore for Mar 2025, against Net Profit of Rs 29,474 crore and Rs 26,750 crore — so the ratio recomputes to 115.31% and 133.44% on a screen exactly as it does from the report, and Screener's Free Cash Flow row of Rs 31,259 crore and Rs 33,457 crore matches the Ind AS operating cash less capex computed in step 3. Trendlyne's Infosys cash-flow page needs a warning rather than a tick: it defaults to the standalone statements, where Cash from Operating Activity is Rs 28,164 crore on standalone profit of Rs 29,211 crore, so a reader who takes the first number off Trendlyne and divides it by the consolidated profit of Rs 29,474 crore will get 95.6% and the wrong answer. The audited Q4 FY26 consolidated results filed under Ind AS carry the identical statement — 29,474 of profit, 42,634 generated from operations, 8,648 of tax paid, 33,986 of operating cash, 2,727 of capex — and so do alphave.in's and TrueCAGR's consolidated tables.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Cash Flows, printed p. 325 (PDF p. 295), for profit for the year of Rs 29,474 crore and Rs 26,750 crore, income tax expense of Rs 10,521 crore, depreciation and amortisation of Rs 4,902 crore, stock compensation of Rs 952 crore, the trade receivables and unbilled revenue movement of Rs (5,177) crore, cash generated from operations of Rs 42,634 crore, income taxes paid of Rs 8,648 crore, net cash generated by operating activities of Rs 33,986 crore and Rs 35,694 crore, expenditure on property, plant and equipment and intangibles of Rs 2,727 crore and Rs 2,237 crore, payment of dividends of Rs 18,653 crore and buyback of Rs 18,058 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, the Rs 1,289 crore Labour Codes exceptional item, profit before tax of Rs 39,995 crore and profit for the year of Rs 29,474 crore; and the report's free-cash-flow chart in the Integrated Report, which states Rs 33,097 crore for fiscal 2026 at 112.3% of net profit on the IFRS definition."
  }

};
