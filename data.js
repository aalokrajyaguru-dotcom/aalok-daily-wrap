const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Tuesday, 22 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels are as of the 22 December 2026 close (3:30 PM IST), the second session of the week. Every week change on this page is measured from the Friday 18 December 2026 close, the last close of the previous week, so the five spark values are the closes of 16, 17, 18, 21 and 22 December 2026. Stock moves in the movers block are the same one-session, close-to-close move, adjusted for splits and bonuses and excluding dividends",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25465.2,
      dayChange: -97.35,
      dayChangePct: -0.38,
      weekChangePct: -1.02, // measured from the 18 December close of 25,728.55 — two sessions, Monday and Tuesday
      spark: [25666.7, 25660.25, 25728.55, 25562.55, 25465.2], // the five most recent closes: 16, 17, 18, 21 and 22 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,465.20, down 97.35 points or 0.38% from Monday's 25,562.55 — but the number that matters is the 314 points it fell before that. The index opened at 25,570.90, made a high of 25,609.55 early, then broke all the way to 25,247.85 — 314.70 points, or 1.23%, below Monday's close — before buying in the last ninety minutes pulled it 217 points back off the low. That recovery is the day: a 0.38% fall at the close against a 1.23% fall at the low, and the difference between those two numbers is what a weekly options expiry does to a nervous tape. 15 of the 50 stocks rose, led by Titan +1.22%, JSW Steel +1.13%, TCS +0.77%, Power Grid +0.66% and UltraTech Cement +0.46%; 35 fell, led by Asian Paints -2.55%, SBI Life -2.42%, Shriram Finance -1.92%, Tata Consumer -1.80% and Bajaj Finance -1.59%. India VIX fell 2.03% to 13.34 on a down day, which is the options market saying this was an expiry-day squeeze rather than the start of a risk event. (NSE's own index watch page for the level, the previous close, the open, the high and the low; moneycontrol, Capital Market, The Hindu BusinessLine, Business Today, India Today and dsij.in all print 25,465.20 and -0.38%; the VIX print is the one contested figure — flashfinance, FinMinutes and PSI all show 13.34 at -2.03%, while researchandinvest and jivanimarkets show 13.38 at -1.76%, and this page uses the figure three sources agree on.)"
    },
    {
      name: "Nifty Next 50",
      close: 71826.1,
      dayChange: -458.3,
      dayChangePct: -0.63,
      weekChangePct: -1.67, // measured from the 18 December close of 73,045.45 — two sessions
      spark: [72738.85, 72793.85, 73045.45, 72284.4, 71826.1], // the five most recent closes: 16, 17, 18, 21 and 22 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "71,826.10, down 458.30 points or 0.63% from 72,284.40 — and, unusually, it fell more than the benchmark but less than the mid-caps, which puts it back in the middle of the size ladder after Monday, when it fell nearly twice as much as the Nifty. It opened at 72,159.40, made a high of 72,223.15 in the first minutes, and then sank to 70,998.05 — a 1,225-point intraday range, the widest of the five cards relative to its level — before closing 828 points off that low. The composition explains the number: the next fifty is heavy in financials and industrials, financial services fell 0.69% as a sector, and the pharma names that led the day are mostly large caps that sit in the Nifty 50 rather than here. It is now 1.67% below Friday's close, so the two sessions have taken back more than the whole of last week's 1.05% gain. (NSE's end-of-day file and researchandinvest for the level, the 72,284.40 previous close, the open, the high and the low; groww and livemint print the same -458.30 and -0.63%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22422.35,
      dayChange: -140.95,
      dayChangePct: -0.62,
      weekChangePct: -1.91, // measured from the 18 December close of 22,859.25 — two sessions
      spark: [22660.15, 22724.0, 22859.25, 22563.3, 22422.35], // the five most recent closes: 16, 17, 18, 21 and 22 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,422.35, down 140.95 points or 0.62% from 22,563.30 — the second-best of the five cards on the day, and a reversal of Monday, when it was the worst. The shape was the benchmark's, only deeper: a high of 22,562.30 within minutes of the open, a low of 22,176.40, then a 246-point recovery into the close. Breadth inside the index was 32 advances to 117 declines, so this was a broad retreat and not a handful of heavyweights dragging the average. It is 1.91% below Friday's close, which means the two sessions have handed back rather more than last week's 0.30% gain — the mid-cap trade has now underperformed the benchmark on both days of this week. (NSE's index watch page and researchandinvest for the level, the 22,563.30 previous close, the open, the high and the low; NSE's own end-of-day print shows -140.96 and jivanimarkets shows -139.89, which are the same move rounded at different stages; the 32-117 breadth is from The Economic Times' all-indices page.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 17815.45,
      dayChange: -186.35,
      dayChangePct: -1.04,
      weekChangePct: -1.92, // measured from the 18 December close of 18,164.15 — two sessions
      spark: [17937.05, 18045.75, 18164.15, 18001.8, 17815.45], // the five most recent closes: 16, 17, 18, 21 and 22 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "17,815.45, down 186.35 points or 1.04% from 18,001.80 — the worst of the five cards for the second session running, and the index that has now given back 1.92% since Friday. It opened at 17,993.60, made a high of 17,996.30 almost immediately, fell to 17,660.70 and closed 155 points off the low. Breadth inside it was 65 advances to 183 declines. The useful comparison is with the benchmark: the Nifty fell 0.38% and this fell 1.04%, so the small end of the market fell nearly three times as much — which is what happens when the reason to sell is a macro input like crude oil and the currency rather than a company result, because smaller companies have less pricing power to pass a cost rise on. (NSE's index watch page and researchandinvest for the level, the previous close, the open, the high and the low; tietiy and flashfinance print the same 17,815.45 and -1.04%; the 65-183 breadth is from The Economic Times' all-indices page.)"
    },
    {
      name: "BSE SME Index",
      close: 113033.57,
      dayChange: -1303.02,
      dayChangePct: -1.14,
      weekChangePct: -1.6, // measured from the 18 December close of 1,14,875.11 — two sessions
      spark: [113013.95, 113366.51, 114875.11, 114336.59, 113033.57], // the five most recent closes: 16, 17, 18, 21 and 22 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,13,033.57, down 1,303.02 points or 1.14% from 1,14,336.59 — the worst fall of the five cards, and a sharp change of character from Monday, when it was the best of them and lost only 0.47%. It opened at 1,14,366, made a high of 1,14,619.91 in the first minutes, then fell to 1,12,499.76 before closing 534 points off the low. Breadth inside it was 76 advances to 108 declines. The index is 1.60% below Friday's close and 8.4% below its 52-week high of 1,23,353.65, and it is 53.0% above its 52-week low of 73,866.86. (The Economic Times' index page, Goodreturns' BSE sector watch and ET's IPO hub all print 1,13,033.57; ET rounds the change to -1.13% and Goodreturns to -1.14%, and this page uses -1.14% because that is what -1,303.02 on 1,14,336.59 comes to; livemint and upstox carry intraday prints of 1,13,085.79 and 1,12,638.19 and are not used; the 76-108 breadth is ET's.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "The Nifty fell 97 points to 25,465 and the Sensex 446 to 82,831.56 as media slid 2.40% and financials stayed weak — pharma rose 0.75%, and both benchmarks clawed back about 200 points from their lows",
    summary: "A crash and a recovery, in that order, on a weekly options expiry. The Nifty opened at 25,570.90, fell 314.70 points to 25,247.85, and closed at 25,465.20, down 97.35 points or 0.38%; the Sensex fell as much as 1,125.11 points to 82,152.71 and closed at 82,831.56, down 446.26 points or 0.54%. Two sessions into the week, the Sensex is down 0.98% and the Nifty 1.02% from Friday's close. The stated causes are all outside India: Brent crude held above $90 a barrel for a third session on Middle East supply worry, the US 10-year Treasury yield sat above 5%, and the rupee weakened to 92.79 to the dollar, which is a 0.53% fall in a single session and the number that makes foreign money leave. It has been leaving: FIIs sold Rs 9,429.67 crore of Indian equities on Monday, exchange data shows, and the selling on Tuesday was a second day of the same trade. The sector table is the day in one glance — pharma was the only large sector to rise, up 0.75%, with healthcare +0.62%, consumer durables +0.30% and IT +0.09%; media was the worst at -2.40% with FMCG, auto, energy, private bank, infrastructure and realty each down about half a percent, financial services 0.69% and cement 0.71%. Public sector banks were the surprise: after Monday's 4.30% collapse they ended flat, up 0.01%, which is the technical bounce that usually follows a one-day de-rating of that size. The broader market did worse than the benchmark throughout — the Nifty 500 fell 0.53%, the Midcap 150 0.62%, the Smallcap 250 1.04% and the BSE SME index 1.14% — and breadth on the NSE was 1,032 advances to 2,632 declines, with 373 stocks hitting 52-week lows, against 69 that touched 52-week highs on Monday. The one figure that runs against the mood is India VIX, which fell 2.03% to 13.34 on a day the Nifty lost 0.38%: options premiums collapsing into the weekly expiry is not what a market pricing a risk event looks like, and it is the best argument that Tuesday was a squeeze on a nervous tape rather than the first day of something larger.",
    stats: ["Nifty -0.38%", "Sensex -0.54%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-16",
      label: "Wed 16 Dec",
      niftyClose: 25666.7,
      niftyChangePct: -0.9,
      sensexChangePct: -1.09,
      note: "The week's decisive session, and the fall came from outside India and landed on the two sectors most tied to the US. The Nifty opened at 25,791.15, made its high of 25,880.40 in the first hour, and then fell steadily to 25,620.05 before closing at 25,666.70, down 233.90 points or 0.90% — the biggest one-day fall since November. The Sensex lost 922.59 points or 1.09% to 83,537.32. Nifty IT fell 2.77% to 32,258.30, its worst day in six weeks, with TCS -2.77% and Infosys -2.51%; Nifty PSU Bank fell 3.75% on the Supreme Court pension-arrears order; and the rupee closed at 92.09. Breadth turned: 1,204 advances against 1,821 declines. The one thing that held was pharma, up 1.37%, and FMCG, up 0.28%. (NSE's end-of-day file, moneycontrol, ET Markets and The Hindu for the levels, the sector moves and the breadth.)"
    },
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
    }
  ],
  sectors: [
    {
      name: "Nifty Pharma",
      changePct: 0.75,
      note: "31,460.85, up 0.75% from 31,227.50 — the best sector of the day and the only large one to gain, which is the exact reversal of Monday, when it fell 1.47% on the US FDA's complete response letter for Dr Reddy's Abatacept biosimilar. The buying was concentrated in the two names that carry the index: Laurus Labs rose 6.30% and Divi's Laboratories 2.57%, and breadth inside the sector was 51 advances to 70 declines — so the index rose while more stocks fell, which is what a two-stock rally looks like. It is the defensive rotation of a risk-off day: when the reason to sell is crude, the dollar and bond yields, money goes to the sector whose earnings have the least to do with all three. (NSE's index watch page for the 31,460.85 level, the previous close of 31,227.50 and the +0.75%; moneycontrol, dsij.in, FinMinutes and PSI all print +0.75%; flashfinance's sector table for the 51-70 breadth and the Laurus and Divi's moves.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 0.62,
      note: "19,150.10, up 0.62% from 19,031.80 — the second-best sector, and it moved with pharma rather than against it, which has not always been true this year: on Monday the two fell together on a single company's regulatory news, and on Tuesday they rose together on nothing in particular. That symmetry is the tell that this is sector allocation rather than stock picking. FinMinutes puts the wider Midsmall Healthcare index up 0.93%, so the smaller end of the sector did better than the large caps. (NSE's index watch page for the level and the +0.62%; moneycontrol, FinMinutes and PSI print the same; FinMinutes for the Midsmall Healthcare +0.93%.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: 0.3,
      note: "37,819.50, up 0.30% from 37,706.95 — a small gain, but the interesting part is who produced it: Titan Company rose 1.22% to Rs 4,800 and was the Nifty 50's biggest gainer, on a day when the sector's other big name, Asian Paints, fell 2.55% and was the Nifty 50's biggest loser. Two stocks, opposite directions, same index. The sector netted out positive because Titan is the larger weight. (NSE's index watch page for the level and the +0.30%; flashfinance and FinMinutes for the same; upstox, strota and phoenixscreener for the Titan +1.22% at Rs 4,800 and Asian Paints -2.55%.)"
    },
    {
      name: "Nifty IT",
      changePct: 0.09,
      note: "32,772.10, up 0.09% from 32,741.80 — its third consecutive session in the green, and a genuinely surprising one, because IT is the sector most exposed to a US 10-year yield above 5% and a rupee at 92.79. TCS rose 0.77% to Rs 2,533 and was the second-largest positive contributor to the Nifty 50; L&T Technology Services rose 4.67% and Cyient 2.54%, while HCL Technologies fell 1.04%. Breadth inside was 8 up to 21 down, so the index's gain came from three stocks and the sector as a whole was weaker than the headline. (NSE's index watch page for the level and the +0.09%; ndtvprofit for the third straight green session; flashfinance's IT sector table for the 8-21 breadth, LTTS +4.67%, Cyient +2.54% and HCL Tech -1.04%; strota for TCS at Rs 2,533.)"
    },
    {
      name: "Nifty India Defence",
      changePct: 0.01,
      note: "Up 0.01% — flat, and worth naming only because Monday's version of this page led with defence rising 1.40% while everything else fell. The trade has stalled rather than reversed: no defence stock appeared among the Nifty 500's biggest movers in either direction, and the index closed within a rounding error of unchanged. (FinMinutes' closing-bell sector list prints India Defence Index +0.01% for the day; no second source carried a defence level or percentage that could be reconciled, so no index level is published here.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 0.01,
      note: "9,164.00, up 0.01% from 9,163.15 — a gain of 0.85 of a point, and the single most important number on this page. On Monday this index fell 4.30%, its worst session in years, on cybersecurity concerns, rural asset-quality worry and potential pension liabilities. On Tuesday it closed flat. That is not a recovery and it is not an explanation; it is the technical bounce that follows a one-day de-rating of that size, and it says the market has stopped selling the group without yet deciding what it is worth. Bank of Maharashtra, which fell 6.55% on Monday, fell another 3.83% on Tuesday, so the flat index is hiding a continued fall in the weakest names offset by gains in SBI and the larger peers. (NSE's index watch page for the 9,164.00 level, the previous close of 9,163.15 and the +0.01%; dsij.in, moneycontrol and FinMinutes print the same; strota and flashfinance for Bank of Maharashtra's further -3.83%.)"
    },
    {
      name: "Nifty Bank",
      changePct: -0.27,
      note: "62,739.00, down 169.85 points or 0.27% from 62,906.95 — a fraction of Monday's 1.57% fall, and the sector that had the worst two days of the week is now the one holding the benchmark up. The composition matters: HDFC Bank fell only 0.43% to Rs 864.70 and SBI actually rose 0.08% to Rs 1,083.90, which is why the index barely moved while its intraday low was 61,822.90 — a 1,084-point range that it recovered almost entirely. It fell for a second consecutive session, but the second fall was a tenth the size of the first. (NSE's index watch page for the 62,739.00 level, the previous close, the open, the high and the low; tietiy, jivanimarkets and FinMinutes for the -0.27%; dsij.in for HDFC Bank -0.43% and the second-session fall; strota for SBI +0.08%.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.28,
      note: "11,417.95, down 32.35 points or 0.28% from 11,450.30 — a second consecutive fall, but a quarter the size of Monday's 1.61%. The split inside was wide and went the other way from the index: JSW Steel rose 1.13% to Rs 1,315.20 and was the Nifty 50's second biggest gainer, Hindalco added 0.33%, and PTC Industries 3.14%, while the index still ended lower — which means the fall was in the rest of the pack, not the heavyweights. (NSE's index watch page for the level, the previous close and the -0.28%; ndtvprofit for the second consecutive decline; phoenixscreener for JSW Steel at Rs 1,315.20 and +1.13%; flashfinance for Hindalco +0.33% and PTC Industries +3.14%.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.45,
      note: "31,222.15, down 142.50 points or 0.45% from 31,364.65 — a third consecutive session lower, and the quiet, orderly version of what happened to PSU banks on Monday. The pressure is the same — foreign selling and a weaker rupee — but private banks do not carry the pension and asset-quality questions, so they fall at a fifth of the speed. Kotak Mahindra Bank fell 1.27% and Axis Bank rose 0.47%, which is the spread inside a single sector on a single day. (NSE's index watch page for the level, the previous close and the -0.45%; moneycontrol and dsij.in for the same percentage; ndtvprofit for the third consecutive decline; strota for Kotak -1.27% and Axis +0.47%.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.46,
      note: "28,111.30, down 131.10 points or 0.46% from 28,242.40 — its fifth consecutive losing session, the longest run of any sector on the page, and the one where the reason is most direct: a weaker rupee raises the cost of imported components and a barrel above $90 raises the cost of the fuel that the vehicles being sold run on. Breadth inside was 1 advance to 14 declines in the broader auto grouping, so almost nothing was spared. (NSE's index watch page for the level, the previous close and the -0.46%; ndtvprofit for the fifth straight loss; edgetest for the 1-up-14-down breadth.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.49,
      note: "Down 0.49% — and the paradox of the day. Crude above $90 a barrel should help the upstream producers in this index and hurt the refiners and the utilities, and the two effects nearly cancelled: the sector lost half a percent while the input it depends on rose. SJVN, an energy name, was the Nifty 500's biggest gainer at +19.98%, so the index-level fall came from the large caps rather than from the group. (dsij.in prints Nifty Energy -0.49% and moneycontrol puts energy among the sectors down about 0.5%; no NSE level for the index was available at the time of writing, so no level is published here; flashfinance for SJVN at Rs 63.82 and +19.98%.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.5,
      note: "924.45, down 4.60 points or 0.50% from 929.05 — a second consecutive fall, and the sector where the crude and yield story bites hardest, because a builder's cost of capital and a builder's input costs both moved the wrong way on the same day. It closed 15 points off its low of 909.10, so it recovered with the market. (NSE's index watch page for the level, the previous close, the high and the low; moneycontrol, dsij.in and edgetest for the -0.50%.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.55,
      note: "48,290.85, down 265.80 points or 0.55% from 48,556.65 — a second consecutive fall in the sector that is supposed to be the defensive one, and the reason is that this is not a defensive market: it is a market selling what it can. Breadth was 2 advances to 13 declines, with Asian Paints, which sits in this grouping, down 2.55% and Colgate Palmolive down 3.92%. Cupid, the Nifty 500's second biggest loser at -6.46%, is classified here too. (NSE's index watch page for the level, the previous close and the -0.55%; ndtvprofit for the second consecutive decline; edgetest for the 2-13 breadth; strota for Colgate -3.92% and Asian Paints -2.55%; flashfinance for Cupid -6.46%.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.69,
      note: "30,004.75, down 207.70 points or 0.69% from 30,212.45 — the worst of the financial trio and the sector that did the most damage to the benchmark, because it is the heaviest in the Nifty. It fell for a second consecutive session and it fell more than either the banks (-0.27%) or the private banks (-0.45%), which tells you the damage was in the non-bank lenders: SBI Life -2.42%, Shriram Finance -1.92%, Bajaj Finance -1.59%, Jio Financial -1.32%, Capri Global -11.89% and Angel One -4.81%. That is the segment most dependent on foreign capital, and foreign capital was leaving. (NSE's index watch page for the level, the previous close and the -0.69%; dsij.in and FinMinutes for the same; strota for the individual NBFC moves.)"
    },
    {
      name: "Nifty Cement",
      changePct: -0.71,
      note: "Down 0.71% — better than Monday's 2.29%, and a third consecutive session in the red for a sector whose entire cost base moves with freight and fuel. UltraTech Cement, the largest name, actually rose 0.46% to Rs 11,844 and was the fifth biggest gainer in the Nifty 50, so the index's fall came from the second line of companies. (PSI's post-market sector table prints Nifty Cement -0.71%; moneycontrol puts infrastructure, which contains cement, down about 0.5%; no second independent print of the cement index percentage was found, so the figure is a single-source one; phoenixscreener for UltraTech at Rs 11,844 and +0.46%.)"
    },
    {
      name: "Nifty Media",
      changePct: -2.4,
      note: "1,582.60, down 38.95 points or 2.40% from 1,621.55 — the worst sector by a distance, more than three times the benchmark's fall, and the reason is not macro at all. Nazara Technologies and Sun TV Network led the decline, which is a bet on advertising revenue and on the small-cap end of the market at the same time, and both were being sold. It fell for a third consecutive session and is 9.20% down over a month. Breadth inside was 24 advances to 37 declines — negative but not catastrophic, which means the index-level 2.40% is a story about weights, not about the whole group. (NSE's index watch page for the 1,582.60 level, the previous close, the open, the high and the low; moneycontrol, ET, dsij.in and PSI all print -2.40%; ndtvprofit for the third consecutive decline and the Nazara and Sun TV names; flashfinance's sector table for the 24-37 breadth and the -9.20% one-month return.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "SJVN",
        changePct: 19.98,
        cap: "Smallcap",
        note: "Rs 63.82, up 19.98% — the biggest gain in the Nifty 500 by nearly eight percentage points, on Rs 1,442 crore of traded value, with a market capitalisation of about Rs 19,602 crore. It is a hydro and renewable power generator, and it rose on a day when the energy index fell 0.49%, so this was not a sector move. A 20% move on a stock that size, on that much turnover, is the upper circuit being tested repeatedly: no company announcement could be verified for the session, and the honest reading is that this was a flow event in a thinly traded public sector name rather than anything that changed in the business. It is worth noting what it says about the tape: on a day when 375 of 497 stocks fell, the money that was still working went into the smallest, most levered public sector names."
      },
      {
        name: "Shipping Corporation of India",
        changePct: 12.06,
        cap: "Smallcap",
        note: "Rs 231.20, up 12.06% on Rs 2,364 crore of traded value — the heaviest turnover of any stock in the Nifty 500 — with a market capitalisation of about Rs 12,121 crore. Shipping is the one sector where a barrel above $90 is unambiguously good news, because freight rates move with the volume and the distance of oil cargoes, and this is the listed Indian way to own that. It is also the day's cleanest example of a move with a real cause behind it rather than a flow: the same crude price that took the Nifty down 0.38% is the reason this stock rose 12%. (flashfinance's Nifty 500 gainers table prints Rs 231.20 and +12.06%; strota prints the same price and change; alphave prints +12.87% and is the one dissenting print.)"
      },
      {
        name: "Laurus Labs",
        changePct: 6.3,
        cap: "Midcap",
        note: "Rs 2,860.00, up 6.30% on Rs 1,689 crore of traded value, with a market capitalisation of about Rs 1,08,365 crore. The largest contributor to the pharma index's 0.75% gain, and the reason that sector was the only one to rise: Laurus is a contract manufacturer of active pharmaceutical ingredients, so its earnings have almost nothing to do with crude, the rupee or the US 10-year yield, which is exactly why money rotated into it. No company-specific announcement could be verified for the day. (flashfinance's Nifty 500 gainers table and its market-today page print Rs 2,860.00 and +6.30%; strota prints Rs 2,850.00 and +5.92% — a 10-rupee difference in the price and 0.38 percentage points in the move, which this page cannot reconcile, so the flashfinance print is used and the discrepancy is flagged.)"
      },
      {
        name: "L&T Technology Services",
        changePct: 4.67,
        cap: "Midcap",
        note: "Rs 4,719.00, up 4.67% on only Rs 143 crore of traded value, with a market capitalisation of about Rs 42,732 crore. An engineering research and development services company, and the biggest gainer in an IT sector that rose 0.09% — so this was a stock move inside a flat sector, not a sector move. Volume was light relative to its size, which means the move is worth less as a signal than the percentage suggests. (flashfinance's Nifty 500 and large-cap gainers tables both print Rs 4,719.00 and +4.67%, as does strota.)"
      },
      {
        name: "Redington",
        changePct: 4.35,
        cap: "Smallcap",
        note: "Rs 320.00, up 4.35% on Rs 221 crore of traded value, with a market capitalisation of about Rs 28,746 crore. A technology products distributor — the plumbing of the IT trade rather than the services end of it — and it rose on a day when the IT services index barely moved and the rupee fell to 92.79. A distributor's margins are thin and its revenue is largely dollar-denominated purchases, so a weaker rupee is a working-capital event for it. No company announcement could be verified for the session. (flashfinance's Nifty 500 gainers table and strota both print Rs 320.00 and +4.35%.)"
      }
    ],
    losers: [
      {
        name: "Capri Global Capital",
        changePct: -11.89,
        cap: "Smallcap",
        note: "Rs 210.00, down 11.89% — the biggest fall in the Nifty 500 — on Rs 667 crore of traded value, with a market capitalisation of about Rs 22,951 crore. A non-bank lender focused on MSME and affordable housing loans, and it fell more than twice as much as anything else in the index on a day when financial services lost 0.69%. That gap is the point: a wholesale-funded lender is the most rate-sensitive animal in the market, and with the US 10-year above 5% and the rupee at 92.79, the cost of its funding and the value of its loan book both moved against it at once. No company-specific announcement could be verified. (flashfinance's Nifty 500 losers table and strota both print Rs 210.00 and -11.89%; alphave prints -16.49%, which is the one print that does not reconcile with the price and is not used.)"
      },
      {
        name: "Cupid",
        changePct: -6.46,
        cap: "Smallcap",
        note: "Rs 403.80, down 6.46% on Rs 994 crore of traded value — the second heaviest turnover of any stock in the index — with a market capitalisation of about Rs 45,819 crore. A maker of condoms and contraceptives that exports most of what it makes, so it sits in the FMCG grouping but earns in dollars: on a day the rupee fell, an exporter should have gained, and it lost 6.46% on nearly a thousand crore of turnover. That combination — heavy volume, a fall against the currency tailwind — is what profit-taking in a stock that has run hard looks like. No company announcement could be verified for the session."
      },
      {
        name: "Anupam Rasayan India",
        changePct: -6.3,
        cap: "Smallcap",
        note: "Rs 1,349.90, down 6.30% on Rs 111 crore of traded value, with a market capitalisation of about Rs 13,137 crore. A specialty chemicals maker, and chemicals was the second worst sector of the day at -1.80% — the worst after media — because the sector's raw materials and its freight are both priced off crude, which held above $90. It fell with its sector rather than against it, which makes this the most explicable fall in the list."
      },
      {
        name: "BLS International Services",
        changePct: -6.26,
        cap: "Smallcap",
        note: "Rs 276.00, down 6.26% on Rs 267 crore of traded value, with a market capitalisation of about Rs 9,292 crore. A visa and consular services outsourcer, classified under IT but earning from passport and visa volumes rather than from software contracts — so it fell 6.26% on a day the IT index rose 0.09%. That divergence is the useful fact: the market was buying software exporters and selling a services company whose revenue depends on the number of people crossing borders. No company announcement could be verified for the session."
      },
      {
        name: "Welspun Living",
        changePct: -5.03,
        cap: "Smallcap",
        note: "Rs 261.50, down 5.03% on Rs 165 crore of traded value, with a market capitalisation of about Rs 19,510 crore. A home-textiles exporter, and the same puzzle as Cupid: a weaker rupee should help an exporter's realisations, and it lost 5% anyway. Textiles is one of the sectors where the input — cotton and yarn — is priced in dollars while the labour is priced in rupees, so a rupee fall raises the cost base before it raises the selling price. (flashfinance's Nifty 500 losers table prints Rs 261.50 and -5.03%; strota prints the same price and change.)"
      }
    ],
    source: "Nifty 500 constituents as NSE lists them — the full 497-stock universe, Nifty 50 plus Nifty Next 50 plus Nifty Midcap 150 plus Nifty Smallcap 250, so a name that sits outside those sub-indices is still ranked — ordered by the one-session change from the 21 December 2026 close to the 22 December 2026 close, adjusted for splits and bonuses and excluding dividends. Levels, percentage changes, traded values and market capitalisations are from flashfinance's Nifty 500 gainers and losers tables, built from NSE's daily bhavcopy and corporate-action file, and from strota's top gainers and losers table at the 22 December close, which agree to the paisa on SJVN, Shipping Corporation, L&T Technology Services, Redington, Capri Global, Cupid, Anupam Rasayan, BLS International and Welspun Living. Two figures are contested and are flagged in the notes: Laurus Labs, where flashfinance prints Rs 2,860.00 and +6.30% against strota's Rs 2,850.00 and +5.92%, and Capri Global, where alphave prints -16.49% against -11.89% in both flashfinance and strota. Breadth across the universe was 122 advances to 375 declines with a median move of -0.86%, against the index's own -0.53%, which is the same pattern as Monday: the average stock did worse than the average of the stocks."
  },

  watch: [
    {
      title: "Only two sessions are left before a three-day break — Thursday 24 December is the last trading day of the week",
      detail: "NSE, BSE and MCX are closed on Friday 25 December for Christmas, and the weekend follows, which makes Monday 28 December the next session after Thursday 24 December. Two sessions in a holiday week behave differently from two sessions in a normal one: volumes thin out as desks close, moves get larger on smaller trades, and fund flows get window-dressed into the year-end NAV. The dated items on the calendar are Wednesday 23 December, an ordinary session, and Thursday 24 December, when the weekly Sensex contract expires. There is no RBI policy, no CPI print, no US Fed meeting and no US CPI in the remaining week. After two down sessions and a 1.02% fall from Friday's close, the likeliest outcome of a thin two-day week is drift rather than direction — and the thing to watch is whether breadth stops deteriorating, not whether the Nifty reclaims 25,500."
    },
    {
      title: "Crude above $90 a barrel is the single input driving this week, and the exact level at Tuesday's close is contested",
      detail: "The Hindu and Capital Market both put Brent at about $91 a barrel at the close, with The Hindu printing $91.67, up 1.17%, and both attribute the two-day fall in Indian equities principally to it. FinMinutes, publishing later, prints Brent at 89.66, down 1.05%. That is a two-dollar gap on the same session and this page does not publish a level it cannot reconcile. What is not contested is the direction over the week: crude has held above the $90 mark for three sessions, and every sector that lost ground on Tuesday — auto, FMCG, cement, chemicals, realty — is one where fuel or its derivatives are a direct cost. If crude breaks back below $90 the reason to sell goes with it; if it holds, the pressure on the rupee and on the RBI's room to cut stays."
    },
    {
      title: "The rupee at 92.79 and the US 10-year above 5% are the same trade, and both are now the binding constraint on Indian equities",
      detail: "The rupee fell 0.53% to 92.79 to the dollar on Tuesday, and the US 10-year Treasury yield sat above 5%. Those two numbers together are why foreign money is leaving: a 5% risk-free dollar return plus a currency that is depreciating is a hurdle that a 20.8 times earnings Indian market has to clear, and right now it is not clearing it. FIIs sold Rs 9,429.67 crore of Indian equities on Monday, the most recent print available, and the RBI has been consulting banks on rebuilding forex reserves without hurting the rupee — which is the language of a central bank that does not want to defend a level indefinitely. Watch the rupee's daily fix and the 10-year yield, not the Nifty, on Wednesday: the index has been following them all week."
    },
    {
      title: "373 stocks hit 52-week lows on Tuesday against 69 that made 52-week highs on Monday — that is the number that matters more than the index",
      detail: "The Nifty fell 0.38% on Tuesday and the Sensex 0.54%, but 373 stocks in the NSE universe touched a 52-week low and the median Nifty 500 stock lost 0.86% against the index's 0.53%. Monday was the mirror image: 69 stocks at 52-week highs, 18 at lows, and the median stock down 0.99% while the Nifty fell 0.65%. Two sessions of that shape do more damage to a portfolio than the index number suggests, because the index is held up by the largest companies while the average holding is not. The test of whether this week was an expiry squeeze or something more is whether those low counts fall on Wednesday and Thursday, when the options expiry is behind the market."
    },
    {
      title: "Axis Bank's third-quarter results date was the day's most-read company story, and it opens the earnings season in a sector that has fallen all week",
      detail: "FinMinutes' closing-bell log for Tuesday flags Axis Bank's Q3 results date, dividend news and earnings call as the session's single biggest company story, and Axis Bank rose 0.47% on a day financial services fell 0.69% — the market is not pricing a bad quarter. That matters because private banks are the one part of the financial complex that has held up: they have fallen 0.45% over three sessions while PSU banks lost 4.30% in one. If the first large private bank result of the season confirms that asset quality is intact, the sector's de-rating stops; if it does not, Monday's PSU bank fall becomes the template rather than the exception."
    }
  ],

  reads: [
    {
      title: "Taking Stock: Nifty below 25,500, Sensex down 446 pts; media drags, pharma gains",
      source: "moneycontrol",
      url: "https://www.moneycontrol.com/news/business/stocks/taking-stock-nifty-below-25-500-sensex-down-446-pts-media-drags-pharma-gains-14109214.html"
    },
    {
      title: "Sensex Today, Nifty 50 | Stock Market Highlights: Indian equity markets end lower; Sensex declines 446.26 points to 82,831.56, Nifty sheds 97.35 points to 25,465.20",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-22nd-december-2026/article71842764.ece"
    },
    {
      title: "Stock markets fall for second day amid rising crude oil prices; Sensex drops 446 points",
      source: "The Hindu",
      url: "https://www.thehindu.com/business/Industry/stock-markets-fall-for-second-day-amid-rising-crude-oil-prices-sensex-drops-446-points/article71844703.ece"
    },
    {
      title: "BT Closing Bell: Sensex, Nifty extend losses but pare sharp intraday declines; what experts say",
      source: "Business Today",
      url: "https://www.businesstoday.in/markets/stocks/story/bt-closing-bell-sensex-nifty-extend-losses-but-pare-sharp-intraday-declines-what-experts-say-575063-2026-12-22"
    },
    {
      title: "Top gainers and losers, Dec 22: Asian Paints, SBI Life shares fall over 2%; Titan, JSW Steel gain 1%",
      source: "upstox",
      url: "https://upstox.com/news/market-news/stocks/top-gainers-and-losers-dec-22-asian-paints-sbi-life-shares-fall-over-2-titan-jsw-steel-gain-1/article-205463/"
    }
  ],

  ratio: {
    name: "Effective Tax Rate",
    category: "Profitability",
    company: "Infosys Ltd",
    companyNote: "The same company as every previous edition of this page, and the right one for this ratio, because an effective tax rate is only interesting where the company is large enough to earn in many tax jurisdictions at once. Infosys bills clients in 59 countries and books the profit where the work is done, so its tax bill is not one rate applied to one number — it is a blend of a 25.17% Indian rate, higher rates in the US and Europe, tax reversals from old assessments, and the deferred tax that accounting standards force it to recognise before any cash moves. That makes it the cleanest way to see the difference between the tax a company owes by law and the tax it actually reports. This edition works that difference out for FY26 and shows why the answer is 26.31% and not the 25.17% statutory rate, and not the 24.6% that Infosys' standalone accounts print.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288, printed p. 319 is PDF p. 289 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the eleventh in the series on Infosys, and it takes the one line the last two editions both stepped over — the tax expense that sits between profit before tax and the profit shareholders actually got. The Consolidated Statement of Profit and Loss is on printed p. 318 (PDF p. 288) and its continuation, which carries the tax breakdown, on printed p. 319 (PDF p. 289).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Effective tax rate = tax expense ÷ profit before tax × 100, expressed as a percentage. Tax expense is the total of current tax and deferred tax, and profit before tax is the line the statement prints after the exceptional item and before any tax. That is: (11,767 − 1,246) = Rs 10,521 crore of tax expense, divided by Rs 39,995 crore of profit before tax, which is 26.31%. The result answers a question every shareholder should ask: of every 100 rupees the company earned before tax, how many did the tax authorities take? The remaining 73.69 rupees is what flowed to shareholders and to the minority interests in the subsidiaries. It is not the same as the statutory rate of 25.17%, and the gap between the two — 1.14 percentage points here — is the whole lesson.",
    formulaNote: "Three conventions move this number and all three are visible on the same two pages. (1) Which profit you divide into. This page divides by profit before tax of Rs 39,995 crore, which is after the Rs 1,289 crore exceptional item for the Labour Codes. Divide by the pre-exceptional Rs 41,284 crore instead and the rate falls to 25.48% — a lower number that describes a year Infosys did not have. The statement's own convention is the one used here, and the report's own ratio page prints the same 26.31. (2) Which tax you divide. Tax expense is current tax of Rs 11,767 crore less deferred tax of Rs 1,246 crore. Using current tax alone gives 29.42%, which is the cash tax rate rather than the accounting rate, and it is a legitimate but different measure: it says what was paid or provided for this year's assessments, not what the year's profit cost in total. (3) Standalone versus consolidated. Infosys' standalone effective tax rate for FY26 is 24.6%, because the standalone accounts carry only the Indian parent's income; the consolidated rate is 26.31%, because the subsidiaries in the US and Europe pay more. Quoting one as the other is the most common error with this ratio, and the report prints both on the same page precisely so they are not confused.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit before tax, FY26 — the denominator, after the exceptional item",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit before tax line, immediately below the exceptional item"
      },
      {
        label: "Exceptional item, FY26 — the Labour Codes past-service cost, already deducted above the profit before tax line",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item line"
      },
      {
        label: "Profit before exceptional item and tax, FY26 — the pre-one-off profit, used in the convention note",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit before exceptional item and tax line"
      },
      {
        label: "Current tax, FY26 — the cash tax provided for the year",
        value: "Rs 11,767 crore",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), tax expense, current tax line"
      },
      {
        label: "Deferred tax, FY26 — a credit, so it is subtracted from current tax",
        value: "Rs (1,246) crore",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), tax expense, deferred taxes line, printed in brackets"
      },
      {
        label: "Income tax expense, FY26 — the numerator, and the statement's own total of the two lines above",
        value: "Rs 10,521 crore",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), income tax expense total"
      },
      {
        label: "Profit for the year, FY26 — the cross-check on the subtraction",
        value: "Rs 29,474 crore",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), profit for the year line"
      },
      {
        label: "Revenue from operations, FY26 — used to convert the tax into a share of sales",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Profit before tax, FY25 — the prior-year denominator",
        value: "Rs 37,608 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the profit before tax line"
      },
      {
        label: "Current tax, FY25 — the prior-year cash tax",
        value: "Rs 12,130 crore",
        page: "p. 319 (PDF p. 289) — prior-year column of the current tax line"
      },
      {
        label: "Deferred tax, FY25 — the prior-year credit",
        value: "Rs (1,272) crore",
        page: "p. 319 (PDF p. 289) — prior-year column of the deferred taxes line"
      },
      {
        label: "Income tax expense, FY25 — the prior-year numerator",
        value: "Rs 10,858 crore",
        page: "p. 319 (PDF p. 289) — prior-year column of the income tax expense total"
      }
    ],
    working: "Step 1 — Build the numerator. Current tax of 11,767 less deferred tax of 1,246 gives an income tax expense of 10,521, which is the figure the statement prints as its own total. Step 2 — Divide by the profit before tax of 39,995: 10,521 ÷ 39,995 = 0.263058, so 26.31%. Step 3 — Do FY25 on exactly the same lines: 12,130 − 1,272 = 10,858, and 10,858 ÷ 37,608 = 0.288716, so 28.87%. Step 4 — Measure the change: 26.31% against 28.87% is 2.56 percentage points lower, which is the single biggest year-on-year move in any ratio worked out on this page so far. Step 5 — Cross-check the subtraction from the other direction. Profit before tax of 39,995 less tax of 10,521 must equal profit for the year: 39,995 − 10,521 = 29,474, which is exactly the profit for the year the statement prints. Same for FY25: 37,608 − 10,858 = 26,750, printed. The statement reconciles to the rupee on both years. Step 6 — Compare with the statutory rate, because that comparison is the point of the ratio. India's corporate rate for a company on Section 115BAA is 22% plus a 10% surcharge plus a 4% cess, which is 25.17%, and the report's tax note states that as the applicable rate for both years. 25.17% of 39,995 is 10,067, so Infosys' actual tax of 10,521 is 454 crore higher — 1.14 percentage points of extra rate. In FY25 the same calculation gives 25.17% of 37,608 = 9,466, so the actual 10,858 was 1,392 crore higher, or 3.70 percentage points. The gap narrowed by 938 crore in one year. Step 7 — Turn it into a share of sales, which is how the report itself presents it: 10,521 ÷ 1,78,650 = 5.89% of revenue went in tax, against 6.66% in FY25 (10,858 ÷ 1,62,990). Step 8 — Carry it forward to the previous edition's ratio. Profit before tax of 39,995 less tax of 10,521 is 29,474, and 29,474 ÷ 1,78,650 = 16.50%, which is the net profit margin worked out two editions ago. The 26.31% and the 16.50% are the same statement read from two ends: what tax takes, and what is left.",
    result: "26.31% for FY26 against 28.87% for FY25 — Infosys paid about 26 rupees 31 paise of tax on every 100 rupees of profit before tax, 2.56 percentage points less than a year earlier, and 1.14 points above the 25.17% Indian statutory rate. On profit before tax of Rs 39,995 crore that is Rs 10,521 crore of tax and Rs 29,474 crore left for shareholders and minority interests. Measured against revenue it is 5.89%, against 6.66% in FY25. The report's own ratio table prints 26.31 for FY26 and 28.9 for FY25, which is this division done for the reader.",
    meaning: "An effective tax rate is the ratio that tells you whether a company's headline profit is real. A company that reports 20% profit growth while its tax rate falls from 29% to 26% has earned part of that growth in the tax line rather than in the business, and an investor who only reads the profit number will never see it. Here the direction is the one you want: the rate fell, so the tax line helped the profit, and the fall has a dated, named cause — Infosys received orders under Sections 250 and 254 of the Income-tax Act for assessment years 2013-14 and 2017-18 to 2021-22, which reversed provisions it had already made, and the report says that reversal reduced the effective rate by 2.2 percentage points. That is a one-off working in the company's favour, and it means the FY26 profit after tax of Rs 29,474 crore is not a clean run-rate: strip out the 2.2 points and the rate would have been about 28.5%, which is where it has been for two years. This is the honest way to use the ratio — not to judge whether 26.31% is high or low, but to separate the tax a company will keep paying from the tax it happened not to pay this year. Compare it with the earlier editions of this page and the picture holds: operating margin 20.92%, net margin 16.50%, revenue growth 9.61%, interest cover 89.9 times, and now a tax rate that flattered the year by about 2.2 points. Every one of those numbers is a piece of the same statement, and none of them is complete alone.",
    crossCheck: "The arithmetic reconciles to the statement itself, twice. Profit before tax of Rs 39,995 crore less tax of Rs 10,521 crore is Rs 29,474 crore, which is the printed profit for the year, to the rupee; and current tax of Rs 11,767 crore less deferred tax of Rs 1,246 crore is Rs 10,521 crore, which is the printed total. Three independent checks on the resulting 26.31%. First, the report prints the ratio itself: the tax note in the Integrated Annual Report shows an effective tax rate of 26.3% for FY26 against 28.9% for FY25 on the consolidated statements, and Infosys' Three Year Overview (IFRS) data sheet prints 26.31 for FY26, 28.9 for FY25 and 27.1 for FY24 — this page's figure matches to two decimal places. Second, the same data sheet prints tax as 5.9% of revenue for FY26 against 6.7% for FY25, which is Step 7 above (5.89% and 6.66%) rounded. Third, Screener.in's consolidated profit and loss for Infosys carries the same audited profit before tax of Rs 39,995 crore and the same tax expense of Rs 10,521 crore, so any screen computing the ratio from those two fields lands on 26.31%; Trendlyne's consolidated summary uses the same two line items and therefore the same figure. The convention gaps worth naming, because they are where published numbers differ: the standalone effective tax rate is 24.6%, not 26.31%, and a page that quotes it for the group is wrong; dividing by pre-exceptional profit of Rs 41,284 crore gives 25.48%, which describes a year without the Labour Codes charge; and using current tax of Rs 11,767 crore alone gives 29.42%, the cash rate rather than the accounting rate. None of those is a mistake in arithmetic — they are four different questions, and the report prints all four numbers on two adjacent pages so the reader can tell them apart.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, the exceptional item for the impact of the Labour Codes of Rs 1,289 crore, profit before exceptional item and tax of Rs 41,284 crore (prior year Rs 37,608 crore) and profit before tax of Rs 39,995 crore (prior year Rs 37,608 crore); and the Consolidated Statement of Profit and Loss (contd.), printed p. 319 (PDF p. 289), for current tax of Rs 11,767 crore (prior year Rs 12,130 crore), deferred taxes of Rs (1,246) crore (prior year Rs (1,272) crore), income tax expense of Rs 10,521 crore (prior year Rs 10,858 crore) and profit for the year of Rs 29,474 crore (prior year Rs 26,750 crore). The report's own tax note states the applicable Indian corporate statutory rate for both years as 25.17%, prints the consolidated effective tax rate as 26.3% for FY26 against 28.9% for FY25, and attributes the fall to orders received under Sections 250 and 254 of the Income-tax Act, 1961 for assessment years 2013-14 and 2017-18 to 2021-22, which reduced the effective rate by 2.2%; Infosys' Three Year Overview (IFRS) P&L ratios page prints 26.31 for FY26, 28.9 for FY25 and tax/revenue of 5.9% and 6.7%. In the PDF the two statement pages are PDF p. 288 and PDF p. 289, thirty pages below the printed numbers."
  }
};
