const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Wednesday, 23 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels are as of the 23 December 2026 close (3:30 PM IST), the third session of the week. Every week change on this page is measured from the Friday 18 December 2026 close, the last close of the previous week, so the five spark values are the closes of 17, 18, 21, 22 and 23 December 2026. Stock moves in the movers block are the same one-session, close-to-close move, adjusted for splits and bonuses and excluding dividends",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25526.0,
      dayChange: 60.8,
      dayChangePct: 0.24,
      weekChangePct: -0.79, // measured from the 18 December close of 25,728.55 — three sessions, Monday, Tuesday and Wednesday
      spark: [25660.25, 25728.55, 25562.55, 25465.2, 25526.0], // the five most recent closes: 17, 18, 21, 22 and 23 Dec
      returns: { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,526.00, up 60.80 points or 0.24% from Tuesday's 25,465.20 — and the index closed at its own high, which is the whole of the day. It opened below the previous close at 25,409.60, slid to 25,312.40 by mid-morning, and then climbed 213.60 points to finish exactly at the top of the range. That is a session that spent most of its hours under water and recovered only in the last ninety minutes, so the +0.24% is a description of the close and not of the day. Twenty-seven of the fifty stocks rose. The gainers were Cipla +3.38%, Eternal +3.15%, Tata Consumer Products +2.26%, Bajaj Finance +1.81% and Dr Reddy's Laboratories +1.80%; the losers were Tech Mahindra -2.80%, Max Healthcare -1.86%, Coal India -1.53%, Apollo Hospitals -1.32% and TCS -1.30%. India VIX fell 2.27% to 13.07, its lowest close of the week. (NSE's index file via researchandinvest, marketping and psimarkets for the close, the open, the high of 25,526.00 and the low of 25,312.40; moneycontrol, The Hindu, Business Standard and Capital Market all print 25,526.00 and +0.24%; upstox and alphave for the stock-level percentages; Capital Market and PSI for the VIX at 13.07, -2.27%.)"
    },
    {
      name: "Nifty Next 50",
      close: 72252.95,
      dayChange: 426.85,
      dayChangePct: 0.59,
      weekChangePct: -1.09, // measured from the 18 December close of 73,045.45 — three sessions
      spark: [72793.85, 73045.45, 72284.4, 71826.1, 72252.95], // the five most recent closes: 17, 18, 21, 22 and 23 Dec
      returns: { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "72,252.95, up 426.85 points or 0.59% from 71,826.10 — more than twice the benchmark's gain, and like the benchmark it closed at the day's high. It opened at 71,768.10, made a low of 71,600.55 and then ran 652 points to the close. The breadth inside was 30 advances to 20 declines, so this was a broad move rather than a couple of heavyweights dragging the index. It is the second session in a row that the next fifty has beaten the Nifty, and the reason is the same both days: this index has no IT weight to speak of relative to the Nifty, and IT was the only sector that fell. (NSE data via researchandinvest, marketping and economictimes for the close, the open, the high and the low; the 30-20 breadth is from the Economic Times' NSE index table for the session.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22502.2,
      dayChange: 79.85,
      dayChangePct: 0.36,
      weekChangePct: -1.56, // measured from the 18 December close of 22,859.25 — three sessions
      spark: [22724.0, 22859.25, 22563.3, 22422.35, 22502.2], // the five most recent closes: 17, 18, 21, 22 and 23 Dec
      returns: { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,502.20, up 79.85 points or 0.36% from 22,422.35 — the middle of the size ladder and, on this day, the middle of the performance too, between the Nifty's 0.24% and the small caps' 0.87%. The range was tight: a high of 22,505.25 and a low of 22,350.85, so it spent the session inside 0.7%. Breadth was 86 advances to 63 declines, better than the benchmark's 27-23 in proportion. Note the arithmetic on the change: the published point move is +79.86 and this page prints +79.85, because 22,502.20 less 22,422.35 is 79.85 and the index's own two levels are the figures that have to reconcile. (NSE data via researchandinvest, flashfinance and economictimes for the close, the previous close, the high and the low; the 86-63 breadth is from the Economic Times' NSE index table; Capital Market and zeebiz for the +0.36%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 17970.7,
      dayChange: 155.25,
      dayChangePct: 0.87,
      weekChangePct: -1.07, // measured from the 18 December close of 18,164.15 — three sessions
      spark: [18045.75, 18164.15, 18001.8, 17815.45, 17970.7], // the five most recent closes: 17, 18, 21, 22 and 23 Dec
      returns: { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "17,970.70, up 155.25 points or 0.87% from 17,815.45 — the best of the four NSE cards, and the third straight session in which the smallest stocks have beaten the largest. It opened at 17,825.20, dipped to 17,796.25, and then closed at its high of 17,970.70. Breadth was 147 advances to 101 declines. This is the pattern of the whole week and it survived a day that began with the benchmark down 0.6%: money is not leaving the market, it is moving down the size ladder, into the segment that has lagged all year. One caution on the level — ndtvprofit prints 17,964.25 at +0.84% for the same index, a different snapshot taken before the closing auction; this page uses the 17,970.70 that NSE's own file, researchandinvest, flashfinance and the Economic Times all print at +0.87%. (NSE data via researchandinvest, flashfinance, marketping and economictimes; the 147-101 breadth is from the Economic Times' NSE index table; Capital Market and zeebiz for the +0.87%.)"
    },
    {
      name: "BSE SME Index",
      close: 112555.57,
      dayChange: -478.0,
      dayChangePct: -0.42,
      weekChangePct: -2.02, // measured from the 18 December close of 1,14,875.11 — three sessions
      spark: [113366.51, 114875.11, 114336.59, 113033.57, 112555.57], // the five most recent closes: 17, 18, 21, 22 and 23 Dec
      returns: { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,12,555.57, down 478.00 points or 0.42% from 1,13,033.57 — the only one of the five cards to fall, and the second consecutive decline, which makes it the weakest of the five over the week at -2.02%. It opened at 1,13,088.79, made a high of 1,13,156.53 and a low of 1,12,371.54, and closed near the middle of that band rather than at either end. Breadth inside the index was 90 advances to 94 declines, so the fall was marginal and slightly broad rather than driven by one name. That divergence from the Nifty Smallcap 250, which rose 0.87%, is worth naming: the SME platform is where the newest and thinnest listings sit, and on a day when the broad small-cap index gained, the SME index lost — a reminder that these are two different universes with two different investor bases. Three other sites printed different levels during the session (flashfinance 1,12,525.72, upstox 1,12,532.51, livemint 1,12,713.32) because each was a snapshot before the close; this page uses the 1,12,555.57 that the Economic Times and Goodreturns both print at 15:45 IST, which reconciles exactly with the previous close of 1,13,033.57 less 478.00. (Economic Times and Goodreturns for the close, the previous close, the open, the high, the low and the 90-94 breadth; flashfinance, upstox and livemint for the intraday snapshots named above.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "A day that was under water for five hours ended at the high, as crude fell 3.5% and the small caps did the work",
    summary: "The Nifty 50 opened at 25,409.60 against a previous close of 25,465.20, fell to 25,312.40 by mid-morning, and then spent the afternoon climbing back to close at 25,526.00, up 60.80 points or 0.24% — at the top of its own range. The Sensex gained 133.77 points or 0.16% to 82,965.33, having run between 82,347.31 and 83,070.55. The trigger was outside India: Brent crude fell about 3.5% to roughly $90.5 a barrel after US President Donald Trump said there were no immediate plans for further strikes on Iran, which unwound the oil premium that had taken the benchmark to one-month lows on Tuesday and cooled the inflation and bond-yield worry that came with it. The buying was not in the large caps. Nifty Realty rose 1.02%, Nifty Auto 0.97% and Nifty PSU Bank 0.92%, while Nifty IT fell 1.28% and was the only sector index in the red, with Tech Mahindra -2.80%, TCS -1.30% and Infosys -1.08% to -1.16% depending on the print. Down the size ladder the gains were larger: Nifty Next 50 +0.59%, Midcap 150 +0.36%, Smallcap 250 +0.87%, and 293 of the Nifty 500's 500 stocks rose against 206 that fell. India VIX closed at 13.07, down 2.27%, its calmest of the week. The one index that fell was the BSE SME, down 0.42%. Volumes were thin in a holiday-shortened week, and that is the honest caveat on the whole session: Thursday 24 December is the last trading day before the Christmas break.",
    stats: ["Nifty 0.24%", "Sensex 0.16%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-17",
      label: "Thu 17 Dec",
      niftyClose: 25660.25,
      niftyChangePct: -0.03,
      sensexChangePct: 0.06,
      note: "The index fell 6.45 points and the session it fell in was the most violent of the week. The Nifty opened at 25,596.20, sank to 25,455.90 — 0.82% down and the low of the week — and then climbed 204.35 points to close at 25,660.25, down 6.45 points or 0.03%, its fourth consecutive decline. The Sensex was down 590.60 points at its low of 82,946.72 and finished at 83,586.55, up 49.23 points or 0.06%, snapping a three-day slide. The recovery came from pharma (+1.37%), healthcare (+1.27%) and PSU banks (+0.58%), and the selling from IT (-2.10%), which fell for the second day running. Breadth was mixed, with 1,733 advances against 1,280 declines. By Thursday the week's pattern was clear: the benchmark was going nowhere while the small-caps were quietly rising. (NSE's end-of-day file, moneycontrol, The Hindu and Business Standard for the levels and the sector moves.)"
    },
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
    }
  ],
  sectors: [
    {
      name: "Nifty Realty",
      changePct: 1.02,
      note: "933.90, up 1.02% from 924.45 — the best sector of the day and a complete reversal of Tuesday, when it was the second-worst. The reason is the most direct on the page: a builder's cost of capital is the whole investment case, and both halves of that cost moved the right way at once, with crude down about 3.5% and US bond yields cooling after Trump's comments on Iran. Breadth inside was 7 advances to 3 declines, so it was not one stock carrying the index. It is still down 1.66% over the week and 0.84% over the month, which is the point worth keeping: one good day does not undo a bad month in the sector most sensitive to rates. (NSE sector index data via flashfinance, edgetest, finduniya and jivanimarkets for the 933.90 level and the +1.02%; screenercharts and PSI print the same; edgetest for the 7-3 breadth and the week and month returns.)"
    },
    {
      name: "Nifty Auto",
      changePct: 0.97,
      note: "28,382.90, up 271.60 points or 0.97% from 28,111.30 — and it closed at the high of a range that started at 27,937.05, so the entire gain came after the crude print. This is the sector where a barrel of oil is a cost line twice over, in the fuel the vehicles run on and in the freight and components that go into them, and a 3.5% fall in Brent is why it moved from a fifth consecutive losing session to its best day of the week. Breadth was 9 advances to 5 declines. The stock-level detail is more interesting than the index: JBM Auto, Olectra Greentech and Bosch were the three biggest gainers in the entire Nifty 500 on the day, at +19.99%, +14.80% and +19.56%, which is an electric-bus and auto-component story running well ahead of the sector's own 0.97%. (NSE sector index data via flashfinance, finduniya, jivanimarkets and edgetest for the 28,382.90 level, the +0.97% and the 27,937.05 low; moneycontrol prints the same 28,382.90 and 271.60 points; alphave for the three stock-level moves.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 0.92,
      note: "9,247.90, up 0.92% from 9,164.00 — the third-best sector, and the most significant number on the page after two weeks in which this index fell 4.30% in a single session on cybersecurity, rural asset-quality and pension worry, then closed flat, then rose 0.01%. Today it rose 0.92% with 9 advances to 3 declines and closed near its high of 9,248.10. Bank of Maharashtra, the name that fell 6.55% and then another 3.83% in the sell-off, rose 6.55% on the day, which is either the beginning of a repair or a bounce in the most oversold name in the group; one session cannot tell you which. (NSE sector index data via flashfinance, edgetest, finduniya and jivanimarkets for the 9,247.90 level and the +0.92%; screenercharts prints the same; edgetest for the 9-3 breadth; alphave for Bank of Maharashtra at +6.55%.)"
    },
    {
      name: "Nifty Cement",
      changePct: 0.88,
      note: "Up 0.88% — the fourth-best sector and the mirror image of Tuesday, when it fell 0.71% and was among the worst. Cement is the purest freight-and-fuel cost base in the market: every tonne moves by road or rail and every kiln runs on coal or pet coke, so a 3.5% fall in crude and the freight that tracks it is a direct margin input. (PSI's post-market sector table and zeebiz both print Nifty Cement +0.88% for the session; no third source carried a cement index level, so no index level is published here, in line with the rule that a level this page cannot reconcile is not printed.)"
    },
    {
      name: "Nifty Media",
      changePct: 0.84,
      note: "1,595.90, up 0.84% from 1,582.60 — a rebound from Tuesday's 2.40% fall, which had made it the worst sector by a distance, and the rebound is smaller than the fall. Breadth was 7 advances to 3 declines. Advertising revenue is the earnings driver here and advertising tracks nominal growth rather than the oil price, so the day's move is better read as the mechanical recovery of an oversold index than as a change in view. It is still down 2.13% over the week. (NSE sector index data via flashfinance, finduniya and jivanimarkets for the 1,595.90 level and the +0.84%; screenercharts prints the same; edgetest for the 7-3 breadth and the week return.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.62,
      note: "48,589.85, up 0.62% from 48,290.85 — a second consecutive session in the green for the defensive sector, after falling 0.55% on Tuesday. The composition is what matters: Hindustan Unilever rose 1.22% to 1.70% depending on the print and ITC 0.66% to 0.88%, both among the Sensex's biggest gainers, while Asian Paints, which also sits in this grouping, was among the Nifty 50's biggest losers on Tuesday and did not lead the recovery. Breadth was 8 advances to 7 declines, so the index gain is a large-cap story inside a split sector. (NSE sector index data via flashfinance, finduniya and jivanimarkets for the 48,589.85 level and the +0.62%; screenercharts and edgetest print the same; zeebiz and alphave for the HUL, ITC and Asian Paints moves; edgetest for the 8-7 breadth.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 0.6,
      note: "31,650.40, up 0.60% from 31,460.85 — the third consecutive gain and the strongest week of any sector at +2.73%, which is the reversal of the whole recent pattern: on Monday it fell 1.47% on the US FDA's complete response letter for Dr Reddy's Abatacept biosimilar, and it has risen every session since. Cipla, up 3.38%, was the biggest gainer in the Nifty 50 and Dr Reddy's added 1.80%. Breadth was 12 advances to 8 declines. The sector is now the only large one up more than 2% over the week while the benchmark is down 0.79%, which is what a defensive rotation looks like when it persists. (NSE sector index data via flashfinance, finduniya, jivanimarkets and edgetest for the 31,650.40 level, the +0.60%, the 12-8 breadth and the +2.73% week; upstox and alphave for Cipla and Dr Reddy's.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 0.45,
      note: "Up 0.45% — and this is the one card on the page that prints the percentage and not the level, because the level three sources carry for the close does not reconcile with what this page published for the same index on Tuesday. screenercharts, finduniya and jivanimarkets all put the close at 28,378.75, up 127.95 points or 0.45% from 28,250.80, while Tuesday's edition of this page took 30,004.75 for Nifty Financial Services from NSE's index watch page. Both cannot be the same index on consecutive sessions with a 0.45% move in between, and rather than pick one, the level is left out and only the move is published. What the move says is not in doubt: the sector that did the most damage to the benchmark on Tuesday, at -0.69%, was its biggest help on Wednesday, because it is the heaviest weight in the Nifty and it rose more than the Nifty did. Bajaj Finance, up 1.81%, was among the largest positive contributors to the Nifty 500; the non-bank lenders that were sold on Tuesday were bought back, with Capri Global up 13.42% after falling 11.89% the day before. (screenercharts, finduniya and jivanimarkets for the +0.45% and the 127.95 points; dsij.in prints the same percentage; alphave for the Bajaj Finance and Capri Global moves and contributions. No index level is published here because the sources disagree.)"
    },
    {
      name: "Nifty Bank",
      changePct: 0.4,
      note: "62,990.50, up 251.50 points or 0.40% from 62,739.00 — the index that had the worst two days of the previous week is now holding the benchmark up for a second session. Breadth inside the banking universe was 12 advances to 1 decline, which is about as one-sided as this sector gets, and ICICI Bank rose 0.75% on the NSE print to be one of the three largest positive contributors to the Nifty 500. It is still down 0.41% over the week, so the recovery has not yet undone the damage. (NSE sector index data via screenercharts, flashfinance and jivanimarkets for the 62,990.50 level and the +0.40%; moneycontrol and zeebiz print the same 62,990.50 and 251.50 points; edgetest for the 12-1 breadth and the week return; alphave for the ICICI Bank move and contribution.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: 0.32,
      note: "10,993.65, up 0.32% — and the sector where the day's main event should have been felt most and was felt least. A 3.5% fall in crude is good for the refiners that buy it and bad for the upstream producers that sell it, and the two cancelled: the index rose a third of a percent with 9 advances to 5 declines. The interesting part is the direction. On Tuesday crude above $90 was given as the reason for a 446-point Sensex fall; on Wednesday crude below $91 is given as the reason for a recovery, and the sector that actually trades the commodity moved 0.32%. That gap is the honest measure of how much of this week's move is about oil and how much is about positioning into a holiday. (NSE sector index data via flashfinance, finduniya and jivanimarkets for the 10,993.65 level and the +0.32%; screenercharts prints the level; zeebiz and The Hindu for the crude prints; edgetest for the 9-5 breadth.)"
    },
    {
      name: "Nifty Metal",
      changePct: 0.13,
      note: "11,433.30, up 0.13% from 11,417.95 — a marginal gain that ends two consecutive falls, and a smaller move than either of them, which says the selling has stopped without anything having been decided. Breadth was 8 advances to 7 declines. Metal is the sector most exposed to Chinese demand and to the dollar, and neither moved much on the day; what moved was oil, which is a cost input for the producers but a small one next to ore and coking coal. PTC Industries, which rose 3.14% on Tuesday, fell 3.21% on Wednesday, so the index's flatness hides a rotation inside it. (NSE sector index data via flashfinance, finduniya and jivanimarkets for the 11,433.30 level and the +0.13%; screenercharts prints the same; edgetest for the 8-7 breadth; flashfinance for the PTC Industries move.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -0.25,
      note: "37,725.10, down 0.25% — the second-worst sector, and the reversal of Tuesday, when it rose 0.30% and was among the best. Breadth was 5 advances to 9 declines, so the index fell less than its own constituents did, which means the fall came from the smaller names rather than from Titan. Blue Star, down 3.58%, was among the five biggest losers in the Nifty 500. (NSE sector index data via flashfinance, finduniya and jivanimarkets for the 37,725.10 level and the -0.25%; moneycontrol prints -0.25%; edgetest for the 5-9 breadth; flashfinance for Blue Star.)"
    },
    {
      name: "Nifty IT",
      changePct: -1.28,
      note: "32,353.10, down 419.00 points or 1.28% from 32,772.10 — the worst sector of the day and the only one of the twenty that fell, after three consecutive sessions in the green. The breadth is the number that matters: 1 advance to 9 declines, so almost nothing inside the index was spared. Tech Mahindra fell 2.80%, TCS 1.30%, Infosys 1.08% to 1.16% on different prints, HCL Technologies 1.16% and InterGlobe Aviation, which is not IT but was among the Sensex's worst, 1.40%. The logic is the mirror of the rest of the day: if the reason to buy everything else was that oil fell and yields cooled, then the reason to sell IT is that it is the one large sector whose earnings are priced off the dollar and off US client budgets rather than off anything Indian, and it had already run up while the market fell. It is now down 1.81% over the week, which is worse than the benchmark. (NSE sector index data via flashfinance, finduniya, jivanimarkets and edgetest for the 32,353.10 level, the -419.00 points, the -1.28% and the 1-9 breadth; moneycontrol, screenercharts, PSI and capitalmarket all print -1.28%; zeebiz and upstox for the individual stock moves.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "JBM Auto",
        changePct: 19.99,
        cap: "Smallcap",
        note: "Rs 492.45, up 19.99% from Rs 410.40 — the biggest gain in the Nifty 500, and it closed exactly at its high of the day, having opened at a low of Rs 406.15. Market capitalisation is about Rs 11,617 crore and the traded value was about Rs 854 crore, with 1.80 crore shares changing hands, which is heavy turnover for a stock this size. It is an auto-component and electric-bus maker, and the sector context is the whole explanation: Nifty Auto rose 0.97% and Nifty Realty 1.02% on a day when crude fell about 3.5%, and the three biggest gainers in the index were all in or around the electric-vehicle supply chain — JBM Auto, Olectra Greentech and Bosch. What is not explained by the sector is the size of the move: 19.99% against 0.97% is a re-rating, not a sympathy trade, and no company announcement could be verified for the session. The honest reading is that this is a narrow, high-beta name being bought by people who wanted exposure to the theme on the one day the macro allowed it. (Alphave and 5paisa for the Rs 492.45 close and the +19.99%; flashfinance's top-gainers table for the Rs 410.40 previous close, the Rs 854 crore traded value and the Rs 11,617 crore market cap; alphave for the day's range and the volume.)"
      },
      {
        name: "Bosch",
        changePct: 19.56,
        cap: "Largecap",
        note: "Rs 3,270.00, up 19.56% from Rs 2,735.00 — and the striking part is that a stock with a market capitalisation of about Rs 1,31,258 crore moved a fifth in a day, which almost nothing that size does. It ran from Rs 2,765.00 to Rs 3,275.00 and closed 5 rupees off the high, on 63.16 lakh shares and about Rs 1,399 crore of traded value. Bosch is the largest auto-component name in the country and its weight in the Nifty 500 is 0.23%, which made it the single largest positive contributor to the index at +0.045 percentage points — more than Eternal or ICICI Bank. A move of this size in a stock this large is normally a corporate action or an index event rather than a sector view, and no such announcement could be verified for the session; treat the 19.56% as a fact of the close and not as a view on the business. (Alphave for the Rs 3,270.00 close, the +19.56%, the day's range of Rs 2,765.00 to Rs 3,275.00 and the 63.16 lakh shares; flashfinance for the Rs 2,735.00 previous close, the Rs 1,399 crore traded value and the Rs 1,31,258 crore market cap; alphave's contribution table for the 0.23% index weight and the +0.045 pp contribution.)"
      },
      {
        name: "Olectra Greentech",
        changePct: 14.8,
        cap: "Smallcap",
        note: "Rs 1,029.40, up 14.80% from Rs 896.70, having run from a low of Rs 890.80 to a high of Rs 1,062.15 — so it gave back 33 rupees of its best level before the close, which is the difference between a stock being re-rated and a stock being chased. Market capitalisation is about Rs 7,668 crore and the traded value about Rs 1,238 crore on 1.66 crore shares, the heaviest turnover relative to size of the three big auto gainers. Olectra makes electric buses, which is the single most direct way to own the idea that a lower oil price does not change the case for electrification but does change the sentiment around it. (Alphave for the Rs 1,029.40 close, the +14.80%, the day's range and the volume; flashfinance for the Rs 896.70 previous close, the Rs 1,238 crore traded value and the Rs 7,668 crore market cap; 5paisa confirms Rs 1,029.40 at +14.8%.)"
      },
      {
        name: "Capri Global Capital",
        changePct: 13.42,
        cap: "Smallcap",
        note: "Rs 225.76, up 13.42% from Rs 199.05, on about Rs 1,593 crore of traded value and 9.91 crore shares — the highest traded value of any stock in this list, which for a company with a market capitalisation of about Rs 22,951 crore means an unusually large share of it changed hands. The context is a two-day round trip: this is the same stock that fell 11.89% on Tuesday and was named on this page as the worst of the non-bank lenders in the financial services sell-off. It gave back most of that fall in one session, which is the signature of a stock being sold and bought by the same kind of money rather than of anything changing in the business. Nifty Financial Services rose 0.45% on the day; Capri rose 13.42%. (Alphave for the Rs 225.76 close, the +13.42% and the day's range; flashfinance for the Rs 199.05 previous close, the Rs 1,593 crore traded value and the Rs 22,951 crore market cap; the Tuesday fall is from the previous edition of this page, which took it from the day's NSE and broker prints.)"
      },
      {
        name: "Manappuram Finance",
        changePct: 7.8,
        cap: "Midcap",
        note: "Rs 257.65, up 7.80% from Rs 239.01, closing 35 paise below its high of Rs 258.00 after a low of Rs 236.35. Market capitalisation is about Rs 26,672 crore and the traded value about Rs 116 crore on 1.07 crore shares. It is a gold-loan non-bank lender, which makes it the one gainer in this list whose business is genuinely levered to the day's macro rather than to sentiment: a falling oil price lowers the inflation risk that would keep the RBI from cutting rates, and a gold lender's cost of funds and its collateral value both move with that. Nifty Financial Services rose 0.45%; Manappuram rose 7.80%. (Alphave for the Rs 257.65 close, the +7.80%, the high of Rs 258.00 and the volume; flashfinance for the Rs 239.01 previous close, the Rs 116 crore traded value and the Rs 26,672 crore market cap; alphave's top-gainers table for the Rs 236.35 low.)"
      }
    ],
    losers: [
      {
        name: "Shipping Corporation of India",
        changePct: -6.16,
        cap: "Smallcap",
        note: "Rs 218.51, down 6.16% from Rs 232.86 — the biggest fall in the Nifty 500, and the exact unwinding of Tuesday's biggest gain. On Tuesday this stock rose 12.06% on Rs 2,364 crore of traded value, the heaviest turnover in the index, because a barrel above $90 is unambiguously good for tanker and freight rates. On Wednesday Brent fell about 3.5% and the same logic ran backwards, on a fraction of the volume: about Rs 336 crore of traded value. That is the cleanest one-day demonstration on this page of the difference between a thesis and a position. Market capitalisation is about Rs 12,121 crore. One caution on the percentage: flashfinance prints -6.00% at Rs 218.88 and this page uses alphave's -6.16% at Rs 218.51, both computed at the close from the same previous close of Rs 232.86, so the gap is in the last-traded print rather than in the arithmetic. (Alphave for the Rs 218.51 close and the -6.16%; flashfinance for the Rs 218.88 close, the -6.00%, the Rs 336 crore traded value and the Rs 12,121 crore market cap; the Tuesday +12.06% on Rs 2,364 crore is from the previous edition of this page.)"
      },
      {
        name: "Concord Biotech",
        changePct: -3.98,
        cap: "Smallcap",
        note: "Rs 557.45, down 3.98% from Rs 580.56, on about Rs 36 crore of traded value and a market capitalisation of about Rs 13,286 crore — thin turnover for a fall this size, which usually means the price was marked down rather than sold into. It is a fermentation-based pharmaceutical ingredient maker, and the sector it sits in rose 0.60% on the day, so this was stock-specific and not a pharma move. flashfinance prints -4.22% at Rs 556.05 for the same session; the difference between that and alphave's -3.98% at Rs 557.45 is the usual disagreement about the final print in a thinly traded small cap, and both agree that it was the second-biggest fall in the Nifty 500. (Alphave for the Rs 557.45 close and the -3.98%; flashfinance for the Rs 556.05 print, the -4.22%, the Rs 36 crore traded value and the Rs 13,286 crore market cap.)"
      },
      {
        name: "Clean Max Enviro Energy Solutions",
        changePct: -3.73,
        cap: "Smallcap",
        note: "Rs 1,289.80, down 3.73% from Rs 1,339.78, on only about Rs 23 crore of traded value against a market capitalisation of about Rs 15,021 crore. That ratio is the point: a stock this size trading this little can move several percent on a handful of orders, and the move should not be read as a verdict on the business. It is a renewable-energy developer, which puts it in the group that gains from a higher fossil-fuel price and loses some of its relative appeal when crude falls — the mirror image of Shipping Corporation on the gainers side, and the second of the day's two cleanest oil-price trades. flashfinance prints -3.49% at Rs 1,293.00; the gap is the last print, not the arithmetic. (Alphave for the Rs 1,289.80 close and the -3.73%; flashfinance for the Rs 1,293.00 print, the -3.49%, the Rs 23 crore traded value and the Rs 15,021 crore market cap.)"
      },
      {
        name: "Blue Star",
        changePct: -3.58,
        cap: "Midcap",
        note: "Rs 1,637.20, down 3.58% from Rs 1,698.00, on about Rs 85 crore of traded value and a market capitalisation of about Rs 31,949 crore. Both sources agree on this one exactly — the same close, the same percentage — which is worth noting given how much the small-cap prints in this list disagree. It is a cooling and refrigeration company, and the sector it sits in, Nifty Consumer Durables, fell 0.25% and was the second-worst on the day, so Blue Star fell fourteen times as much as its own sector. The 5-advances-to-9-declines breadth inside consumer durables says the fall came from names like this rather than from Titan. (Alphave and flashfinance both print Rs 1,637.20 and -3.58%; flashfinance for the Rs 1,698.00 previous close, the Rs 85 crore traded value and the Rs 31,949 crore market cap; edgetest for the 5-9 sector breadth.)"
      },
      {
        name: "DOMS Industries",
        changePct: -3.43,
        cap: "Smallcap",
        note: "Rs 2,330.90, down 3.43% from Rs 2,413.68, on about Rs 14 crore of traded value — the thinnest of any stock in this list — against a market capitalisation of about Rs 12,106 crore. It makes stationery and school and art supplies, which is a business with no connection to crude, to IT, to rates or to anything else that moved on Wednesday, and that is exactly why it belongs in this list: on a day when the index rose 0.37%, five stocks fell between 3.4% and 6.2%, and four of the five were small caps trading under Rs 40 crore of value. That is not a sector story or a macro story; it is what liquidity looks like at the bottom of the market on a thin holiday week. flashfinance prints -3.05% at Rs 2,340.00. (Alphave for the Rs 2,330.90 close and the -3.43%; flashfinance for the Rs 2,340.00 print, the -3.05%, the Rs 14 crore traded value and the Rs 12,106 crore market cap.)"
      }
    ],
    source: "Top five by one-session close-to-close change within the full Nifty 500 universe — Nifty 50, Nifty Next 50, Nifty Midcap 150 and Nifty Smallcap 250 together — taken at the 23 December 2026 NSE close from alphave.in's Nifty 500 contribution table and top-gainers list (which computes from NSE closing prices), cross-checked against flashfinance.news' Nifty 500 top-gainers and top-losers pages, 5paisa's Nifty 500 heatmap, strota.in's Nifty 500 list and upstox's Nifty 50 movers note. Market-cap bands are from the market capitalisation each source prints, not from the index a stock belongs to. Where two sources print different closing prices for the same stock — SCI, Concord Biotech, Clean Max and DOMS — both figures are named in the note and the alphave close is the one published, because it is the print that reconciles with the previous close on the same source."
  },

  watch: [
    {
      title: "Thursday 24 December is the last trading day before a three-day break — and the last chance to be positioned for the year",
      detail: "NSE, BSE and MCX are closed on Friday 25 December for Christmas, and the weekend follows, so Monday 28 December is the next session after Thursday. That gives the week one session left, and the character of a single-session week is different from a normal one: volumes thin out as desks close, moves get larger on smaller trades, and the flows that do appear are year-end window dressing rather than conviction. There is no RBI policy, no CPI print and no US Fed meeting in the remaining week. The date worth marking is Thursday 24 December, when the weekly Sensex contract expires. After a week in which the Nifty has fallen 0.79% from Friday's 25,728.55 and the BSE SME index 2.02%, the useful question for Thursday is not whether the Nifty reclaims 25,500 but whether the small caps keep outperforming, because that has been the one consistent signal of the week."
    },
    {
      title: "The whole session turned on a crude price that two sources still cannot agree on",
      detail: "Zee Business prints Brent at $90.53 a barrel at the close, down 3.59%, and The Hindu prints $90.60, down 3.46%, and both attribute the recovery in Indian equities to it after US President Donald Trump said there were no immediate plans for further strikes on Iran. That is a seven-cent disagreement on the level and 0.13 points on the percentage, which is trivial next to the point: the previous two sessions fell because crude went above $90, and this one rose because crude came back to $90. If the number is the same and the direction of the market is opposite, then crude was the trigger and not the cause. The thing to watch is whether $90 holds as a ceiling or whether the premium comes back — because the rupee, the import bill, inflation expectations and the RBI's room all hang off it, and a holiday week has no data to distract from it."
    },
    {
      title: "IT has now fallen on a day when everything else rose, and the earnings season is where that gets tested",
      detail: "Nifty IT fell 1.28% with 1 advance to 9 declines, the only one of twenty sector indices in the red, while the benchmark rose 0.24% and every other large sector gained. That is a rotation out of the sector that had been the week's relative winner, and the mechanism is straightforward: if the reason to buy India on Wednesday was that oil fell and yields cooled, then the sector whose revenue is priced in dollars and whose clients are American is the one with nothing to gain from it. The level to keep in view is the rupee — 92.79 to the dollar at Tuesday's close — because a weaker rupee is arithmetic help for IT margins even as it is a sentiment drag on the index. Watch whether Thursday's session produces a second consecutive IT fall or a snap-back; two days would make it a trend rather than a rotation."
    }
  ],

  reads: [
    {
      title: "Taking Stock: Sensex gains 134 pts, Nifty ends above 25,500, led by realty, banks; IT drags",
      source: "moneycontrol",
      url: "https://www.moneycontrol.com/news/business/stocks/taking-stock-sensex-gains-134-pts-nifty-ends-above-25-500-led-by-realty-banks-it-drags-14110161.html"
    },
    {
      title: "Closing Bell: D-Street bounces back as crude oil falls from $93; Sensex, Nifty recover sharply",
      source: "Zee Business",
      url: "https://www.zeebiz.com/market-news/news-closing-bell-d-street-bounces-back-as-crude-oil-falls-from-93-sensex-nifty-recover-sharply-407564"
    },
    {
      title: "Markets snap second-day slide amid sharp fall in crude oil prices; Sensex up 134 points",
      source: "The Hindu",
      url: "https://www.thehindu.com/business/Industry/markets-snap-second-day-slide-amid-sharp-fall-in-crude-oil-prices-sensex-up-134-points/article71848603.ece"
    },
    {
      title: "Indices close in positive territory; realty index outperforms",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/live-news/indices-close-in-positive-territory;-realty-index-outperforms/1755510"
    },
    {
      title: "Stock Market Close: Sensex ends volatile trade 134 pts up, Nifty at 25,526; small-cap index jumps 1%",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-23-nse-bse-sensex-today-nifty50-gift-nifty-sagar-defence-engineering-ipo-today-126122300081_1.html"
    }
  ],

  ratio: {
    name: "Current Ratio",
    category: "Liquidity",
    company: "Infosys Ltd",
    companyNote: "The same company as every previous edition of this page, and a good one for a liquidity ratio precisely because it looks so liquid that the number seems uninteresting. Infosys carries no inventory, almost no borrowings and about Rs 43,075 crore of cash and investments, so a current ratio near 2 reads as a formality. It is not. What the ratio actually measures here is the working-capital engine of a services business — unbilled and billed receivables on one side, and the advance billings, unearned revenue and accrued employee costs on the other — and that engine is the thing that funds the dividend and the buyback. This edition works out FY26 against FY25 and shows why a company that grew revenue 9.6% saw its current ratio fall from 2.27 to 1.98 without anything going wrong.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 316 is PDF p. 286, printed p. 317 is PDF p. 287 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the twelfth in the series on Infosys, and it is the first one that comes off the balance sheet rather than the profit and loss account. The Consolidated Balance Sheet assets page is printed p. 316 (PDF p. 286) and its continuation, which carries equity and liabilities, is printed p. 317 (PDF p. 287).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Current ratio = total current assets ÷ total current liabilities, expressed as a multiple. Current assets are the assets the balance sheet expects to turn into cash or consume within twelve months; current liabilities are what has to be paid or settled within twelve months. That is: Rs 1,03,489 crore ÷ Rs 52,322 crore = 1.98. The result answers the shortest-horizon question in the accounts: for every rupee falling due in the next twelve months, how many rupees of assets are there to meet it? 1.98 means about two. Anything below 1 means a company is relying on refinancing or on cash it has not yet collected, and anything far above 2 in a business with no inventory usually means cash is sitting idle.",
    formulaNote: "Three conventions move this number and all three are visible on the same two pages. (1) What counts as current. Ind AS classifies by whether the item is expected to be realised or settled within twelve months of the reporting date, not by how liquid it is, which is why current assets here include Rs 15,145 crore of other current assets that no one would call cash and current liabilities include Rs 15,779 crore of other current liabilities that are largely advance billings. A screen that uses only the financial items gets a different answer to the same question. (2) Lease liabilities. Ind AS 116 puts Rs 3,160 crore of lease liabilities in current liabilities. Exclude them, as some analysts do on the argument that a lease is not a repayment obligation in the way a loan is, and the ratio becomes 1,03,489 ÷ 49,162 = 2.11, not 1.98. Both are defensible; this page uses the statement's own classification, which includes them. (3) Current versus quick. Infosys has no inventory line at all, so in the strict definition the quick ratio equals the current ratio at 1.98. Some data providers strip other current assets anyway and print a quick ratio of 1.72 for FY26 — a different question, answered with a different numerator, and not comparable to the 1.98 above.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Total current assets, FY26 — the numerator",
        value: "Rs 1,03,489 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, assets side, total current assets subtotal"
      },
      {
        label: "Total current liabilities, FY26 — the denominator",
        value: "Rs 52,322 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), equity and liabilities side, total current liabilities subtotal"
      },
      {
        label: "Total current assets, FY25 — the prior-year numerator",
        value: "Rs 97,099 crore",
        page: "p. 316 (PDF p. 286) — prior-year column of the total current assets subtotal"
      },
      {
        label: "Total current liabilities, FY25 — the prior-year denominator",
        value: "Rs 42,850 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the total current liabilities subtotal"
      },
      {
        label: "Trade receivables, FY26 — the largest single current asset, and the one that grows with revenue",
        value: "Rs 35,234 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, trade receivables line"
      },
      {
        label: "Cash and cash equivalents, FY26 — the only line in current assets that is already money",
        value: "Rs 22,201 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, cash and cash equivalents line"
      },
      {
        label: "Current investments, FY26 — the liquid half of the treasury book",
        value: "Rs 12,950 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, investments line"
      },
      {
        label: "Other current assets, FY26 — the line that separates the current ratio from the quick ratio",
        value: "Rs 15,145 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, other current assets line"
      },
      {
        label: "Other financial liabilities, current, FY26 — accrued employee costs, dues to subsidiaries and the like",
        value: "Rs 21,483 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, other financial liabilities line"
      },
      {
        label: "Other current liabilities, FY26 — largely advance billings and unearned revenue",
        value: "Rs 15,779 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, other current liabilities line"
      },
      {
        label: "Income tax liabilities (net), FY26",
        value: "Rs 5,644 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, income tax liabilities (net) line"
      },
      {
        label: "Trade payables, FY26",
        value: "Rs 4,744 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, trade payables line"
      },
      {
        label: "Lease liabilities, current, FY26 — the line that moves the ratio to 2.11 if you exclude it",
        value: "Rs 3,160 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, lease liabilities line"
      },
      {
        label: "Provisions, current, FY26",
        value: "Rs 1,512 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, provisions line"
      },
      {
        label: "Total assets, FY26 — used to express the working capital as a share of the balance sheet",
        value: "Rs 1,55,967 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, assets side, total assets"
      }
    ],
    working: "Step 1 — Take the numerator. Total current assets for FY26 are Rs 1,03,489 crore. Build it from the lines to check it: investments 12,950 + trade receivables 35,234 + cash and cash equivalents 22,201 + loans 234 + other financial assets 15,890 + income tax assets 1,835 + other current assets 15,145 = 1,03,489, which is the printed subtotal to the rupee. Step 2 — Divide by the denominator. 1,03,489 ÷ 52,322 = 1.977925, so 1.98. Step 3 — Build the denominator the same way: lease liabilities 3,160 + trade payables 4,744 + other financial liabilities 21,483 + other current liabilities 15,779 + provisions 1,512 + income tax liabilities 5,644 = 52,322, again the printed subtotal exactly. Step 4 — Do FY25 on the same two lines: 97,099 ÷ 42,850 = 2.266021, so 2.27. Step 5 — Measure the change: 1.98 against 2.27 is 0.29 times lower, which is 12.71% lower in proportional terms (1.977925 ÷ 2.266021 − 1). Step 6 — Cross-check the ratio through working capital, which is the same number in rupees rather than in multiples: 1,03,489 − 52,322 = 51,167 of net current assets for FY26, and 97,099 − 42,850 = 54,249 for FY25. The Board's Report in the same annual report prints consolidated net current assets of 51,167 and 54,249 for the two years, which is the identical subtraction done by the company. Net current assets fell 3,082 crore, or 5.68%. Step 7 — Explain the fall, because a ratio that moves without a reason is not yet understood. Current assets grew 6.58% (1,03,489 ÷ 97,099) while current liabilities grew 22.11% (52,322 ÷ 42,850). Almost all of that liability growth is in two lines: other current liabilities rose from 11,765 to 15,779, up 34.1%, and other financial liabilities from 18,138 to 21,483, up 18.4%. On the asset side the opposite happened: cash and cash equivalents fell from 24,455 to 22,201, down 9.2%, because Rs 18,000 crore went out in the buyback. Step 8 — Express it against the balance sheet: working capital of 51,167 is 32.8% of total assets of 1,55,967, against 36.4% of 1,48,903 a year earlier. Step 9 — Test the convention gaps so the reader can reproduce any of them: excluding the 3,160 of current lease liabilities gives 1,03,489 ÷ 49,162 = 2.11; stripping the 15,145 of other current assets gives 88,344 ÷ 52,322 = 1.69. Neither is wrong; they answer different questions, and the 1.98 is the one the statement's own classification produces.",
    result: "1.98 for FY26 against 2.27 for FY25 — Infosys had about Rs 1.98 of assets falling due within twelve months for every rupee of liabilities falling due in the same window, down 0.29 times from a year earlier. In rupees that is Rs 1,03,489 crore of current assets against Rs 52,322 crore of current liabilities, leaving net current assets of Rs 51,167 crore, against Rs 54,249 crore at 31 March 2025. The ratio fell not because the company collected less but because it owed more: current liabilities grew 22.11% against a 6.58% rise in current assets, and Rs 18,000 crore left the balance sheet in the buyback.",
    meaning: "A current ratio is the least glamorous number in an annual report and the one that most often explains a dividend. For a company with no inventory and no debt, 1.98 says something specific: the business is funded by its customers and its own employees before it pays them. Trade receivables of Rs 35,234 crore and cash of Rs 22,201 crore sit against other financial liabilities of Rs 21,483 crore and other current liabilities of Rs 15,779 crore, and the second pair is largely what Infosys owes its own staff and what clients have paid in advance. That is a structurally negative working-capital business — clients and employees finance it — and it is why a services company can pay out more than 100% of its profit in dividends and buybacks in a year and still hold Rs 43,075 crore of cash and investments. The fall from 2.27 to 1.98 is therefore not a warning. It is the arithmetic of a year in which the order book grew (large deal TCV of $14.9 billion), so advance billings grew faster than revenue, while Rs 18,000 crore of capital went back to shareholders. The ratio an investor should watch instead is the trend across several years: 2.00 in FY22, 1.81 in FY23, 2.31 in FY24, 2.27 in FY25 and 1.98 in FY26 is a band, not a decline, and a company that has stayed inside 1.8 to 2.3 for five years while tripling its dividend is telling you that its liquidity is managed rather than accidental. Where the ratio would genuinely matter is if it fell below 1 while receivables days were stretching; that combination — the ratio down and debtor days up — is the early warning, and here debtor days went from 70 to 72, which is a two-day drift, not a stretch.",
    crossCheck: "The arithmetic reconciles to the statement itself twice over. Current assets of Rs 1,03,489 crore build exactly from the seven lines printed on p. 316, and current liabilities of Rs 52,322 crore build exactly from the six lines printed on p. 317; both subtotals are printed, so there is nothing to infer. The ratio is then confirmed three ways. First, internally, through working capital: 1,03,489 − 52,322 = 51,167, and the Board's Report in the same Integrated Annual Report prints consolidated net current assets of Rs 51,167 crore for FY26 against Rs 54,249 crore for FY25, which is the same subtraction performed by the company and reconciles to the rupee. Second, against independent screens: Moneycontrol's consolidated ratio table prints a current ratio of 1.98 for Mar 2026 and 2.27 for Mar 2025; stockanalysis.com, working from S&P Global Market Intelligence data, prints 1.98 and 2.27; finspry prints 1.98 and 2.27; TipRanks prints 1.98 and 2.27; Craytheon prints 1.98 for FY26; Frenzy Capital prints 1.98 and 2.27. Six independent computations of the same two printed subtotals agree with this page to two decimal places. Third, on the prior-year direction: every one of those screens also prints FY24 at 2.31, which matches the 2.31 this page would compute from the FY25 annual report's comparative column. Two honest gaps to name. (1) The report's own ratio table cannot be used as the check this time. Infosys' Additional Information ratio page prints ROE, days sales outstanding, cash and investments to total assets, EV to operating profit, EPS, book value and dividend payout — but no current ratio at all, so unlike the previous eleven editions of this page there is no company-printed version of the number to match against; the check is the balance sheet itself plus six third-party computations. (2) Screener.in does not publish a current ratio for Infosys either; it prints working capital days of 33 for Mar 2026, debtor days of 72 and a working capital cycle of 72 days, which are the same balance sheet expressed in days rather than in multiples, and 33 working-capital days is consistent with a current ratio near 2. Trendlyne's financial ratios page did not return a readable table when checked for this edition, so it is named as a source but not relied on. Convention gaps worth naming: excluding current lease liabilities of Rs 3,160 crore gives 2.11; stripping other current assets of Rs 15,145 crore gives a quick ratio of 1.69, while stockanalysis prints 1.72 on its own definition; and because Infosys carries no inventory, the textbook quick ratio and current ratio are the same 1.98 before either adjustment.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for total current assets of Rs 1,03,489 crore (prior year Rs 97,099 crore), current investments of Rs 12,950 crore, trade receivables of Rs 35,234 crore, cash and cash equivalents of Rs 22,201 crore (prior year Rs 24,455 crore), other current assets of Rs 15,145 crore and total assets of Rs 1,55,967 crore (prior year Rs 1,48,903 crore); and Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for total current liabilities of Rs 52,322 crore (prior year Rs 42,850 crore), current lease liabilities of Rs 3,160 crore, trade payables of Rs 4,744 crore, other financial liabilities of Rs 21,483 crore (prior year Rs 18,138 crore), other current liabilities of Rs 15,779 crore (prior year Rs 11,765 crore), provisions of Rs 1,512 crore and income tax liabilities (net) of Rs 5,644 crore. The Board's Report in the same annual report prints consolidated net current assets of Rs 51,167 crore for FY26 and Rs 54,249 crore for FY25, which is the difference of the two subtotals above. Cross-checked against the consolidated current ratio of 1.98 for FY26 and 2.27 for FY25 printed by Moneycontrol, stockanalysis.com, finspry, TipRanks, Craytheon and Frenzy Capital, and against Screener.in's working capital days of 33 and debtor days of 72 for Mar 2026. In the PDF the two balance sheet pages are PDF p. 286 and PDF p. 287, thirty pages below the printed numbers."
  }
};
