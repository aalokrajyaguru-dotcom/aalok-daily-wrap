const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Saturday, 26 December 2026, 5:30 PM IST — Weekly Wrap (markets closed for the weekend)",
  asOfLabel: "This is the weekly edition. Closing levels are as of the 24 December 2026 close (3:30 PM IST), the fourth and final session of the week; NSE, BSE and MCX were closed on Friday 25 December for Christmas and reopen on Monday 28 December, and the exchanges are shut on Saturday 26 and Sunday 27 December. Every week change on this page is measured from the Friday 18 December 2026 close, the last close of the previous week, so it spans the four sessions of 21, 22, 23 and 24 December 2026, and the five spark values are the closes of 18, 21, 22, 23 and 24 December 2026. Stock moves in the movers block are the same four-session, close-to-close move, adjusted for splits and bonuses and excluding dividends",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25280.4,
      dayChange: -245.6,
      dayChangePct: -0.96,
      weekChangePct: -1.74, // measured from the 18 December close of 25,728.55 — four sessions, Monday to Thursday
      spark: [25728.55, 25562.55, 25465.2, 25526.0, 25280.4], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,280.40, down 448.15 points or 1.74% from the 18 December close of 25,728.55 — the second weekly fall in a row and the steepest in two months. The week opened at 25,730.15 on Monday, printed its high of 25,761.15 in the first minutes and then drifted: 25,562.55 on Monday (-0.65%), 25,465.20 on Tuesday (-0.38%), 25,526.00 on Wednesday (+0.24%, the only gain of the week) and 25,280.40 on Thursday (-0.96%), 33 points above the week's low of 25,247.85 set on Tuesday. The whole week's range was 513.30 points, which is modest for a 1.74% fall, and India VIX fell 5.45% over the week to 12.66 from 13.39 — the options market took risk out while the cash market sold. Breadth inside the index for the week was lopsided: upstox counts 10 of the 50 higher and 40 lower, while marketcalls counts only four in the green, so the two screens disagree on the count and not on the direction. (NSE closing values via oquilia and tbtflow for the level, the 448.15 points, the -1.74%, the week's high, low and four daily closes; moneycontrol, Capital Market, Financial Express, findose, marketcalls and upstox print the same 25,280.40 and -1.74%; upstox's text rounds the week to -1.75% and says the index closed 'on Friday', a slip, since Friday was a holiday; India VIX from marketcalls and oquilia; the breadth counts from upstox and marketcalls.)"
    },
    {
      name: "Nifty Next 50",
      close: 71616.1,
      dayChange: -636.85,
      dayChangePct: -0.88,
      weekChangePct: -1.96, // measured from the 18 December close of 73,045.45 — four sessions
      spark: [73045.45, 72284.4, 71826.1, 72252.95, 71616.1], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "71,616.10, down 1,429.35 points or 1.96% from the 18 December close of 73,045.45 — 22 basis points worse than the benchmark over the week, which reverses Thursday, when it fell 0.88% against the Nifty's 0.96%. The five closes were 73,045.45, 72,284.40, 71,826.10, 72,252.95 and 71,616.10, so it fell in three sessions and rose 0.59% on Wednesday with the rest of the market. (oquilia's NSE closing values for the close, the 1,429.35 points and the -1.96%; finduniya and tbtflow print the same 71,616.10 and -1.96%, and finduniya's previous-week close of 73,045.45 reconciles the arithmetic: 73,045.45 less 71,616.10 is 1,429.35.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22295.55,
      dayChange: -206.65,
      dayChangePct: -0.92,
      weekChangePct: -2.47, // measured from the 18 December close of 22,859.25 — four sessions
      spark: [22859.25, 22563.3, 22422.35, 22502.2, 22295.55], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,295.55, down 563.70 points or 2.47% from the 18 December close of 22,859.25 — the weakest of the five cards on this page for the week, and a second consecutive weekly fall. The five closes were 22,859.25, 22,563.30, 22,422.35, 22,502.20 and 22,295.55; it fell in three of the four sessions and the one gain, on Wednesday, was 0.36%. The mid-cap index lost more than the Nifty on every measure: the Nifty Midcap 100 fell 2.55% to 60,868.70. (tbtflow's broad-market table and NSE closing values via oquilia for the -2.47%; finduniya and oquilia for the Midcap 100 at -2.55%; flashfinance prints 22,295.55 for the close. equitytimer's -1.89% for '1W' is a five-session window measured from the 17 December close, not from the 18 December close this page uses.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 17874.45,
      dayChange: -96.25,
      dayChangePct: -0.54,
      weekChangePct: -1.59, // measured from the 18 December close of 18,164.15 — four sessions
      spark: [18164.15, 18001.8, 17815.45, 17970.7, 17874.45], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "17,874.45, down 289.70 points or 1.59% from the 18 December close of 18,164.15 — the best of the five cards for the week, and the fourth session running in which it fell less than the benchmark. The five closes were 18,164.15, 18,001.80, 17,815.45, 17,970.70 and 17,874.45; the only gain was Wednesday's 0.87%. The small-caps fell less than the mid-caps for the second week running, which is the opposite of the pattern through most of 2026. (tbtflow and NSE closing values via oquilia for the -1.59%; flashfinance prints 17,874.45; equitytimer's -0.95% is the five-session window from 17 December.)"
    },
    {
      name: "BSE SME Index",
      close: 112181.55,
      dayChange: -374.02,
      dayChangePct: -0.33,
      weekChangePct: -2.34, // measured from the 18 December close of 1,14,875.11 — four sessions
      spark: [114875.11, 114336.59, 113033.57, 112555.57, 112181.55], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,12,181.55, down 2,693.56 points or 2.34% from the 18 December close of 1,14,875.11 — the second-worst of the five cards for the week and a fall in all four sessions: 1,14,336.59 on Monday (-0.47%), 1,13,033.57 on Tuesday (-1.14%), 1,12,555.57 on Wednesday (-0.42%) and 1,12,181.55 on Thursday (-0.33%). The index closed 9% below its 52-week high of 1,23,353.65 and 51% above its 52-week low of 73,866.86. The series is the BSE SME IPO index, the same one this page has carried all week. (upstox's BSE SMEIPO session history for all five closes and the day percentages; ET, Dhan, upstox, 5paisa, livemint, Business Today and flashfinance all print 1,12,181.55 for 24 December; the week change is this page's arithmetic from the two closes, and ET, Dhan and upstox print -1.05% for '1 week' because their window is five sessions from the 17 December close of 1,13,366.51, which gives exactly that.)"
    }
  ],

  dailyWrap: null,

  weeklyWrap: {
    label: "The Week That Was",
    kicker: "Weekly Wrap",
    headline: "The Nifty lost 448 points to 25,280.40 and the Sensex 1,475 to 82,179.20 in a four-session week, the steepest fall in two months, as FIIs sold Rs 13,804 crore and a January Fed hike moved into the price — PSU banks fell 3.63% and IT 3.40%, and pharma at -0.69% was the best of a red board",
    summary: "The week had four sessions and not five — NSE, BSE and MCX were shut on Friday 25 December for Christmas — and every one of them leaned down except Wednesday. The Nifty 50 lost 448.15 points or 1.74% to 25,280.40 and the Sensex 1,475.20 points or 1.76% to 82,179.20, the second weekly fall in a row and the steepest in two months; the Nifty 500 fell 1.90% to 23,664.05 and Nifty Bank 1.46% to 62,977.10. The four sessions read -0.65%, -0.38%, +0.24% and -0.96% on the Nifty, so the whole week's gain was Wednesday's 60.80 points and Thursday gave back four times that. Three things did the damage and none of them was an Indian company result. Foreign institutions sold Rs 13,804.8 crore of equities in the cash market while domestic institutions bought Rs 13,357.78 crore — a near offset, but only near. Brent crude swung above $90 a barrel for the first three sessions before falling about 3.5% on Wednesday. And rising expectations of a US Federal Reserve rate hike in January, with the US 10-year Treasury yield above 5%, raised the discount rate on exactly the sectors foreign money owns most. All twenty NSE sector indices closed the week in the red. Nifty PSU Bank was the worst at -3.63% after reports that a proposal to raise the foreign investment ceiling for state-owned lenders from 20% to 49% may be dropped; Nifty IT fell 3.40%, having fallen 4.38% the week before; Nifty FMCG fell 3.11%, Capital Markets 2.92%, Media 2.48% and Consumer Durables 2.31%. The least bad was Nifty Pharma at -0.69%, level with Oil & Gas, with PSE -0.94% and Private Bank -1.08% behind it. Down the size ladder the falls were smaller: Nifty Next 50 -1.96%, Midcap 150 -2.47%, Smallcap 250 -1.59% and the BSE SME index -2.34%. Breadth was poor — 693 of 2,664 NSE main-board stocks rose and 1,960 fell, inside the Nifty 500 only 100 of 497 rose, and 58 Nifty 500 stocks set a new 52-week closing low against 27 new highs. India VIX fell 5.45% over the week to 12.66, which is the one number that says the options market read this as selling into a holiday rather than as a risk event. Under the index level the week had its own extremes: the biggest Nifty 500 gainer was Belrise Industries at +21.64% and the biggest loser Capri Global Capital at -16.16%, and the losers' table carries two recently demerged entities — Vedanta Oil and Gas and HEG Advanced Materials — whose falls are their own. What comes next is the last trading week of the calendar year, opening Monday 28 December with monthly derivatives expiring on Tuesday 29 December, thin volumes, and January's third-quarter results season and the 1 February Budget behind it.",
    stats: ["Nifty -1.74%", "Sensex -1.76%"],
    statsLabel: "Five sessions"
  },

  dayByDay: [
    {
      date: "2026-12-21",
      label: "Mon 21 Dec",
      niftyClose: 25562.55,
      niftyChangePct: -0.65,
      sensexChangePct: -0.45,
      note: "The week opened with the day's high in the first half hour and the day's low in the last hour. The Nifty opened at 25,730.15, touched 25,761.15, and then fell steadily to 25,532.85 before closing at 25,562.55, down 166.00 points or 0.65% — and the fact that it closed 30 points off the low rather than at it is the only comfort in the session. The Sensex lost 376.58 points or 0.45% to 83,277.82, less than the Nifty because its heavyweights held: Titan rose 1.70% to Rs 4,742.00, Bharat Electronics 1.66% and Infosys 1.47% to Rs 1,115.00. PSU banks were the story, down 4.30% as an index with SBI -2.34%, Bank of Maharashtra -6.55%, Bank of India -6.51%, Indian Bank -5.76%, Union Bank -5.52% and PNB -5.38%, and pharma fell 1.47% after the US FDA issued a complete response letter to Dr Reddy's for its Abatacept biosimilar — Dr Reddy's -4.24%, Cipla -4.02%. Adani Enterprises fell 5.03% to Rs 2,265.80 on block-deal reports. Defence was the only sector index to gain more than a quarter of a percent, up 1.40% with HAL +3.61% and Mazagon Dock +2.92%, and IT edged up 0.15%. Crude rose on fresh Middle East attacks and bond yields stayed elevated. Breadth was 1,467 advances to 2,781 declines on the NSE, and the broader market did worse than the benchmark — Midcap 150 -1.29%, Smallcap 250 -0.89%, Nifty 500 -0.85% to 23,916.50, with only 122 of its 497 stocks up. (NSE's end-of-day index file and researchandinvest for the levels, the open, high and low; moneycontrol's Taking Stock and the live blog for the breadth of 1,467-2,781-218 and the Nifty 50 gainers and losers; upstox's top gainers and losers for the stock percentages; HDFC Sky's sectoral snapshot for the Dr Reddy's complete response letter and the 15-of-16 sector count; Business Standard and The Hindu BusinessLine for the confirmation of the closes and the crude backdrop.)"
    },
    {
      date: "2026-12-22",
      label: "Tue 22 Dec",
      niftyClose: 25465.2,
      niftyChangePct: -0.38,
      sensexChangePct: -0.54,
      note: "The deepest fall of the week and the best close of it, which is why the session has to be read in two halves. In the first half the Nifty fell 314.70 points to 25,247.85 and the Sensex 1,125.11 points to 82,152.71, on Brent crude above $90 a barrel, a US 10-year yield above 5%, a rupee at 92.79 to the dollar and a second day of foreign selling after FIIs offloaded Rs 9,429.67 crore on Monday. In the second half it recovered: the Nifty closed at 25,465.20, down 97.35 points or 0.38%, and the Sensex at 82,831.56, down 446.26 points or 0.54%. Pharma was the only large sector to gain, +0.75%, led by Laurus Labs +6.30% and Divi's Laboratories +2.57%; media was the worst at -2.40%, and PSU banks, down 4.30% on Monday, ended up 0.01%. Breadth was 1,032 advances to 2,632 declines with 373 stocks at 52-week lows, and India VIX fell 2.03% to 13.34 into the weekly expiry — a falling volatility index on a falling day is the tell that this was an expiry squeeze rather than a re-rating. (NSE's index watch page for every index level and percentage; moneycontrol, Capital Market, The Hindu, Business Today, India Today and dsij.in for the closes; The Hindu and Capital Market for crude, the US 10-year yield and the FII figure; dsij.in for the 373 52-week lows and flashfinance for the breadth count.)"
    },
    {
      date: "2026-12-23",
      label: "Wed 23 Dec",
      niftyClose: 25526.0,
      niftyChangePct: 0.24,
      sensexChangePct: 0.16,
      note: "The first gain of the week, and it was earned in the last ninety minutes. The Nifty opened at 25,409.60, below Tuesday's 25,465.20, and fell to 25,312.40 in mid-morning trade — a 0.60% loss at the low — before buying took it 213.60 points higher to close at 25,526.00, up 60.80 points or 0.24%, which was also the day's high. The Sensex ran from a low of 82,347.31 to a high of 83,070.55 and settled at 82,965.33, up 133.77 points or 0.16%, 34.67 points short of 83,000. The cause was crude: Brent fell about 3.5% to roughly $90.5 a barrel after US President Donald Trump played down the prospect of imminent military action against Iran, reversing the move that had pushed the benchmark to one-month lows on Tuesday. Realty led at +1.02%, then Auto +0.97%, PSU Bank +0.92% and Cement +0.88%; IT was the only sector index in the red at -1.28%, with Tech Mahindra -2.80%, TCS -1.30% and Infosys about -1.1%. The broader market did better than the benchmark for the fourth session running: Next 50 +0.59%, Midcap 150 +0.36%, Smallcap 250 +0.87%, Nifty 500 +0.37% to 23,878.25, with 293 of the 500 rising against 206 falling. India VIX closed at 13.07, down 2.27%. The exception was the BSE SME index, down 0.42%, its second straight fall. Volumes were thin in a week with only four sessions. (NSE index data via researchandinvest, marketping, psimarkets and flashfinance for the levels, the opens, the highs and the lows; moneycontrol, The Hindu, Business Standard, Capital Market, Zee Business and The Hindu BusinessLine for the closes and the crude backdrop; alphave for the 293-206 Nifty 500 breadth and upstox for the stock-level moves.)"
    },
    {
      date: "2026-12-24",
      label: "Thu 24 Dec",
      niftyClose: 25280.4,
      niftyChangePct: -0.96,
      sensexChangePct: -0.95,
      note: "The last session before Christmas, and it went the wrong way from the first minute. The Nifty opened at 25,490.45, made a high of 25,496.25, fell to 25,253.00 and closed at 25,280.40, down 245.60 points or 0.96%; the Sensex lost 786.13 points or 0.95% to 82,179.20. The reason was a rate expectation, not a company: rising bets on a US Federal Reserve rate hike in January, with the US 10-year Treasury yield above 5%, pushed money out of the sectors that are priced off global rates. All twenty NSE sector indices closed red — Nifty IT -2.38% with 0 of 10 stocks up, Nifty FMCG -2.09% with 1 of 15 up, Nifty Realty -1.94%, Nifty Auto -1.63% — and the least bad was Nifty Bank at -0.02%. Tech Mahindra -3.61% to Rs 890.70 was the biggest Nifty loser; Adani Enterprises +1.19% to Rs 2,286.80 the biggest gainer. Breadth was 124 up and 376 down in the Nifty 500, and 1,518 up against 2,100 down on the NSE. Brent was at $88.14, down 0.35%, and the rupee weakened 8 paise to 92.93, a seventh straight loss. India VIX closed at 12.66, down 3.14%. The broader market fell less than the benchmark: Next 50 -0.88%, Midcap 150 -0.92%, Smallcap 250 -0.54%, BSE SME index -0.33%. The week ended here: the Nifty lost 1.74% over the four sessions, and the exchange reopens on Monday 28 December. (NSE's index file via nseindia.in and researchandinvest for the levels and the range; moneycontrol, Business Standard, The Hindu BusinessLine, Zee Business, Capital Market and screenercharts for the closes and the sector moves; ET Markets for the gainers and losers and the 1,518-2,100 breadth; equisense and alphave for the Nifty 500 breadth of 124-376; downstox, screenercharts, psimarkets and finminutes for the VIX at 12.66; moneycontrol for the rupee at 92.93.)"
    },
    {
      date: "2026-12-25",
      label: "Fri 25 Dec",
      niftyClose: null,
      note: "Markets closed \u2014 Christmas. NSE, BSE and MCX were shut on Friday 25 December for Christmas, so the week had four sessions and not five, and the exchange reopens on Monday 28 December. That makes the four closes above \u2014 25,562.55, 25,465.20, 25,526.00 and 25,280.40 \u2014 the whole of the week's price discovery, and it is why this edition reads the week as four sessions and measures every week change from the 18 December close of 25,728.55. (NSE holiday calendar; moneycontrol, CNBC TV18 and The Hindu BusinessLine for the closure and the 28 December reopening.)"
    }

  ],

  sectors: [
    {
      name: "Nifty Pharma",
      changePct: -0.69,
      note: "31,476.70, down 0.69% — the best sector of the week, level with Nifty Oil & Gas, in a week in which all twenty sector indices fell. Pharma is the defensive that worked: it held on Monday and Tuesday when crude and the rupee were the problem, and it lost only 0.55% on Thursday when the benchmark fell 0.96%. One screen disagrees on the sign: upstox's weekly wrap calls pharma the week's best sector at +0.8%, while the two NSE closes used here (31,476.70 on 24 December against the 18 December close) give -0.69%, which is what marketcalls, edgetest, oquilia and finduniya print. The level and the percentage are the figures that reconcile; the upstox sign does not. (oquilia's NSE sector table for the level and the -0.69%; marketcalls, edgetest and finduniya print the same -0.69%; upstox's +0.8% is the outlier.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -0.69,
      note: "10,952.85, down 0.69% — level with pharma at the top of a board on which every sector fell, which is an odd place for an oil index in a week when Brent traded above $90 for three sessions. The index is dominated by the refiners and the gas transporters, and Wednesday's 3.5% fall in crude helped them while a rupee near 92.9 to the dollar hurt. (oquilia's NSE sector table for the 10,952.85 and the -0.69%; edgetest prints the same -0.69% for the week; marketcalls names pharma as the best of the week at -0.69% and lists oil and gas among the smaller falls.)"
    },
    {
      name: "Nifty PSE",
      changePct: -0.94,
      note: "9,478.30, down 0.94% — the third-best sector of the week, and the second week running in which the state-owned complex fell less than the benchmark. Note that PSU banks, which sit inside the same ownership family, are a separate index and lost 3.63%, the worst of the week; the PSE index's smaller fall came from the power and defence names. (oquilia for the 9,478.30 and the -0.94%; marketcalls prints the same -0.94% for 'PSE'.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -1.08,
      note: "31,260.45, down 1.08% — the fourth-best sector of the week and, with Nifty Bank, the place the money went when it left IT and FMCG. It fell 0.09% on Thursday while the benchmark lost 0.96%, and it lost 1.08% over the week against PSU banks' 3.63%, which is the widest gap between the two bank indices in months. (oquilia for the 31,260.45 and the -1.08%; marketcalls prints 'Pvt Bank -1.08%'.)"
    },
    {
      name: "Nifty Energy",
      changePct: -1.39,
      note: "36,057.30, down 1.39% — the fifth-best sector, better than the benchmark by 35 basis points in a week when crude above $90 was supposed to be the problem. It fell 0.42% on Thursday, its mildest session of the week. (oquilia for the 36,057.30 and the -1.39%; marketcalls prints the same -1.39%; edgetest prints -1.39% and a 11-up, 29-down breadth inside the index for the last session.)"
    },
    {
      name: "Nifty Bank",
      changePct: -1.46,
      note: "62,977.10, down 932.50 points or 1.46% from 63,909.60 — the sixth-best sector over the week and the best on Thursday, when it fell 0.02% while the benchmark lost 0.96%. The week's damage was done on Monday, when PSU banks slid on the foreign-ownership reports and took the whole banking complex with them. (oquilia and finduniya for the 62,977.10, the 63,909.60 week-ago close and the 932.50 points; marketcalls, edgetest and finduniya print -1.46%.)"
    },
    {
      name: "Nifty Realty",
      changePct: -1.50,
      note: "915.75, down 1.50% — a round trip: realty was the best sector on Wednesday at +1.02% and the third-worst on Thursday at -1.94%, with 0 of its 10 stocks up that day, and it finished the week barely better than the benchmark. Nothing in the builders' business changed in the four sessions; what changed was the discount rate on the financing that pays for the land. Upstox's weekly wrap prints -3.3% for realty, which does not reconcile with the two NSE closes used here and is not used. (oquilia for the 915.75 and the -1.50%; edgetest prints the same -1.50% for the week; oquilia's sector table for the day-by-day sector ranks.)"
    },
    {
      name: "Nifty Auto",
      changePct: -1.67,
      note: "27,921.15, down 1.67% — the eighth-best sector, and a week in which the auto index could not hold Wednesday's 0.97% gain. The sector is where crude, interest rates and consumption meet, and all three were moving: Brent above $90 for three sessions, a US 10-year above 5%, and a rupee near 92.9. (oquilia for the 27,921.15 and the -1.67%; marketcalls, edgetest and finduniya print the same -1.67%.)"
    },
    {
      name: "Nifty Metal",
      changePct: -1.95,
      note: "11,410.95, down 1.95% — the ninth-best sector, and the last one to fall less than 2%. For a week in which the dollar was firm and crude swung both ways, a 1.95% fall is unremarkable; the index was the second-best on Thursday at -0.20%, when 5 of its 10 stocks rose. (oquilia for the 11,410.95 and the -1.95%; marketcalls, edgetest and finduniya print the same -1.95%; edgetest for the 5-up, 5-down breadth of the last session.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -2.31,
      note: "37,282.80, down 2.31% — the tenth-best sector and the first to fall more than 2%. Consumer durables is a discretionary-spending index, so it carries both halves of the week's problem: the demand worry that hit FMCG and the financing cost that hit realty. (oquilia for the 37,282.80 and the -2.31%; edgetest prints the same -2.31% and a 5-up, 4-down breadth for the last session; moneycontrol names consumer durables among the sectors down more than 2%.)"
    },
    {
      name: "Nifty Media",
      changePct: -2.48,
      note: "1,588.50, down 2.48% — the eleventh-best sector. Media has no rate story and no crude story; it is a small, illiquid index in which a handful of prints set the level, and in a week when foreign money left the small end of the market it fell more than the benchmark without a company-specific reason. (oquilia for the 1,588.50 and the -2.48%; moneycontrol prints -2.4% for the week; edgetest prints -2.48%.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -3.11,
      note: "47,574.65, down 1,529.25 points or 3.11% from 49,103.90 — the third-worst sector of the week, and the most expensive damage in a defensive index: Hindustan Unilever fell 2.9% and ITC 2.4% on Thursday alone, both among the five biggest Nifty 50 losers of that session. A 3% weekly fall in FMCG is not a crude story — Brent fell on Wednesday — so read it as a valuation and flows story: after weeks in which money rotated into defensives, a hawkish US rate expectation makes the crowded, expensive defensive names the easiest thing to sell. (oquilia and finduniya for the 47,574.65, the 49,103.90 week-ago close and the 1,529.25 points; marketcalls, edgetest and moneycontrol print -3.11% and -3.0%.)"
    },
    {
      name: "Nifty IT",
      changePct: -3.40,
      note: "31,582.50, down 1,110.20 points or 3.40% from 32,692.70 — the second-worst sector of the week and the second consecutive weekly fall, after -4.38% the week before. The mechanism is the most direct in the market: Infosys and TCS earn in dollars from American clients, so a US rate path expected to be tighter in January both lifts the discount rate on their future earnings and strengthens the dollar. Thursday did most of it: the index fell 2.38% with 0 of its 10 stocks up. It is down 18.1% over one year. (oquilia and finduniya for the 31,582.50, the 32,692.70 week-ago close and the 1,110.20 points; marketcalls, edgetest, moneycontrol and finduniya print -3.40%; arthneeti for the one-year -18.12%.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -3.63,
      note: "9,227.85, down 347.25 points or 3.63% from 9,575.10 — the worst sector of the week by a distance, and it was decided on Monday: state-owned bank shares tumbled up to 6.5% that day on reports that a proposal to raise the foreign investment ceiling for state-owned lenders from 20% to 49% may be dropped. The index recovered only 0.01% on Tuesday and fell on each of the last two sessions. Its P/E of 7.91 is the lowest of the large sector indices, which is what a sector priced for no re-rating looks like. (oquilia and finduniya for the 9,227.85, the 9,575.10 week-ago close and the 347.25 points; marketcalls, edgetest and moneycontrol print -3.63%; marketcalls for the Monday fall and the FDI-ceiling report; arthneeti for the P/E.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "week",
    gainers: [
      {
        name: "Belrise Industries",
        changePct: 21.64,
        cap: "Midcap",
        note: "Rs 294.64, up 21.64% from about Rs 242.25 — the biggest gainer in the Nifty 500 over the four sessions, in an auto-components maker with a market capitalisation of about Rs 21,000 crore on flashfinance's count (jocularinsights prints Rs 28,496 crore for the same close). Most of the move came on Monday, when it rose 15.46% to Rs 279.67 and was the index's top gainer; the last session added 3.47%. Screens that measure five sessions from the 17 December close print a larger gain — stockexact +22.54%, jocularinsights +22.5% — which is the same move over a longer window. No company announcement could be verified for the week. (oquilia's Nifty 500 weekly table for the close, the +21.64% and the Monday figure; stockexact, jocularinsights and finduniya for the five-session percentages; flashfinance and jocularinsights for the market capitalisation.)"
      },
      {
        name: "SJVN",
        changePct: 16.17,
        cap: "Midcap",
        note: "Rs 62.20, up 16.17% from about Rs 53.54 — the state-owned hydro and renewable power generator, market capitalisation about Rs 24,400 crore (jocularinsights and arthneeti; flashfinance's page carried Rs 19,602 crore, which does not square with the share count at this price). The week's second-biggest gainer was also the week's second-biggest loser on Thursday, when it fell 8.03% to Rs 62.20 — so the gain was earned in the first three sessions and a third of it given back in the last. (oquilia's Nifty 500 weekly table for the +16.17%; stockexact +16.33% and jocularinsights +16.3% over five sessions from 17 December; flashfinance's 24 December loser table for the -8.03% day; jocularinsights and arthneeti for the market capitalisation.)"
      },
      {
        name: "Jubilant Ingrevia",
        changePct: 14.86,
        cap: "Smallcap",
        note: "Rs 662.40, up 14.86% from about Rs 576.70 — a speciality chemicals company with a market capitalisation of about Rs 10,551 crore, and the third-biggest weekly gainer. Almost all of it came in the last session: the stock rose 14.89% on Thursday, the biggest gain in the Nifty 500 that day, on 3.34 crore shares and about Rs 2,213 crore of value traded, which is heavy turnover for a stock this size. It traded between Rs 620.90 and Rs 691.85. No company announcement could be verified. (oquilia for the +14.86% week; flashfinance, alphave and equisense for the 24 December close of Rs 662.40 and the +14.89% day; scanx and jocularinsights for the market capitalisation.)"
      },
      {
        name: "JBM Auto",
        changePct: 11.94,
        cap: "Smallcap",
        note: "Rs 480.45, up 11.94% from about Rs 429.20 — an auto-components and bus maker with a market capitalisation of about Rs 11,362 crore. It gave back 2.44% on Thursday, so the week's gain was made in the first three sessions. stockexact prints +12.18% and jocularinsights +12.2% for the five-session window from 17 December. (oquilia for the +11.94%; stockexact and jocularinsights for the five-session figures; jocularinsights for the market capitalisation.)"
      },
      {
        name: "Engineers India",
        changePct: 9.97,
        cap: "Smallcap",
        note: "Rs 333.65, up 9.97% from the 18 December close of Rs 303.40 — the state-owned engineering consultancy and EPC contractor, market capitalisation about Rs 18,753 crore, and the fifth-biggest gainer in the Nifty 500. The path was Monday's 7.33% to Rs 325.65, then three quiet sessions, then 2.76% on Thursday to Rs 333.65 — which was also the 52-week high of Rs 342.80's day: the stock printed that high intraday and closed 2.7% below it. (CNBC TV18 and ET's stock page for the 1-week +9.97% and the Rs 333.65 close; upstox's session history for the four daily closes and the 18 December close of Rs 303.40; CNBC TV18 for the market capitalisation; upstox's own '1 week' of +11.64% is the five-session window from 17 December.)"
      }
    ],
    losers: [
      {
        name: "Capri Global Capital",
        changePct: -16.16,
        cap: "Midcap",
        note: "Rs 216.10, down 16.16% from about Rs 257.75 — an MSME and affordable-housing lender with a market capitalisation of about Rs 20,792 crore, and the biggest loser in the Nifty 500 over the week. It fell 7.53% on Monday and 4.28% on Thursday, on 4.32 crore shares and about Rs 934 crore of value traded in the last session, three times its usual volume. Note the window: rediff's weekly BSE list prints -17.19% from a previous close of Rs 258.30, and bullscreen -11.83% over a different window; the 4-session move from the 18 December NSE close is -16.16%. (oquilia's Nifty 500 weekly table for the close and the -16.16%; flashfinance for the 24 December -4.28% and the volume; rediff and bullscreen for the other windows; flashfinance for the market capitalisation.)"
      },
      {
        name: "Vedanta Oil and Gas",
        changePct: -11.84,
        cap: "Smallcap",
        note: "Rs 23.52, down 11.84% from the 18 December close of Rs 26.68 — the oil and gas arm demerged out of Vedanta Ltd, with a market capitalisation of about Rs 9,183 crore, and the second-biggest loser in the Nifty 500. It fell in all four sessions (-7.68% on Monday, -3.74% on Tuesday, +1.77% on Wednesday, -2.53% on Thursday) and closed at Rs 23.52, which is a 52-week low on the day — the stock is 51% below its 52-week high of Rs 47.60. The daily closes are in stockanalysis.com's NSE history and oicharts; the fall is a young demerged share being repriced, not a sector move. (oquilia for the -11.84%; stockanalysis and oicharts for the four daily closes; flashfinance for the market capitalisation and the 52-week range.)"
      },
      {
        name: "DOMS Industries",
        changePct: -11.16,
        cap: "Smallcap",
        note: "Rs 2,237.30, down 11.16% from about Rs 2,518.30 — a writing-instruments and stationery company with a market capitalisation of about Rs 12,106 crore. It fell 4.02% on Thursday on a thin 14 crore rupees of value traded, and 10.63% over rediff's weekly BSE window from a previous close of Rs 2,503.05. (oquilia for the -11.16%; flashfinance and arthneeti for the 24 December close of Rs 2,237.30 and the -4.02% day; rediff's weekly losers list for the -10.63% window; flashfinance for the market capitalisation.)"
      },
      {
        name: "HEG Advanced Materials",
        changePct: -10.73,
        cap: "Smallcap",
        note: "Rs 323.25, down 10.73% from the 18 December close of Rs 362.10 — the graphite-electrode business that HEG Ltd demerged, market capitalisation about Rs 10,661 crore, and the fourth-biggest loser in the Nifty 500. It fell in all four sessions: -4.50% on Monday, -3.07% on Tuesday, -1.52% on Wednesday and -2.08% on Thursday, and it is 57% below its 52-week high of Rs 753.90. trackliveprice's '1 week' of -6.84% is the five-session window from the 17 December close of Rs 347.00. (oquilia for the -10.73%; stockanalysis and trackliveprice for the four daily closes and the 18 December close; flashfinance for the market capitalisation, the demerger history and the 52-week range.)"
      },
      {
        name: "Cartrade Tech",
        changePct: -10.08,
        cap: "Smallcap",
        note: "Rs 2,338.30, down 10.08% from about Rs 2,600.40 — an online auto marketplace with a market capitalisation of about Rs 11,368 crore. It fell 4.66% on Thursday, which put it eighth on the day's loser list, and rediff's weekly BSE list prints -10.10% from a previous close of Rs 2,599.50, which is the same move to a rounding step. (oquilia for the -10.08%; flashfinance, arthneeti and equitytimer for the 24 December close of Rs 2,338.30 and the -4.66% day; rediff's weekly list for the -10.10%; dhan for the market capitalisation.)"
      }
    ],
    source: "Top five by four-session close-to-close change within the full Nifty 500 universe — Nifty 50, Nifty Next 50, Nifty Midcap 150 and Nifty Smallcap 250 together, which is the Nifty 500 as NSE lists it — measured from the 18 December 2026 close to the 24 December 2026 NSE close, adjusted for splits and bonuses and excluding dividends. The ranking is oquilia's weekly Nifty 500 table, which is built from NSE's bhavcopy and NSE's own Nifty 500 constituent list; every one of the ten closes was then re-checked against the exchange-level price histories on stockanalysis.com, trackliveprice, upstox and oicharts, and the percentages against flashfinance, arthneeti, equitytimer and CNBC TV18 for the last session and against stockexact, jocularinsights, bullscreen and rediff for the week. Three of the ten — Belrise, SJVN, Jubilant Ingrevia — appear in three independent weekly screens; the other seven appear in oquilia plus at least one price history. Where a screen prints a different percentage it is a window difference, not a disagreement on the price: stockexact, jocularinsights, upstox and trackliveprice measure five sessions from the 17 December close, while this page measures from the 18 December close, the last close of the previous week. Market-cap bands are by market capitalisation as each source prints it: Largecap above Rs 1,00,000 crore, Midcap Rs 20,000 crore to Rs 1,00,000 crore, Smallcap below Rs 20,000 crore — not the index a stock belongs to. Sun TV Network, which sits outside the Nifty 50, Next 50, Midcap 150 and Smallcap 250 sub-indices but inside the Nifty 500, was checked and does not make either list: it fell 5.66% over the four sessions from Rs 586.60 to Rs 553.40."
  },

  watch: [
    {
      title: "The last trading week of 2026 opens on Monday 28 December with the Nifty at 25,280.40 — 25,200 and 24,950 are the supports, 25,500 and 25,750 the resistance",
      detail: "Monthly derivatives expire on Tuesday 29 December and the week runs into the new year with reduced institutional participation, so expect thin volumes and wider moves per lot. On the weekly chart the index has again failed at the horizontal trendline that joins its previous lifetime highs, and the 25,750 to 26,000 zone is the supply area to clear before an uptrend can resume; a sustained slip below 25,000 opens the door to incremental weakness. The weekly RSI is 57.95 and neutral, the weekly MACD is still bullish, and a large black candle with small shadows has formed after several weeks of indecision — which argues for the correction extending. The one caution inside the week's data: India VIX fell 5.45% to 12.66 even as the index fell, so the market is not paying up for protection into the new year."
    },
    {
      title: "A January Fed meeting is now the trigger the market is pricing, and the US 10-year above 5% is the number to watch",
      detail: "Thursday's 0.96% fall was not about Indian earnings. It was about rising expectations of a US Federal Reserve rate hike in January, with the US 10-year Treasury yield above 5%, which lifted the discount rate on the two sectors with the most foreign money in them — IT, down 2.38% on the day and 3.40% on the week, and FMCG, down 2.09% and 3.11%. The same move strengthens the dollar, which is why the rupee ended the week weaker at about 92.9. Nothing in the Indian data this week argued for a re-rating in either direction; the January FOMC and the December US inflation print that precedes it will decide whether the market has to price a second hike or unwind the first."
    },
    {
      title: "Foreign institutions sold Rs 13,804.8 crore of equities this week and domestic institutions bought Rs 13,357.78 crore — the gap decides whether a second down week becomes a third",
      detail: "FIIs turned net sellers for the week after being net buyers the week before, and the DIIs nearly offset them — Rs 13,357.78 crore of buying against Rs 13,804.8 crore of selling, a gap of about Rs 447 crore. That near-offset is why the index fell 1.74% rather than more, and it is also why the small-caps and mid-caps did not crack: the money that stayed was domestic and it went down the size ladder. Watch the daily provisional prints into the year end, when foreign desks are thin and any outflow lands on a smaller book; the same arithmetic that cushioned this week is the one that will amplify a bigger selling week in January."
    },
    {
      title: "IT has fallen 4.38% and then 3.40% in two straight weeks — January's results season is where the rate trade meets the business",
      detail: "Nifty IT fell 2.38% on Thursday with none of its 10 stocks up, and 3.40% over the week, after 4.38% the week before. Two sessions of that size is a rotation becoming a trend, and the index is down 18.1% over a year against the Nifty's 3.3% fall. Part of this is the rate trade described above; part is the question of whether AI budgets are being funded out of traditional services spend, which no discount rate fixes. The third-quarter results from early January, and the FY27 guidance that comes with them, are where the two explanations get separated. Until then the sector's own numbers — and not the bond market's — are the thing to watch."
    }
  ],

  reads: [
    {
      title: "Sensex, Nifty log steepest weekly losses in two months amid FII selling, rising US bond yields",
      source: "moneycontrol",
      url: "https://www.moneycontrol.com/news/photos/business/markets/sensex-nifty-log-steepest-weekly-losses-in-two-months-amid-fii-selling-rising-us-bond-yields-14111545.html"
    },
    {
      title: "The Week That Was: Market ends lower amid global uncertainty",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/the-week-that-was-news/market-ends-lower-amid-global-uncertainty/1755688"
    },
    {
      title: "Weekly Roundup 26 December 2026: FIIs pull Rs 13,804 crore, every sector index closes red",
      source: "marketcalls",
      url: "https://www.marketcalls.in/futures-and-options/weekly-market-roundup-26-december-2026.html"
    },
    {
      title: "Indices log worst weekly loss in two months",
      source: "The Financial Express",
      url: "https://www.financialexpress.com/market/indices-log-worst-weekly-loss-in-two-months-4418844/"
    },
    {
      title: "Weekly wrap: SENSEX and NIFTY50 fell 1.7%; Pharma & Healthcare stocks buck the larger trend",
      source: "upstox",
      url: "https://upstox.com/news/market-news/stocks/weekly-wrap-sensex-and-nifty-50-fell-1-7-pharma-and-healthcare-stocks-buck-the-larger-trend/article-205624/"
    }
  ],

  ratio: {
    name: "Days Payable Outstanding (DPO)",
    category: "Working Capital",
    company: "Infosys Ltd",
    companyNote: "The same company as every previous edition of this page, and a useful case for a payables ratio because Infosys barely has any. Days payable outstanding asks how long a company takes to pay its suppliers: the higher the number, the longer it holds on to other people's money and the less working capital it has to fund itself. For a software exporter the answer is small, and that is the point — trade payables of Rs 4,744 crore are 3.0% of a Rs 1,55,967 crore balance sheet, against trade receivables of Rs 35,234 crore. The whole working-capital story of Infosys sits on the receivables side: the company's own disclosure puts days sales outstanding at 67 days, while the payable days worked out below come to 12. This edition computes the 12 from the FY26 statements, shows why the same question answered on a different denominator gives 42, and checks the answer against the two screens that compute it from the 20-F.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288 — so in the PDF every page cited below is 30 lower than the printed page, except the front-matter spreads, where two printed pages share one PDF page (printed p. 30–31 is PDF p. 17). Same company as every previous edition, a new ratio: this is the fifteenth in the series on Infosys, and the first that looks at the liability side of working capital rather than at profit, return or payout.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Days payable outstanding = trade payables ÷ cost of goods sold (or purchases) × 365. FY26: Rs 4,744 crore ÷ Rs 1,41,688 crore × 365 = 12.2 days. Infosys does not print a cost-of-goods-sold line — a services company's expenses are employee cost, sub-contractors, software packages and travel — so this page uses total expenses from the Consolidated Statement of Profit and Loss as the denominator, which is the standard fallback when there is no purchases figure. The ratio says how many days of expense the company is carrying unpaid at the year end: 12.2 days means its suppliers are settled about a fortnight after the bill is booked.",
    formulaNote: "Four conventions move this number, and all four are visible in the same report. (1) The denominator. Total expenses of Rs 1,41,688 crore include Rs 95,094 crore of employee cost, which is not a supplier bill at all. Strip the payroll out and keep only the lines a supplier could invoice — technical sub-contractors Rs 15,421 crore, software packages Rs 15,722 crore, travel Rs 2,097 crore, communication Rs 603 crore, consultancy Rs 2,090 crore and other expenses Rs 5,343 crore, Rs 41,276 crore together — and the same payables give 42.0 days instead of 12.2 (p. 318). Both are defensible; the 12.2 is comparable with a manufacturer's DPO only if that manufacturer also uses total expenses. (2) Year-end or average payables. Dividing by the average of the opening and closing balances, (4,744 + 4,164) ÷ 2 = Rs 4,454 crore, gives 11.5 days. The screens that publish DPO for Infosys use the average. (3) Consolidated or standalone. The Company-only statements carry Rs 3,539 crore of trade payables (p. 279) against Rs 1,15,407 crore of standalone total expenses (p. 240) — 11.2 days. This page uses the consolidated statements throughout, as every previous edition has. (4) What counts as a payable. Trade payables of Rs 4,744 crore exclude the Rs 9,683 crore of accrued expenses that sit inside other financial liabilities (p. 358), which are supplier and service costs billed but not yet paid; adding them gives 37.2 days. Trade payables also include nothing owed to MSMEs beyond Rs 12 crore (p. 358).",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Trade payables, consolidated, FY26 — the numerator",
        value: "Rs 4,744 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, trade payables line, note 2.14"
      },
      {
        label: "Trade payables, consolidated, FY25 — the prior-year numerator",
        value: "Rs 4,164 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), prior-year column"
      },
      {
        label: "What the FY26 payables are made of",
        value: "MSME Rs 12 crore + other creditors Rs 4,732 crore = Rs 4,744 crore",
        page: "p. 358 (PDF p. 328) — Note 2.14 Trade payables"
      },
      {
        label: "What the FY25 payables were made of",
        value: "MSME Rs 8 crore + other creditors Rs 4,156 crore = Rs 4,164 crore",
        page: "p. 358 (PDF p. 328) — Note 2.14 Trade payables, prior-year column"
      },
      {
        label: "Ageing of the FY26 payables",
        value: "Rs 4,634 crore not yet due, Rs 110 crore outstanding less than a year, nothing older",
        page: "p. 358 (PDF p. 328) — Note 2.14, trade payables ageing schedule"
      },
      {
        label: "Total expenses, FY26 — the denominator",
        value: "Rs 1,41,688 crore (FY25: Rs 1,28,982 crore)",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, total expenses line"
      },
      {
        label: "Employee benefit expenses, FY26 — the part of the denominator that is not a supplier bill",
        value: "Rs 95,094 crore (FY25: Rs 85,950 crore)",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first expense line"
      },
      {
        label: "Purchase-type expenses, FY26 — the narrow denominator",
        value: "Rs 41,276 crore (sub-contractors 15,421 + software 15,722 + travel 2,097 + communication 603 + consultancy 2,090 + other 5,343)",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, the six non-payroll expense lines"
      },
      {
        label: "Purchase-type expenses, FY25 — the prior-year narrow denominator",
        value: "Rs 37,804 crore (12,937 + 15,911 + 1,894 + 620 + 1,655 + 4,787)",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, prior-year column"
      },
      {
        label: "Trade receivables, FY26 — the other side of working capital",
        value: "Rs 35,234 crore (FY25: Rs 31,158 crore)",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, trade receivables, note 2.8"
      },
      {
        label: "Days sales outstanding, FY26 — the company's own disclosure",
        value: "67 days (FY25: 69 days), in USD terms",
        page: "p. 112 (PDF p. 82) — key financial ratios table, consolidated column; repeated in the MD&A at p. 107 (PDF p. 77)"
      },
      {
        label: "Accrued expenses, current, FY26 — the payable that is not in trade payables",
        value: "Rs 9,683 crore (FY25: Rs 8,467 crore)",
        page: "p. 358 (PDF p. 328) — Note 2.13 Other financial liabilities, current, accrued expenses line"
      },
      {
        label: "Trade payables, standalone, FY26 — the Company-only numerator",
        value: "Rs 3,539 crore (FY25: Rs 2,728 crore)",
        page: "p. 279 (PDF p. 249) — Note 2.14 Trade payables, standalone (Company) financial statements"
      },
      {
        label: "Total expenses, standalone, FY26 — the Company-only denominator",
        value: "Rs 1,15,407 crore (FY25: Rs 1,05,933 crore)",
        page: "p. 240 (PDF p. 210) — Standalone Statement of Profit and Loss, total expenses line"
      },
      {
        label: "Movement in trade payables in the cash flow statement, FY26",
        value: "Rs (26) crore (FY25: Rs 176 crore)",
        page: "p. 325 (PDF p. 295) — Consolidated Statement of Cash Flows, changes in assets and liabilities, trade payables line"
      }
    ],
    working: "Step 1 — Build the numerator. The Consolidated Balance Sheet shows trade payables of Rs 4,744 crore at 31 March 2026 against Rs 4,164 crore a year earlier (p. 317), and note 2.14 splits the FY26 figure into Rs 12 crore owed to micro and small enterprises and Rs 4,732 crore to everyone else (p. 358). Step 2 — Check the ageing. The same note shows Rs 4,634 crore of the Rs 4,744 crore not yet due and Rs 110 crore outstanding for less than a year, with nothing in the 1-2, 2-3 or 3-plus year buckets (p. 358). That is the qualitative version of a 12-day number: nothing on this list is stale. Step 3 — Build the denominator. Total expenses for FY26 are Rs 1,41,688 crore (p. 318), and the nine lines above it add up: 95,094 + 15,421 + 2,097 + 15,722 + 603 + 2,090 + 4,902 + 416 + 5,343 = 1,41,688. Step 4 — Divide. 4,744 ÷ 1,41,688 = 0.033482; × 365 = 12.22, so 12.2 days. Step 5 — Prior year. 4,164 ÷ 1,28,982 = 0.032284; × 365 = 11.78, so 11.8 days. The change is +0.44 days, from 11.8 to 12.2. Step 6 — Run the convention checks. (a) Average payables: (4,744 + 4,164) ÷ 2 = 4,454; 4,454 ÷ 1,41,688 × 365 = 11.47 days. (b) Narrow, purchase-type denominator: 4,744 ÷ 41,276 × 365 = 41.95 days, against 4,164 ÷ 37,804 × 365 = 40.20 days for FY25. (c) Standalone: 3,539 ÷ 1,15,407 × 365 = 11.19 days, against 2,728 ÷ 1,05,933 × 365 = 9.40 days. (d) Including accrued expenses: (4,744 + 9,683) ÷ 1,41,688 × 365 = 37.17 days. Step 7 — Put it beside the receivables. Days sales outstanding is 67 days (p. 112) and there is no inventory, so the cash conversion cycle is roughly 67 + 0 − 12 = 55 days: Infosys collects in about two months and pays in about a fortnight, and that gap is the Rs 35,234 crore of receivables on the balance sheet.",
    result: "12.2 days for FY26 against 11.8 days for FY25 — at 31 March 2026 Infosys was carrying 12.2 days of expense unpaid to its suppliers, 0.44 days more than a year earlier, on trade payables of Rs 4,744 crore and total expenses of Rs 1,41,688 crore. On the narrower purchase-type denominator the answer is 42.0 days (40.2 in FY25); on average payables 11.5 days; on the standalone statements 11.2 days. Every version says the same thing: payables are a rounding item on this balance sheet — 3.0% of total assets and 7.6% of total liabilities — while trade receivables of Rs 35,234 crore are 7.4 times the payables. The ageing schedule agrees: Rs 4,634 crore of the Rs 4,744 crore was not yet due at the year end and Rs 110 crore was less than a year old.",
    meaning: "Days payable outstanding is the mirror image of days sales outstanding, and for an IT services company the two are not equally important. Infosys pays in about 12 days and collects in about 67, so the business is funded by its own balance sheet rather than by its suppliers — the opposite of a retailer, which collects in days and pays in months. Three things follow. First, a low DPO is not a problem to fix: sub-contractors, software vendors, landlords and travel agents are small relative to a company with Rs 1,78,650 crore of revenue, so there is no working-capital lever on this side, and the Rs 21,483 crore of other financial liabilities is mostly accrued payroll and accrued expenses, not trade credit. Second, the direction is the signal to watch: a DPO that jumped from 12 to 40 without a change in the business mix would mean stretched suppliers or a cash squeeze, and the ageing schedule — 4,634 not due, 110 under a year, nothing older — is the place to check it, because a supplier being paid late shows up there as a growing 1-2 year bucket. Third, the number explains why Infosys's free cash flow tracks its profit so closely: with no inventory, a 67-day receivable cycle and a 12-day payable cycle, the only big swing factors between profit and cash are taxes and the receivables book. If you are comparing companies, compare DPO with the same denominator and the same date convention, and remember that a services company's DPO is structurally lower than a manufacturer's because most of its cost base is salaries, which never appear as a payable.",
    crossCheck: "The result reconciles four ways. First, internally: 4,744 ÷ 1,41,688 × 365 = 12.22 days and the ageing schedule's 4,634 + 110 = 4,744 exactly; the nine expense lines sum to the printed 1,41,688 exactly. Second, the standalone cross-foot: the Company-only statements give 3,539 ÷ 1,15,407 × 365 = 11.19 days, a different number on a different basis, and Trendlyne's standalone balance sheet prints trade payables of Rs 3,539 crore for Mar 2026 and Rs 2,728 crore for Mar 2025 — exactly the note 2.14 figures — so the numerator is confirmed by an independent source. Third, the screens that actually publish a DPO: Macroaxis, working from Infosys' 20-F for the year ended March 2026 filed on 15 June 2026, reports days payables outstanding of 12.89 for FY26 against 12.66 for FY25, and GuruFocus reports 12.79 on an annual basis (13.58 on a quarterly one). Both are half a day to a day above the 12.2 here because both divide average payables by a cost-of-goods-sold figure; the direction and the magnitude agree, and Macroaxis's +1.8% year-on-year sits beside the +0.44 days computed here. Fourth, Screener.in: its consolidated profit and loss prints total expenses of Rs 1,36,370 crore, which plus depreciation of Rs 4,902 crore and finance cost of Rs 416 crore is exactly the Rs 1,41,688 crore used here, so the denominator ties; but Screener leaves its 'Days Payable' row blank for Infosys because it carries trade payables inside 'Other Liabilities', so it cannot confirm the numerator, and its 'Debtor Days' of 72 is on a different convention from the company's own 67-day DSO. Screener's 'Working Capital Days' of 33 for Mar 2026 (from 39) is the same working-capital story seen from the other end.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 317 (PDF p. 287), for trade payables of Rs 4,744 crore (FY25: Rs 4,164 crore), total current liabilities of Rs 52,322 crore and total equity and liabilities of Rs 1,55,967 crore; Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for trade receivables of Rs 35,234 crore (FY25: Rs 31,158 crore) and total assets of Rs 1,55,967 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for total expenses of Rs 1,41,688 crore (FY25: Rs 1,28,982 crore), employee benefit expenses of Rs 95,094 crore (FY25: Rs 85,950 crore), cost of technical sub-contractors of Rs 15,421 crore, cost of software packages and others of Rs 15,722 crore, travel Rs 2,097 crore, communication Rs 603 crore, consultancy and professional charges Rs 2,090 crore, other expenses Rs 5,343 crore, depreciation and amortisation Rs 4,902 crore and finance cost Rs 416 crore; Note 2.14 Trade payables, printed p. 358 (PDF p. 328), for the split between MSME dues of Rs 12 crore and other creditors of Rs 4,732 crore and for the ageing schedule of Rs 4,634 crore not due and Rs 110 crore under one year; Note 2.13 Other financial liabilities, printed p. 358 (PDF p. 328), for current accrued expenses of Rs 9,683 crore (FY25: Rs 8,467 crore); Consolidated Statement of Cash Flows, printed p. 325 (PDF p. 295), for the Rs (26) crore movement in trade payables (FY25: Rs 176 crore); key financial ratios table, printed p. 112 (PDF p. 82), and Management's Discussion and Analysis, printed p. 107 (PDF p. 77), for days sales outstanding of 67 days in USD terms (FY25: 69 days); standalone Note 2.14 Trade payables, printed p. 279 (PDF p. 249), for trade payables of Rs 3,539 crore (FY25: Rs 2,728 crore); Standalone Statement of Profit and Loss, printed p. 240 (PDF p. 210), for standalone total expenses of Rs 1,15,407 crore (FY25: Rs 1,05,933 crore). External checks: Macroaxis's days payables outstanding history (12.89 for FY2026, 12.66 for FY2025, sourced to the 20-F filed 15 June 2026), GuruFocus's days payable page (12.79 annual, 13.58 quarterly, as of Mar 2026), Trendlyne's standalone balance sheet (trade payables Rs 3,539 crore for Mar 2026 and Rs 2,728 crore for Mar 2025) and Screener.in's consolidated profit and loss, cash flow and ratios tables (total expenses Rs 1,36,370 crore, depreciation Rs 4,902 crore, finance cost Rs 416 crore, working capital days 33, days payable left blank)."
  }
};
