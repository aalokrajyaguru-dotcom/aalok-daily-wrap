const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Tuesday, 1 December 2026, 5:30 PM IST — Market Close (the second session of the week)",
  asOfLabel: "Closing levels as of the 1 December 2026 close (3:30 PM IST), the second session of the week; every day move is measured from the 30 November 2026 close, and every week-to-date move from the 27 November 2026 close, the last close of the previous week. Tuesday 24 November was a market holiday for Prakash Gurpurb Sri Guru Nanak Dev, which is why the five-session board below runs 25, 26, 27 and 30 November and 1 December",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25893.25,
      dayChange: -257.3,
      dayChangePct: -0.98,
      weekChangePct: 1.12, // measured from the 27 Nov close of 25,607.20 — two sessions of the new week
      spark: [25819.25, 25884.5, 25607.2, 26150.55, 25893.25], // the last five sessions: 25, 26, 27 and 30 Nov and 1 Dec — 24 Nov was the Guru Nanak Jayanti holiday
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,893.25, down 257.30 points or 0.98% from Monday's 26,150.55 — so the index gave back about half of Monday's 543.35-point gain. It opened at 26,032.95, touched 26,077.15 in the first hour, then slid to 25,864.35 and closed 29 points above that low. Three reasons were cited across the close reports and they agree with each other: profit-taking after November's 13.43% rally, auto stocks falling on November sales data that came in below estimates, and Brent near $93 a barrel on fresh attacks in West Asia with no sign of a peace deal, all ahead of Friday's RBI decision. The drags were banks, autos and the index heavyweights, not IT: ICICI Bank -2.32%, State Bank of India -2.47%, NTPC -2.39%, Bajaj Finserv -2.39%, Bharti Airtel -2.28% and M&M -2.23%. Only 16 of the 50 rose against 33 that fell and one unchanged; Tata Motors PV +3.45%, Bharat Electronics +2.17%, Tata Consumer +1.91%, Kotak Mahindra Bank +1.59% and Asian Paints +1.58% led the gainers, while Bajaj Auto -3.00%, Power Grid -2.93% and Sun Pharma -2.87% led the fallers. Two expiry-day artefacts are worth flagging: on the final Closing Auction Session on an NSE F&O expiry the index was reported as much as 3% down at 25,370.45 intraday before settling at 25,893.25, and Bank Nifty printed an indicative close near 62,957 before settling at 64,168.05. India VIX fell 1.71% to 15.88 even as the index fell. (NSE's allIndices file for the close, the range and the 17/33 breadth, printed identically by the Economic Times' NSE index table, Groww, flashfinance and researchandinvest; Upstox's market wrap, Moneycontrol's Taking Stock and Trendlyne for the breadth and the reasons; Moneycontrol's expiry-day report for the closing-auction move.)"
    },
    {
      name: "Nifty Next 50",
      close: 73801.1,
      dayChange: -177.55,
      dayChangePct: -0.24,
      weekChangePct: 1.57, // measured from the 27 Nov close of 72,656.95
      spark: [72788.05, 72756.95, 72656.95, 73978.65, 73801.1], // the last five sessions: 25, 26, 27 and 30 Nov and 1 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,801.10, down 177.55 points or 0.24% from a 73,978.65 previous close, after opening at 73,777.50, touching 73,974.00 and holding a low of 73,588.55. It beat the Nifty by 74 basis points, the second session running in which the second line did better than the benchmark — the reverse of October and most of November. Breadth inside the index was positive: 27 of the 50 constituents rose and 23 fell. The reason is composition: this basket has fewer of the banks and auto makers that were sold today and more of the industrials, power and consumer names that were bought, and it is where the smaller end of the foreign buying has been going since the MSCI rebalancing. (NSE's allIndices file for the 73,801.10 close, the -177.55 point change, the range and the 27/23 count, printed identically by the Economic Times' NSE table, Groww and flashfinance; Alphave and researchandinvest for the same close and -0.24%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22945.15,
      dayChange: -92.55,
      dayChangePct: -0.4,
      weekChangePct: 1.29, // measured from the 27 Nov close of 22,652.70
      spark: [22591.4, 22650.0, 22652.7, 23037.7, 22945.15], // the last five sessions: 25, 26, 27 and 30 Nov and 1 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,945.15, down 92.55 points or 0.40%, and it beat the Nifty by 58 basis points. It opened at 23,035.85, made its high of 23,041.75 almost immediately and then spent the day drifting to a 22,895.65 low, closing 50 points off the bottom. The interesting number is breadth: only 61 of the 150 constituents rose and 88 fell, so the index lost less than the benchmark while more of its stocks went down — the mid-cap heavyweights held and the tail did not. That is the same pattern as Monday's rally in reverse, and it is why the mid-cap index and the small-cap index can move in opposite directions on the same day. (NSE's allIndices file for the 22,945.15 close, the -92.55 point change, the range and the 61/88 count, printed identically by the Economic Times' NSE table, Groww, flashfinance and researchandinvest; Upstox and Business Standard for the -0.40%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18098.95,
      dayChange: 155.5,
      dayChangePct: 0.87,
      weekChangePct: 1.51, // measured from the 27 Nov close of 17,829.90
      spark: [17630.6, 17735.3, 17829.9, 17943.45, 18098.95], // the last five sessions: 25, 26, 27 and 30 Nov and 1 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,098.95, up 155.50 points or 0.87% — the best of the four NSE cards and 185 basis points better than the benchmark on a day the benchmark fell. It opened at 18,000.25, ran to 18,116.05 and held a low of 17,978.50, so it never traded below Monday's close. Breadth was emphatic: 166 of the 250 rose and 82 fell, and the Nifty Smallcap 100 rose 0.79% to 19,816.05 on 57 advances against 43 declines. Nearly 140 stocks across the market touched 52-week highs today, most of them in this size band, and the Nifty 500's biggest gainers — MTAR Technologies +20.00%, HEG Advanced Materials +18.24%, Tejas Networks +11.78% — are all small caps. The divergence from the Nifty is the day's real story: the index-level fall was a large-cap, auto-and-bank event. (NSE's allIndices file for the 18,098.95 close, the 155.50 point change, the range and the 166/82 count, printed identically by the Economic Times' NSE table, Groww, flashfinance and researchandinvest; INDmoney for the 52-week range of 14,143.45 to 18,551.00.)"
    },
    {
      name: "BSE SME Index",
      close: 113759.22,
      dayChange: 43.43,
      dayChangePct: 0.04,
      weekChangePct: 0.39, // measured from the 27 Nov close of 1,13,313.68
      spark: [112130.99, 112927.65, 113313.68, 113715.79, 113759.22], // the last five sessions: 25, 26, 27 and 30 Nov and 1 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,759.22, up 43.43 points or 0.04% — a rounding error of a gain, and the quietest card on the board for the second session running. It opened at 1,13,804.21, ran up to 1,14,332.62 (a 0.54% gain) and then gave all of it back, closing near the low of 1,13,686.93. That intraday fade is the pattern of this index all month: the SME platform rallies in the morning on the same liquidity that lifts the small caps and then cannot hold it, because the stocks are thin. It is 0.39% up on the week, still 7.8% below its 52-week high of 1,23,353.65 and 54% above its low of 73,866.86. (LiveMint's India indices table and Goodreturns' BSE sector watch both print 1,13,759.22 with a 43.43 point or 0.04% gain; LiveMint and 5paisa for the 1,13,804.21 open, the 1,14,332.62 high and the 1,13,686.93 low.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty closes at 25,893.25 and the Sensex at 84,483.08, down 0.98% and 0.63%, as auto stocks slide on November sales and traders bank profit after the best November since 2020",
    summary: "Tuesday gave back about half of Monday's gain. The Nifty 50 fell 257.30 points or 0.98% to 25,893.25 and the Sensex 537.94 points or 0.63% to 84,483.08, both closing near the day's low rather than at it. Three things were at work. First, profit-taking: November was the Nifty's best month in 21 years at +13.43% and the Sensex's best since April 2020 at +14.18%, and the first session after a month like that is where positions get trimmed. Second, autos: November sales data landed and some makers came in below analyst estimates, so Nifty Auto fell 1.96% to 28,178.10, the worst sector on the board, with TVS Motor -5.26%, Hero MotoCorp -4.92% and Bajaj Auto -3.00% leading the Nifty 500 down. Third, the macro: Brent touched nearly $93 a barrel as attacks in West Asia continued with no peace deal, the rupee gave back 19 paise to 92.50, and the market is still positioning for Friday's RBI decision after Q2 FY27 GDP printed 7.9%. The fall was an index event, not a market event. The Nifty 500 fell only 0.58% to 24,248.80 and breadth on the NSE was positive — 2,152 advances against 1,465 declines across 3,736 traded stocks. Consumer Durables +1.10% and Media +0.70% were the only sector indices in the green; Private Bank -0.35%, Pharma -0.37% and IT -0.45% barely moved. The smaller the stock, the better the day: Nifty Next 50 -0.24%, Midcap 150 -0.40%, Smallcap 250 +0.87%, BSE SME +0.04%. Nearly 140 stocks hit 52-week highs. India VIX fell 1.71% to 15.88, and NSE-listed market capitalisation ended at Rs 513.69 lakh crore. One technical note: this was the last NSE F&O expiry settled through the Closing Auction Session, and the index was reported 3% down intraday at 25,370.45 before settling; from 7 December SEBI switches settlement to the volume-weighted average price of the final 30 minutes.",
    stats: [
      "Nifty -0.98%",
      "Sensex -0.63%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-11-25",
      label: "Wed 25 Nov",
      niftyClose: 25819.25,
      niftyChangePct: 1.85,
      sensexChangePct: 1.82,
      note: "The biggest gain of that week, and it came back through the level Monday had broken. The Nifty rose 469.60 points or 1.85% to 25,819.25, from a 25,658.35 open, a 25,619.00 low and a 25,951.65 high; the Sensex added 1,502.29 points or 1.82% to 83,938.28. The leadership was the mirror image of Monday's: FMCG +3.79% to 50,143.50, Pharma +2.38%, Financial Services +2.17% and Bank +1.79% to 63,703.25, with IT +1.12%. Media fell 4.44% and Metal 2.04% on the same day. The broader market lagged the benchmark for once — Nifty 500 +1.17%, Next 50 +0.75%, Midcap 150 +0.22% to 22,591.40 — and India VIX was flat at 17.67. The trigger reported across the close reports was sustained foreign inflow plus a firm Asian session. (NSE's ind_close_all file for 25 November for all levels and percentages; Capital Market's week-in-review for the two benchmark closes and point changes.)"
    },
    {
      date: "2026-11-26",
      label: "Thu 26 Nov",
      niftyClose: 25884.5,
      niftyChangePct: 0.25,
      sensexChangePct: 0.46,
      note: "A narrow gain that was really an IT day. The Nifty added 65.25 points or 0.25% to 25,884.50 — that week's high close — inside a 25,733.50 to 25,974.95 range, and the Sensex rose 390.31 points or 0.46% to 84,328.59. Nifty IT jumped 3.66% to 33,386.95, its best session since the sector began falling in early November, with Realty +3.27%, Metal +1.17% and Pharma +0.45% behind it. FMCG gave back 0.94% of Wednesday's 3.79%, Bank slipped 0.26% and PSU Bank 0.68%. Breadth was thin: Nifty 500 +0.25%, Next 50 -0.04%, Midcap 150 +0.26% to 22,650.00, Smallcap 250 +0.59% to 17,735.30. India VIX fell 4.73% to 16.84, the week's biggest one-day drop in volatility. (NSE's ind_close_all file for 26 November for all levels and percentages; Capital Market's week-in-review for the two benchmark closes and point changes.)"
    },
    {
      date: "2026-11-27",
      label: "Fri 27 Nov",
      niftyClose: 25607.2,
      niftyChangePct: -1.07,
      sensexChangePct: -1.17,
      note: "The week's second bad end, and the one that set the sign for it. The Nifty lost 277.30 points or 1.07% to 25,607.20, opening at 25,839.25, reaching 25,909.15 and falling to 25,565.90; the Sensex lost 989.33 points or 1.17% to 83,339.26, and Bank Nifty 494.40 points or 0.78% to 63,040.90. IT gave back 1.88% of Thursday's 3.66%, Auto fell 1.48%, Realty 1.43% and Financial Services 1.33%, while Metal rose 1.40% and Media 0.53%. Shriram Finance -3.96%, Bajaj Auto and HCL Technologies led the Nifty 50 losses. The reason given everywhere was the same: Brent near $97-98 on attacks on Saudi energy infrastructure and tankers in the Strait of Hormuz, a rupee at about 92.99, and a Reuters poll putting a 25 basis-point RBI hike at this week's policy. The broader market held: Midcap 150 +0.01%, Smallcap 250 +0.53%, Nifty 500 -0.57%, BSE SME +0.34%, and India VIX closed at 16.55, down 1.72%. (NSE's ind_close_all file for 27 November for every level and percentage; Business Standard's close report, The Hindu BusinessLine and Reuters for the crude, rupee and RBI context; Capital Market for the 16:55 IST wrap.)"
    },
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
    }
  ],

  sectors: [
    {
      name: "Nifty Consumer Durables",
      changePct: 1.10,
      note: "38,607.50, up 1.10% — the best sector on a day when 10 of the 12 sector indices NSE publishes fell, and the second session running in which consumer-facing domestic demand outperformed. Breadth inside the sector was broad rather than a single stock: 64 of its 91 constituents rose and 26 fell, and the median stock gained about 1.00%. This is the basket that benefits from a strong rupee and from the GST and income-tax relief measures that have been lifting consumption all quarter, and it was the natural place to hide while autos and banks were being sold. (Jivani Markets' sector table for the 38,607.50 close and +1.10%; Upstox's market wrap, Moneycontrol's Taking Stock and Business Standard for the same percentage; flashfinance's sector breakdown for the 64/26 breadth and the median.)"
    },
    {
      name: "Nifty Media",
      changePct: 0.70,
      note: "1,678.45 against a 1,666.70 previous close, up 0.70% — the other of the two sectors that closed green, and its second straight session of outperformance after Monday's 0.47% fall. Media is a small, idiosyncratic index, so a 0.70% move on 10 advances against 8 declines is stock-specific rather than thematic; Prime Focus, which sits in the basket, was among the Nifty 500's top ten gainers at +6.52%. (researchandinvest's sector table for the 1,678.45 close and +0.70%; Jivani Markets and Upstox for +0.60% to +0.70% depending on the snapshot; flashfinance for the 10/8 breadth and Prime Focus.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.01,
      note: "49,628.30 against 49,632.10, down 0.01% — flat, and effectively the day's third-best sector. The defensive bid was visible under the surface: Tata Consumer Products +1.91% and Hindustan Unilever +1.3% were among the Nifty 50's few gainers, but Radico Khaitan -4.38% and Godfrey Phillips -2.95% in the wider Nifty 500 pulled the index back to unchanged. A flat FMCG index on a day the Nifty fell 0.98% is 97 basis points of outperformance, which is what rotation out of cyclicals looks like. (researchandinvest's sector table for 49,628.30 and -0.01%; Upstox and the Economic Times' index table for the same percentage; flashfinance's Nifty 500 losers table for Radico and Godfrey Phillips.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.35,
      note: "31,653.60 against 31,765.60, down 0.35% — only a fifth of the fall in the Bank index, which is the whole story of the banking day. Kotak Mahindra Bank rose 1.59% and Axis Bank more than 1% after HSBC kept a buy rating and a Rs 1,620 target, while ICICI Bank fell 2.32% to Rs 1,646.00 after Monday's 5.76% surge. Monday's closing-auction buying was concentrated in the largest private banks, so Tuesday's unwind was too. (researchandinvest's sector table for 31,653.60 and -0.35%; Moneycontrol's Taking Stock for the Axis Bank and HSBC detail and the ICICI Bank close; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -0.37,
      note: "29,603.55 against 29,713.90, down 0.37% — a modest fall that hides a wide split. Sun Pharmaceutical Industries fell 2.87% to Rs 1,913.40, the third-worst stock in the Nifty 50, but Glenmark Pharmaceuticals rose 4.89%, Wockhardt 6.03% and Piramal Pharma 4.01% in the Nifty 500, and nearly 140 stocks across the market touched 52-week highs today, several of them pharma. The index is flat on the week and has been the most resilient large sector through November's rotation. (researchandinvest's sector table for 29,603.55 and -0.37%; Zeebiz and Upstox for -0.39%; flashfinance's Nifty 500 tables for Glenmark, Wockhardt and Piramal.)"
    },
    {
      name: "Nifty IT",
      changePct: -0.45,
      note: "33,293.75 against 33,443.70, down 0.45% — a quiet day after Thursday's 3.66% jump, Monday's 2.09% gain and Friday's 1.88% give-back. Tech Mahindra -2.74% to Rs 924.45 did most of the damage, having risen 4.80% on Monday, with Persistent Systems -2.35% behind it. The sector's problem is the currency: the rupee has strengthened 2.8% in November and gave back only 19 paise today, which trims the rupee value of dollar billings, and the AI-led re-rating that lifted the sector last week has not been followed by any upgrade to FY27 growth guidance. (researchandinvest's sector table for 33,293.75 and -0.45%; Upstox and Zeebiz for the same; flashfinance's Nifty 500 losers table for Tech Mahindra and Persistent.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.63,
      note: "11,915.35 against 11,990.35, down 0.63% — the mildest of the cyclical falls, and better than the benchmark. Shyam Metalics +5.38% and HEG Advanced Materials +18.24% were among the Nifty 500's best, while Grasim -2.64% and Tata Steel were the drags. Metal has been the sector most sensitive to the crude-and-shipping story of the past two weeks — higher energy costs and disrupted Hormuz routes raise freight and input costs — so a 0.63% fall on a day Brent touched $93 is a relief rather than a signal. (researchandinvest's sector table for 11,915.35 and -0.63%; Zeebiz for -0.67%; flashfinance's Nifty 500 tables for Shyam Metalics and HEG Advanced Materials.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.75,
      note: "28,823.70 against 29,041.55, down 0.75% — between the private banks and the PSU banks, which is exactly where the wider basket should sit. Bajaj Finserv -2.39%, Shriram Finance -2.00%, PFC -2.61%, MCX -2.70% and 360 ONE -2.16% all fell, while Kotak and Axis held up. This is the index most exposed to Friday's RBI decision: a hike would pressure net interest margins at the lenders and mark-to-market losses at the insurers, and the market is carrying both risks into the meeting. (researchandinvest's sector table for 28,823.70 and -0.75%; Zeebiz for the same; flashfinance's Nifty 500 losers table for the constituent moves.)"
    },
    {
      name: "Nifty Bank",
      changePct: -0.96,
      note: "64,168.05 against 64,787.15, down 619.10 points or 0.96%, inside a 64,015.15 to 64,663.00 range — so it opened near the high and closed near the low, the mirror image of Monday. Only 5 of its constituents rose and 9 fell. ICICI Bank -2.32%, State Bank of India -2.47%, Federal Bank -3.87%, AU Small Finance Bank -3.96% and Indian Bank -3.53% did the damage; Kotak Mahindra Bank +1.59% and Axis Bank were the exceptions. Monday's 2.77% gain was made in the closing auction by index funds; Tuesday gave back a third of it once that flow was gone, and the expiry-day closing auction briefly printed an indicative level near 62,957 before settling at 64,168.05. (researchandinvest's sector table for 64,168.05 and -0.96%; Upstox, Zeebiz and Moneycontrol for -0.96%; the Economic Times' NSE table for the 5/9 breadth; Moneycontrol's expiry report for the indicative close.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -1.26,
      note: "9,624.55 against 9,747.80, down 1.26% — the worst of the three banking indices, and 30 basis points worse than the Bank index, which is the normal ordering when the market is de-risking: the state-owned lenders are the highest-beta expression of the domestic rate trade. State Bank of India -2.47% to Rs 1,135.70 was the second-biggest drag in the Nifty 50 by points, Indian Bank -3.53% and Bank of Baroda led the Nifty 500 fallers in the basket. A 25 to 50 basis-point repo hike on Friday is the specific risk being priced. (researchandinvest's sector table for 9,624.55 and -1.26%; Upstox and Zeebiz for -1.26% to -1.27%; flashfinance's Nifty 500 losers table for Indian Bank.)"
    },
    {
      name: "Nifty Realty",
      changePct: -1.67,
      note: "968.60 against 985.10, down 1.67% — the second-worst sector, and a full reversal of Monday's 2.73% gain. It fell from a 1,003.55 high to a 965.90 low, so it gave up the whole of Monday's move and more. Prestige Estates -4.13%, Phoenix Mills -3.62% and the rest of the rate-sensitive developers were sold on the same logic as the banks: realty is the purest domestic rate trade on the board, and the market is now pricing a repo hike on Friday rather than a cut. (researchandinvest's sector table for 968.60 and -1.67%; Upstox, Zeebiz and the Economic Times for -1.67% to -1.69%; flashfinance's Nifty 500 losers table for Prestige and Phoenix Mills.)"
    },
    {
      name: "Nifty Auto",
      changePct: -1.96,
      note: "28,178.10 against 28,741.00, down 562.90 points or 1.96% — the worst sector on the board and the single biggest reason the Nifty fell. It opened at 28,777.35, fell to 27,979.55, and closed 199 points off that low. The trigger was November sales data: some makers reported volumes below analyst estimates, and TVS Motor -5.26%, Hero MotoCorp -4.92%, Bajaj Auto -3.00%, M&M -2.23%, Samvardhana Motherson -3.88% and Ashok Leyland -2.71% all fell. The exceptions were Tata Motors Passenger Vehicles +3.45%, the best stock in the Nifty 50, and Escorts Kubota +6.73% in the Nifty 500. (Capital Market's Quick Wrap for the 28,178.10 close and -1.96%; Upstox, Moneycontrol, Zeebiz and Business Standard for the same and the November sales reason; flashfinance's Nifty 500 losers table for the constituent moves.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "MTAR Technologies",
        changePct: 20.00,
        cap: "Smallcap",
        note: "+20.00% to Rs 7,047.50 on Rs 971 crore of turnover and a Rs 21,653 crore market capitalisation — the biggest gain in the Nifty 500 and a clean 20% upper-circuit close, which is why the percentage is exactly 20.00 and the price is a round number. MTAR makes precision-machined components and assemblies for defence, nuclear and clean-energy customers, and it is one of the stocks that has been re-rated all quarter on the defence indigenisation order book; it was already the Nifty Smallcap 250's top gainer at 11:35 IST, so the move was set early and never gave way. (flashfinance's Nifty 500 gainers table for the price, the percentage, the turnover and the market cap; strota and researchandinvest for the same +20.00% and Rs 7,047.50; INDmoney's Smallcap 250 page for the intraday confirmation.)"
      },
      {
        name: "HEG Advanced Materials",
        changePct: 18.24,
        cap: "Smallcap",
        note: "+18.24% to Rs 328.00 on Rs 1,408 crore of turnover — the second-biggest gain and the largest turnover of any gainer on the list, against a market capitalisation of only Rs 9,626 crore. The stock traded a range of roughly Rs 279 to Rs 332, so it opened near the low and closed near the high. Note the ticker: this is HEG Advanced Materials, the graphite-electrode and advanced-materials business; Alphave's NSE-wide table separately prints HEG Ltd up 19.62% to Rs 331.80, a different listed entity, and the two should not be mixed. (flashfinance's Nifty 500 gainers table for the price, the percentage, the turnover and the market cap; strota for +18.25%; Alphave's NSE gainers table for the HEG Ltd distinction and its day range.)"
      },
      {
        name: "Tejas Networks",
        changePct: 11.78,
        cap: "Smallcap",
        note: "+11.78% to Rs 448.00 on Rs 1,380 crore of turnover and a Rs 8,202 crore market cap — a second consecutive session of heavy buying in the telecom-equipment maker, and the move has the shape of an order or a results read-across rather than a broad sector bid, because Nifty IT fell 0.45% on the same day. It traded between Rs 405.95 and Rs 469.05, a 15% range, and closed about 4.5% off the high. (flashfinance's Nifty 500 gainers table for the price, the percentage, the turnover and the market cap; Alphave's NSE table for +12.36% to Rs 450.35 and the day range; researchandinvest for the same +12.36%.)"
      },
      {
        name: "Afcons Infrastructure",
        changePct: 11.52,
        cap: "Smallcap",
        note: "+11.52% to Rs 240.84 on Rs 1,870 crore of turnover — the highest turnover on the gainers list and more than a fifth of the company's Rs 8,868 crore market value changing hands in one session. It ranged from Rs 225.50 to Rs 259.16 and closed well below the high. Afcons is the Shapoorji Pallonji infrastructure contractor, and the buying fits the day's pattern: defence, engineering and capital-goods names rose while the consumer cyclicals were sold. (flashfinance's Nifty 500 gainers table for the price, the percentage, the turnover and the market cap; Alphave's NSE table for +13.56% to Rs 245.26 and the range; researchandinvest for the same +13.56%.)"
      },
      {
        name: "Tata Investment Corporation",
        changePct: 8.89,
        cap: "Smallcap",
        note: "+8.89% to Rs 647.20 on Rs 880 crore of turnover and a Rs 28,098 crore market capitalisation — the largest company among the day's five biggest gainers, and the only one in financial services on a day when the Financial Services index fell 0.75%. Tata Investment is a holding company whose value tracks the Tata group's listed stakes, so an 8.9% move is a bet on the group's mark-to-market rather than on its own earnings; it is also the sort of stock that moves when index-flow money spills out of the large caps into the next layer down. (flashfinance's Nifty 500 gainers table for the price, the percentage, the turnover and the market cap; strota for +8.89% and Rs 647.20; Alphave's NSE table for +9.30% to Rs 649.65.)"
      }
    ],
    losers: [
      {
        name: "TVS Motor Company",
        changePct: -5.26,
        cap: "Largecap",
        note: "-5.26% to Rs 4,371.00, a fall of Rs 242.90, on Rs 688 crore of turnover and a Rs 2,10,654 crore market capitalisation — the worst stock in the Nifty 500 and the sharpest single-stock fall in the Nifty 50's neighbourhood on the day November sales data landed. It opened at Rs 4,567.70, made its high of Rs 4,569.30 at the open and its low of Rs 4,302.00 in the afternoon, so the selling was steady rather than a single block. Two-wheeler volumes for November came in below what the street had modelled, and the stock had run hard into the print. (flashfinance's Nifty 500 losers table for the price, the percentage, the turnover and the market cap; Moneycontrol's top losers page for the Rs 242.90 change, the open, high, low and VWAP of Rs 4,418.87; Upstox's market wrap for the November sales reason.)"
      },
      {
        name: "Hero MotoCorp",
        changePct: -4.92,
        cap: "Midcap",
        note: "-4.92% to Rs 5,450.00, down Rs 282.00, on Rs 514 crore of turnover and a Rs 1,01,031 crore market cap — and it closed exactly on its low of Rs 5,450.00 after opening at Rs 5,621.00. Hero is the purest play on entry-level two-wheeler demand, so the same November volume miss that hit TVS hit it harder in percentage terms than the index; it is the biggest stock in the Nifty Midcap 150 by weight and was the single largest drag on that index. (flashfinance's Nifty 500 losers table for the price, the percentage, the turnover and the market cap, and its mid-cap losers page for the index membership; Moneycontrol's top losers page for the Rs 282.00 change, the open and the low.)"
      },
      {
        name: "Adani Green Energy",
        changePct: -4.69,
        cap: "Largecap",
        note: "-4.69% to Rs 1,215.00 on Rs 1,238 crore of turnover and a Rs 2,07,972 crore market cap — the biggest company in the day's loser list and the only one whose fall has nothing to do with autos. Renewable developers are the longest-duration asset on the board, so they are the first thing sold when the market starts pricing a repo hike on Friday, and the stock had rallied through November with the rest of the group. (flashfinance's Nifty 500 losers table for the price, the percentage, the turnover and the market cap; strota and researchandinvest for the same -4.69% and Rs 1,215.00.)"
      },
      {
        name: "Radico Khaitan",
        changePct: -4.38,
        cap: "Midcap",
        note: "-4.38% to Rs 4,598.00 on Rs 281 crore of turnover and a Rs 56,171 crore market cap — the liquor maker was the worst performer in the Nifty Midcap 150 after Hero, and it is the reason Nifty FMCG closed fractionally red despite Tata Consumer and HUL rising. The move is a valuation unwind rather than news: Radico trades at one of the highest multiples in the staples basket and had been a November outperformer. (flashfinance's Nifty 500 losers table for the price, the percentage, the turnover and the market cap, and its mid-cap losers page for the index membership; researchandinvest for the same -4.38% and Rs 4,598.00.)"
      },
      {
        name: "Prestige Estates Projects",
        changePct: -4.13,
        cap: "Midcap",
        note: "-4.13% to Rs 1,813.70 on Rs 304 crore of turnover and a Rs 59,329 crore market cap — the sharpest fall in the realty pack on the day Nifty Realty lost 1.67%, and a full reversal of its 5.30% gain on Monday. Prestige had also touched a 52-week high in the recent run, so part of this is the same profit-taking that hit the index, and part is the rate risk: a repo hike on Friday raises the cost of the debt that funds every one of its projects. (flashfinance's Nifty 500 losers table for the price, the percentage, the turnover and the market cap; strota and researchandinvest for the same -4.13% and Rs 1,813.70; Moneycontrol's Taking Stock for Prestige among the day's 52-week highs.)"
      }
    ],
    source: "NSE's closing data as compiled by flashfinance.news (Nifty 500 gainers and losers tables, 1 December 2026, 16:00 IST) and strota.in, cross-checked against Alphave's NSE-wide gainers table, researchandinvest's movers table and Moneycontrol's top-losers page; market capitalisations are the same tables' figures, and the large/mid/small cap labels follow the index the stock sits in on NSE's 1 December constituent list."
  },

  watch: [
    {
      title: "The RBI decides on Friday at 10 am, and the market has moved from expecting a cut to pricing a hike",
      detail: "The Monetary Policy Committee meets on 2, 3 and 4 December 2026 and announces on Friday 4 December at 10:00 IST. The repo rate has been 5.50% since the October meeting raised it 25 basis points. The expectation has hardened since: a Reuters poll carried into last week put a 25 basis-point hike in the decision, and Upstox's wrap today reports experts who think the committee could go 50 basis points because of elevated inflation and the stronger-than-expected Q2 FY27 GDP print of 7.9%. Watch three things on Friday — the rate itself, the stance, and the inflation forecast for the March quarter. Today's selling in Nifty Realty -1.67%, PSU Bank -1.26% and Bank -0.96% is the market carrying that risk, and the IT and FMCG names that held up are the ones least exposed to it."
    },
    {
      title: "Today was the last expiry settled through the closing auction — from 7 December it is a 30-minute VWAP",
      detail: "The index was reported as much as 3% down at 25,370.45 intraday on the final Closing Auction Session of an NSE F&O expiry before settling 0.98% lower at 25,893.25, and Bank Nifty printed an indicative close near 62,957 before settling at 64,168.05. SEBI introduced the Closing Auction Session in August to set closing prices for stocks with derivatives, and in October said that from 7 December it will instead use the volume-weighted average price of the final 30 minutes of regular trading to settle expiring stock and index derivatives. Two consequences to watch next week: the end-of-day spikes that have distorted the last half hour since August should fade, and the gap between the 3:30 pm index print and the settlement price narrows to nothing."
    },
    {
      title: "Brent at nearly $93 and the rupee back at 92.50 — the two inputs that decided November can still move",
      detail: "Crude touched nearly $93 a barrel on Tuesday as attacks in West Asia continued with no sign of a peace agreement, after falling almost 20% through November, and the rupee erased its early gains to close 19 paise weaker at 92.50 against the dollar, having ended November at 92.31 with its best month since November 2018. Both matter more than usual this week: oil sets the inflation forecast the RBI publishes on Friday, and a stronger dollar after next week's US policy decision is the obvious risk to the 2.8% November rupee rally. Watch $95 on Brent and 93 on the rupee as the levels that would turn this week's consolidation into something worse."
    },
    {
      title: "Breadth was positive while the indices fell — watch whether the rotation into small caps survives Friday",
      detail: "2,152 NSE stocks rose against 1,465 that fell, the Nifty 500 lost only 0.58% while the Nifty fell 0.98%, the Smallcap 250 gained 0.87% with 166 of its 250 constituents up, and nearly 140 stocks touched 52-week highs. That is a rotation, not a sell-off: money left the banks and auto makers that led November and went down the market cap scale. The test is Friday. If the RBI hikes and the small caps hold while the large caps fall again, the market is telling you the November rally was an index-flow event; if the small caps break with the large caps, it was a real risk-off move that breadth was hiding for a day."
    }
  ],

  reads: [
    {
      title: "Stock Market Highlights, December 1: Sensex drops 537 pts, Nifty closes at 25,893 as profit-booking and F&O volatility weigh on markets",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-1st-december-2026/article71761799.ece"
    },
    {
      title: "Stock Market Close: Sensex falls 538 pts, Nifty ends at 25,893; realty, auto decline over 1% each",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-1-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-today-126120100091_1.html"
    },
    {
      title: "Taking Stock: Nifty slips below 25,900, Sensex sheds 538 points; auto stocks drag, smallcaps shine",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/taking-stock-nifty-slips-below-25-900-sensex-sheds-538-points-auto-stocks-drag-smallcaps-shine-14092909.html"
    },
    {
      title: "Market wrap, Dec 1: SENSEX falls 538 pts, NIFTY50 ends below 25,900 as auto stocks drag; Bajaj Auto top loser",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/market-wrap-dec-1-sensex-falls-538-pts-nifty-50-ends-below-25-900-as-auto-stocks-drag-bajaj-auto-top-loser/article-204264/"
    },
    {
      title: "Last Closing Auction Session on Nifty F&O expiry day: Benchmark index crashes 3% briefly, Bank Nifty slides below 63k",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/last-closing-auction-session-on-nifty-f-o-expiry-day-benchmark-index-crashes-3-briefly-bank-nifty-slides-below-63k-14092962.html"
    }
  ],

  ratio: {
    name: "Operating Margin",
    category: "Profitability / margin",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 318 = PDF p. 288). The comparison year is FY25, the prior-year column of the same statement, read on the same date one year earlier.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Operating margin = (revenue from operations − operating expenses) ÷ revenue from operations × 100, where operating expenses are total expenses less finance cost. The numerator is the profit the business makes from the work it does — before the interest on its borrowings, before one-off items, before tax, and crucially before other income, which is interest earned on the cash pile rather than anything a client paid for. That last exclusion is what separates this ratio from the operating margin most screens print, and it is the reason the two numbers never quite agree.",
    formulaNote: "There are three defensible ways to compute Infosys' FY26 margin and they give three different answers, so hold the definitions apart. (1) This page: revenue minus every expense except finance cost, excluding other income — Rs 37,378 crore, or 20.92%. (2) The report's own subtotal, profit before finance costs, exceptional items and tax expense — Rs 41,700 crore, or 23.34% of revenue — which is the same calculation with other income of Rs 4,322 crore added in. (3) EBITDA margin, which adds back depreciation of Rs 4,902 crore to (2) — 26.09%. Aggregators such as QuarterMark and Screener print numbers closer to (2) and divide by total income rather than revenue. None is wrong; the arithmetic is only wrong if the numerator and the denominator come from different bases.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the denominator",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Total expenses, FY26 — includes finance cost and depreciation",
        value: "Rs 1,41,688 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Finance cost inside total expenses, FY26 — taken out, it is a financing item",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Other income, net, FY26 — left out of the numerator, used below to tie back to the report's subtotal",
        value: "Rs 4,322 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Depreciation and amortisation inside total expenses, FY26 — left in, so this is EBIT and not EBITDA",
        value: "Rs 4,902 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year denominator",
        value: "Rs 1,62,990 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      },
      {
        label: "Total expenses, FY25 — the prior-year expense base",
        value: "Rs 1,28,982 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      },
      {
        label: "Finance cost, FY25 — taken out on the same basis",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      }
    ],
    working: "Step 1 — Read the top line off the Consolidated Statement of Profit and Loss: revenue from operations for FY26 is Rs 1,78,650 crore (printed p. 318, PDF p. 288). Step 2 — Read total expenses off the same page: Rs 1,41,688 crore. That figure already contains depreciation and amortisation of Rs 4,902 crore and finance cost of Rs 416 crore, which is why the next step matters. Step 3 — Strip out the financing item: 1,41,688 − 416 = Rs 1,41,272 crore of operating expenses. This is the same Rs 1,41,272 crore the Board's Report prints as its consolidated 'total expenses' line, which is a useful confirmation that the stripping out is done the way the company does it. Step 4 — Subtract from revenue: 1,78,650 − 1,41,272 = Rs 37,378 crore of operating profit. Step 5 — Divide and express as a percentage: 37,378 ÷ 1,78,650 = 0.209222, so 20.92%. Step 6 — Do the same for FY25 on the same page: 1,28,982 − 416 = 1,28,566; 1,62,990 − 1,28,566 = 34,424; 34,424 ÷ 1,62,990 = 0.211234, so 21.12%. Step 7 — Take the difference: 21.12% less 20.92% is 20 basis points of contraction. Step 8 — Tie the whole thing back to the reported numbers so nothing is left floating. Operating profit 37,378 + other income 4,322 = 41,700, which is exactly the report's 'profit before exceptional item and tax' of 41,284 plus the 416 finance cost; deduct the Rs 1,289 crore Labour Codes exceptional charge to get profit before tax of 39,995, then deduct tax of 10,521 to get profit for the year of 29,474. Every line ties.",
    result: "20.92% — Infosys kept Rs 20.92 of operating profit on every Rs 100 of revenue it billed in FY26, down 20 basis points from 21.12% in FY25.",
    meaning: "The margin fell for a simple reason visible two lines above it: revenue grew 9.6% to Rs 1,78,650 crore, but employee benefit expenses — 56% of revenue, the biggest cost in any services business — grew faster, up 10.6% to Rs 95,094 crore, and cost of technical sub-contractors grew 19.2% to Rs 15,421 crore. The only large line that fell was cost of software packages, down 1.2% to Rs 15,722 crore. So Infosys added nearly Rs 15,660 crore of revenue and had to spend about Rs 13,000 crore of it on people and sub-contractors to deliver it. That is negative operating leverage, and it is what a year of wage increases, AI-related reskilling and a shift of work to sub-contractors looks like in the accounts. The interesting part is what happened below the line: net margin actually rose to 16.50% from 16.41% because other income grew 20.1% to Rs 4,322 crore on a bigger cash pile and because tax fell to Rs 10,521 crore from Rs 10,858 crore even after the Rs 1,289 crore Labour Codes charge. A company whose operating margin is shrinking while its net margin grows is being carried by its balance sheet, not its operations — and that is the thing to watch in FY27.",
    crossCheck: "QuarterMark, which uses Screener's conventions, prints Infosys' FY26 operating margin at 22.79% and its EBIT margin at 22.09%, both well above the 20.92% computed here, and the gap is entirely definitional. QuarterMark's 22.79% is the report's Rs 41,700 crore subtotal divided by total income of Rs 1,82,972 crore: 41,700 ÷ 1,82,972 = 22.79%. It includes other income in the numerator and the denominator. Reconcile it in one line: 20.92% + (4,322 ÷ 1,78,650 = 2.42%) = 23.34% of revenue, and 23.34% of Rs 1,78,650 crore is Rs 41,700 crore, which is 22.79% of the Rs 1,82,972 crore total income. Same rupees, different base. QuarterMark's EBIT margin of 22.09% is the same subtotal after the exceptional item — Rs 39,995 crore plus finance cost Rs 416 crore, divided by total income. Screener's own key-ratio panel for the same year shows ROCE of 40.0% and ROE of 31.9%, consistent with a capital-light, almost debt-free business earning a 20.9% operating margin; a company with those returns and a thin margin is making its money on asset turns, not on price. The convention to hold: if a screen's margin looks 2 points higher than yours, check whether it is dividing by total income and counting other income.",
    source: "Infosys Integrated Annual Report 2025-26, Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), FY26 and FY25 columns; the Board's Report's consolidated results table in the same annual-report filing for the Rs 1,41,272 crore total-expenses cross-check; QuarterMark's Infosys financials page and Screener.in's Infosys key-ratio panel for the convention reconciliation."
  }
};
