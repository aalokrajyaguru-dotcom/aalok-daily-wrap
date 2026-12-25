const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Friday, 25 December 2026, 5:30 PM IST — Markets closed today - Christmas",
  asOfLabel: "Closing levels are as of the 24 December 2026 close (3:30 PM IST), the fourth and final session of the week — NSE and BSE are closed on Friday 25 December for Christmas and reopen on Monday 28 December. Every week change on this page is measured from the Friday 18 December 2026 close, the last close of the previous week, so the five spark values are the closes of 18, 21, 22, 23 and 24 December 2026. Stock moves in the movers block are the same one-session, close-to-close move, adjusted for splits and bonuses and excluding dividends",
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
      note: "25,280.40, down 245.60 points or 0.96% from Wednesday's 25,526.00 — a session that fell in the first minutes and never got back. It opened at 25,490.45, made its high of 25,496.25 early, slid to 25,253.00 and closed 27 points above the low. Breadth inside the index was 8 advances to 42 declines. The gainers were Adani Enterprises +1.19% at Rs 2,286.80, Grasim Industries, Bajaj Auto, Trent and Hindalco; the losers were Tech Mahindra -3.61% at Rs 890.70, Hindustan Unilever -2.9%, Bharat Electronics, Bharti Airtel and ITC -2.4%. India VIX closed at 12.66, down 3.14% from 13.07. Over the week, which ended on Thursday, the index is down 1.74% from Friday's 25,728.55, and the four sessions read -0.65%, -0.38%, +0.24% and -0.96%. (NSE's index file via nseindia.in and researchandinvest for the close, the open, the high and the low; moneycontrol, Business Standard, The Hindu BusinessLine, Zee Business, Capital Market and screenercharts all print 25,280.40 and -0.96%; moneycontrol and ET Markets for the Nifty 50 gainers and losers; finduniya for the 8-42 breadth; downstox, screenercharts, psimarkets and finminutes for the VIX at 12.66 and -3.14% to -3.19%, while Capital Market printed 12.55 at -3.78%, a different snapshot.)"
    },
    {
      name: "Nifty Next 50",
      close: 71616.1,
      dayChange: -636.85,
      dayChangePct: -0.88,
      weekChangePct: -1.96, // measured from the 18 December close of 73,045.45 — four sessions
      spark: [73045.45, 72284.4, 71826.1, 72252.95, 71616.1], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "71,616.10, down 636.85 points or 0.88% from 72,252.95 — eight basis points better than the benchmark, because this index carries far less IT and FMCG weight than the Nifty and those were the two worst sectors of the day. It opened at 72,138.20, made a high of 72,332.65 and a low of 71,558.70, and closed 57 points above the low. Breadth was 12 advances to 38 declines, so the index fell less than the Nifty while its own constituents fell more broadly than the Nifty's 8-42. Over the week it is down 1.96% from Friday's 73,045.45. (NSE data via nseindia.in and researchandinvest for the close, the open, the high and the low; ET's NSE index table for the 12-38 breadth; zeebiz and ET for the -0.88%; yesinvest's 4:00 pm snapshot printed 71,613.50, a slightly stale print.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22295.55,
      dayChange: -206.65,
      dayChangePct: -0.92,
      weekChangePct: -2.47, // measured from the 18 December close of 22,859.25 — four sessions
      spark: [22859.25, 22563.3, 22422.35, 22502.2, 22295.55], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,295.55, down 206.65 points or 0.92% from 22,502.20 — almost exactly the benchmark's fall, and its worst session of the week. It opened at 22,473.60, made a high of 22,500.25 and a low of 22,279.10, so it spent the day in a 1% band and closed 16 points off the low. Breadth was 36 advances to 113 declines. Over the week it is the weakest of the four NSE cards at -2.47% from Friday's 22,859.25. Note the arithmetic: NSE prints the point change as -206.65 and ET as -206.66, and 22,502.20 less 22,295.55 is 206.65, so the two printed levels are the figures that have to reconcile. (NSE data via nseindia.in, researchandinvest and ET for the close and the range; ET's NSE index table for the 36-113 breadth; Capital Market, Zee Business and screenercharts for -0.92%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 17874.45,
      dayChange: -96.25,
      dayChangePct: -0.54,
      weekChangePct: -1.59, // measured from the 18 December close of 18,164.15 — four sessions
      spark: [18164.15, 18001.8, 17815.45, 17970.7, 17874.45], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "17,874.45, down 96.25 points or 0.54% from 17,970.70 — the best of the four NSE cards for the fourth session running, and the only one to fall less than 0.6% on a day when the benchmark lost 0.96%. It opened at 17,976.45, made a high of 18,012.70 and a low of 17,862.35, closing 12 points above the low. Breadth was 79 advances to 169 declines. Over the week -1.59% from Friday's 18,164.15, which makes it the best of the four over the week as well. (NSE data via nseindia.in, researchandinvest and ET for the close and the range; ET's NSE index table for the 79-169 breadth; Capital Market and Zee Business for -0.54%.)"
    },
    {
      name: "BSE SME Index",
      close: 112181.55,
      dayChange: -374.02,
      dayChangePct: -0.33,
      weekChangePct: -2.34, // measured from the 18 December close of 1,14,875.11 — four sessions
      spark: [114875.11, 114336.59, 113033.57, 112555.57, 112181.55], // the five most recent closes: 18, 21, 22, 23 and 24 Dec
      returns: { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,12,181.55, down 374.02 points or 0.33% from 1,12,555.57 — the third consecutive fall, the mildest of the five cards on the day, and the weakest over the week at -2.34% from Friday's 1,14,875.11. It opened at 1,12,656.45, made a high of 1,13,014.26 and a low of 1,11,706.63, closing 475 points off the low. Breadth inside the index was 91 advances to 95 declines — the narrowest of the five, on a day when the Nifty's own breadth was 8 to 42. The series is the BSE SME IPO index, the same one this page has carried all week. (ET's BSE index table and Goodreturns' BSE sector watch for the close and the range; upstox, Business Today and livemint print the same 1,12,181.55 and -0.33%; ET's BSE table for the 91-95 breadth; flashfinance's 1,11,973.45 at 14:50 IST and rupeezy's 1,12,550.21 at 09:52 IST are mid-session snapshots.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "No Santa rally: all twenty sector indices closed red, IT and FMCG lost 2% each, and the banks were the best of a bad day",
    summary: "The Nifty 50 opened at 25,490.45 against a previous close of 25,526.00, made a high of 25,496.25 in the first minutes and then slid to 25,253.00, closing at 25,280.40, down 245.60 points or 0.96% and 27 points above the low. The Sensex fell 786.13 points or 0.95% to 82,179.20. Thursday was the last session of the week — NSE, BSE and MCX are closed on Friday 25 December for Christmas and reopen on Monday 28 December — and the week cost the Nifty 1.74% and the Sensex about 1.7% from Friday 18 December. The trigger was outside India: rising expectations of a US Federal Reserve rate hike in January, with the US 10-year Treasury yield above 5%, which is a discount-rate problem for the two sectors that dominate foreign portfolios. Every one of the twenty NSE sector indices closed in the red. Nifty IT fell 2.38% to 31,582.50 with not one of its ten stocks up; Nifty FMCG fell 2.09% to 47,574.65 with one of fifteen up; Nifty Realty fell 1.94% and Nifty Auto 1.63%. Tech Mahindra -3.61%, Hindustan Unilever -2.9%, Bharat Electronics, Bharti Airtel and ITC -2.4% led the Nifty 50 down, while Adani Enterprises +1.19%, Grasim Industries, Bajaj Auto, Trent and Hindalco were the only gainers of note. The best sector was Nifty Bank, down just 0.02% at 62,977.10, with Private Bank -0.09%, Metal -0.20% and PSU Bank -0.22% behind it. The selling was broad: 124 of the Nifty 500's 500 stocks rose and 376 fell, and on the NSE 1,518 advanced against 2,100 declines. Crude was not the trigger it had been earlier in the week — Brent was at $88.14, down 0.35% — but the rupee weakened for the seventh straight session, 8 paise to 92.93 to the dollar. India VIX closed at 12.66, down 3.14%, which is the one piece of the day that argues against panic. Down the size ladder the falls were smaller than the benchmark's: Nifty Next 50 -0.88%, Midcap 150 -0.92%, Smallcap 250 -0.54%, BSE SME index -0.33%.",
    stats: ["Nifty -0.96%", "Sensex -0.95%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-18",
      label: "Fri 18 Dec",
      niftyClose: 25728.55,
      niftyChangePct: 0.27,
      sensexChangePct: 0.08,
      note: "The gain came in the afternoon and it nearly did not survive the next five minutes. The Nifty opened at 25,709.60, fell to 25,543.30 in the first hour — down 0.46% — and then climbed 276 points to a high of 25,819.60 before settling at 25,728.55, up 68.30 points or 0.27%, the first gain in four sessions. The Sensex ran from 83,170.22 to 83,987.30 and closed at 83,654.40, up 67.85 points or 0.08%. PSU banks did the lifting, up 3.13% on reports of a higher FDI ceiling for state-owned lenders, with pharma +1.48%, healthcare +1.43% and IT +1.35% behind them, while realty -1.83%, private banks -0.46% and Bharti Airtel -1.75% held the index back. Breadth on the NSE was slightly negative at 1,813 advances against 1,832 declines, and the broader market beat the benchmark for the third session running: Midcap 150 +0.60%, Smallcap 250 +0.66%, Nifty 500 +0.38% to 24,122.05. Then the closing auction ran: after the normal session ended at 25,796.50, the Nifty fell 284 points to 25,513 within minutes and recovered 216 of them, closing 68 points below where it stood before 3:30 pm; the Sensex swung 780 points in the same window. (NSE's end-of-day file, ET Markets, moneycontrol, Capital Market, FinMinutes and The Hindu for the levels, the breadth and the auction.)"
    },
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
    }
  ],

  sectors: [
    {
      name: "Nifty Bank",
      changePct: -0.02,
      note: "62,977.10, down 13.40 points or 0.02% from 62,990.50 — the best of twenty sector indices on a day when all twenty closed red. This is the defensive end of the market: a bank's earnings do not depend on the US 10-year yield the way an IT company's valuation does, and Nifty Bank has now been the least-bad sector two sessions running. Breadth inside was close to flat rather than negative, which is why the index barely moved while the Nifty fell 0.96%. Two banks were among the day's better large-cap performers: IndusInd Bank +2.20% at Rs 1,015.20 and Yes Bank +6.61% at Rs 19.69, the second-biggest gainer in the Nifty 500. (NSE sector data via moneycontrol's closing table, screenercharts, downstox, finduniya and psimarkets for the 62,977.10 level and the -0.02%; ET Markets prints the same 62,977.10 and -13.40; alphave for the IndusInd and Yes Bank moves.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.09,
      note: "31,260.45, down 0.09% — the second-best sector and the same story as Nifty Bank in slightly worse form. Private banks carry no commodity cost and no dollar-revenue translation, so the two things that hurt on Thursday — a higher US rate path and a weaker rupee — matter less here than anywhere else. (screenercharts and psimarkets both print Nifty Private Bank at -0.09%, the second-best sector of the day; finduniya's sector table carries the same reading.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.2,
      note: "11,410.95, down 0.20% — the third-best sector, and a better day than the benchmark for the same reason as the banks: metal prices are set in dollars and global demand, not in the US Fed's January meeting. Hindalco was among the five Nifty 50 gainers, and the metal names in the Nifty 500 that rose included Gujarat Mineral Development Corporation +7.46%, Jain Resource Recycling +4.12% and CIE Automotive +1.64%. (screenercharts and downstox for the 11,410.95 level and the -0.20%; psimarkets for the same -0.20%; alphave for the stock-level moves.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -0.22,
      note: "9,227.85, down 0.22% — the fourth-best sector, after a week in which it fell 4.30% on Monday and then rose 0.01% and 0.92%. State-owned banks have now held up for three sessions while the benchmark fell, which is the mirror image of the first half of the week. (screenercharts, downstox and psimarkets for the 9,227.85 level and the -0.22%; finduniya's sector table for the same reading.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.37,
      note: "28,273.35, down 0.37% — the fifth-best sector, in the middle of the day's ladder: better than the benchmark, worse than the banks and metals. NBFCs and insurers sit in this index and they carry the same rate sensitivity as banks without the same deposit base. (screenercharts and downstox for the 28,273.35 level and the -0.37%; psimarkets prints Fin Nifty at -0.37%.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.42,
      note: "36,057.30, down 0.42% — the sixth-best sector, and a modest fall on a day when Brent was at $88.14, down 0.35%. Energy is the index where a lower crude price is a mixed signal: cheaper feedstock for refiners, lower realisations for producers. Reliance and the power names sit here, and the index fell less than half as much as the benchmark. (screenercharts and downstox for the 36,057.30 level and the -0.42%; finduniya's sector table carries the same reading.)"
    },
    {
      name: "Nifty Media",
      changePct: -0.46,
      note: "1,588.50, down 0.46% — the seventh-best sector, after falling 2.40% on Tuesday and rising 0.84% on Wednesday. Media's revenue is advertising, which tracks nominal growth rather than the oil price or the US 10-year, so on a macro day it simply drifts with the market. Prime Focus +4.82% was one of the better Nifty 500 gainers. (screenercharts and downstox for the 1,588.50 level and the -0.46%; Capital Market lists media among the indices that outperformed the Nifty; alphave for Prime Focus.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -0.55,
      note: "31,476.70, down 0.55% — the eighth-best sector, and a reversal of the week's earlier pattern: pharma rose 0.60% on Wednesday and was the strongest sector of the week before Thursday, and it gave back part of that on a day when defensive sectors were sold anyway. Laurus Labs +1.20% at Rs 2,916.00 was among the Nifty 500 gainers. (screenercharts, downstox and finduniya for the 31,476.70 level and the -0.55%; Capital Market names pharma as one of the three indices that outperformed the Nifty 50; alphave for Laurus Labs.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: -0.64,
      note: "19,085.25, down 0.64% — the ninth-best sector, a little worse than pharma because hospitals and diagnostics are consumer-facing volumes rather than export contracts. Vijaya Diagnostic Centre +3.31% and Aster DM +1.77% were among the Nifty 500 gainers even as the index fell. (finduniya for the 19,085.25 level and the -0.64%; alphave for the stock-level moves.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: -1.11,
      note: "9,126.80, down 1.11% — the tenth-best sector and the first to fall more than the benchmark. Infrastructure is where the cost of money meets the order book: capital goods and construction names are valued on the spread between project returns and borrowing costs, and a higher-for-longer US yield path raises the discount rate on both. (screenercharts, downstox and finduniya for the 9,126.80 level and the -1.11%; moneycontrol notes infrastructure among the sectors that fell more than 1%.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -1.17,
      note: "37,282.80, down 1.17% — the eleventh-best sector, down with FMCG but less. Consumer durables is a discretionary-spending index, so it is exposed to the same demand worry that hit FMCG, plus the rate sensitivity of the financing that pays for the purchase. (finduniya for the 37,282.80 level and the -1.17%; moneycontrol and HDFC Sky both name consumer durables among the sectors down more than 1%.)"
    },
    {
      name: "Nifty Auto",
      changePct: -1.63,
      note: "27,921.15, down 1.63% — the twelfth-best sector, giving back most of Wednesday's 0.97% gain. The auto index is where crude, interest rates and consumption meet, and two of its members were at the extremes of the Nifty 500 on the day: Olectra Greentech -6.26% among the five biggest losers and Belrise Industries +2.72% among the gainers. Bajaj Auto, up among the five Nifty 50 gainers, was the exception inside the sector. (screenercharts, downstox and finduniya for the 27,921.15 level and the -1.63%; Capital Market and Zee Business for the same percentage; alphave and flashfinance for the stock-level moves.)"
    },
    {
      name: "Nifty Realty",
      changePct: -1.94,
      note: "915.75, down 1.94% — the third-worst sector, and a complete reversal of Wednesday, when it was the best at +1.02%. Nothing in the builders' business changed in 24 hours; what changed was the cost of money, and realty is the index where the discount rate is the whole investment case. It opened at 931.80, made a high of 936.40 and a low of 915.25, so it closed almost exactly at its low with 0 of 10 stocks up. Lodha Developers -4.89% at Rs 1,187.00 was among the five biggest Nifty 500 losers. (screenercharts and finduniya for the 915.75 level, the -1.94% and the 0-10 breadth; Capital Market and HDFC Sky for the same sector call; alphave for Lodha.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -2.09,
      note: "47,574.65, down 2.09% — the second-worst sector, with 1 of 15 stocks up, and the day's most expensive damage in a defensive index: Hindustan Unilever fell 2.9% and ITC 2.4%, both among the five biggest Nifty 50 losers. A 2% fall in FMCG is unusual and it was not a crude story — Brent fell — so read it as a valuation and flows story: after a week in which money rotated into defensives, a hawkish US rate expectation makes the crowded, expensive defensive names the easiest thing to sell. (finduniya for the 47,574.65 level, the -2.09% and the 1-15 breadth; screenercharts, downstox and Capital Market print the same -2.09%; HDFC Sky for the HUL and ITC percentages.)"
    },
    {
      name: "Nifty IT",
      changePct: -2.38,
      note: "31,582.50, down 770.60 points or 2.38% — the worst sector of the day, with 0 of 10 stocks up, and the second consecutive session in which IT was the index's weakest link after Wednesday's 1.28% fall. The mechanism is the most direct in the market: Infosys and TCS earn in dollars from American clients, so a US rate path that is expected to be tighter in January both lifts the discount rate on their future earnings and strengthens the dollar; Coforge fell 4.72% and Tech Mahindra 3.61%, with Infosys -2% and HCL Technologies -2.2%. The index is down 19.0% over one year against the Nifty's 3.3% fall. (Capital Market's Quick Wrap for the 31,582.50 level and the -2.38%, the 0-10 breadth from finduniya, and the Coforge and one-year figures; screenercharts, downstox and finduniya print the same level and percentage; HDFC Sky for Tech Mahindra, Infosys and HCL Technologies.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Jubilant Ingrevia",
        changePct: 14.89,
        cap: "Smallcap",
        note: "Rs 662.40, up 14.89% from about Rs 576.55 — the biggest gainer in the Nifty 500, in a chemicals company with a market capitalisation of about Rs 8,881 crore. It traded between Rs 620.90 and Rs 691.85 with 3.34 crore shares changing hands and about Rs 2,217 crore of value traded, which is heavy turnover for a stock this size. Chemicals was among the few sectors that held up: Nifty Chemicals fell 0.31% against the Nifty's 0.96%. flashfinance and strota print Rs 660.10 and +14.49%; this page uses the NSE print of Rs 662.40 and +14.89% from alphave and equisense, the one that reconciles with the previous close. No company announcement could be verified for the session."
      },
      {
        name: "Gujarat Mineral Development Corporation",
        changePct: 7.46,
        cap: "Smallcap",
        note: "Rs 461.85, up 7.46% from about Rs 429.80 — a Gujarat state lignite and mineral miner with a market capitalisation of about Rs 14,087 crore, and the second-biggest gainer in the Nifty 500. It traded between Rs 427.40 and Rs 488.00 with 4.32 crore shares and about Rs 2,047 crore of value traded. alphave, equisense and marketowl all print Rs 461.85 and +7.46%; flashfinance's page still carried Rs 452.50 and +5.28%, a mid-session print. Nothing in the miner's own filings was verified for the session, so read this as the metal-and-mining corner of a market that sold almost everything else."
      },
      {
        name: "Yes Bank",
        changePct: 6.61,
        cap: "Midcap",
        note: "Rs 19.69, up 6.61% from about Rs 18.47 — a bank with a market capitalisation of about Rs 55,656 crore, and the third-biggest gainer in the Nifty 500 on a day when Nifty Bank was the best sector. It traded between Rs 18.39 and Rs 20.24 with 49.04 crore shares and about Rs 962 crore of value traded, which is the heaviest volume of any name on the gainers' list. alphave, flashfinance, equisense, marketowl and strota all print +6.61% (strota's +6.44% is a slightly earlier print); the direction is the story, since this is the most heavily traded private-sector bank in the index and it rose while the benchmark fell a full per cent."
      },
      {
        name: "Home First Finance Company India",
        changePct: 6.36,
        cap: "Smallcap",
        note: "Rs 963.00, up 6.36% from about Rs 905.40 — an affordable-housing finance company with a market capitalisation of about Rs 10,844 crore. It traded between Rs 900.00 and Rs 973.00 with 20.73 lakh shares and about Rs 198 crore of value traded. alphave, equisense and marketowl print Rs 963.00 and +6.36%; flashfinance and strota print Rs 965.00 and +6.58%, and both are named here. A housing financier rising 6% on a day when Nifty Realty fell 1.94% is the divergence worth naming: the lender was bought while the builders were sold."
      },
      {
        name: "MMTC",
        changePct: 6.25,
        cap: "Smallcap",
        note: "Rs 51.33, up 6.25% from about Rs 48.31 — the state-owned trading house, with a market capitalisation of about Rs 7,800 crore, and the fifth-biggest gainer in the Nifty 500. It traded between Rs 48.72 and Rs 54.92 with 12.26 crore shares and about Rs 648 crore of value traded. alphave and equisense print Rs 51.33 and +6.25%; flashfinance prints Rs 51.05 and +5.67%, and strota +5.67%, both a little earlier. A Rs 51 stock moving 6% on 12 crore shares is a retail-and-momentum name, not an earnings story."
      }
    ],
    losers: [
      {
        name: "Bosch",
        changePct: -11.31,
        cap: "Largecap",
        note: "Rs 2,900.00, down 11.31% from about Rs 3,270.80 — the biggest loser in the Nifty 500 by a distance, and the striking part is that a company with a market capitalisation of about Rs 1,31,258 crore fell a ninth in a day. It traded Rs 1,837 crore of value on a day when most of the market was quiet. Bosch had risen 19.56% on Wednesday, to Rs 3,270.00 from Rs 2,735.00, as the biggest gainer in the index — so Thursday's fall is the unwind of that move rather than a fresh piece of news: a two-day round trip that leaves the stock roughly where it started the week. tietiy and flashfinance print the same Rs 2,900.00 and -11.31%; strota prints -10.70%, an earlier print. No company announcement could be verified for the session."
      },
      {
        name: "SJVN",
        changePct: -8.47,
        cap: "Smallcap",
        note: "Rs 61.90, down 8.47% from about Rs 67.60 — the state-owned hydro and renewable power generator, with a market capitalisation of about Rs 19,602 crore, and the second-biggest loser in the Nifty 500. It traded between Rs 61.90 and its previous close on about Rs 191 crore of value. flashfinance and strota print Rs 61.90 and -8.47%; equisense prints Rs 62.20 and -8.03%, and tietiy's mid-session snapshot had Rs 62.88 at -7.02%. A power utility falling 8% while Nifty Energy fell 0.42% is stock-specific, and no company filing was verified to explain it."
      },
      {
        name: "Olectra Greentech",
        changePct: -6.26,
        cap: "Smallcap",
        note: "Rs 965.00, down 6.26% from about Rs 1,029.40 — the electric-bus maker, market capitalisation about Rs 7,668 crore, and the third-biggest loser in the Nifty 500. It is the mirror image of Wednesday, when it rose 14.80% and was the second-biggest gainer in the index; the two-day round trip is the same pattern as Bosch's. flashfinance and strota print Rs 965.00 and -6.26%; equisense prints Rs 969.35 and -5.83%. Nifty Auto fell 1.63% on the day, so the sector explains a quarter of the move and the unwind explains the rest."
      },
      {
        name: "Black Box",
        changePct: -5.94,
        cap: "Smallcap",
        note: "Rs 1,019.20, down 5.94% from about Rs 1,083.50 — an IT infrastructure and networking services company with a market capitalisation of about Rs 13,950 crore, and the fourth-biggest loser in the Nifty 500. The sector context is the whole explanation this time: Nifty IT fell 2.38% with none of its ten stocks up, the worst sector of the day, and the smaller IT names fell further than the large ones — Coforge -4.72% and Black Box -5.94% against Infosys -2%. flashfinance prints Rs 1,019.20 and -5.94%; equisense prints Rs 1,021.90 and -5.69%."
      },
      {
        name: "Capri Global Capital",
        changePct: -5.3,
        cap: "Midcap",
        note: "Rs 213.80, down 5.30% from about Rs 225.75 — an MSME and affordable-housing lender with a market capitalisation of about Rs 22,951 crore, and the fifth-biggest loser in the Nifty 500. It traded about Rs 938 crore of value, which is heavy for the size. flashfinance and strota print Rs 213.80 and -5.30%; equisense's Nifty 500 list does not carry it in the top five and puts Lodha Developers -4.89% fifth instead, so this is the one slot in the losers' table where two screens disagree on membership rather than on the percentage. On Wednesday the same stock rose 13.42% and was the fourth-biggest gainer in the index."
      }
    ],
    source: "Top five by one-session close-to-close change within the full Nifty 500 universe — Nifty 50, Nifty Next 50, Nifty Midcap 150 and Nifty Smallcap 250 together — taken at the 24 December 2026 NSE close from alphave.in's NSE top-gainers table and equisense.ai's Nifty 500 gainers and losers (prices from NSE), cross-checked against flashfinance.news's Nifty 500 top-gainers and top-losers pages, strota.in's Nifty 500 list, marketowl.in's market sentiment table, 5paisa's Nifty 500 heatmap and tietiy.in's closing note. Market-cap bands are by market capitalisation as each source prints it: Largecap above Rs 1,00,000 crore, Midcap Rs 20,000 crore to Rs 1,00,000 crore, Smallcap below Rs 20,000 crore — not the index a stock belongs to. Where two sources print different closes for the same stock — Jubilant Ingrevia Rs 662.40 against Rs 660.10, Home First Finance Rs 963.00 against Rs 965.00, MMTC Rs 51.33 against Rs 51.05, SJVN Rs 61.90 against Rs 62.20, Olectra Greentech Rs 965.00 against Rs 969.35, Black Box Rs 1,019.20 against Rs 1,021.90, GMDC Rs 461.85 against Rs 452.50 — both figures are named in the note and the NSE-based print that reconciles with the previous close is the one published."
  },

  watch: [
    {
      title: "There are no trading days left in 2026 — the next session is Monday 28 December, and the level to carry into it is 25,250",
      detail: "NSE, BSE and MCX are closed on Friday 25 December for Christmas, and Saturday 26 and Sunday 27 follow, so the market reopens on Monday 28 December. That is three days of no price discovery at the end of a week in which the Nifty fell 1.74% to 25,280.40 and closed below the 25,400 support that had held all month. The technical read from Thursday's close is the one worth carrying: the index closed with a bearish candle, the 25,250-25,200 zone is the immediate support, and a sustained break below 25,200 opens 25,000, which is where the 50-day exponential moving average sits; the 25,500-25,600 band, near the 20-day EMA, is the resistance, and the RSI at 45.75 has just gone below neutral. The week's other number is breadth: 124 Nifty 500 stocks up against 376 down on Thursday, after 293 up against 206 on Wednesday, so the market did not sell off in a straight line, it just ran out of buyers on the last day."
    },
    {
      title: "The trigger is a January Fed meeting, and it will be decided while Indian markets are shut for the weekend",
      detail: "Thursday's fall was not about Indian earnings. It was about rising expectations of a US Federal Reserve rate hike in January, with the US 10-year Treasury yield above 5%, which lifted the discount rate on the two sectors with the most foreign money in them — IT, down 2.38%, and FMCG, down 2.09% — and pushed the rupee to 92.93 to the dollar, a seventh straight loss. None of that resolves before Monday. The rupee is the transmission line to watch: a weaker rupee helps IT margins arithmetically and hurts importers, and seven consecutive sessions of weakness is a trend rather than a wobble. The counterweight is crude: Brent closed at $88.14, down 0.35%, and if it stays under $90 the inflation and bond-yield worry that the week opened with does not get worse."
    },
    {
      title: "IT has fallen on two consecutive sessions into the holiday, and January's earnings season is where that gets tested",
      detail: "Nifty IT fell 1.28% on Wednesday and 2.38% on Thursday, with 0 of 10 stocks up on the second day, and it is down 19.0% over a year against the Nifty's 3.3% fall. Two sessions of that size is a rotation becoming a trend. The third-quarter results season for FY27 begins in the first full week of January, and the two numbers that matter for this sector are the constant-currency revenue growth and the margin, because both are read against a rupee that has now weakened for seven sessions in a row. Watch whether Monday's session produces a third consecutive IT fall: a sector that falls three days in a row into an earnings season is being positioned against, not merely sold."
    }
  ],

  reads: [
    {
      title: "Markets Next Week: Budget expectations, global cues and FII flows among key triggers for D-Street",
      source: "Business Today",
      url: "https://www.businesstoday.in/markets/stocks/story/markets-next-week-budget-expectations-global-cues-and-fii-flows-among-key-triggers-for-d-street-575646-2026-12-24"
    },
    {
      title: "Week ahead: IIP data, IPO activity and derivatives expiry in focus",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/week-ahead-news/week-ahead-iip-data-ipo-activity-and-derivatives-expiry-in-focus/1755683"
    },
    {
      title: "Stock market holiday today: NSE, BSE to remain shut for Christmas",
      source: "moneycontrol",
      url: "https://www.moneycontrol.com/news/business/stocks/stock-market-holiday-today-nse-bse-to-remain-shut-for-christmas-14110979.html"
    },
    {
      title: "Christmas holiday: Stock, currency, commodity markets closed today; trading to resume on Dec 28",
      source: "CNBC TV18",
      url: "https://www.cnbctv18.com/market/christmas-holiday-stock-currency-commodity-markets-closed-trading-now-dec-28-20060603.htm"
    },
    {
      title: "Indian Stock Market Prediction For Next Week: Nifty and Bank Nifty (28 December - 1 January 2027)",
      source: "Choice",
      url: "https://choiceindia.com/news/indian-stock-market-prediction-for-next-week"
    }
  ],

  ratio: {
    name: "Dividend Payout Ratio",
    category: "Shareholder Returns",
    company: "Infosys Ltd",
    companyNote: "The same company as every previous edition of this page, and a useful case for a payout ratio because Infosys pays out on a definition of its own. The dividend payout ratio asks how much of profit leaves the company as dividend. For Infosys in FY26 the answer depends on what you put in the denominator: against basic EPS of Rs 71.58 it is 67.1%; against the cash that actually left as dividend, Rs 19,651 crore, it is 66.7% of the Rs 29,474 crore of net profit; and against the number the company itself prints, dividends plus the Rs 18,000 crore buyback measured against free cash flow, it is 113.9%. This edition works the first of those out from the FY26 statements, shows why the other two differ, and checks the answer against Screener.in.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288 — so in the PDF every page cited below is 30 lower than the printed page, except the front-matter spreads, where two printed pages share one PDF page (printed p. 30–31 is PDF p. 17). Same company as every previous edition, a new ratio: this is the fourteenth in the series on Infosys, and the first that measures what the company gives back rather than what it earns. The dividend is set out in the Board's Report, 'Buyback and dividend', printed p. 69 (PDF p. 39); the earnings per share in the Consolidated Statement of Profit and Loss (contd.), printed p. 319 (PDF p. 289), and again in the key financial ratios table, printed p. 112 (PDF p. 82).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Dividend payout ratio = dividend per share ÷ earnings per share, expressed as a percentage. FY26: Rs 48.00 ÷ Rs 71.58 = 0.6706, so 67.1%. The ratio says what share of the profit the board chose to hand back in cash this year rather than keep in the business: 67.1% means about two rupees of every three earned per share went out as dividend and 32.9% stayed in the company. The same ratio in cash: total dividend of Rs 19,651 crore ÷ net profit of Rs 29,474 crore = 66.7%.",
    formulaNote: "Four conventions move this number, and all four are visible in the same report. (1) Which earnings. The P&L prints basic EPS of Rs 71.58 and diluted EPS of Rs 71.46 for FY26 (p. 319); dividing Rs 48.00 by the diluted figure gives 67.2% instead of 67.1%. This page uses basic EPS, the number the company prints in its key financial ratios table on p. 112. (2) Which dividend. The Rs 48.00 is the dividend for fiscal 2026 as the Board's Report counts it: an interim dividend of Rs 23.00 declared on 16 October 2025 and paid on 7 November 2025, plus a final dividend of Rs 25.00 recommended by the Board on 23 April 2026 and paid on 25 June 2026 after shareholder approval (p. 69). A shareholder who owned the share on 31 March 2026 had received Rs 23.00 in cash and had a Rs 25.00 receivable; the report still counts the full Rs 48.00 against FY26. (3) Which profit. Net profit for FY26 is Rs 29,474 crore, of which Rs 29,440 crore is attributable to the owners of the Company and Rs 34 crore to non-controlling interests (p. 319). (4) What the company itself publishes. The payout ratio printed on p. 69 is 113.9%, and it is not a payout ratio in the usual sense: it divides dividends plus the Rs 18,000 crore buyback by free cash flow, not by profit, under a Capital Allocation Policy that targets about 85% of free cash flow cumulatively over five years. Three denominators, three answers: 67.1% of earnings, 66.7% of net profit in cash, 113.9% of free cash flow including the buyback.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Dividend per share, FY26 — the numerator",
        value: "Rs 48.00 (interim Rs 23.00 + final Rs 25.00)",
        page: "p. 69 (PDF p. 39) — Board's Report, 'Buyback and dividend' table, total dividend line"
      },
      {
        label: "Dividend per share, FY25 — the prior-year numerator",
        value: "Rs 43.00 (interim Rs 21.00 + final Rs 22.00)",
        page: "p. 69 (PDF p. 39) — Board's Report, 'Buyback and dividend' table, total dividend line, prior-year column"
      },
      {
        label: "Basic earnings per share, FY26 — the denominator",
        value: "Rs 71.58",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), earnings per equity share; the same figure on p. 112 (PDF p. 82), key financial ratios table"
      },
      {
        label: "Basic earnings per share, FY25 — the prior-year denominator",
        value: "Rs 64.50",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), earnings per equity share; the same figure on p. 112 (PDF p. 82)"
      },
      {
        label: "Diluted earnings per share, FY26 — for the convention check",
        value: "Rs 71.46 (FY25: Rs 64.34)",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), diluted earnings per equity share"
      },
      {
        label: "Profit for the year, FY26 — for the cash-basis payout",
        value: "Rs 29,474 crore (FY25: Rs 26,750 crore)",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit for the year line"
      },
      {
        label: "Profit attributable to owners of the Company, FY26",
        value: "Rs 29,440 crore (FY25: Rs 26,713 crore)",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), profit attributable to owners of the Company"
      },
      {
        label: "Total dividend outgo, FY26 — cash basis",
        value: "Rs 19,651 crore (interim Rs 9,534 crore + final Rs 10,117 crore)",
        page: "p. 69 (PDF p. 39) — Board's Report, 'Buyback and dividend' table, dividend payout columns"
      },
      {
        label: "Total dividend outgo, FY25 — cash basis",
        value: "Rs 17,814 crore (interim Rs 8,698 crore + final Rs 9,116 crore)",
        page: "p. 69 (PDF p. 39) — Board's Report, 'Buyback and dividend' table, dividend payout columns, prior-year column"
      },
      {
        label: "Buyback completed during FY26",
        value: "Rs 18,000 crore at Rs 1,800 per share (10,00,00,000 shares, extinguished 4 December 2025)",
        page: "p. 69 (PDF p. 39) — Board's Report, 'Buyback and dividend' table, buyback line (excludes Rs 58 crore of transaction cost)"
      },
      {
        label: "Payout ratio the company prints for FY26 — on free cash flow, including the buyback",
        value: "113.9%",
        page: "p. 69 (PDF p. 39) — Board's Report, 'Buyback and dividend' table, with the footnote that the payout ratio is computed as a percentage of free cash flow prepared under IFRS"
      },
      {
        label: "Payout ratio the company prints for FY25",
        value: "51.6%",
        page: "p. 69 (PDF p. 39) — Board's Report, 'Buyback and dividend' table, prior-year column"
      },
      {
        label: "Free cash flow, FY26 — the denominator of the company's own payout",
        value: "Rs 33,097 crore",
        page: "printed p. 30–31 (PDF p. 17) — Business highlights spread, free cashflow block, with footnote (2) defining free cash flow as net cash from operating activities less capital expenditure"
      },
      {
        label: "Weighted average equity shares used for basic EPS, FY26",
        value: "411,28,14,745 shares (FY25: 414,16,11,738)",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), weighted average equity shares"
      },
      {
        label: "Equity shares outstanding at 31 March 2026",
        value: "404,69,40,812 shares, net of 86,50,911 treasury shares",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), equity share capital line and its share-count note"
      }
    ],
    working: "Step 1 — Build the numerator. The Board's Report sets the dividend for fiscal 2026 at Rs 23.00 interim plus Rs 25.00 final = Rs 48.00 per share, against Rs 21.00 plus Rs 22.00 = Rs 43.00 for fiscal 2025 (p. 69). Step 2 — Take the denominator. The Consolidated Statement of Profit and Loss prints basic EPS of Rs 71.58 for FY26 and Rs 64.50 for FY25 (p. 319), and the key financial ratios table repeats both (p. 112). Step 3 — Divide. 48.00 ÷ 71.58 = 0.670578, so 67.06%, rounded to 67.1%. Prior year: 43.00 ÷ 64.50 = 0.666667, so 66.67%, rounded to 66.7%. The year-on-year change is +0.39 percentage points, from 66.7% to 67.1%. Step 4 — Check the per-share figure against the rupees. 48.00 × 411.28 crore weighted-average shares = Rs 19,741 crore, against the Rs 19,651 crore of dividend the Board's Report actually shows (p. 69); the gap is because the interim was paid on the larger pre-buyback share count and the final on the smaller post-buyback one, 10,00,00,000 shares having been extinguished on 4 December 2025 (p. 69). Rs 19,651 crore ÷ 411.28 crore shares = Rs 47.78 per share. Step 5 — Do the ratio in cash. Total dividend of Rs 19,651 crore ÷ net profit of Rs 29,474 crore (p. 318) = 66.67%. Prior year: Rs 17,814 crore ÷ Rs 26,750 crore = 66.59%. Both round to 66.7%, within a tenth of the per-share answer in Step 3, which is the cross-check that the two routes agree. On profit attributable to owners instead (Rs 29,440 crore, p. 319): 19,651 ÷ 29,440 = 66.75%. Step 6 — Do the diluted version. 48.00 ÷ 71.46 = 67.17%, and 43.00 ÷ 64.34 = 66.83%; the convention changes the answer by about 0.1 percentage point and does not change the direction. Step 7 — Reproduce the company's own number. Dividends of Rs 19,651 crore plus the Rs 18,000 crore buyback = Rs 37,651 crore, divided by free cash flow of Rs 33,097 crore (printed p. 30–31) = 113.76%, which is the 113.9% the Board's Report prints (p. 69) to its own rounding. Note what that number is and is not: it is cash returned — including a one-off buyback — measured against free cash flow, not profit, and the footnote on p. 69 says so. On dividends alone, Rs 19,651 crore is 59.4% of FY26 free cash flow. Step 8 — Work out what stayed in the business. 100% − 67.1% = 32.9% of earnings retained; in rupees, Rs 29,474 crore − Rs 19,651 crore = Rs 9,823 crore of FY26 profit was not paid out as dividend. Step 9 — Add the buyback back for the full shareholder-return picture: (19,651 + 18,000) ÷ 29,474 = 127.7% of FY26 net profit returned in the year, which is why the FY26 balance sheet shows equity down to Rs 93,297 crore from Rs 96,203 crore (p. 317) even though profit rose 10.2%. Step 10 — Check the policy the payout sits inside: the company targets about 85% of free cash flow cumulatively over five years through dividends and/or buyback (p. 69, footnote 2), and reports 82.1% of the cumulative free cash flow of FY25 and FY26 returned so far.",
    result: "67.1% for FY26 against 66.7% for FY25 — Infosys paid out Rs 48.00 per share out of basic earnings of Rs 71.58 in FY26, up from Rs 43.00 out of Rs 64.50 a year earlier. Dividend per share rose 11.6% and basic EPS rose 11.0%, so the payout crept up just 0.4 percentage points. In cash: Rs 19,651 crore of dividend against Rs 29,474 crore of net profit, also 66.7%. Add the Rs 18,000 crore buyback completed in December 2025 and the company returned Rs 37,651 crore, or 127.7% of FY26 net profit. On the company's own definition — dividends plus buyback over free cash flow — the payout is 113.9%, against 51.6% in FY25.",
    meaning: "A payout ratio is a statement about capital allocation, not about profitability, and Infosys is the cleanest large-cap example of one that has decided to give most of the cash away. Three things are worth reading into the 67.1%. First, stability: the ratio has sat in a narrow band for years — 67% in FY25, 67.1% in FY26 on the per-share measure — because the board has been raising the dividend roughly in line with earnings rather than letting the payout drift. Dividend per share grew 11.6% against EPS growth of 11.0%, which is the whole of the 0.4-point move. Second, the mix: the dividend is no longer the bigger half of the return. Rs 19,651 crore of dividend against a single Rs 18,000 crore buyback at Rs 1,800 a share in December 2025 makes the buyback almost as large as the year's dividend, and it is the buyback that takes the company's own payout measure to 113.9% of free cash flow. Third, the caveat: the denominator is an accounting profit that carried two one-offs in FY26 — the Rs 1,289 crore Labour Codes charge and the tax reversals that lifted basic EPS by Rs 2.81 while the Labour Codes cut it by Rs 2.36 (p. 112, footnote 6). Strip both out and the payout is a shade higher than 67.1%, which is the point of a payout ratio: it measures a decision the board makes each year, and the board here is guided by free cash flow and a five-year 85% commitment, not by the ratio itself. A company with no borrowings, a large cash balance and modest capital expenditure can afford a high payout; a capital-hungry business at the same 67% would be borrowing to pay it. What to watch is not the ratio but its funding: whether free cash flow keeps covering the dividend and the buyback without drawing on the balance sheet.",
    crossCheck: "The result reconciles twice. First, internally: 48.00 ÷ 71.58 = 67.06% and the cash route gives 19,651 ÷ 29,474 = 66.67% — the two agree to within a rounding step, and both are built only from lines printed on p. 69, p. 318 and p. 319. Second, against independent screens: Screener.in's consolidated profit and loss prints a 'Dividend Payout %' row of 66% for Mar 2026 and 67% for Mar 2025 — the same neighbourhood, but the opposite direction to the 67.1% and 66.7% here, and the reason is the EPS it divides by. Screener prints EPS of Rs 72.59 for FY26 and Rs 64.32 for FY25 (net profit over its own share count) rather than the report's basic EPS of Rs 71.58 and Rs 64.50, so 48.00 ÷ 72.59 = 66.1% and 43.00 ÷ 64.32 = 66.9%; on the report's EPS the tiny year-on-year change flips from a fall to a rise. Screener's summary panel also says the company maintains a 'healthy dividend payout of 68.5%', which is a trailing-twelve-month figure, not FY26. Two more screens to name the convention gap: GuruFocus prints 0.65 for FY26 by dividing by an EPS without non-recurring items of 73.64, and Investing Data prints 64.4% for FY26 on a cash-dividend basis — neither is comparable with 67.1% without knowing the denominator. Simply Wall St prints a 65% earnings payout ratio. Trendlyne's page returned the upcoming Rs 25.00 dividend (record date 10 June 2026) but no payout row when checked for this edition, so it is not relied on. And the company's own 113.9% (p. 69) is not a payout on earnings at all: it is dividends plus the Rs 18,000 crore buyback over free cash flow, and comparing it with 67.1% would be comparing two different questions.",
    source: "Infosys Integrated Annual Report 2025-26: Board's Report, 'Buyback and dividend' table, printed p. 69 (PDF p. 39), for dividend per share of Rs 48.00 (interim Rs 23.00, final Rs 25.00) for FY26 and Rs 43.00 (Rs 21.00, Rs 22.00) for FY25, dividend outgo of Rs 9,534 crore and Rs 10,117 crore for FY26 (Rs 8,698 crore and Rs 9,116 crore for FY25), the Rs 18,000 crore buyback at Rs 1,800 per share completed on 4 December 2025, and the company's printed payout ratio of 113.9% for FY26 and 51.6% for FY25 with the footnote that it is computed as a percentage of free cash flow and the Capital Allocation Policy note on 85% of free cash flow over five years; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for profit for the year of Rs 29,474 crore (FY25 Rs 26,750 crore); Consolidated Statement of Profit and Loss (contd.), printed p. 319 (PDF p. 289), for profit attributable to owners of Rs 29,440 crore (FY25 Rs 26,713 crore), non-controlling interests of Rs 34 crore, basic EPS of Rs 71.58 (FY25 Rs 64.50), diluted EPS of Rs 71.46 (FY25 Rs 64.34) and weighted average shares of 411,28,14,745; key financial ratios table, printed p. 112 (PDF p. 82), for basic EPS and footnote (6) on the Rs 2.81 and Rs 2.36 EPS effects of the tax orders and the Labour Codes; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for total equity of Rs 93,297 crore (FY25 Rs 96,203 crore) and 404,69,40,812 shares outstanding; and the Business highlights spread, printed p. 30–31 (PDF p. 17), for free cash flow of Rs 33,097 crore and its footnote definition. Cross-checked against Screener.in's consolidated profit and loss (Dividend Payout % of 66% for Mar 2026 and 67% for Mar 2025, EPS of Rs 72.59 and Rs 64.32), GuruFocus (0.65 on an EPS without non-recurring items of 73.64), Investing Data (64.4% for FY26), Simply Wall St (65% earnings payout) and Trendlyne (upcoming Rs 25.00 dividend only), with the convention gap named above. In the PDF the pages cited are PDF p. 39, 288, 289, 82, 287 and 17, thirty below the printed numbers except the front-matter spread."
  }
};
