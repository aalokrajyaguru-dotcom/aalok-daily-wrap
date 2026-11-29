const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Saturday, 28 November 2026, 5:30 PM IST — Weekly Wrap (markets closed for the weekend)",
  asOfLabel: "Closing levels as of the 27 November 2026 close (3:30 PM IST), the fourth and last session of the week; every day move is measured from the 26 November 2026 close and every weekly move from the 20 November 2026 close, the last close of the previous week. Tuesday 24 November was a market holiday for Prakash Gurpurb Sri Guru Nanak Dev, so the week had four sessions, not five",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25607.2,
      dayChange: -277.3,
      dayChangePct: -1.07,
      weekChangePct: -0.75, // measured from the 20 Nov close of 25,800.60, four sessions in
      spark: [25800.6, 25349.65, 25819.25, 25884.5, 25607.2], // the last five sessions: 20, 23, 25, 26 and 27 Nov — 24 Nov was the Guru Nanak Jayanti holiday
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,607.20, down 277.30 points or 1.07% on Friday and 193.40 points or 0.75% for the week — the first weekly fall after four weeks of gains that had added about 14-15%. The shape of the week was two bad ends and a strong middle. Monday took 1.75% off to 25,349.65; Wednesday added 1.85% to 25,819.25 and Thursday 0.25% to 25,884.50, the week's high close; Friday opened at 25,839.25, touched 25,909.15 and slid to 25,565.90 before the closing auction left it 277 points lower. Tuesday 24 November was closed for Guru Nanak Jayanti, so this was a four-session week. The selling was concentrated: Nifty Bank fell 2.47% for the week, PSU Bank 3.94%, Financial Services 1.85% and Auto 2.04%, while IT rose 4.58% and Realty 2.14%. India VIX closed at 16.55, down 1.72% on the day and 4.45% on the week from 17.32. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for every level and points change; Upstox's weekly wrap, Capital Market's 16:55 IST week-in-review, The Hindu BusinessLine and Reuters all print 25,607.20 and a 0.75% weekly fall.)"
    },
    {
      name: "Nifty Next 50",
      close: 72656.95,
      dayChange: -100.0,
      dayChangePct: -0.14,
      weekChangePct: -0.75, // measured from the 20 Nov close of 73,207.25
      spark: [73207.25, 72245.4, 72788.05, 72756.95, 72656.95], // the last five sessions: 20, 23, 25, 26 and 27 Nov
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "72,656.95, down 100.00 points or 0.14% on Friday and 550.30 points or 0.75% for the week — the same weekly percentage as the Nifty to two decimals, which hides a very different path. Monday fell 1.31% to 72,245.40, harder than the benchmark's 1.75% only in the sense that it never recovered: Wednesday added 0.75% to 72,788.05, Thursday gave back 0.04% and Friday 0.14%. Friday's range was 72,543.60 to 73,203.65 and the close sat 547 points under the high. This is the bucket that carries the large non-Nifty names in financials, capital goods and consumer, so it took the PSU-bank and NBFC profit-booking without the IT weight that rescued the Nifty. (NSE's ind_close_all files for 20 and 27 November for the close, open, high, low and points change; MarketCue's week-48 table and OI Charts print 72,656.95 and -0.75% on the week.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22652.7,
      dayChange: 2.7,
      dayChangePct: 0.01,
      weekChangePct: -0.43, // measured from the 20 Nov close of 22,750.80
      spark: [22750.8, 22542.45, 22591.4, 22650.0, 22652.7], // the last five sessions: 20, 23, 25, 26 and 27 Nov
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,652.70, up 2.70 points or 0.01% on Friday and down 98.10 points or 0.43% for the week — so the mid-cap 150 lost about a third of the benchmark's weekly fall and then outran it by 108 basis points on the last day. Monday fell 0.92% to 22,542.45, Wednesday added 0.22%, Thursday 0.26% to 22,650.00 and Friday 0.01%. Friday's range was 22,617.75 to 22,834.15, a 216-point band on an index that ended 2.70 points up, which is what a tape with a bid under the second line and an offer in the first looks like. The names doing the work were the defence and capital-goods mid-caps: BEML +14.31% for the week, Action Construction Equipment +13.27%, Lloyds Metals -9.69% and APL Apollo -28.85% the two that hurt. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November; Upstox's Nifty Midcap 150 history page and Moneycontrol's 23 November print for the 22,750.80 and 22,542.45 closes; MarketCue's week-48 table for the -0.43%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 17829.9,
      dayChange: 94.6,
      dayChangePct: 0.53,
      weekChangePct: 0.25, // measured from the 20 Nov close of 17,785.50
      spark: [17785.5, 17662.6, 17630.6, 17735.3, 17829.9], // the last five sessions: 20, 23, 25, 26 and 27 Nov
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "17,829.90, up 94.60 points or 0.53% on Friday and 44.40 points or 0.25% for the week — the only one of the four NSE cards that finished the week green, and the one that did best on the day the Nifty lost 1.07%. Monday fell 0.69% to 17,662.60, Wednesday slipped to 17,630.60, and then Thursday added 0.59% to 17,735.30 and Friday 0.53%. The close is 32 points under Friday's 17,896.55 high and 89 above the 17,740.80 low, so the buying came early and held. 35 Nifty 500 stocks set a 52-week closing high during the week against 15 that set a low, and most of those highs were here: BEML, Action Construction Equipment, MCX and Glenmark among them. (NSE's ind_close_all file for 27 November and OI Charts' 23 November close of 17,662.60 for the start of the week; MarketCue's week-48 table for +0.25% and the 52-week-high count.)"
    },
    {
      name: "BSE SME Index",
      close: 113313.68,
      dayChange: 386.03,
      dayChangePct: 0.34,
      weekChangePct: -0.18, // measured from the 20 Nov close of 1,13,514.50
      spark: [113514.5, 112438.91, 112130.99, 112927.65, 113313.68], // the last five sessions: 20, 23, 25, 26 and 27 Nov — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,313.68, up 386.03 points or 0.34% on Friday and down 200.82 points or 0.18% for the week — the smallest weekly move on the board, and a change of character. The platform fell 3.18% the previous week and 2.88% the week before that; this week it fell 0.95% on Monday to 1,12,438.91, drifted to 1,12,130.99 on Wednesday, then rose 0.71% on Thursday and 0.34% on Friday. Friday's range was 1,12,945.88 to 1,13,798.50 from a 1,13,042.15 open. The index sits 8.14% below its 52-week high of 1,23,353.65 and 53.4% above its low of 73,866.86, so the de-rating that began in November has stopped rather than reversed. (BSE Indices' own index page for the 20, 23 and 25 November values; LiveMint and Goodreturns' BSE sector table for the 27 November close, open, high, low and the 1,12,927.65 previous close; ANAND Rathi's index page for the same 1,13,331.27 intraday print and the 52-week range.)"
    }
  ],

  dailyWrap: null,

  weeklyWrap: {
    label: "The Week That Was",
    kicker: "Weekly Wrap",
    headline: "Nifty ends the week at 25,607.20 and the Sensex at 83,339.26, down 0.75% and 0.69% in four sessions, as IT gained 4.58% and PSU banks lost 3.94%, and APL Apollo fell 28.85% on the Tata Steel transaction",
    summary: "Four weeks of gains ended in four sessions. The Nifty 50 fell 193.40 points or 0.75% to 25,607.20 and the Sensex 580.45 points or 0.69% to 83,339.26, and the shape of the week mattered more than the size: Monday took 1.75% off the Nifty, Wednesday and Thursday put back 2.10%, and Friday's 1.07% fall in the last session of the week returned most of it. Tuesday 24 November was closed for Guru Nanak Jayanti, so there were four sessions, not five. The rotation was clean. IT was the week's best sector at +4.58% — TCS +8.26%, HCLTech +5.93%, Infosys +4.85%, Tech Mahindra +3.88% — after two weeks of losses and on a bounce in global technology; realty added 2.14% and pharma 2.07%. Financials were the funding source: Bank -2.47%, PSU Bank -3.94%, Financial Services -1.85%, with Shriram Finance -4.99%, Axis Bank -4.56% and SBI -3.54%, profit-booking in the group that had risen 18% in the four weeks to 20 November. Metal lost 3.20% and media 4.62%. Underneath the benchmarks the week was flat rather than weak — Midcap 150 -0.43%, Smallcap 250 +0.25%, Nifty 500 -0.58% — and 221 of the 497 Nifty 500 stocks ended higher, with the median one down 0.4%. The single largest event was corporate: Tata Steel agreed to buy APL Apollo's downstream tubes and colour-coated steel businesses for Rs 28,000 crore, take a 26.38% stake in APL Apollo for Rs 15,510.61 crore and make an open offer of up to Rs 16,755.66 crore, a package of up to Rs 60,266.27 crore; APL Apollo fell 28.85% for the week and Tata Steel 7.90%. Crude did the macro damage: Brent rose about 5% to $95.44 on attacks on Saudi energy infrastructure and on tankers near the Strait of Hormuz, the rupee weakened about 0.5% to 92.98, and a Reuters poll of economists has the RBI raising rates 25 basis points at its December meeting. Foreign buying did not stop — NSDL's provisional count puts FIIs at a net Rs 1,53,705 crore for November — but it slowed, and the Nifty is still up 12.5% for the month.",
    stats: [
      "Nifty -0.75%",
      "Sensex -0.69%"
    ],
    statsLabel: "Four sessions"
  },

  dayByDay: [
    {
      date: "2026-11-23",
      label: "Mon 23 Nov",
      niftyClose: 25349.65,
      niftyChangePct: -1.75,
      sensexChangePct: -1.77,
      note: "The week opened with its worst session. The Nifty fell 450.95 points or 1.75% to 25,349.65, having opened at 25,929.15, touched 25,992.60 and then slid to 25,343.85 — a 649-point range that closed two points off the low. The Sensex lost 1,483.72 points or 1.77% to 82,435.99. The fall was almost entirely financial: Nifty Bank -3.17% to 62,585.35, PSU Bank -3.25% to 9,559.65, Financial Services -2.49% and Commodities -2.72%, with Metal -3.68% to 11,819.25 alongside. IT was the only big sector bid, up 1.69% to 31,850.80. The second line held better than the first — Next 50 -1.31%, Midcap 150 -0.92% to 22,542.45, Smallcap 250 -0.69% to 17,662.60, Nifty 500 -1.41% — and India VIX rose 2.18% to 17.70, its high for the week. (NSE's ind_close_all file for 23 November for every index level and percentage; Capital Market's week-in-review for the Nifty 25,349.65 and Sensex 82,435.99 closes and both point changes; Moneycontrol's 16:10 IST print for the 22,875.20 high and 22,540.35 low of the Midcap 150.)"
    },
    {
      date: "2026-11-24",
      label: "Tue 24 Nov",
      niftyClose: null, // market holiday — Prakash Gurpurb Sri Guru Nanak Dev
      niftyChangePct: null,
      sensexChangePct: null,
      note: "Markets were closed all day for Prakash Gurpurb Sri Guru Nanak Dev (Guru Nanak Jayanti). There was no NSE or BSE session, so no close, no change and no breadth — the week ran Monday, Wednesday, Thursday and Friday. (Upstox's weekly wrap and Capital Market's week-in-review both record the 24 November holiday.)"
    },
    {
      date: "2026-11-25",
      label: "Wed 25 Nov",
      niftyClose: 25819.25,
      niftyChangePct: 1.85,
      sensexChangePct: 1.82,
      note: "The week's biggest gain, and it came back through the level Monday had broken. The Nifty rose 469.60 points or 1.85% to 25,819.25, from a 25,658.35 open, a 25,619.00 low and a 25,951.65 high; the Sensex added 1,502.29 points or 1.82% to 83,938.28. The leadership was the mirror image of Monday's: FMCG +3.79% to 50,143.50, its best session in months, Pharma +2.38%, Financial Services +2.17% and Bank +1.79% to 63,703.25, with IT +1.12%. Media fell 4.44% and Metal 2.04% on the same day. The broader market lagged the benchmark for once — Nifty 500 +1.17%, Next 50 +0.75%, Midcap 150 +0.22% to 22,591.40 — and India VIX was flat at 17.67. The trigger reported across the close reports was sustained foreign inflow plus a firm Asian session. (NSE's ind_close_all file for 25 November for all levels and percentages; Capital Market's week-in-review for the two benchmark closes and point changes.)"
    },
    {
      date: "2026-11-26",
      label: "Thu 26 Nov",
      niftyClose: 25884.5,
      niftyChangePct: 0.25,
      sensexChangePct: 0.46,
      note: "A narrow gain that was really an IT day. The Nifty added 65.25 points or 0.25% to 25,884.50 — the week's high close — inside a 25,733.50 to 25,974.95 range, and the Sensex rose 390.31 points or 0.46% to 84,328.59, its high for the week. Nifty IT jumped 3.66% to 33,386.95, its best session since the sector began falling in early November, with Realty +3.27%, Metal +1.17% and Pharma +0.45% behind it. FMCG gave back 0.94% of Wednesday's 3.79%, Bank slipped 0.26% and PSU Bank 0.68%. Breadth was thin: Nifty 500 +0.25%, Next 50 -0.04%, Midcap 150 +0.26% to 22,650.00, Smallcap 250 +0.59% to 17,735.30. India VIX fell 4.73% to 16.84, the week's biggest one-day drop in volatility. (NSE's ind_close_all file for 26 November for all levels and percentages; Capital Market's week-in-review for the two benchmark closes and point changes.)"
    },
    {
      date: "2026-11-27",
      label: "Fri 27 Nov",
      niftyClose: 25607.2,
      niftyChangePct: -1.07,
      sensexChangePct: -1.17,
      note: "The week's second bad end, and the one that set the sign for it. The Nifty lost 277.30 points or 1.07% to 25,607.20, opening at 25,839.25, reaching 25,909.15 and falling to 25,565.90; the Sensex lost 989.33 points or 1.17% to 83,339.26, and Bank Nifty 494.40 points or 0.78% to 63,040.90. IT gave back 1.88% of Thursday's 3.66%, Auto fell 1.48%, Realty 1.43% and Financial Services 1.33%, while Metal rose 1.40% and Media 0.53%. Shriram Finance -3.96%, Bajaj Auto and HCL Technologies led the Nifty 50 losses. The reason given everywhere was the same: Brent near $97-98 on attacks on Saudi energy infrastructure and tankers in the Strait of Hormuz, a rupee at about 92.98, and a Reuters poll putting a 25 basis-point RBI hike at next week's policy. The broader market held: Midcap 150 +0.01%, Smallcap 250 +0.53%, Nifty 500 -0.57%, BSE SME +0.34%, and India VIX closed at 16.55, down 1.72%. (NSE's ind_close_all file for 27 November for every level and percentage; Business Standard's close report, The Hindu BusinessLine and Reuters for the crude, rupee and RBI context; Capital Market for the 16:55 IST wrap.)"
    }
  ],

  sectors: [
    {
      name: "Nifty IT",
      changePct: 4.58,
      note: "32,758.10 against 31,322.65, up 1,435.45 points or 4.58% — the week's best sector by more than two percentage points, and a reversal after two losing weeks. The path was Monday +1.69%, Wednesday +1.12%, Thursday +3.66% and Friday -1.88%, so three quarters of the gain was made on Thursday alone. TCS led with +8.26% to Rs 2,572.50, HCLTech +5.93% to Rs 1,424.10, Infosys +4.85% to Rs 1,151.30 and Tech Mahindra +3.88% to Rs 1,813.90. The read given across the week was a bounce in global technology and Asian tech after the November de-rating of AI trades, plus the sector's own oversold position — TCS is still 22.6% below its 52-week high and Infosys 31.9%. Friday's give-back is the honest caveat: the same global recovery that lifted the sector also made it a funding source again. (NSE's ind_close_all files for 20 and 27 November for both index levels and the four daily moves; Upstox's weekly wrap and MarketCue's week-48 table both print +4.6% for the sector; the constituent percentages are from oquilia's Nifty 50 weekly table, built on NSE's bhavcopy.)"
    },
    {
      name: "Nifty Realty",
      changePct: 2.14,
      note: "958.95 against 938.90, up 20.05 points or 2.14%. Thursday did the work with a 3.27% jump to 972.85, the sector's best session of the week, after a flat Monday (+0.31%), a flat Wednesday (+0.02%) and a Friday give-back of 1.43%. Prestige Estates rose 6.95% for the week and Brigade Enterprises 6.83% after reporting Rs 1,600 crore of sales in the launch weekend of its Floris project at Brigade Autograph; both are in the Nifty Midcap 150, which is why the sector's gain showed up there and not in the benchmark. Realty is the one rate-sensitive sector that gained while banks fell, which is the tell that this week's move was stock-level bookings rather than a rate trade. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for the levels and daily percentages; Upstox's weekly wrap for the +2.1% sector call; Capital Market's week-in-review for the Brigade sales figure; oquilia's weekly tables for the two stock returns.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 2.07,
      note: "28,973.55 against 28,386.90, up 586.65 points or 2.07%. Wednesday was the big day at +2.38%, with Thursday +0.45% and Friday -0.40%. The gainers were the mid-caps: Laurus Labs +9.14% to Rs 2,504.40, Torrent Pharmaceuticals +7.35% to Rs 5,034.00, Glenmark +7.06% to Rs 2,834.90 at a 52-week closing high and Rubicon Research +8.76%. Pharma has now outperformed in three of the last four weeks, which is what a defensive rotation looks like when the benchmark is falling: the money leaving financials and metals has to land somewhere, and healthcare is the usual parking spot. (NSE's ind_close_all files for 20 and 27 November for both levels; Upstox's weekly wrap for the +2.1% call; oquilia's Nifty 500 weekly gainers table for the four stock returns.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 1.39,
      note: "49,212.45 against 48,535.70, up 676.75 points or 1.39% — and almost all of it was one session: Wednesday's 3.79% to 50,143.50, the biggest single-day sector gain of the week, followed by Thursday -0.94% and Friday -0.93%. Hindustan Unilever rose 3.15% for the week to Rs 2,117.20 and ITC 1.87% to Rs 304.70, both still well below their 52-week highs. The sector has become the market's balance wheel: it gained 1.39% in a week the Nifty lost 0.75%, and it did it without any earnings news. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for every level and daily percentage; Upstox's weekly wrap for the +1.4% sector call; oquilia's Nifty 50 weekly table for the two stock returns.)"
    },
    {
      name: "Nifty Energy",
      changePct: -1.04,
      note: "36,935.00 against 37,321.25, down 386.25 points or 1.04%. This is the sector that should have gained: Brent rose about 5% on the week to $95.44 and touched $98, which is a margin event for upstream producers. It fell instead, because Monday's 1.78% loss and Wednesday's flat close outweighed Thursday's 0.58% and Friday's 0.15%. The divergence is the point — crude rising on a supply-risk premium out of West Asia is a cost, not a demand signal, and the market priced the import bill rather than the producer. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for the levels and daily percentages; Upstox's weekly wrap and Reuters for Brent's 5% weekly gain to $95.44.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -1.85,
      note: "28,337.15 against 28,871.20, down 534.05 points or 1.85%. The heaviest index in the Nifty and the reason the benchmark fell: Monday -2.49%, Wednesday +2.17%, Thursday -0.16% and Friday -1.33% to 28,337.15. Reuters put the broad financials loss at 1.9% for the week and attributed it to profit-booking after an 18% surge in the four weeks to 20 November. Bajaj Finance -3.74%, Axis Bank -4.56%, Shriram Finance -4.99% and SBI -3.54% were the drags, with the private insurers mixed. (NSE's ind_close_all files for 20 and 27 November for both levels; Reuters' weekly wrap for the 1.9% financials figure and the 18% four-week rally; oquilia's Nifty 50 weekly losers table for the four stock returns.)"
    },
    {
      name: "Nifty Auto",
      changePct: -2.04,
      note: "28,199.90 against 28,787.65, down 587.75 points or 2.04%. The pattern was Monday -1.03%, Wednesday +1.16%, Thursday -0.69% and Friday -1.48%, and the Friday fall was the worst of the four. Bajaj Auto lost 2.60% for the week to Rs 10,485.00 and was named among the Nifty's biggest losers on Friday by Business Standard and The Hindu BusinessLine; Ashok Leyland -7.30% and Tata Motors Passenger Vehicles -3.13% were the mid-cap casualties. Auto is the sector with the most to lose from a weaker rupee and costlier crude, and it lost on the two days the rupee and Brent were the story. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for the levels and daily percentages; Business Standard and The Hindu BusinessLine for the Friday losers; oquilia's weekly tables for the stock returns.)"
    },
    {
      name: "Nifty Bank",
      changePct: -2.47,
      note: "63,040.90 against 64,635.20, down 1,594.30 points or 2.47% — the week's second-worst big sector, and the arithmetic behind the Nifty's fall. Almost half of it came on Monday alone, when the index dropped 3.17% to 62,585.35 from a 64,635.20 close; Wednesday recovered 1.79% to 63,703.25, and Thursday and Friday took 0.26% and 0.78% back off. Friday's fall of 494.40 points took it to 63,040.90, with Shriram Finance -3.99% and Axis Bank -1.98% the visible drags. The group had risen 18% in the four weeks to 20 November, so this is a valuation week, not a credit week. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for every level and daily percentage; ETBFSI's weekly BFSI update for the 2.47% weekly fall; BusinessLine for the 63,040.90 Friday close and the 494.40-point fall.)"
    },
    {
      name: "Nifty Metal",
      changePct: -3.2,
      note: "11,878.00 against 12,271.10, down 393.10 points or 3.20%, and the losses were front-loaded: Monday -3.68% to 11,819.25, Wednesday -2.04%, then Thursday +1.17% and Friday +1.40% as the sector bounced off the low. Reuters called metals among the biggest percentage losers for a second straight week, on weaker commodity prices and worries about slowing data-centre investment. Tata Steel fell 7.90% to Rs 163.94 and Lloyds Metals 9.69% to Rs 1,556.80, with the Tata Steel move tied to the APL Apollo transaction rather than to the metal price. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for every level and daily percentage; Reuters and Upstox's weekly wrap for the -3.2% sector call; oquilia's weekly tables for the two stock returns.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -3.94,
      note: "9,491.80 against 9,881.05, down 389.25 points or 3.94% — the worst of the large sectors after media, and the sharpest one-day move of the week was here: Monday's 3.25% fall to 9,559.65. It then went nowhere: Wednesday +0.37%, Thursday -0.68%, Friday -0.40%. State Bank of India lost 3.54% for the week to Rs 1,123.90, and the pattern is the mirror of early November, when the PSU banks were the market's leadership. Zee Business names PSU banks as the week's principal drag. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for every level and daily percentage; Upstox's weekly wrap for the -3.9% sector call; oquilia's Nifty 50 weekly losers table for the SBI return.)"
    },
    {
      name: "Nifty Media",
      changePct: -4.62,
      note: "1,674.55 against 1,755.75, down 81.20 points or 4.62% — the week's worst sector, and the loss was made in a single session: Wednesday fell 4.44% to 1,671.50 while the Nifty rose 1.85%. Thursday -0.34% and Friday +0.53% followed. Sun TV Network, which had been the sector's defensive leader through November, lost 7.70% for the week to Rs 640.75, and Zee Business prints the sector at -4.6% with the 81.20-point fall. A 4.6% weekly fall in a defensive sector, on a week when defensives like FMCG and pharma rose, says the selling was stock-specific rather than a sector call. (NSE's ind_close_all files for 20, 23, 25, 26 and 27 November for every level and daily percentage; Upstox's weekly wrap, MarketCue's week-48 table and Zee Business' weekly table for the -4.6% call; oquilia's weekly losers table for Sun TV's -7.70%.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "week",
    source: "NIFTY 500 price returns for the four sessions of the week ended Friday 27 November 2026, measured from the 20 November 2026 close to the 27 November 2026 close, taken from oquilia.com's Nifty 500 weekly gainers and losers tables, which are built from NSE's daily bhavcopy, its corporate-action file and the Nifty 500 member list, and chained across the four sessions (23, 25, 26 and 27 November — 24 November was the Guru Nanak Jayanti holiday). The universe is the full 500 — Nifty 50, Nifty Next 50, Nifty Midcap 150 and Nifty Smallcap 250 together — so a name outside the headline sub-indices still ranks; six of the ten names below are outside the Nifty 50. Cross-reads: the Nifty 50 names agree with Zee Business' weekly gainers-and-losers list (TCS, HCLTech, Infosys, BSE, Tech Mahindra and HUL up 3.2-8.3%; Tata Steel, Shriram Finance, Axis Bank, Bharti Airtel, Bajaj Finance and SBI down 3.5-7.9%), with Business Standard's and BusinessLine's Friday reports, and with Capital Market's week-in-review for APL Apollo and Tata Steel. Three basis notes, stated because they matter. First, cap tags follow NSE's size buckets by market capitalisation (Nifty 50 = Largecap, the next 150 = Midcap, the rest of the 500 = Smallcap); where a name's index membership was not re-checked against the constituent list this week the tag is an approximation from market capitalisation and is not a claim of index membership. Second, the percentages are price returns adjusted for splits and bonuses and exclude dividends, which is the same basis the index cards use; Capital Market prints APL Apollo at -29.08% against NSE's own -28.85%, a difference in the reference close rather than in the direction. Third, the week had four sessions, so a 17.58% weekly gain is a four-session move, not five.",
    gainers: [
      {
        name: "Jupiter Wagons",
        changePct: 17.58,
        cap: "Smallcap",
        note: "+17.58% to Rs 224.84, the best stock in the Nifty 500 for the week, on a joint venture: Jupiter Wagons will hold 80% of a company with South Korea's Woojin Industrial Systems to manufacture metro coaches and propulsion systems in India, with Woojin holding the remaining 20%. The move takes it to 27.3% above its level a month ago but still 35.3% below its 52-week high, so this is a recovery inside a de-rated stock rather than a new high. Capital Market prints the stock's weekly gain at 17.38% against NSE's 17.58%, the difference being the reference close used. (oquilia's Nifty 500 weekly gainers table for the close and the percentage, built on NSE's bhavcopy; Capital Market's week-in-review for the JV terms and the 17.38% figure.)"
      },
      {
        name: "PB Fintech",
        changePct: 16.01,
        cap: "Midcap",
        note: "+16.01% to Rs 1,186.50, the second-best in the 500, and the largest weekly gain among the financials in a week when Nifty Financial Services fell 1.85%. Moneycontrol lists it among the week's top gainers alongside MCX, Laurus Labs, Glenmark, Prestige Estates and Dabur. Even after the move it is 39.4% below its 52-week high, which is the useful number: a 16% week inside a 39% drawdown is a bounce, not a trend. No company filing was found in the sources checked. (oquilia's Nifty 500 weekly gainers table for the close and the percentage; Moneycontrol's weekly gainers list for the name; the 52-week-high distance is oquilia's, from closing prices.)"
      },
      {
        name: "BEML",
        changePct: 14.31,
        cap: "Smallcap",
        note: "+14.31% to Rs 2,346.10, and it closed the week at its 52-week high — the only one of the five that did. Upstox attributes the move to the defence rally after Omnitech Engineering won an order from BrahMos Aerospace to assemble and sub-assemble metallic airframe components and canister subsystems, and notes a Bloomberg report this month that BEML aims to build tunnel-boring machines for India's infrastructure programme. Nifty India Defence rose 3.3% for the week, so BEML did about 11 percentage points better than its own theme. (oquilia's Nifty 500 weekly gainers table for the close and the percentage; Upstox's weekly wrap for the order and the tunnel-boring report; Upstox and MarketCue for the defence index's 3.3% weekly gain.)"
      },
      {
        name: "Action Construction Equipment",
        changePct: 13.27,
        cap: "Smallcap",
        note: "+13.27% to Rs 1,325.70, also at a 52-week closing high, and 27.9% above its level a month ago — the strongest one-month run of any name in this list. It is a capital-goods crane and construction-equipment maker, and the sector's index was mixed rather than strong this week, so the move is company-specific: no exchange filing was found in the sources checked, and the honest read is order-flow expectation in the infrastructure and defence-adjacent capital-goods complex rather than a disclosed event. (oquilia's Nifty 500 weekly gainers table for the close, the percentage and the one-month return.)"
      },
      {
        name: "Jammu & Kashmir Bank",
        changePct: 11.13,
        cap: "Smallcap",
        note: "+11.13% to Rs 166.39, the week's fifth-best in the 500, and a genuine divergence: Nifty PSU Bank fell 3.94% over the same four sessions and Nifty Bank 2.47%, so this bank rose about 15 percentage points against its own sector. It is also 34.3% above its level a month ago, which makes it the strongest one-month performer here. No company filing was found in the sources checked, and a move of this size against the sector is usually a shareholder or an ownership story rather than a deposit story. (oquilia's Nifty 500 weekly gainers table for the close, the percentage and the one-month return; NSE's ind_close_all files for the two sector percentages.)"
      }
    ],
    losers: [
      {
        name: "APL Apollo Tubes",
        changePct: -28.85,
        cap: "Midcap",
        note: "-28.85% to Rs 1,509.50, the worst stock in the Nifty 500 by a distance, and this one has a disclosed cause rather than a tape. Tata Steel will acquire APL Apollo's downstream tubes and colour-coated steel businesses, including Tata Steel Colors, for Rs 28,000 crore; separately Tata Steel will buy a 26.38% stake in APL Apollo for Rs 15,510.61 crore and make an open offer of up to Rs 16,755.66 crore — a package of up to Rs 60,266.27 crore that makes Tata Steel the promoter, subject to approvals. The combined downstream capacity goes from 5 MTPA to 7.5 MTPA with a 15.5 MTPA target by 2035 and an EBITDA ambition of Rs 10,000 crore. The stock is 33.8% below its 52-week high and 31.8% lower over the month. Capital Market prints -29.08% on its reference close. (Capital Market's week-in-review for the transaction terms and the 29.08% figure; oquilia's Nifty 500 weekly losers table for the NSE-based -28.85% and the Rs 1,509.50 close.)"
      },
      {
        name: "Adani Energy Solutions",
        changePct: -10.38,
        cap: "Largecap",
        note: "-10.38% to Rs 1,337.00, the second-worst in the 500, and the shape is a one-day event rather than a drift: it is still 1.9% higher over the month, so the fall gave back a month's gain in a week. The sector context is against a pure read-across — Nifty Energy fell only 1.04% and Adani Green Energy 7.48%, so the two Adani utilities were sold harder than power as a group. No company filing was found in the sources checked. (oquilia's Nifty 500 weekly losers table for the close, the percentage and the one-month return; NSE's ind_close_all files for the energy sector and for Adani Green's separate weekly move.)"
      },
      {
        name: "Lloyds Metals And Energy",
        changePct: -9.69,
        cap: "Midcap",
        note: "-9.69% to Rs 1,556.80, and the interesting part is the timing: it fell with the metal complex on Monday and Wednesday and then rose 0.95% on Friday, when Nifty Metal gained 1.40%. It is 12.2% lower over the month and 25.9% below its 52-week high, on a market capitalisation of about Rs 87,600 crore. Reuters put the metal sector's weekly fall at 3.2% on weaker commodity prices and worries about slowing data-centre investment, and a sponge-iron and power name losing three times the sector is a high-beta expression of the same trade. (oquilia's Nifty 500 weekly losers table for the close, the percentage and the one-month return; tapetide's Nifty 500 heatmap for the market capitalisation and the Friday move; Reuters for the metal sector's weekly loss.)"
      },
      {
        name: "Hyundai Motor India",
        changePct: -9.44,
        cap: "Largecap",
        note: "-9.44% to Rs 2,006.00, the worst automobile name in the 500 in a week when Nifty Auto fell 2.04%, so it lost about 7.4 percentage points more than its sector. It is still 7.8% higher over the month, which makes this a give-back of November's rally rather than a re-rating, and it sits 16.3% below its 52-week high. Auto was sold on the two days the rupee and crude were the story — Friday's 1.48% sector fall came with Brent near $97 and the rupee at about 92.98 — and an import-heavy, rate-sensitive manufacturer is the natural place for that to land. No company filing was found in the sources checked. (oquilia's Nifty 500 weekly losers table for the close, the percentage and the one-month return; NSE's ind_close_all files for the auto sector's daily and weekly moves; BusinessLine and Reuters for the crude and rupee context.)"
      },
      {
        name: "HFCL",
        changePct: -8.26,
        cap: "Smallcap",
        note: "-8.26% to Rs 172.48, and this is the sharpest trend in the list: 31.0% lower over the month and 36.6% below its 52-week high, on a market capitalisation of about Rs 27,300 crore. It is the optical-fibre and telecom-equipment name that led the small-cap tape in October, and it has now given all of that back. There was no company filing in the sources checked; the read is a momentum stock unwinding as the small-cap index's leadership rotated to defence and capital goods. (oquilia's Nifty 500 weekly losers table for the close, the percentage and the one-month return; oicharts' Nifty Smallcap 250 constituent table for the Rs 172-179 range and the market capitalisation.)"
      }
    ]
  },

  watch: [
    {
      title: "The RBI meets next week and a Reuters poll has a 25 basis-point hike in it — that is the week's single biggest risk",
      detail: "Reuters reported on Friday that investors await the Reserve Bank of India's policy decision next week, where a poll of economists expects a 25 basis-point hike. Capital Market's week-in-review frames the same expectation through the global data: US third-quarter GDP was revised up to 4.3% annualised from 3.4%, October PCE inflation rose to 3.8% from 3.6% and core PCE to 3.3% from 3.1%, and it calls a 25 basis-point Fed hike in December a very real possibility. India's own October CPI print at 6.09% is what started this repricing in mid-November. Watch three things: the Bank Nifty, which fell 2.47% this week and is the most rate-sensitive large index; the ten-year G-sec; and whether the rupee at about 92.98 forces a more hawkish tone than the market expects. (Reuters' weekly wrap for the poll; Capital Market's 16:55 IST week-in-review for the US data and the Fed path.)"
    },
    {
      title: "Crude at $95.44 and the rupee at 92.98 are now the two variables that decide the index, not earnings",
      detail: "Brent rose about 5% on the week to $95.44, having touched $98, on attacks on Saudi energy infrastructure and on tankers near the Strait of Hormuz; The Hindu BusinessLine puts the weekly gain at about 5% to around $97 with intraday prints of $97-98, and Upstox prints the Friday close at $95.44. The rupee weakened about 0.5% to near 92.98. For India the transmission is direct: a higher import bill widens the current-account deficit, feeds the CPI that the RBI is already fighting, and marks down every importer's margin. Watch the oil marketing companies and paints on Monday, and the rupee's open — a print below 93 would put the December policy in play again. (Upstox's weekly wrap and The Hindu BusinessLine for Brent and the rupee; Reuters for the Strait of Hormuz and Saudi infrastructure attacks.)"
    },
    {
      title: "IT rose 4.58% in a week and then fell 1.88% on Friday — the bounce is unproven until it survives a second week",
      detail: "The sector's week was Monday +1.69%, Wednesday +1.12%, Thursday +3.66% and Friday -1.88%, which is a four-day round trip that ended with the index up 4.58% but with the last session in the red. TCS gained 8.26% and HCLTech 5.93%, and both are still 22.6% and 17.7% below their 52-week highs. The reason to be careful is the driver: the gain came from a recovery in global technology and Asian tech, not from an Indian order-book or currency event, and the same global recovery made Indian IT a funding source again on Friday. Watch whether the sector holds Wednesday's and Thursday's gains on Monday and Tuesday, and whether the rupee — the sector's other variable — stabilises. (NSE's ind_close_all files for the four daily sector moves; oquilia's Nifty 50 weekly table for the stock returns and the 52-week-high distances.)"
    },
    {
      title: "Foreign buying is still running at a record pace for November, and it is now the only bid under large-caps",
      detail: "NSDL's provisional data, cited by Upstox, shows foreign institutional investors at a net Rs 1,53,705 crore of Indian equity purchases for November as of Friday's close; Reuters puts the same flow at $15.48 billion and calls it a record month. That flow is what carried the benchmarks to within striking distance of their all-time highs before this week's 0.75% fall. The risk is that it is price-elastic: four weeks of gains brought the Nifty within about 1% of erasing its 2025-26 losses, and this week's profit-booking in financials is what a marginal buyer taking some off the table looks like. Watch the daily FII print and whether the Nifty holds 25,350, Monday's low close and the level the week's two bad sessions both tested. (Upstox's weekly wrap for the NSDL provisional figure; Reuters for the $15.48 billion and the record-month description; NSE's ind_close_all files for the 25,349.65 Monday close.)"
    }
  ],

  reads: [
    {
      title: "Market weekly wrap: NIFTY50, SENSEX end 4-week rally; Tata Steel lags, TCS leads gains",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/market-weekly-wrap-nifty-50-sensex-end-4-week-rally-tata-steel-lags-tcs-leads-gains/article-204119/"
    },
    {
      title: "Markets end lower amid volatility and persistent inflation concerns",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/the-week-that-was-news/markets-end-lower-amid-volatility-and-persistent-inflation-concerns/1752411"
    },
    {
      title: "Dalal Street weekly wrap: Sensex sheds 580 points; defence stocks outperform amid banking, IT sell-off",
      source: "The Week",
      url: "https://www.theweek.in/news/biz-tech/2026/11/27/dalal-street-weekly-wrap-sensex-sheds-580-points-defence-stocks-outperform-amid-banking-it-sell-off.html"
    },
    {
      title: "Sensex sheds 989 pts as crude, rupee end 4-week Nifty rally",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-sheds-989-points-as-crude-rupee-end-four-week-nifty-rally/article71750532.ece"
    },
    {
      title: "Dalal Street Weekly Wrap: Nifty50 snaps 4-week winning streak as PSU banks slide; over to RBI",
      source: "Zee Business",
      url: "https://www.zeebiz.com/market-news/news-nifty50-sensex-niftybank-nov-23-25-26-27-2026-trading-week-how-to-trade-next-week-avinash-gorakshakar-stock-picks-405827"
    }
  ],

  ratio: {
    name: "Debtor Days",
    category: "Working capital / receivables efficiency",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 318 = PDF p. 288). The comparison year is FY25, the prior-year column of the same statements, read on the same date one year earlier.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Debtor Days = trade receivables at the year-end ÷ revenue from operations for the year × 365. The ratio answers one question: if the company stopped selling today, how long would it take to collect what its customers already owe it? The numerator is a stock — the balance on the last day of the year — and the denominator is a flow, so the 365 turns the flow into an average day's billing and the answer into days. It is the mirror of the current ratio read from the other side: current assets say how much is owed, debtor days say how long it takes to arrive.",
    formulaNote: "This is the first receivables-efficiency ratio in this series, and it is the one that matters most for a services business with almost no inventory and no borrowings. Infosys' balance sheet is essentially receivables plus cash; 35,234 of the 1,03,489 of current assets is money clients owe. A two-day stretch looks trivial in the ratio and is not: two days of FY26 revenue is about Rs 980 crore of cash that arrives later. The convention to hold on to is that this is a closing-balance ratio, not an average-balance one — using the average of the opening and closing receivables would give 71 days instead of 72, and the report's own disclosure of 72 days is on the closing balance.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the denominator",
        value: "Rs 1,78,650 crore",
        page: "p. 318"
      },
      {
        label: "Trade receivables at 31 March 2026 — the numerator",
        value: "Rs 35,234 crore",
        page: "p. 316–317"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year denominator",
        value: "Rs 1,62,990 crore",
        page: "p. 318"
      },
      {
        label: "Trade receivables at 31 March 2025 — the prior-year numerator",
        value: "Rs 31,158 crore",
        page: "p. 316–317"
      },
      {
        label: "Gross trade receivables before allowance, 31 March 2026",
        value: "Rs 35,895 crore",
        page: "p. 340"
      },
      {
        label: "Allowance for expected credit loss, 31 March 2026",
        value: "Rs 661 crore",
        page: "p. 340"
      },
      {
        label: "Cash and cash equivalents, 31 March 2026 — for the liquidity cross-read",
        value: "Rs 22,201 crore",
        page: "p. 316–317"
      },
      {
        label: "Total assets, 31 March 2026 — to size the receivable",
        value: "Rs 1,55,967 crore",
        page: "p. 316–317"
      }
    ],
    working: "Step 1 — Take the numerator off the Consolidated Balance Sheet: trade receivables at 31 March 2026 are Rs 35,234 crore (printed p. 316-317, PDF p. 286-287), net of an allowance for expected credit loss of Rs 661 crore on gross receivables of Rs 35,895 crore (note 2.8, printed p. 340, PDF p. 310). Step 2 — Take the denominator off the Consolidated Statement of Profit and Loss: revenue from operations for FY26 is Rs 1,78,650 crore (printed p. 318, PDF p. 288). Step 3 — Divide and annualise: 35,234 ÷ 1,78,650 = 0.1972 of a year's revenue sitting in receivables, and 0.1972 × 365 = 71.99, so 72 days. Step 4 — Repeat for FY25 on the same pages: 31,158 ÷ 1,62,990 = 0.1912, × 365 = 69.77, so 70 days. Step 5 — Check the direction against the two growth rates: receivables grew 13.1% (35,234 against 31,158) while revenue grew 9.6% (1,78,650 against 1,62,990), so the collection period stretched two days.",
    result: "72 days — Infosys collected from its clients in about 72 days in FY26, against 70 days in FY25. Put in rupees, the average day's billing was Rs 489 crore (1,78,650 ÷ 365), so two extra days of collection is roughly Rs 980 crore of cash arriving later in the year. The stretch is small and it is explained by growth rather than by credit quality: revenue rose 9.6% and receivables rose 13.1%, which is what happens when the fourth quarter is the strongest of the year — Q4 FY26 revenue of Rs 46,402 crore was 2.0% above Q3's Rs 45,479 crore, and a bigger closing quarter leaves a bigger closing receivable. The allowance for expected credit loss is Rs 661 crore, or 1.84% of the Rs 35,895 crore gross, which is the number to watch if the stretch ever becomes a credit story rather than a growth one.",
    meaning: "Read alone, 72 days says Infosys is paid roughly every ten weeks, which for a company billing global enterprises monthly is neither fast nor slow — it is the shape of the contract. Read against the sector it is the competitive position: a services firm that collects in 72 days is funding about a fifth of its year for its clients, and every day it takes off that number is cash released without a single new order. Read against the balance sheet it is the reason the company can carry no borrowings and still hold Rs 22,201 crore of cash: the receivables are the working capital, and they are of high quality — 28,651 of the 35,895 gross is not yet due and only 88 is more than three years old. The ratio's warning light is not a high number on its own but a number that rises while revenue does not, which is the signature of a client stretching payment terms or a disputed bill.",
    crossCheck: "Three checks and one convention gap. First, the internal arithmetic is exact: gross receivables of Rs 35,895 crore less the Rs 661 crore allowance is Rs 35,234 crore, which is the balance-sheet line, and 35,234 ÷ 1,78,650 × 365 reproduces 72 days to the decimal. Second, the two inputs reconcile to Infosys' own quarterly and statutory filings: the Q4 FY26 consolidated statement under IFRS carries the same Rs 35,234 crore of trade receivables and Rs 1,03,489 crore of current assets, and the audited results filed with the SEC carry the same balance sheet in full. Third, the revenue line reconciles to Screener.in, whose consolidated quarterly table for Infosys sums to Rs 1,78,650 crore for FY26 (42,279 + 44,490 + 45,479 + 46,402), exactly the annual report's revenue from operations; Screener's key-ratios block for the same page prints ROCE of 40.0% and working capital days of 32.7, down from 42.0, but that measure nets trade payables against receivables and is not comparable with debtor days. The gap is the convention: on 360 days the ratio prints 71 days rather than 72, and on gross receivables rather than net it prints 73 days (35,895 ÷ 1,78,650 × 365 = 73.3). This page uses net receivables and 365 days, because that is the balance-sheet line an investor can tie to and the convention that matches the report's own 72-day disclosure.",
    source: "Infosys Ltd, Integrated Annual Report 2025-26, Consolidated Financial Statements under Ind AS for the year ended 31 March 2026: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore in FY26 and Rs 1,62,990 crore in FY25; Consolidated Balance Sheet, printed p. 316-317 (PDF p. 286-287), for trade receivables of Rs 35,234 crore at 31 March 2026 and Rs 31,158 crore at 31 March 2025, cash and cash equivalents of Rs 22,201 crore, total current assets of Rs 1,03,489 crore and total assets of Rs 1,55,967 crore at 31 March 2026; note 2.8 Trade receivables, printed p. 340 (PDF p. 310), for gross trade receivables of Rs 35,895 crore, the allowance for expected credit loss of Rs 661 crore and the ageing (Rs 28,651 crore not due, Rs 6,989 crore less than six months past due, Rs 133 crore six months to a year, Rs 18 crore one to two years, Rs 16 crore two to three years and Rs 88 crore more than three years). All page numbers are the report's printed numbers, which run 30 ahead of the PDF."
  }
};
