const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Monday, 30 November 2026, 5:30 PM IST — Market Close (the first session of the new week)",
  asOfLabel: "Closing levels as of the 30 November 2026 close (3:30 PM IST), the first session of the new week; every day move is measured from the 27 November 2026 close, the last close of the previous week, so on this Monday edition the week-to-date change and the day change are the same number. Tuesday 24 November was a market holiday for Prakash Gurpurb Sri Guru Nanak Dev, which is why the five-session board below runs 24, 25, 26, 27 and 30 November",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 26150.55,
      dayChange: 543.35,
      dayChangePct: 2.12,
      weekChangePct: 2.12, // measured from the 27 Nov close of 25,607.20; on a Monday the week is one session old, so this equals the day move
      spark: [25349.65, 25819.25, 25884.5, 25607.2, 26150.55], // the last five sessions: 23, 25, 26, 27 and 30 Nov — 24 Nov was the Guru Nanak Jayanti holiday
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "26,150.55, up 543.35 points or 2.12% — and the close was the day's high. The index opened at 25,785.70, dipped to 25,729.65 early and then climbed through the afternoon to end exactly on its 26,150.55 high, its best close since January 2026. The move erased Friday's 1.07% fall in the first hour and kept going. It was not a broad risk-on bid but a specific one: the closing auction session, when MSCI's November index review took effect and four Indian stocks joined the flagship index, carried the last half hour, and banks did the heavy lifting — Nifty Bank +2.77% to 64,787.15, Private Bank +2.69% and PSU Bank +2.70%. ICICI Bank +5.76%, Eternal +5.18%, NTPC +4.88%, Tech Mahindra +4.80% and Power Grid +4.31% led; Tata Consumer -3.71% and Adani Ports -1.38% were the only meaningful drags. November ends with the Nifty up 13.44% or 3,097.45 points, its best November in 21 years, and marginally positive for calendar 2026 at +0.1%. (NSE's allIndices file for the close, open, high, low and previous close; Moneycontrol, Business Standard, Upstox, Fortune India and Business Recorder all print 26,150.55 and +2.12%.)"
    },
    {
      name: "Nifty Next 50",
      close: 73978.65,
      dayChange: 1321.7,
      dayChangePct: 1.82,
      weekChangePct: 1.82, // measured from the 27 Nov close of 72,656.95
      spark: [72245.4, 72788.05, 72756.95, 72656.95, 73978.65], // the last five sessions: 23, 25, 26, 27 and 30 Nov
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,978.65, up 1,321.70 points or 1.82% from a 72,656.95 previous close, having opened at 73,060.25, touched 74,041.40 and held a low of 72,960.85 — so it closed 63 points under the high rather than on it. It lagged the Nifty by 30 basis points, the opposite of last week, when the second line fell less than the benchmark. That is what a large-cap-led, index-flow-driven session looks like: the stocks funds had to buy were mostly in the top 50, and 37 of the 50 constituents rose against 13 that fell. Over November the index is up 9.26% against the Nifty's 13.44%, so the month's rotation ran the other way. (NSE's allIndices file for the 73,978.65 close, the 1,321.70 point change, the range and the 37/13 count; Economic Times' and LiveMint's index tables print the same level and +1.82%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 23037.7,
      dayChange: 385.0,
      dayChangePct: 1.7,
      weekChangePct: 1.7, // measured from the 27 Nov close of 22,652.70
      spark: [22542.45, 22591.4, 22650.0, 22652.7, 23037.7], // the last five sessions: 23, 25, 26, 27 and 30 Nov
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "23,037.70, up 385.00 points or 1.70%, and like the Nifty it closed on its high — the 23,037.70 print was both the close and the day's peak, from a 22,774.95 low and a 22,792.50 open. 109 of the 150 constituents rose and 40 fell, which is a broad advance rather than a few heavyweights dragging the index. It still trailed the benchmark by 42 basis points, the second session running in which the mid-cap index did worse than the Nifty after leading it for most of November. The month's number is 9.46% against the Nifty's 13.44%. (NSE's allIndices file for the close, the 385.00 point change, the range and the 109/40 advance-decline; LiveMint, Economic Times and Flash Finance print 23,037.70 and +1.70%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 17943.45,
      dayChange: 113.55,
      dayChangePct: 0.64,
      weekChangePct: 0.64, // measured from the 27 Nov close of 17,829.90
      spark: [17662.6, 17630.6, 17735.3, 17829.9, 17943.45], // the last five sessions: 23, 25, 26, 27 and 30 Nov
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "17,943.45, up 113.55 points or 0.64% — the smallest gain of the four NSE cards and the third session in a row in which the small-cap index did worse than the Nifty. The range was 17,922.65 to 18,029.05 from a 17,926.65 open, so the index traded just above its low for most of the session and never joined the closing-auction surge. 136 of the 250 rose and 112 fell, the narrowest breadth on the board. For November it is up 7.03%, a little over half the benchmark's 13.44% — the record foreign money that came into India this month went to the large caps it could buy size in. (NSE's allIndices file for the close, the 113.55 point change, the range and the 136/112 count; LiveMint and Flash Finance print 17,943.45 and +0.64%.)"
    },
    {
      name: "BSE SME Index",
      close: 113715.79,
      dayChange: 402.11,
      dayChangePct: 0.35,
      weekChangePct: 0.35, // measured from the 27 Nov close of 1,13,313.68
      spark: [112438.91, 112130.99, 112927.65, 113313.68, 113715.79], // the last five sessions: 23, 25, 26, 27 and 30 Nov — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,715.79, up 402.11 points or 0.35% — the quietest card on the board and the only one that did not take part in the afternoon surge. It opened at 1,13,489.41, ran to 1,13,975.68 and closed 260 points under that high, with 97 advances against 92 declines across the 156-stock index. The gap to the Nifty is 177 basis points, and the reason is the same as the small caps': the MSCI rebalancing and the bank-led buying never reached the SME platform. The index is still 7.8% below its 52-week high of 1,23,353.65 and 53.9% above its low of 73,866.86, and up 1.14% over the last five sessions. (The Economic Times, Moneycontrol, LiveMint and Goodreturns all print 1,13,715.79 with a 402.11 point or 0.35% gain; ET's 1D range of 1,13,340.11 to 1,13,975.68 for the open, high and low.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty closes at 26,150.55 and the Sensex at 85,021.02, up 2.12% and 2.02%, as banks, realty and IT surge and MSCI's rebalancing lands in the closing auction",
    summary: "Monday undid Friday in an hour and then kept going. The Nifty 50 rose 543.35 points or 2.12% to 26,150.55 and the Sensex 1,681.76 points or 2.02% to 85,021.02, both closing exactly on the day's high and both at their best level since January 2026. Three things drove it. First, foreign money: FIIs have now bought on 13 consecutive sessions, and November's inflow is a record Rs 1.54 lakh crore, about $16.4 billion, against withdrawals of Rs 35,861 crore in September and Rs 34,843 crore in October. Second, MSCI's November index review took effect in today's closing auction, adding four Indian stocks to its flagship index, and the demand it created arrived in the last half hour — which is why the benchmarks closed on the high rather than near it. Third, the macro eased: the rupee closed at 92.31 per dollar, up 68 paise on the day and 2.8% on the month, its best month since November 2018, and Brent, though up 1.60% to $92.29 on the day, has fallen nearly 20% in November. The leadership was domestic and rate-sensitive. Nifty Bank +2.77%, Realty +2.73%, PSU Bank +2.70%, Private Bank +2.69%, Pharma +2.56%, Financial Services +2.49% and IT +2.09%; Media at -0.47% was the only sector index in the red. In the Nifty 50, ICICI Bank +5.76%, Eternal +5.18%, NTPC +4.88%, Tech Mahindra +4.80% and Power Grid +4.31% led, and Tata Consumer -3.71% was the biggest faller. Breadth was good but not euphoric: 326 of the Nifty 500 rose and 174 fell, and the median stock gained about 0.8% against the index's 1.84%, so the buying was concentrated in the heavyweights. India VIX fell 2.36% to 16.16. The month ends with the Nifty up 13.44% and the Sensex up 14.18% — the Nifty's best November in 21 years, the Sensex's best month since April 2020 — and the Nifty marginally positive for 2026 at +0.1%.",
    stats: [
      "Nifty +2.12%",
      "Sensex +2.02%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-11-24",
      label: "Tue 24 Nov",
      niftyClose: null, // market holiday — Prakash Gurpurb Sri Guru Nanak Dev
      niftyChangePct: null,
      sensexChangePct: null,
      note: "Markets were closed all day for Prakash Gurpurb Sri Guru Nanak Dev (Guru Nanak Jayanti). There was no NSE or BSE session, so no close, no change and no breadth — that week ran Monday, Wednesday, Thursday and Friday. (Upstox's weekly wrap and Capital Market's week-in-review both record the 24 November holiday; NSE's and BSE's 2026 holiday circulars list it.)"
    },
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
    }
  ],

  sectors: [
    {
      name: "Nifty Bank",
      changePct: 2.77,
      note: "64,787.15 against 63,040.90, up 1,746.25 points or 2.77% — the best sector on the board and the main reason the Nifty closed on its high. It is a straight reversal of Friday, when the index lost 494.40 points or 0.78% on crude and rate fears. ICICI Bank did most of the work, up 5.76% to Rs 1,685.10, with State Bank of India and the large private banks behind it; the read across the close reports is that the record November foreign inflow went into the largest, most liquid financials, and that the MSCI rebalancing added to it. (Fortune India's close report for the 64,787.15 close and the 1,746.25 point or 2.77% move; screenercharts' sector table and Moneycontrol's close report for the same percentage.)"
    },
    {
      name: "Nifty Realty",
      changePct: 2.73,
      note: "985.10, up 2.73% — the second-best sector and its second strong session in three, after a 1.43% give-back on Friday. Realty is the purest domestic rate trade on the board, so it moved with the banks rather than against them, and it did so on a day when the ten-year yield was stable and the rupee was stronger. Prestige Estates and Oberoi Realty were among the Nifty 500's better gainers, Prestige up 5.30% and Oberoi 5.12%. (screenercharts' sector table for the 985.10 close and +2.73%; Fortune India's close report for the same percentage and the sector ordering; flashfinance's Nifty 500 gainers table for the two constituent moves.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 2.7,
      note: "9,747.80, up 2.70% — the sharpest rebound of the week's two laggards. This index fell 3.25% on 23 November and 3.94% over the previous week, so today recovered roughly two-thirds of that in one session. State Bank of India was among the Sensex winners. The move has no separate trigger in the close reports: it is the same foreign-flow and rebalancing bid that lifted the private banks, plus the short-covering that follows a 4% weekly fall. (screenercharts' sector table for 9,747.80 and +2.70%; Fortune India for +2.70%; News18's PTI report for SBI among the Sensex gainers.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: 2.69,
      note: "31,765.60, up 2.69%, within 8 basis points of the PSU banks and ahead of the Bank index itself, which is unusual — normally the private banks lead on a foreign-flow day and the PSUs lag. ICICI Bank's 5.76% to Rs 1,685.10 explains most of the gap to the Nifty, and Kotak Mahindra Bank and HDFC Bank were both in the green. (screenercharts' sector table for 31,765.60 and +2.69%; Fortune India's close report for +2.69% and the sector ordering; Upstox's gainers list for ICICI Bank.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 2.56,
      note: "29,713.90, up 2.56% — a defensive sector leading on a risk-on day, which is the tell that this was a flow session rather than a sentiment session. Divi's Laboratories rose 5.18%, Lupin 4.71% and Piramal Pharma 4.42% in the Nifty 500. The sector has now risen in three of the last four sessions and is the quiet outperformer of the past fortnight. (screenercharts' sector table for 29,713.90 and +2.56%; Fortune India for +2.56%; flashfinance's Nifty 500 gainers table for the three constituent moves.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 2.49,
      note: "29,041.55, up 2.49% — 28 basis points behind the Bank index, which is the normal ordering: this is the wider basket, so the asset managers and insurers dilute the banks. It fell 1.85% the previous week and 2.49% on 23 November, so today's move is a recovery rather than a new high. Note the divergence inside the basket: Nippon Life India Asset Management fell 5.43%, Karur Vysya Bank 5.28% and Manappuram Finance 4.81% on the same day the index rose 2.49%. (screenercharts' sector table for 29,041.55 and +2.49%; Fortune India for +2.49%; strota's and Alphave's Nifty 500 loser tables for the three constituent falls.)"
    },
    {
      name: "Nifty IT",
      changePct: 2.09,
      note: "33,443.75, up 2.09% — a second consecutive gain after Thursday's 3.66% jump and Friday's 1.88% give-back, and the first time since early November the sector has put two up-days together. Tech Mahindra rose 4.80% to Rs 950.50, Cyient 4.86% and L&T Technology Services 4.44% in the Nifty 500. The driver is the same as last week's: a recovery in global technology after the November de-rating of AI trades, with the stronger rupee a second, smaller positive for a sector that bills in dollars. The sector is now up about 6.7% over three sessions but still well below its November opening level. (screenercharts' sector table for 33,443.75 and +2.09%; Business Standard's close report for IT among the leaders; flashfinance's gainers table for the three constituent moves.)"
    },
    {
      name: "Nifty Auto",
      changePct: 1.92,
      note: "28,741.00, up 1.92% — a recovery after Friday's 1.48% fall, led by the ancillary names rather than the manufacturers. Samvardhana Motherson rose 7.08%, Ather Energy 6.06%, Shriram Pistons 5.56% and Sona BLW 4.54% in the Nifty 500, while Bajaj Auto — Friday's big faller — lagged. (screenercharts' sector table for 28,741.00 and +1.92%; flashfinance's Nifty 500 gainers table for the four constituent moves.)"
    },
    {
      name: "Nifty Energy",
      changePct: 1.57,
      note: "37,515.05, up 1.57%, with NTPC the day's third-best Nifty 50 stock at +4.88% to Rs 335.35 and Power Grid fourth at +4.31% to Rs 279.75. That is not an oil move — Brent rose 1.60% to $92.29, which is a headwind for the refiners — it is the utilities and the power names inside the index, which behave like bond proxies and rallied with the banks. (screenercharts' sector table for 37,515.05 and +1.57%; Upstox's and Moneycontrol's Nifty 50 gainers lists for NTPC and Power Grid; The Times of India's PTI report for Brent at $92.29.)"
    },
    {
      name: "Nifty Infra",
      changePct: 1.57,
      note: "9,683.00, up 1.57%, level with Energy to two decimals. The capital-goods and construction names did the work: Siemens Energy India rose 7.42%, JSW Cement 7.67%, Sobha 5.73%, HFCL 5.00% and Tega Industries 5.32% in the Nifty 500. (screenercharts' sector table for 9,683.00 and +1.57%; flashfinance's Nifty 500 gainers table for the constituent moves.)"
    },
    {
      name: "Nifty Metal",
      changePct: 0.95,
      note: "11,990.35, up 0.95% — the weakest of the advancing sectors and a fraction of the 1.40% it added on Friday. APL Apollo Tubes rebounded 6.25% to Rs 1,603.80 after last week's 28.85% collapse on the Tata Steel transaction, and Vedanta Aluminium rose 5.33%, but the index as a whole barely moved, which suggests the bounce is stock-specific repair rather than a metal cycle turning. (screenercharts' sector table for 11,990.35 and +0.95%; flashfinance's Nifty 500 gainers table for APL Apollo and Vedanta Aluminium.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.85,
      note: "49,632.10, up 0.85% — the laggard among the gainers, and the mirror image of last week, when FMCG added 3.79% in a single session. Tata Consumer Products, the Nifty 50's worst stock today at -3.71% to Rs 1,112.20, is the reason: it is the heaviest weight that fell, and it capped the index while Godfrey Phillips (+7.40%), Cupid (+7.82%) and ITC Hotels (+6.01%) rose. (screenercharts' sector table for 49,632.10 and +0.85%; strota's and Upstox's loser lists for Tata Consumer; flashfinance's gainers table for the three constituent moves.)"
    },
    {
      name: "Nifty Media",
      changePct: -0.47,
      note: "1,666.70, down 0.47% — the only sector index in the red on a day the Nifty rose 2.12%, and the fourth time in five sessions it has underperformed. Prime Focus fell 4.80%, Dish TV and the print names were weak, and there was no sector-level trigger in the close reports. On a session driven by index rebalancing and bank buying, the smallest sector is simply where the selling that had to happen happened. (screenercharts' sector table for 1,666.70 and -0.47%; Fortune India, Moneycontrol and Upstox all name Media as the sole declining sector; strota's loser table for Prime Focus.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    source: "NIFTY 500 price returns for the single session of Monday 30 November 2026, measured from the 27 November 2026 close to the 30 November 2026 close, taken from Alphave's NSE-close heatmap, strota's and researchandinvest's post-close top gainers and losers tables (both timestamped 16:08 IST, after the closing auction) and flashfinance's 16:00 IST screens, all built on NSE's end-of-day data. The universe is the full 500 — Nifty 50, Nifty Next 50, Nifty Midcap 150 and Nifty Smallcap 250 together — so a name outside the headline sub-indices still ranks; every one of the ten names below is outside the Nifty 50. Three basis notes, stated because they matter. First, the closing auction session moved prices: flashfinance's 16:00 screen had IGIL at +10.00% and J&K Bank at -6.85%, while the post-auction close has IGIL at +9.60% and J&K Bank at -6.38%, and Prime Focus, fifth on the 16:00 losers screen at -5.60%, finishes sixth at -4.80% and drops out. This page uses the post-auction close, because that is the price an investor could have traded at 3:30 pm. Second, cap tags follow NSE's size buckets by market capitalisation (Nifty 50 = Largecap, the next 150 = Midcap, the rest of the 500 = Smallcap); where a name's index membership was not re-checked against the constituent list today the tag is an approximation from market capitalisation and is not a claim of index membership. Third, Urban Company also closed +7.40%, the same as Godfrey Phillips to two decimals, so fifth place among the gainers is a tie that the ordering below breaks arbitrarily.",
    gainers: [
      {
        name: "International Gemmological Institute",
        changePct: 9.6,
        cap: "Smallcap",
        note: "+9.60% to Rs 470.90, the best stock in the Nifty 500, and it closed 0.4% under its 52-week high of Rs 472.60 — so this is a stock making a new high rather than bouncing. Market capitalisation Rs 16,303 crore and Rs 242 crore of shares traded. IGIL is a diamond, gemstone and jewellery certification business, one of the few listed ways to own the certification layer of the trade, and the close reports carry no company-specific announcement for today. The 16:00 screen before the closing auction had it at +10.00% at Rs 472.60; the auction took 1.70 rupees off. (flashfinance's Nifty 500 gainers table for the market cap and value traded; Alphave's NSE-close heatmap and researchandinvest's 16:08 table for the final +9.60% and Rs 470.90; researchandinvest for the 52-week high of Rs 472.60 and low of Rs 287.00.)"
      },
      {
        name: "Bosch",
        changePct: 7.99,
        cap: "Midcap",
        note: "+7.99% to Rs 53,100, a gain of about Rs 3,930 per share on a stock that trades in a narrow band, on Rs 1,183 crore of turnover. It closed Rs 500 under its 52-week high of Rs 53,600 and is 85.6% above its 52-week low of Rs 28,610 — one of the strongest large-cap trends on the board. Market capitalisation Rs 1,31,258 crore. No company-specific disclosure appears in the close reports; Bosch sits in the Auto bucket, and Nifty Auto rose 1.92% today, but the stock beat its sector by six percentage points. (flashfinance's Nifty 500 gainers table for the market cap, turnover and pre-auction +7.99% at Rs 53,100; Alphave and researchandinvest for the same close; researchandinvest for the 52-week range.)"
      },
      {
        name: "Cupid",
        changePct: 7.82,
        cap: "Smallcap",
        note: "+7.82% to Rs 419.95 on Rs 1,410 crore of turnover, which on a Rs 45,819 crore market capitalisation is a heavy tape — three times the value traded in Bosch, a company nearly three times its size. It closed Rs 2.05 under its 52-week high of Rs 422.00 and is almost seven times its 52-week low of Rs 60.80. Cupid makes condoms and contraceptives for export and for the public health programmes, so it trades on order news rather than on the index; the close reports carry no specific announcement today. (flashfinance's Nifty 500 gainers table for the market cap and turnover; Alphave and researchandinvest for the +7.82% and Rs 419.95 close; researchandinvest for the 52-week range.)"
      },
      {
        name: "Siemens Energy India",
        changePct: 7.42,
        cap: "Midcap",
        note: "+7.42% to Rs 3,332.10 on Rs 964 crore of turnover and a market capitalisation of Rs 99,482 crore. It closed 16.0% below its 52-week high of Rs 3,968.00 and 57.6% above its low of Rs 2,115.00, so this is a recovery inside a de-rated stock, not a breakout. Siemens Energy India is the listed power-transmission and grid-equipment arm, and the move came on a day when Nifty Energy rose 1.57% and Nifty Infra 1.57% — the stock beat both by nearly six percentage points, so it is stock-specific rather than a sector move. (flashfinance's Nifty 500 gainers table for the market cap and turnover; Alphave and researchandinvest for the +7.42% and Rs 3,332.10 close; researchandinvest for the 52-week range.)"
      },
      {
        name: "Godfrey Phillips India",
        changePct: 7.4,
        cap: "Smallcap",
        note: "+7.40% to Rs 1,930.00 on Rs 879 crore of turnover, market capitalisation Rs 25,850 crore. It is still 35.6% below its 52-week high of Rs 2,995.00 and 17.6% above its low of Rs 1,641.20 — the only one of the five gainers that is nowhere near a high. Godfrey Phillips is the cigarette and confectionery business in the FMCG bucket, and Nifty FMCG rose just 0.85% today, so the move is eight times its sector's. Urban Company closed at the same +7.40%, so fifth place is a tie. (flashfinance's Nifty 500 gainers table for the market cap and turnover; Alphave and researchandinvest for the +7.40% and Rs 1,930.00 close; researchandinvest for the 52-week range and the Urban Company +7.40%.)"
      }
    ],
    losers: [
      {
        name: "Jammu & Kashmir Bank",
        changePct: -6.38,
        cap: "Smallcap",
        note: "-6.38% to Rs 155.77, the worst stock in the Nifty 500 on a day when Nifty Bank rose 2.77% and Nifty PSU Bank 2.70% — a 9 percentage-point gap to its own sector, which is as clear a signal as the tape gives that this was stock-specific. Market capitalisation Rs 12,658 crore, the smallest of the five losers. The 16:00 screen before the closing auction had it at -6.85% at Rs 155.00, so the auction recovered about 0.8 of a rupee. No company announcement appears in the close reports; the stock is 68.8 on RSI(14) by AlphatradeAI's screen, which is not a stretched reading, so today is a break in a stock that had been rising. (flashfinance's Nifty 500 losers table for the market cap and the pre-auction -6.85%; Alphave's NSE-close heatmap and strota's 16:08 table for the final -6.38% and Rs 155.77; AlphatradeAI for the RSI.)"
      },
      {
        name: "Cemindia Projects",
        changePct: -6.0,
        cap: "Smallcap",
        note: "-6.00% to Rs 1,321.30 on only Rs 63 crore of turnover — the thinnest tape of the ten names here, and on a Rs 23,901 crore market capitalisation that is a 0.3% turnover, so a modest seller moved the price a long way. The 16:00 screen had it at -5.78% at Rs 1,324.40. Cemindia is an infrastructure and construction contractor; there is no company-specific disclosure in the close reports, and it fell while Nifty Infra rose 1.57%. (flashfinance's Nifty 500 losers table for the market cap, turnover and pre-auction -5.78%; Alphave and strota for the final -6.00% and Rs 1,321.30.)"
      },
      {
        name: "Nippon Life India Asset Management",
        changePct: -5.43,
        cap: "Midcap",
        note: "-5.43% to Rs 990.15 on Rs 282 crore of turnover and a market capitalisation of Rs 58,878 crore — the largest company among the five losers and the only one that is a genuine mid-cap. It is the same divergence flagged in the Nifty Financial Services note: the asset managers fell while the banks they own rose. No company-specific news appears in the close reports; HDFC Asset Management fell 4.20% on the same day, so the pattern is the whole listed asset-management bucket, not one name. (flashfinance's Nifty 500 losers table for the market cap and turnover; Alphave and strota for the -5.43% and Rs 990.15 close; screenercharts' market wrap for the same print and the HDFC AMC move.)"
      },
      {
        name: "Karur Vysya Bank",
        changePct: -5.28,
        cap: "Smallcap",
        note: "-5.28% to Rs 351.50 on Rs 340 crore of turnover, market capitalisation Rs 32,784 crore. Like J&K Bank it fell on a day its own sector index rose 2.7%, and the two together are the cleanest evidence that the PSU and small private banks were a funding source for the large-cap bank trade — money rotated out of the small banks into ICICI Bank and its peers. No company announcement appears in the close reports. (flashfinance's Nifty 500 losers table for the market cap and turnover; Alphave and strota for the -5.28% and Rs 351.50 close.)"
      },
      {
        name: "Jupiter Wagons",
        changePct: -5.21,
        cap: "Smallcap",
        note: "-5.21% to Rs 213.12 on Rs 249 crore of turnover and a Rs 7,473 crore market capitalisation, the smallest company on the board. This is the mirror of last week: Jupiter Wagons was the best stock in the Nifty 500 for the week ended 27 November at +17.58% on its joint venture with South Korea's Woojin Industrial Systems to build metro coaches and propulsion systems in India, and today it gave back about a third of that. A one-day 5% fall after a 17.6% week is profit-taking, not news. (flashfinance's Nifty 500 losers table for the market cap and turnover; Alphave and strota for the -5.21% and Rs 213.12 close; this page's previous edition for the +17.58% week and the Woojin joint venture.)"
      }
    ]
  },

  watch: [
    {
      title: "The RBI decides on Friday at 10 am, and the market is positioned for a 25 basis-point hike to 5.75%",
      detail: "The Monetary Policy Committee meets on 2, 3 and 4 December 2026 and announces on Friday 4 December at 10:00 IST. The repo rate has been 5.50% since the October meeting raised it 25 basis points. A Reuters poll carried into last week put another 25 basis-point hike in the decision, and The Times of India's currency report today repeats that it is widely expected. The reason is inflation: October CPI printed 6.09%, above the RBI's band, and it is what started this repricing in mid-November. Watch three things on Friday — the Bank Nifty, which rose 2.77% today and is the most rate-sensitive large index; the ten-year G-sec, which has already softened about 15 basis points in November to 7.29%; and whether a stronger rupee at 92.31 gives the committee room to sound less hawkish than the market fears. (RBI's own MPC schedule press release of 23 March 2026 for the 2-4 December dates; Business Standard's weekly policy watch for the 4 December, 10 am announcement and the October hike; Moneycontrol for the 7.29% ten-year yield.)"
    },
    {
      title: "Today's close was an index event — the test is whether the bid survives the rebalancing",
      detail: "Both benchmarks closed exactly on their highs because MSCI's November index review took effect in the closing auction session and index funds had to buy four newly added Indian stocks. That demand is mechanical and it is now finished. Upstox quoted Hariselvan Radhakrishnan of HST Wealth saying the real test for the market comes once those adjustments are complete. So Tuesday's open is the informative print of the week: if the Nifty holds above 26,000 without the auction bid, the move was real; if it gives back the last half hour, today was a rebalancing artefact. Watch the first hour and the FII cash figure, which will now be measured against a record November of Rs 1.54 lakh crore rather than against October's outflow. (Upstox's market wrap for the MSCI review and the quote; Business Recorder's Reuters report for the four additions; this page's own note that both indices closed on the high.)"
    },
    {
      title: "Brent at $92.29 and the rupee at 92.31 — both have moved a long way in November and both can move back",
      detail: "The rupee's November was its best month since November 2018, up 2.8%, and it closed today at 92.31 per dollar, 68 paise stronger, after touching 92.18 on 25 November. Brent has fallen nearly 20% in November but rose 1.60% to $92.29 today on OPEC+ supply concerns, and the Gulf conflict that pushed it to $98 last week has not ended. For India the transmission is direct: oil sets the import bill and the current-account deficit, and the rupee sets the importers' margin. The risk to today's rally is a reversal in either — a rupee back above 93 or Brent back above $95 would put Friday's policy back in play as a hawkish event rather than a known one. (The Times of India's PTI report for the rupee's 92.35 provisional close, the 92.30 low and Brent at $92.29; Business Recorder's Reuters report for 92.30, the 2.8% month and the best-since-November-2018 claim; Moneycontrol for 92.31.)"
    },
    {
      title: "The month's gains were made in large caps — watch whether the second line ever catches up",
      detail: "November was extraordinary at the top and ordinary underneath: Nifty +13.44%, Next 50 +9.26%, Midcap 150 +9.46%, Smallcap 250 +7.03%, BSE SME +1.14% over five sessions. Today repeated the pattern — Nifty +2.12% against Smallcap 250 +0.64% and BSE SME +0.35%. That is what a $16 billion foreign inflow into a market with limited large-cap float looks like, and it is also the shape of a rally that can stall: the median Nifty 500 stock gained about 0.8% today against the index's 1.84%. Watch the Midcap 150 and Smallcap 250 relative to the Nifty over the next three sessions. If December begins with the small caps leading, the rally is broadening; if the gap keeps widening, the market is being carried by flows into a narrow list. (NSE's allIndices file for every level and percentage; Fortune India and Business Recorder for the November month-to-date numbers; flashfinance's and Alphave's breadth counts for the median stock.)"
    }
  ],

  reads: [
    {
      title: "Closing Bell: Nifty at 26,150, Sensex gains 1,682 pts; IT, metal, banks shine",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/stock-market-live-updates-nifty50-share-price-sensex-share-price-crude-fii-gift-nifty-rupee-latest-updates-30-11-2026-liveblog-alpha-liveblog-14091332.html"
    },
    {
      title: "Stock Market Close: Sensex surges 1,682 pts, Nifty settles at 26,151; banks, IT shine",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-november-30-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-bond-yields-lg-electronics-share-price-tata-capital-stock-price-today-ipo-today-126113000082_1.html"
    },
    {
      title: "Market wrap, Nov 30: NIFTY50 crosses 26,100, SENSEX jumps 1,681 pts; ICICI Bank top gainer",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/market-wrap-nov-30-nifty-50-crosses-26-100-sensex-jumps-1-681-pts-icici-bank-top-gainer/article-204184/"
    },
    {
      title: "Nifty posts best November in 21 years; Sensex logs strongest monthly gain since April 2020",
      source: "Fortune India",
      url: "https://www.fortuneindia.com/markets/nifty-posts-best-november-in-21-years-sensex-logs-strongest-monthly-gain-since-april-2020/172999"
    },
    {
      title: "India's Nifty 50 turns positive for 2026 after best month in over six years",
      source: "Business Recorder (Reuters)",
      url: "https://www.brecorder.com/news/40451302/indias-nifty-50-turns-positive-for-2026-after-best-month-in-over-six-years"
    }
  ],

  ratio: {
    name: "Net Profit Margin",
    category: "Profitability / margin",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 318 = PDF p. 288). The comparison year is FY25, the prior-year column of the same statements, read on the same date one year earlier.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Net Profit Margin = profit for the year ÷ revenue from operations × 100. It answers the plainest question in the accounts: of every Rs 100 the company billed, how many rupees were left as profit after every expense, every depreciation charge, every interest payment and the tax bill? The numerator is what survives at the bottom of the Consolidated Statement of Profit and Loss and the denominator is the line at the top of the same statement, which is why the two must be read off the same page — mixing a consolidated revenue with a standalone profit is the most common way to get this ratio wrong.",
    formulaNote: "This is the first bottom-line margin in this series, and it is deliberately different from the operating margin that most screens show. Operating margin stops before other income, before the one-off items and before tax; net margin takes everything. For Infosys the gap between the two is wide and it is the whole point of the exercise: operating profit was squeezed in FY26 while net profit grew faster than revenue, because other income rose and because a one-off tax and labour-code charge landed in the year. The convention to hold on is the numerator: this page uses profit for the year including the non-controlling interest (Rs 29,474 crore), because that is the line the margin is measured against on the face of the statement, and shows the owners' share (Rs 29,440 crore) separately rather than silently substituting it.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the denominator",
        value: "Rs 1,78,650 crore",
        page: "p. 318"
      },
      {
        label: "Profit for the year, FY26 — the numerator, after tax and after the exceptional item",
        value: "Rs 29,474 crore",
        page: "p. 318"
      },
      {
        label: "Profit before exceptional item and tax, FY26 — for the one-off check",
        value: "Rs 41,284 crore",
        page: "p. 318"
      },
      {
        label: "Exceptional item, FY26 — impact of the Labour Codes, charged above the tax line",
        value: "Rs 1,289 crore",
        page: "p. 318"
      },
      {
        label: "Profit before tax, FY26 — after the exceptional item",
        value: "Rs 39,995 crore",
        page: "p. 318"
      },
      {
        label: "Tax expense, FY26 — current tax Rs 11,767 crore less deferred tax Rs 1,246 crore",
        value: "Rs 10,521 crore",
        page: "p. 318"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year denominator",
        value: "Rs 1,62,990 crore",
        page: "p. 318"
      },
      {
        label: "Profit for the year, FY25 — the prior-year numerator",
        value: "Rs 26,750 crore",
        page: "p. 318"
      },
      {
        label: "Profit attributable to owners of the Company, FY26 — the shareholders' share",
        value: "Rs 29,440 crore",
        page: "p. 319"
      },
      {
        label: "Basic earnings per share, FY26 — for the cross-read",
        value: "Rs 71.58",
        page: "p. 319"
      }
    ],
    working: "Step 1 — Take the numerator off the Consolidated Statement of Profit and Loss: profit for the year FY26 is Rs 29,474 crore, struck after the Rs 1,289 crore exceptional charge for the Labour Codes and after a tax expense of Rs 10,521 crore on a profit before tax of Rs 39,995 crore (printed p. 318, PDF p. 288). Step 2 — Take the denominator off the same statement: revenue from operations FY26 is Rs 1,78,650 crore (printed p. 318, PDF p. 288). Step 3 — Divide and express as a percentage: 29,474 ÷ 1,78,650 = 0.16498, so 16.50%. Step 4 — Repeat for FY25 on the same page: 26,750 ÷ 1,62,990 = 0.16412, so 16.41%. Step 5 — Take the difference: 16.50% less 16.41% is 9 basis points of expansion, in a year when revenue grew 9.6% (1,78,650 against 1,62,990) and profit grew 10.2% (29,474 against 26,750) — profit outgrew revenue, which is the only way a margin widens. Step 6 — Check the exceptional item's size: add the Rs 1,289 crore back to profit before tax to get Rs 41,284 crore; on the same tax charge of Rs 10,521 crore the profit would have been Rs 30,763 crore and the margin 17.22%, so the Labour Codes charge cost about 72 basis points of margin in FY26. That last figure is an illustration of the arithmetic, not a number the report prints.",
    result: "16.50% — Infosys kept about Rs 16.50 of every Rs 100 it billed in FY26, against Rs 16.41 in FY25, a 9 basis point improvement. In rupees the gap is small and the trend is not: profit rose Rs 2,724 crore, or 10.2%, on revenue that rose Rs 15,660 crore, or 9.6%. The reason the margin did not move more is visible two lines up the statement. Operating profit was squeezed — cost of sales rose faster than revenue, employee benefit expenses rose 10.6% to Rs 95,094 crore against revenue growth of 9.6%, and the total expense line rose 9.9% to Rs 1,41,688 crore — so the operating margin fell. What rescued the bottom line was below the operating line: other income rose to Rs 4,322 crore from Rs 3,600 crore, and the Rs 1,289 crore Labour Codes charge was the only exceptional item in the year. Strip that one-off out on an unchanged tax charge and the margin would have been 17.22%.",
    meaning: "Read alone, 16.5% says Infosys turns one rupee in six of revenue into profit — a genuinely high number for a business that employs 3.28 lakh people and bills by the hour, and the reason it can pay out 66% of earnings as dividends and still hold Rs 22,201 crore of cash with no borrowings. Read across years, it is a flat line pretending to be a stable one: the margin has sat between 16.4% and 17.1% for three years (16.5% FY26, 16.4% FY25, 17.1% FY24), so a 9 basis point move is noise, not a trend. Read against operating margin it is the interesting comparison — the gap between the two is what other income and one-offs do to a services P&L, and it is why a company can report falling operating margin and rising net margin in the same year without either number being wrong. The warning light for this ratio is a margin that holds only because other income is growing: other income is not repeatable the way a client contract is, and Rs 4,322 crore of it is now 2.4% of revenue.",
    crossCheck: "Three checks and two convention gaps. First, the internal arithmetic is exact: 39,995 less 10,521 is 29,474, which is the profit-for-the-year line, and 41,284 less the Rs 1,289 crore exceptional item is 39,995, which is the profit-before-tax line — the statement adds up to the rupee. Second, the revenue and profit lines reconcile to Infosys' own disclosures outside the annual report: its Three Year Overview data sheet prints revenue of Rs 1,78,650 crore and net profit of Rs 29,474 crore for FY26 and, in its own ratio block, Profit after tax / Revenue of 16.5% for FY26 and 16.4% for FY25 — exactly this page's result, to the decimal. Its Q4 FY26 fact sheet prints the same Rs 29,440 crore attributable profit and Rs 71.58 basic EPS. Third, Screener.in's consolidated profit and loss for Infosys shows Sales of Rs 1,78,650 crore and Net Profit of Rs 29,474 crore for the year ended March 2026, both matching the report; dividing them gives the same 16.50%. The first gap is the numerator convention: Screener prints Net Profit of Rs 29,474 crore, which is profit for the year including the Rs 34 crore belonging to non-controlling interests, and its EPS of Rs 72.59 is struck on a different share count from the report's Rs 71.58 on 411.28 crore weighted-average shares — so an investor comparing EPS across the two will see a Rs 1.01 difference that is a denominator difference, not an earnings one. The second gap is the margin that screens show: Screener's OPM of 24% is an operating margin on its own expense definition and is not comparable with this 16.5%, which is after other income, depreciation, interest and tax. This page uses profit for the year over revenue from operations, both from printed p. 318, because that is the pair the statement itself sets one above the other.",
    source: "Infosys Ltd, Integrated Annual Report 2025-26, Consolidated Financial Statements under Ind AS for the year ended 31 March 2026: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore in FY26 and Rs 1,62,990 crore in FY25, total expenses of Rs 1,41,688 crore, profit before exceptional item and tax of Rs 41,284 crore, the Rs 1,289 crore exceptional item for the impact of the Labour Codes, profit before tax of Rs 39,995 crore, current tax of Rs 11,767 crore and deferred tax of Rs (1,246) crore giving a tax expense of Rs 10,521 crore, and profit for the year of Rs 29,474 crore in FY26 and Rs 26,750 crore in FY25; Consolidated Statement of Profit and Loss (contd.), printed p. 319 (PDF p. 289), for profit attributable to owners of the Company of Rs 29,440 crore and basic earnings per share of Rs 71.58. Cross-checked against Infosys' Three Year Overview (IFRS) data sheet and its Q4 FY26 fact sheet, both of which print the same revenue, profit and a Profit after tax / Revenue ratio of 16.5% for FY26 and 16.4% for FY25, and against Screener.in's consolidated profit and loss for Infosys. All page numbers are the report's printed numbers, which run 30 ahead of the PDF."
  }
};
