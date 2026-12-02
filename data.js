const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Wednesday, 2 December 2026, 5:30 PM IST — Market Close (the third session of the week)",
  asOfLabel: "Closing levels as of the 2 December 2026 close (3:30 PM IST), the third session of the week; every day move is measured from the 1 December 2026 close, and every week-to-date move from the 27 November 2026 close, the last close of the previous week. Tuesday 24 November was a market holiday for Prakash Gurpurb Sri Guru Nanak Dev, which is why the five-session board below runs 26, 27 and 30 November and 1 and 2 December",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25670.0,
      dayChange: -223.25,
      dayChangePct: -0.86,
      weekChangePct: 0.25, // measured from the 27 Nov close of 25,607.20 — three sessions of the new week
      spark: [25884.5, 25607.2, 26150.55, 25893.25, 25670.0], // the last five sessions: 26, 27 and 30 Nov and 1 and 2 Dec — 24 Nov was the Guru Nanak Jayanti holiday
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,670.00, down 223.25 points or 0.86% from Tuesday's 25,893.25 — the second straight fall, and it leaves the index only 0.25% above Friday's 25,607.20 close, so all of Monday's 2.12% MSCI-day gain has now been given back. It opened at 25,800.70, made its high of 25,813.85 in the first minutes, then slid to 25,536.80 — 1.38% down — before recovering 133 points into the close. The drag was IT: TCS -3.92%, HCL Technologies -2.69%, Tech Mahindra -1.94% and Infosys -1.76%, on the reversal in the global AI trade and rising US Treasury yields; InterGlobe Aviation -3.08%, BSE Ltd -2.70% and Tata Motors Passenger Vehicles -2.59% added to it. Only 10 of the 50 rose against 39 that fell and one unchanged: Trent +3.76% to Rs 3,450.00, Adani Ports +1.95% to Rs 1,904.00, Max Healthcare +1.28%, Hindalco +1.22% and Bajaj Auto +0.58%. India VIX rose 2.09% to 16.10, its first meaningful rise in a week. (NSE's allIndices file for the 25,670.00 close, the -223.25 point change, the 25,800.70 open, the 25,813.85 high, the 25,536.80 low and the -0.86%; the identical close and percentage in The Hindu BusinessLine, Business Standard, News18, Trendlyne and researchandinvest; Upstox, Angel One, Strota and Alphave for the constituent table and the 10/39/1 breadth; researchandinvest and screenercharts for the 16.10 VIX.)"
    },
    {
      name: "Nifty Next 50",
      close: 73433.0,
      dayChange: -368.1,
      dayChangePct: -0.5,
      weekChangePct: 1.07, // measured from the 27 Nov close of 72,656.95
      spark: [72756.95, 72656.95, 73978.65, 73801.1, 73433.0], // the last five sessions: 26, 27 and 30 Nov and 1 and 2 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,433.00, down 368.10 points or 0.50% from 73,801.10, after opening at 73,700.00, touching 73,752.15 and falling to 72,802.35. It beat the Nifty by 36 basis points, the third session running in which the second line has done better than the benchmark — the reverse of October and most of November. The reason is composition rather than any rush of buying: this basket carries fewer of the IT and FMCG heavyweights that were sold today (no TCS, no HCL Tech, no Hindustan Unilever) and more of the industrials, power and consumer names that held, so an index-level IT event passes over it. It is still 1.07% up on the week and 4.1% below its 52-week high. (NSE's allIndices file for the 73,433.00 close, the -368.10 point change, the 73,700.00 open and the 73,752.15/72,802.35 range; researchandinvest and sgxnifty.org's other-indices table for the same close and -0.50%; Groww's index table for the intraday confirmation.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22715.55,
      dayChange: -229.6,
      dayChangePct: -1.0,
      weekChangePct: 0.28, // measured from the 27 Nov close of 22,652.70
      spark: [22650.0, 22652.7, 23037.7, 22945.15, 22715.55], // the last five sessions: 26, 27 and 30 Nov and 1 and 2 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,715.55, down 229.60 points or 1.00% from a 22,945.15 previous close — the worst of the four NSE cards, 14 basis points worse than the benchmark, and the first session this week in which the mid-cap line underperformed. It opened at 22,924.75, which was also its high, and fell to 22,607.20 before closing 108 points off the low. Breadth was as one-sided as the level: 27 of the 149 constituents priced by screenercharts rose and 122 fell, with a median move of about -1.06%, so the fall was broad rather than a couple of heavyweights slipping. This is where the day's sharpest single-stock falls sat — the Nifty 500's five worst performers were almost all mid-caps and small-caps in pharma, solar and infrastructure. (NSE's allIndices file for the index family and the Midcap 100's -1.04%; Moneycontrol's index-contribution page, researchandinvest, screenercharts and stockscans.in for the 22,715.55 close, the -229.60 point change and the -1.00%; Moneycontrol, ET and Upstox for the 22,924.75 open/high and the 22,607.20 low.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18015.3,
      dayChange: -83.65,
      dayChangePct: -0.46,
      weekChangePct: 1.04, // measured from the 27 Nov close of 17,829.90
      spark: [17735.3, 17829.9, 17943.45, 18098.95, 18015.3], // the last five sessions: 26, 27 and 30 Nov and 1 and 2 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,015.30, down 83.65 points or 0.46% — the best of the four NSE cards for the second session running, 40 basis points better than the benchmark, and it gave back only half of Tuesday's 0.87% gain. It ran between 18,103.40 and 17,971.05, so it never threatened Tuesday's close by much. Breadth inside the index was still negative — 69 of the 249 priced constituents rose and 179 fell, a median move of about -0.60% — which tells you the index-level resilience came from the top of the basket, not from the tail: the largest names (IDBI Bank, Ather Energy, Welspun Corp, RBL Bank, Sona BLW) are about 7% of the index by value. The day's biggest Nifty 500 gainers were almost all from this size band. (NSE's allIndices file for the Smallcap 100's -0.42% and 19,732.00; researchandinvest for the 18,015.30 close, the -0.46% and the 18,103.40/17,971.05 range; News18 for the same -0.46%; screenercharts' Smallcap 250 constituents page for the 18,015.30 close, the 69/179 breadth and the 249-stock count.)"
    },
    {
      name: "BSE SME Index",
      close: 114174.93,
      dayChange: 415.71,
      dayChangePct: 0.37,
      weekChangePct: 0.76, // measured from the 27 Nov close of 1,13,313.68
      spark: [112927.65, 113313.68, 113715.79, 113759.22, 114174.93], // the last five sessions: 26, 27 and 30 Nov and 1 and 2 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,14,174.93, up 415.71 points or 0.37% — the only one of the five cards on this board in the green on a day the Sensex fell 1.01%, and its best session in a week. It opened at 1,13,816.03, ran to 1,14,351.92 and held a low of 1,13,615.92, so it closed 55 points off its high rather than fading like it did on Tuesday. That is the opposite of the pattern this index has shown all month: the SME platform usually rallies in the morning on the same liquidity that lifts the small caps and then cannot hold it, because the stocks are thin. It is 0.76% up on the week, 7.4% below its 52-week high of 1,23,353.65 and 54.6% above its low of 73,866.86. (LiveMint's India indices page, 5paisa and Goodreturns' BSE sector watch all print 1,14,174.93 with a 415.71 point or 0.37% gain; the same three for the 1,13,816.03 open, the 1,14,351.92 high, the 1,13,615.92 low and the 1,13,759.22 previous close; InCred Money for an intraday cross-check at 1,14,021.92.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty closes at 25,670 and the Sensex at 83,630.69, down 0.86% and 1.01%, as the global AI trade reverses and IT stocks take the market down with them",
    summary: "Wednesday was the second straight fall and the first one that was about the market rather than about a few heavyweights. The Nifty 50 lost 223.25 points or 0.86% to 25,670.00 and the Sensex 852.39 points or 1.01% to 83,630.69; at the low the Sensex was 1,268.02 points down at 83,215.06, so roughly a third of the day's damage was bought back in the last two hours. The trigger was external and it arrived through IT: a reversal in the global AI trade and rising US Treasury yields pushed investors to take profit after November's 13-14% rally, and Nifty IT fell 2.24% to 32,547.25 — the worst sector on the board — with TCS -3.92%, HCL Technologies -2.69%, Tech Mahindra -1.94% and Infosys -1.76%. FMCG fell 1.45%, Consumer Durables 1.04% and Realty 1.02%; only Auto +0.08% and Pharma +0.03% closed higher. Brent added 1.61% to $96.32 a barrel on the shipping disruption in the Strait of Hormuz, which is the second reason the market is nervous, and the third is Friday's RBI decision, where the talk has moved from a cut to the risk of a hike. Unlike Tuesday, the broader market fell with the benchmark: the Nifty 500 lost 0.80% to 24,054.30, the Midcap 150 1.00% and the Smallcap 250 0.46%, while the BSE SME index was the single exception at +0.37%. Breadth on the NSE was 1,228 advances against 1,833 declines, with 96 stocks at 52-week highs and 87 at lows. India VIX rose 2.09% to 16.10. India Today put the day's loss in investor wealth at about Rs 6.6 lakh crore.",
    stats: [
      "Nifty -0.86%",
      "Sensex -1.01%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
    },
    {
      date: "2026-12-02",
      label: "Wed 2 Dec",
      niftyClose: 25670.0,
      niftyChangePct: -0.86,
      sensexChangePct: -1.01,
      note: "The second fall in a row, and this one reached the whole market rather than just the heavyweights. The Nifty lost 223.25 points or 0.86% to 25,670.00 from a 25,800.70 open, a 25,813.85 high and a 25,536.80 low — 1.38% down at the worst of it; the Sensex lost 852.39 points or 1.01% to 83,630.69, having traded as low as 83,215.06, a 1,268-point fall. The cause was a reversal in the global AI trade plus rising US Treasury yields, which hit the IT names hardest: Nifty IT -2.24% to 32,547.25, its worst session in three weeks, with TCS -3.92%, HCL Tech -2.69%, Tech Mahindra -1.94% and Infosys -1.76%. FMCG -1.45%, Consumer Durables -1.04%, Realty -1.02% and Bank -0.60% followed; Auto +0.08% and Pharma +0.03% were the only sectors up. Brent rose 1.61% to $96.32 and Friday's RBI decision kept the market cautious. This time the broader market fell too: Nifty 500 -0.80% to 24,054.30, Midcap 150 -1.00%, Smallcap 250 -0.46%, and only the BSE SME index gained, +0.37%. NSE breadth was 1,228 advances to 1,833 declines, with 96 stocks at 52-week highs and 87 at lows, and India VIX rose 2.09% to 16.10. (NSE's allIndices file for every index level, percentage and range; The Hindu BusinessLine, Business Standard, News18 and Trendlyne for the two benchmark closes and point changes; screenercharts' close wrap for the breadth, the 52-week counts and the VIX; Indian Express and Capital Market for the AI-trade reversal, the Treasury yields and the crude move.)"
    }
  ],

  sectors: [
    {
      name: "Nifty Auto",
      changePct: 0.08,
      note: "28,199.40, up 0.08% — the best sector on a day when 10 of the 12 sector indices NSE publishes fell, and it is the mirror image of Tuesday, when Auto was the worst at -1.96% on disappointing November sales. Today the same sales numbers read as a bottoming rather than a miss: TVS Motor +1.4%, Bajaj Auto +0.6%, Eicher Motors +0.4%, Maruti +0.3% and M&M +0.2% all closed higher, and the index made its high of 28,199.40 at the close rather than fading from it. (NSE's allIndices file for the 28,199.40 close, the 21.30 point change and the +0.08%; screenercharts' sector table for the same level and percentage; the constituent moves from screenercharts' Nifty 500 industry heatmap.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 0.03,
      note: "29,612.60, up 0.03% — a 9.05-point gain that barely counts, but it was one of only two sector indices that closed green and it is the second session running in which pharma has held while the market fell. The move was stock-specific rather than sector-wide: Divi's Laboratories +2.6% and Laurus Labs +2.1% did the lifting, while Sun Pharmaceutical -0.9% and Cipla -1.54% dragged. (NSE's allIndices file for the 29,612.60 close and the 9.05 point or +0.03% change; screenercharts' sector table for the same level and percentage and its Nifty 500 industry heatmap for the constituent moves.)"
    },
    {
      name: "Nifty Media",
      changePct: -0.04,
      note: "1,677.85 against a 1,678.45 previous close, down 0.60 points or 0.04% — effectively flat, and a full reversal of Tuesday's +0.70%. Media is a small, idiosyncratic index, so a 0.04% move on a handful of stocks means nothing on its own; the day's news inside it was Prime Focus -3.37%, which had been among the Nifty 500's top gainers on Tuesday at +6.52%, against Sun TV +0.6% and PVR Inox +1.0%. (NSE's allIndices file for the 1,677.85 close and the -0.60 point change; screenercharts' sector table for the same close and -0.04%; Strota's Nifty 500 movers list for Prime Focus.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.16,
      note: "11,896.55, down 18.80 points or 0.16% — the sector that barely noticed the sell-off, and the second session in a row in which it has been close to flat. Hindalco +1.22% and Hindustan Zinc +0.1% offset Tata Steel -1.0% and JSW Steel -0.8%, which is what a mild dollar-and-yields day looks like in metals: the index has no strong reason to move either way until the next round of China demand data. (NSE's allIndices file for the 11,896.55 close and the -18.80 point or -0.16% change; screenercharts' sector table for the same level and percentage and its industry heatmap for the constituent moves.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.43,
      note: "31,517.30, down 0.43% — a quiet session for the banks, and notably better than Tuesday's -0.35% would suggest given how much the market fell around them. The reason is that the two biggest private banks went opposite ways and cancelled out: HDFC Bank -1.1% against ICICI Bank +0.2%, with Kotak Mahindra Bank and Bajaj Finance both about -0.1%. Bank Nifty as a whole fell 0.60% to 63,785.55, so the private banks did better than the PSU banks and the index. (screenercharts' sector table for the 31,517.30 close and -0.43%; NSE's allIndices file for Bank Nifty's 63,785.55 close and -0.60%; the constituent moves from screenercharts' Nifty 500 industry heatmap.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -0.44,
      note: "9,582.30, down 42.25 points or 0.44% — better than the benchmark for once, after two sessions in which it was one of the worst performers (-1.26% on Tuesday, -1.08% on Monday's reversal). State Bank of India closed about -0.2%, so the drag came from the smaller names in the basket. The index is still the cheapest sector on the board on NSE's own numbers, at a P/E of 8.21 and a dividend yield of 2.17%. (NSE's allIndices file for the 9,582.30 close, the -42.25 point change, the -0.44% and the 8.21 P/E and 2.17% yield; screenercharts' industry heatmap for the SBI move.)"
    },
    {
      name: "Nifty Bank",
      changePct: -0.6,
      note: "63,785.55, down 382.50 points or 0.60% — 26 basis points better than the Nifty, which is unusual: on most down days this year the banks have led the fall. It opened at 63,955.70, made a high of 64,019.85 and a low of 63,239.25. The reason it held up is that the selling was aimed at IT and FMCG, not at lenders, and the RBI decision on Friday is the event that will decide whether that holds. (NSE's allIndices file for the 63,785.55 close, the -382.50 point change, the -0.60% and the 63,955.70/64,019.85/63,239.25 range; screenercharts' sector table and Trendlyne's close note for the same -0.60%.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.65,
      note: "28,635.30, down 188.40 points or 0.65% — 21 basis points better than the Nifty, and inside it the split matters: the banks lost 0.60% but the non-bank lenders and insurers did worse, which is why the composite index lagged its own banking subset. Jio Financial -1.82% and SBI Life -2.26% were among the bigger drags in the Nifty 500's loser list. (NSE's allIndices file for the 28,635.30 close, the -188.40 point change and the -0.65%; screenercharts' sector table for the same level and percentage; Strota's Nifty 500 movers list for the constituent falls.)"
    },
    {
      name: "Nifty Realty",
      changePct: -1.02,
      note: "958.70, down 9.90 points or 1.02% — back below 1,000 and the third straight session in which it has underperformed, after -1.67% on Tuesday and a 2.73% gain on Monday. Every large developer fell: DLF -1.3%, Lodha -1.8%, Prestige -1.3%, with only Phoenix Mills +0.3% and Oberoi Realty -0.1% holding. Realty is the most rate-sensitive sector on the board and the RBI meets on Friday, so this is positioning, not news. (NSE's allIndices file for the 958.70 close, the -9.90 point change and the -1.02%; screenercharts' sector table and its Nifty 500 industry heatmap for the constituent moves.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -1.04,
      note: "38,203.95, down 400.55 points or 1.04% — a full reversal of Tuesday's +1.10%, which had made it the best sector on the board. The fall was led by Titan -2.3% and LG Electronics India -1.8%, with Asian Paints -0.5% and Dixon -0.9%; Kalyan Jewellers +1.0% was the exception. Note the divergence between the two readings in circulation: finduniya and News18 print -1.04% at 38,203.95, while IndiaPulse's live candle shows 38,210.25 and -1.02% — a 6-point difference in the last-traded print, not in the direction. (finduniya's index snapshot for the 38,203.95 close, the -400.55 point change, the -1.04% and the 38,083.85/38,600.30 range; News18 for the same -1.04%; IndiaPulse for the 38,210.25/-1.02% alternative; screenercharts' industry heatmap for the constituent moves.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -1.45,
      note: "48,906.65, down 721.65 points or 1.45% — the second-worst sector and a sharp turn from Tuesday's -0.01%, when it had held while everything around it fell. The whole basket went down together, which is the signature of an outflow rather than a stock story: Hindustan Unilever -1.2%, ITC -1.5%, Nestle India -1.2%, Varun Beverages -1.5%, Marico -1.9% and Tata Consumer -1.89%. FMCG is where foreign money parks when it wants defensives, so a day of foreign selling shows up here first. (NSE's allIndices file for the 48,906.65 close, the -721.65 point change and the -1.45%; News18 and screenercharts' sector table for the same -1.45%; screenercharts' Nifty 500 industry heatmap and Strota's movers list for the constituent falls.)"
    },
    {
      name: "Nifty IT",
      changePct: -2.24,
      note: "32,547.25, down 746.50 points or 2.24% — the worst sector by a wide margin, 138 basis points worse than the Nifty, and its biggest one-day fall since early November. It opened at 32,956.45, made a high of 33,034.55 and then fell to 32,338.40, closing 209 points off the low. Every large-cap in the pack fell: TCS -3.92%, HCL Technologies -2.69%, Tech Mahindra -1.94%, Infosys -1.76%, Wipro -1.4% and LTM -3.0%. The reported cause was a reversal in the global AI trade and rising US Treasury yields, which hit the same software names in the US and Asia overnight; Indian IT is the most direct transmission channel for that into the Nifty, and it is why a 0.86% index fall felt much worse inside the market. (NSE's allIndices file for the 32,547.25 close, the -746.50 point change, the -2.24%, the range and the 19.86 P/E; screenercharts' sector table for the same level and percentage; Upstox and Angel One for the constituent moves; Indian Express and Capital Market for the AI-trade and Treasury-yield explanation.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "HEG Advanced Materials",
        changePct: 13.59,
        cap: "Smallcap",
        note: "+13.59% to Rs 376.90 on Rs 2,915 crore of turnover — the biggest gain in the Nifty 500 and by far the largest turnover of any gainer, roughly four times its own market capitalisation in a single session, which is what a re-rating in progress looks like. HEG makes graphite electrodes and is building an advanced-materials business around it, and the stock has now risen about 15% in two sessions after Tuesday's +18.24%. Treat the exact percentage with care: Strota's closing table prints 376.90 and +13.59%, while screenercharts' Smallcap 250 page prints 376.00 and +13.32% — the same move measured off a slightly different last-traded price. (Strota's Nifty 500 gainers table for the price, the percentage and the turnover; screenercharts' Smallcap 250 constituents page for the 376.00/+13.32% alternative and the index membership.)"
      },
      {
        name: "Techno Electric & Engineering",
        changePct: 8.37,
        cap: "Smallcap",
        note: "+8.37% to Rs 978.70 on Rs 1,337 crore of turnover — the second-biggest gain and the second-largest turnover among the gainers, on a company with a market capitalisation of roughly Rs 24,000 crore. Techno Electric builds and operates power transmission and distribution infrastructure and does data-centre EPC work, so it sits on both the grid-capex and the AI-datacentre theme; on a day when the global AI trade reversed, this is the domestic-capex version of that trade holding up. screenercharts prints 981.10 and +8.64% for the same stock. (Strota's Nifty 500 gainers table for the price, the percentage and the turnover; screenercharts' Smallcap 250 constituents page for the 981.10/+8.64% alternative and the index membership.)"
      },
      {
        name: "Force Motors",
        changePct: 5.21,
        cap: "Smallcap",
        note: "+5.21% to Rs 22,725.00 on Rs 478 crore of turnover — a Rs 29,952 crore market capitalisation and the only auto name in either list, on a day Nifty Auto was the best sector at +0.08%. Force Motors makes light commercial vehicles, shared-mobility vans and engines for Mercedes-Benz, and its November volume numbers landed this week into a stock that had already run 24.5% in a month; the move is momentum plus the sector's relative safety. Both Strota and screenercharts print the same Rs 22,725.00 and +5.21%, so this one is not in dispute. (Strota's Nifty 500 gainers table and screenercharts' Smallcap 250 page for the identical price and percentage; screenercharts for the Rs 29,952 crore market cap and the index membership.)"
      },
      {
        name: "Ipca Laboratories",
        changePct: 5.07,
        cap: "Midcap",
        note: "+5.07% to Rs 1,822.00 on Rs 181 crore of turnover — the biggest gain in the Nifty Midcap 150 and the reason Nifty Pharma closed fractionally green at +0.03%. Ipca is the domestic-formulation and API exporter whose India business has been growing in the high teens; on a day when the market sold defensives, this is the pharma name that was bought instead. The turnover is modest against a market capitalisation of about Rs 46,000 crore, so a thin float did some of the work. (Strota's Nifty 500 gainers table for the price, the percentage and the turnover; screenercharts' Midcap 150 index page for the index leadership; the market-cap figure is Strota's and screenercharts' rounded order of magnitude, not an exact print.)"
      },
      {
        name: "Aegis Logistics",
        changePct: 5.01,
        cap: "Smallcap",
        note: "+5.01% to Rs 1,344.80 on Rs 346 crore of turnover, against a Rs 47,381 crore market capitalisation — the fifth gain and the third energy-logistics name to feature this week, which is not a coincidence: Brent at $96.32 and the disruption in the Strait of Hormuz raise the value of tank storage and terminalling, which is exactly what Aegis sells. screenercharts prints 1,349.90 and +5.41% for the same stock, so the direction is agreed and the last tick is not. (Strota's Nifty 500 gainers table for the price, the percentage and the turnover; screenercharts' Smallcap 250 constituents page for the 1,349.90/+5.41% alternative, the Rs 47,381 crore market cap and the index membership.)"
      }
    ],
    losers: [
      {
        name: "Emcure Pharmaceuticals",
        changePct: -5.31,
        cap: "Smallcap",
        note: "-5.31% to Rs 2,227.40 on Rs 1,892 crore of turnover — the biggest fall in the Nifty 500 and the largest turnover of any loser, on a Rs 42,078 crore market capitalisation. That is a heavy, liquid sell-off rather than a thin one: the stock had run 18.3% in the month and 56.7% in a year before today, and pharma was one of only two sectors that closed green, so this was money leaving a crowded winner, not a sector call. screenercharts prints 2,218.00 and -5.71% — a bigger fall on a slightly lower last-traded price. (Strota's Nifty 500 losers table for the price, the percentage and the turnover; screenercharts' Smallcap 250 constituents page for the 2,218.00/-5.71% alternative, the market cap and the index membership.)"
      },
      {
        name: "ACME Solar Holdings",
        changePct: -4.82,
        cap: "Smallcap",
        note: "-4.82% to Rs 412.50 on Rs 45 crore of turnover and a Rs 29,009 crore market capitalisation — the second-biggest fall and the thinnest turnover on either list, which is what makes a renewable developer's bad day look worse than it is. Rising US Treasury yields are the direct mechanism: a solar IPP is a long-duration asset whose valuation is a discounted stream of 25-year cash flows, so when the risk-free rate moves up, the stock moves down before any operating number changes. The stock is still up 73.5% over a year. screenercharts prints 410.90 and -5.19%. (Strota's Nifty 500 losers table for the price, the percentage and the turnover; screenercharts' Smallcap 250 page for the 410.90/-5.19% alternative, the market cap and the 73.5% one-year return.)"
      },
      {
        name: "Godfrey Phillips India",
        changePct: -4.7,
        cap: "Smallcap",
        note: "-4.70% to Rs 1,785.00 on Rs 172 crore of turnover — a cigarettes-and-confectionery maker with a market capitalisation of roughly Rs 24,000 crore, and the third-biggest fall in the Nifty 500. FMCG was the second-worst sector at -1.45%, and a stock that had already run hard this year gives back more than its sector on a risk-off day; there was no company-specific news in the close reports. Both Strota and screenercharts agree on the Rs 1,785.00 price and the -4.70%, so the move is not in dispute even though the size-band label follows NSE's Smallcap 250 membership rather than a market-cap cutoff. (Strota's Nifty 500 losers table and screenercharts' F&O losers table for the identical price and percentage; the market cap is Strota's rounded figure.)"
      },
      {
        name: "Vishal Mega Mart",
        changePct: -4.27,
        cap: "Midcap",
        note: "-4.27% to Rs 93.00 on Rs 58 crore of turnover — one of the smallest turnovers of any Nifty 500 loser against a market capitalisation of about Rs 43,000 crore, so the percentage overstates how much stock actually changed hands. The value retailer is a consumer-discretionary proxy and Consumer Durables -1.04% and FMCG -1.45% both fell; a Rs 93 price also means a 4.27% move is Rs 4.15, so small absolute ticks produce large percentages. Both sources agree on Rs 93.00 and -4.27%. (Strota's Nifty 500 losers table and screenercharts' F&O losers table for the identical price and percentage; the market cap is Strota's rounded figure.)"
      },
      {
        name: "Afcons Infrastructure",
        changePct: -4.08,
        cap: "Smallcap",
        note: "-4.08% to Rs 235.26 on Rs 299 crore of turnover — the fifth-biggest fall, in the engineering-and-construction name that carries the largest marine and metro project book in the country. This is the one figure on either list where the two sources disagree by more than a rounding tick: screenercharts prints Rs 233.00 and -5.00% (a round number that suggests a traded price rather than a close), while Strota prints Rs 235.26 and -4.08% off the same previous close. Both agree the stock was among the day's five worst in the Nifty 500. (Strota's Nifty 500 losers table for the 235.26/-4.08% used here; screenercharts' Smallcap 250 constituents page for the 233.00/-5.00% alternative and the index membership.)"
      }
    ],
    source: "NSE's closing data as compiled by Strota's top gainers and losers page (Nifty 500 table, final moves of the 2 December 2026 session, 121 up and 372 down of 495 priced constituents), cross-checked stock by stock against screenercharts' Smallcap 250 and F&O movers tables and against Upstox's and Angel One's Nifty 50 tables; the five names and the five percentage moves agree between the two lists, and where the last-traded price differs by a tick or two it is noted in the individual rows. Size bands follow NSE's own index grouping — Nifty 100 = largecap, Nifty Midcap 150 = midcap, Nifty Smallcap 250 = smallcap — and membership was confirmed on screenercharts' constituent lists. Turnover and market-capitalisation figures are Strota's."
  },

  watch: [
    {
      title: "The RBI decides on Friday at 10 am, and the talk has moved from a cut to the risk of a hike",
      detail: "The Monetary Policy Committee meets on 2, 3 and 4 December 2026 and announces on Friday 4 December at 10:00 IST. The repo rate has been 5.50% since the October meeting raised it 25 basis points. Capital Market's mid-session note today described the market as worried about a possible 50 basis-point hike, while the Reuters poll carried into last week pointed to 25; either way the direction of travel is up, not down, and that is why Realty -1.02% and the rate-sensitive end of the market have fallen for three sessions. The rupee near 92.5 and Brent at $96.32 are the two inputs the committee is reacting to. Watch Bank Nifty and Nifty Realty on the day: they are the two indices that will price the decision fastest."
    },
    {
      title: "Brent at $96.32 and the Strait of Hormuz — the one variable that can override everything else",
      detail: "Brent rose 1.61% to $96.32 a barrel on Wednesday as shipping disruption in the Strait of Hormuz continued, and that is the third session in five in which crude has set the tone. It is doing two things at once: it is the inflation input the RBI has to respect on Friday, and it is the reason the energy-logistics names (Aegis Logistics +5.01%, and the tank-storage complex) are the ones being bought while the rest of the small-cap market falls. If crude goes through $100 the RBI story changes from 25 basis points to 50, and if it retreats the whole rate-sensitive complex gets a relief rally. Either way it matters more than any single company result this week."
    },
    {
      title: "IT has now fallen 2.24% in a day — whether that is the start of a de-rating or one bad session decides December",
      detail: "Nifty IT at 32,547.25 is 2.24% lower and back near where it was before Thursday 26 November's 3.66% jump. The sector is the market's transmission channel for the global AI trade and for US Treasury yields, and both moved against it overnight. What to watch is not the index level but the relative move: if IT keeps underperforming on days when the Nifty is flat, that is a de-rating; if it snaps back on Thursday, Wednesday was a single-session unwind of a crowded position. TCS at Rs 2,522.30, down 3.92%, is the stock that will tell you first."
    },
    {
      title: "Breadth turned negative today — the rotation into small caps that held on Tuesday did not survive Wednesday",
      detail: "On Tuesday 2,152 NSE stocks rose against 1,465 that fell while the Nifty fell 0.98%; on Wednesday the count flipped to 1,228 advances against 1,833 declines, with 96 stocks at 52-week highs and 87 at lows. That is the difference between a rotation and a sell-off, and Wednesday was closer to the second. The one place still holding is the BSE SME index, +0.37% and the only card on the board in the green, and the Nifty Smallcap 250, which lost just 0.46%. If Friday's RBI decision is hawkish, the small-cap end is where the drawdown would be sharpest, because that is where the last month's gains are."
    }
  ],

  reads: [
    {
      title: "Stock Market Highlights, Dec 2: Sensex falls 852 pts to end at 83,630, Nifty closes below 25,700; TCS, IndiGo top losers",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-2nd-december-2026/article71765417.ece"
    },
    {
      title: "Stock Market Close: Sensex slumps 852 pts, Nifty at 25,670; IT, FMCG top sectoral losers",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-2-nse-bse-sensex-today-nifty50-gift-nifty-warren-buffett-rbi-mpc-meet-126120200093_1.html"
    },
    {
      title: "Top gainers and losers, Dec 2: TCS drops 4%, IndiGo, BSE fall 3%, Trent surges 4%; check list",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/top-gainers-and-losers-dec-2-tcs-drops-4-indi-go-bse-fall-3-trent-surges-4-check-list/article-204344/"
    },
    {
      title: "Indian stock markets lose heat amid AI trade rebound, rising bond yields",
      source: "The Indian Express",
      url: "https://indianexpress.com/article/business/market/indian-stock-markets-lose-heat-amid-ai-trade-rebound-rising-bond-yields-10988499/"
    },
    {
      title: "Top Gainers and Losers on December 2, 2026: Trent and Adani Ports Gain, While TCS Drops Over 3%",
      source: "Angel One",
      url: "https://www.angelone.in/news/market-updates/top-gainers-and-losers-on-december-2-2026-trent-and-adani-ports-gain-while-tcs-drops-over-3"
    }
  ],

  ratio: {
    name: "Interest Coverage Ratio",
    category: "Solvency / debt service",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 318 = PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Interest coverage = (profit before tax + finance cost) ÷ finance cost. The numerator is what the company earned before it paid its lenders — earnings before interest and tax — and the denominator is the interest bill itself. Add the finance cost back to profit before tax because profit before tax has already had interest subtracted from it; the answer says how many times over the business could have paid its interest out of that year's earnings.",
    formulaNote: "Two conventions sit inside this one number and it is worth knowing which you are reading. (1) This page includes other income — the interest Infosys earns on its own cash pile — in the numerator, which is the standard Indian screening convention and the one Screener-derived providers use. (2) A stricter reading strips other income out and counts only operating profit, which gives a lower ratio. Both are shown in the working below so you can see the size of the gap. A ratio this high does not mean the company is 'safe by 97 times'; it means the company has almost no debt to service, which is a different and stronger statement.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit before tax, FY26 — the starting point, after interest and after the one-off item",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Finance cost, FY26 — the denominator, and the number added back to profit before tax",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Exceptional item, FY26 — the one-off deducted before tax, shown so the bridge ties",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Profit before exceptional items and tax, FY26 — the subtotal above the one-off",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Other income, net, FY26 — interest earned on the cash pile; included here, stripped out below",
        value: "Rs 4,322 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Finance cost, FY25 — the prior-year denominator, identical to FY26",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      }
    ],
    working: "Step 1 — Start with profit before tax for FY26: Rs 39,995 crore (printed p. 318, PDF p. 288). That figure is already after the finance cost has been charged. Step 2 — Add the finance cost back, Rs 416 crore, to get earnings before interest and tax of Rs 40,411 crore. Cross-check the bridge on the same page: profit before exceptional items and tax of Rs 41,284 crore, less the exceptional item of Rs 1,289 crore, is exactly Rs 39,995 crore, and Rs 41,284 crore plus the Rs 416 crore of finance cost is exactly the Rs 41,700 crore subtotal the report labels 'profit before finance costs, exceptional items and tax expense'. Step 3 — Divide: 40,411 ÷ 416 = 97.14. Step 4 — The stricter version, for comparison: strip the Rs 4,322 crore of other income out of the numerator and you get Rs 36,089 crore, and 36,089 ÷ 416 = 86.75. Same company, same year, same page — a 10-point gap created entirely by whether you count the interest on the cash.",
    result: "97.14 times — Infosys' FY26 profit before interest and tax covered its Rs 416 crore interest bill 97 times over, or about 87 times if you count only operating profit and leave out other income.",
    meaning: "The number is large for one reason: Infosys has almost no debt to service. Its finance cost of Rs 416 crore sits against revenue of Rs 1,78,650 crore — 0.23% of the top line — so the denominator in this ratio is nearly a rounding error and the ratio is less a measure of financial strength than a measure of how little debt there is to be strong about. That is why the ratio moves in tens of points when profit moves in single digits: a 10% fall in profit would take it from 97 to about 87, and a doubling of the interest bill would halve it. What it does tell you is that no plausible operating outcome in the next few years puts Infosys at risk of missing an interest payment, and that the earnings number you should care about for this company is the margin and the growth rate, not the solvency ratios.",
    crossCheck: "Three independent screens print exactly 97.14 for Infosys' FY26 interest cover — topstockresearch (whose ratios are built on Screener's data), nirmanbroking's financial-ratios page (Interest Cover 97.14 for Mar 2026, against 91.40 for Mar 2025) and edgetest (97.1x) — which is a clean confirmation that the (profit before tax + finance cost) ÷ finance cost convention used here is the Indian one. Providers that build from S&P Global / SEC XBRL data print a lower figure: stockanalysis.com, Stoqly, Screw Street and Business Quant all show about 86.9x for FY26. That gap is not an error in either — it is other income. Strip the Rs 4,322 crore of other income out of the numerator and this page's own arithmetic gives 86.75x, which is the S&P number to within a rounding difference. Read the two together: the convention that includes other income says 97x, the one that counts only operating profit says 87x, and the truth about the company — almost no debt — is the same either way. Note also that Screener's own key-ratio panel shows the FY26 interest figure as Rs 416 crore, matching the report line exactly.",
    source: "Infosys Integrated Annual Report 2025-26, Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), FY26 and FY25 columns, for profit before tax, finance cost, the exceptional item, the pre-exceptional subtotal and other income; topstockresearch, nirmanbroking and edgetest for the 97.14x cross-check and the FY25 91.40x; stockanalysis.com, Stoqly, Screw Street and Business Quant for the 86.9x S&P-convention cross-check."
  }
};
