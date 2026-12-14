const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Monday, 14 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 14 December 2026 close (3:30 PM IST), the first session of the week; the exchanges were shut on Saturday 13 and Sunday 14 December, so the previous close everywhere on this page is Friday 11 December 2026. Every week change on an index card is measured from that 11 December close, which for a Monday is the same session as the day move; the five spark values are the closes of 8, 9, 10, 11 and 14 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25931.5,
      dayChange: 9.7,
      dayChangePct: 0.04,
      weekChangePct: 0.04, // measured from the 11 December close of 25,921.80 — for a Monday this is the same session as the day move
      spark: [25935.35, 25963.35, 25719.45, 25921.8, 25931.5], // the five most recent closes: 8, 9, 10, 11 and 14 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,931.50, up 9.70 points or 0.04% from 25,921.80, in a session that gave back almost everything it made. The index opened at 25,989.15, touched 26,046.40 in the first hour and then slid to 25,798.10, before a last-hour bid in financials and healthcare pulled it back above Friday's close — a 248-point range that finished with a 9.7-point gain. Breadth was negative underneath: 24 of the 50 constituents rose, 26 fell. The drag was IT, FMCG and public-sector banks; the support was realty, pharma and healthcare. Sun Pharma +3.11% and Hindalco +2.03% led the 50, Trent -1.92%, ITC -1.65% and Infosys -1.55% led the fall. India VIX rose 0.81% to 14.97 on a 15.38 high. The index is 1.7% below its 52-week high of 26,373.20 and has still not closed above 26,000 since mid-November. (NSE's index watch file for the 25,931.50 close, the 25,989.15 open, the 26,046.40 high, the 25,798.10 low, the 25,921.80 previous close and the 24/26 breadth; The Hindu BusinessLine, Capital Market, Upstox, Business Standard, Angel One, Moneycontrol and researchandinvest for the identical close and the 9.70 points or 0.04%; ETBFSI-Reuters for the same figures; Upstox and Strota for the constituent moves; researchandinvest for the VIX level and range.)"
    },
    {
      name: "Nifty Next 50",
      close: 73366.35,
      dayChange: -246.2,
      dayChangePct: -0.33,
      weekChangePct: -0.33, // measured from the 11 December close of 73,612.55
      spark: [73773.25, 73678.75, 73414.5, 73612.55, 73366.35], // the five most recent closes: 8, 9, 10, 11 and 14 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,366.35, down 246.20 points or 0.33% from 73,612.55 — the worst of this page's five cards on the day and the only one of the large-cap pair to fall. It opened at 73,781.95, made a high of 73,799.30 early and a low of 73,053.55, and closed 437 points off the high. The move is a rotation story rather than a sell-off: the Next 50 is heavy in PSU banks and capital-goods names, and PSU Bank was the day's worst sector at -2.59% while the defensives that led — realty, pharma, healthcare — are barely represented in this index. Union Bank of India -5.05% and PNB -4.01% are both Next 50 members and both fell on the Supreme Court's pension-revision order. Tata Communications +8.64% was the index's best stock and a top-five Nifty 500 gainer. It is 2.2% below its 52-week high of 75,000.40. (NSE's index watch file for the 73,366.35 close, the -0.33%, the 73,781.95 open, the 73,799.30 high, the 73,053.55 low, the 73,612.55 previous close and the 75,000.40 52-week high; LiveMint for the -246.20 points; researchandinvest, ET and flashfinance for the same -0.33%; Alphave and LiveMint for the Tata Communications close.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22825.1,
      dayChange: 8.3,
      dayChangePct: 0.04,
      weekChangePct: 0.04, // measured from the 11 December close of 22,816.80
      spark: [22980.35, 22965.2, 22787.6, 22816.8, 22825.1], // the five most recent closes: 8, 9, 10, 11 and 14 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,825.10, up 8.30 points or 0.04% from 22,816.80 — a third straight session of gains, and a marginally better day than the Nifty 50 on points even though both printed 0.04%. The range was wide against the close: a 22,885.50 open, a 22,915.70 high and a 22,747.45 low, so the index spent the afternoon recovering. Mid-caps were the beneficiary of the day's rotation into pharma, healthcare and realty, which are mid-cap-heavy sectors, and the offset was PSU banks, which are not. Endurance Technologies +7.69% and Minda Corporation +7.85% — both in this index — were top-five Nifty 500 gainers, and Paradeep Phosphates +7.64% is a mid-cap chemicals name. It is 3.5% below its 52-week high of 23,647.50. (NSE's index watch file for the 22,825.10 close, the +0.04%, the 22,885.50 open, the 22,915.70 high, the 22,747.45 low, the 22,816.80 previous close and the 23,647.50 52-week high; LiveMint for the +8.30 points; Capital Market, researchandinvest and flashfinance for the same +0.04%; flashfinance's Nifty 500 gainers table for the three constituent moves.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18078.8,
      dayChange: -8.15,
      dayChangePct: -0.05,
      weekChangePct: -0.05, // measured from the 11 December close of 18,086.95
      spark: [18167.9, 18253.1, 18130.7, 18086.95, 18078.8], // the five most recent closes: 8, 9, 10, 11 and 14 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,078.80, down 8.15 points or 0.05% from 18,086.95, on a 18,161.35 open, an 18,193.20 high and an 18,056.05 low — the close was 114 points under the high, so the small-cap tape faded through the afternoon in step with the benchmark. The damage was narrow and specific rather than broad: the small-cap platform's biggest falls were single names with their own news, Ola Electric -7.16%, Emmvee Photovoltaic -5.29% and Sterlite Technologies -4.99%, while the day's best stocks were also small-caps — Avanti Feeds +10.42%, Minda Corporation +7.85% and Paradeep Phosphates +7.64%. That mix is why the index finished almost exactly flat while the individual moves around it were large. It is 2.5% below its 52-week high of 18,551.00. (NSE's index watch file for the 18,078.80 close, the -0.05%, the 18,161.35 open, the 18,193.20 high, the 18,056.05 low, the 18,086.95 previous close and the 18,551.00 52-week high; LiveMint for the -8.15 points; Capital Market, researchandinvest, ET and flashfinance for the same -0.05%; flashfinance's Nifty 500 tables for every constituent move named above.)"
    },
    {
      name: "BSE SME Index",
      close: 113773.63,
      dayChange: 100.19,
      dayChangePct: 0.09,
      weekChangePct: 0.09, // measured from the 11 December close of 1,13,673.44
      spark: [113748.28, 114231.32, 113426.44, 113673.44, 113773.63], // the five most recent closes: 8, 9, 10, 11 and 14 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,13,773.63, up 100.19 points or 0.09% from 1,13,673.44 — a second straight gain on the SME platform and the only one of the five cards to rise on the day by more than a rounding error. It opened at 1,13,938.77, ran to 1,14,389.00 and dipped to 1,13,619.54, so the index spent the session above and below Friday's close and finished near the middle of a 770-point band. Breadth was exactly even on the ET print at 95 advances and 95 declines, which is what a 0.09% close looks like underneath. The platform is still 7.8% below its 52-week high of 1,23,353.65 and has been the weakest corner of this market since November. (LiveMint and InCred Money for the 1,13,773.63 close and the +100.19 points or 0.09%, both printed after the 3:30 PM close; the Economic Times index page for the 1,13,938.77 open, the 1,14,389.00 high, the 1,13,719 low area, the 1,13,673.44 previous close and the 95/95 breadth; Upstox and BSE Indices for the 11 December close of 1,13,673.44 and the 10 December close of 1,13,426.44 used in the spark.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty ends 9.70 points up at 25,931.50 and the Sensex 2.64 points down at 84,602.55 as PSU banks lose 2.59% on a Supreme Court pension order and realty, pharma and healthcare carry the tape",
    summary: "A flat close that hid a 4.09-percentage-point spread between the best and worst sector. The Nifty opened at 25,989.15, touched 26,046.40 and then fell to 25,798.10 as public-sector banks were sold, before a last-hour bid in financials and healthcare lifted it back to a 9.70-point gain. The Sensex never recovered: it opened at 84,916.24, ran to 84,980.45 and closed 2.64 points lower at 84,602.55, 378 points off the high. The trigger for the worst sector was legal, not cyclical — the Supreme Court directed public-sector banks to revise retirees' pensions on the RBI formula with arrears from 1 March 2019, and ICICI Securities put the sector's extra annual cost at about Rs 3,524 crore. Union Bank of India fell 5.05%, PNB 4.01%, Central Bank of India 3.88%, Canara Bank 3.58% and Bank of India 3.34%; Nifty PSU Bank closed at 9,593.90 with all 12 constituents lower. Realty +1.46% to 960.35 with 8 of 10 up, Healthcare +1.37% and Pharma +1.32% were the gainers, and IT -0.74% and FMCG -0.71% the other losers. Breadth was weak: 216 of 497 Nifty 500 stocks rose and 281 fell. Two things landed after the bell — November CPI at 6.17% against 6.09% in October, above the RBI's 6% ceiling for a second month, with food inflation at 9.04%, and WPI at 11.92%. Brent rose 1.4% to $86 after Friday's four-month low. InterGlobe Aviation fell 1.21% after cancelling 287 flights when a global Microsoft Azure outage hit its reservation and check-in systems. (NSE and Capital Market for every index level, sector percentage and breadth count above; The Hindu BusinessLine and ETBFSI-Reuters for the CPI and WPI prints; Business Standard, Upstox, Angel One, Moneycontrol, India Today and The Tribune for the constituent moves, the Supreme Court order and the IndiGo disruption; phoenixscreener for the Rs 3,524 crore sector cost estimate and the Patanjali buyback news.)",
    stats: ["Nifty +0.04%", "Sensex -0.003%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
,
    {
      date: "2026-12-14",
      label: "Mon 14 Dec",
      niftyClose: 25931.5,
      niftyChangePct: 0.04,
      sensexChangePct: 0.0,
      note: "A flat close over a violent intraday range. The Nifty rose 9.70 points or 0.04% to 25,931.50 from a 25,989.15 open, having touched 26,046.40 early and 25,798.10 in the afternoon — a 248-point band that ended almost exactly where it started. The Sensex fell 2.64 points to 84,602.55, between 84,098.32 and 84,980.45. The sector spread was the story: Nifty PSU Bank -2.59% to 9,593.90 with all 12 constituents down, after the Supreme Court ordered pension revision for bank retirees on the RBI formula with arrears from 1 March 2019; Union Bank of India -5.05%, PNB -4.01%, Central Bank of India -3.88%, Canara Bank -3.58% and Bank of India -3.34%. Against that, Realty +1.46% to 960.35 (8 up, 2 down), Healthcare +1.37% to 18,667.55 and Pharma +1.32% to 30,623.25 led, with Media +0.76%. IT fell 0.74% to 33,937.50 with Infosys -1.55% and TCS lower, and FMCG fell 0.71% to 48,800.55 with ITC -1.65% and Trent -1.92% the Nifty's two worst stocks. Breadth was negative: 216 of 497 Nifty 500 stocks up and 281 down, median move -0.22%. The broader market held better than the benchmark — Midcap 150 +0.04% to 22,825.10, Smallcap 250 -0.05% to 18,078.80, Nifty 500 -0.02% to 24,223.10, BSE SME +0.09% to 1,13,773.63 — and India VIX rose 0.81% to 14.97. After the close, November CPI printed 6.17% against 6.09% in October, above the RBI's upper tolerance limit for a second month, with food inflation at 9.04%; WPI softened to 11.92%. InterGlobe Aviation ended 1.21% lower after cancelling 287 flights on a global Microsoft Azure outage. (NSE's index watch file and Capital Market for the benchmark closes, points and percentages; The Hindu BusinessLine, ETBFSI-Reuters, The Tribune and India Today for the CPI, WPI, Brent and Azure details; researchandinvest and Angel One for every sector level and change above; flashfinance for the Nifty 500 breadth of 216/281 and the median move; Upstox and Strota for the Nifty 50 constituent moves.)"
    }
  ],

  sectors: [
    {
      name: "Nifty Realty",
      changePct: 1.46,
      note: "960.35, up 1.46% and the best sector of the day, with 8 of its 10 constituents higher. It is the purest expression of the session's rotation: the money that left PSU banks went into rate-sensitive domestic cyclicals, and realty is the most rate-sensitive of them. Lodha Developers +4.44% at Rs 1,259.20, Godrej Properties +3.28% at Rs 1,911.00 and Sunteck Realty +3.90% at Rs 343.60 did the work; Anant Raj -4.14% was the exception. The index is up 5.88% over a month even after November's rate rise. (Angel One for the 960.35 close, the +1.46% and the 8/2 breadth; researchandinvest and ET for the identical level; flashfinance's Nifty 500 gainers table for the constituent moves; researchandinvest's Nifty 500 losers table for Anant Raj.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 1.37,
      note: "18,667.55, up 1.37% on 15 advances to 5 declines — the second-best sector and the one with the cleanest breadth. The buying was in hospitals and diagnostics rather than in the large-cap pharma names: Aster DM +3.94% at Rs 824.85, Global Health (Medanta) +2.82% at Rs 1,523.40, Fortis +2.79% at Rs 892.80, Poly Medicure +3.30% and Syngene +3.09%. Healthcare is up 23.95% over twelve months, the second-best one-year return of the 16 large sectors, and it is now the most expensive on median P/E at 53.5. (Angel One for the 18,667.55 close, the +1.37% and the 15/5 breadth; Capital Market and flashfinance for the same percentage; flashfinance's Nifty 500 gainers table for every constituent move and the 53.5 median P/E.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 1.32,
      note: "30,623.25, up 1.32% or 398.80 points on 14 advances to 6 declines, and up 31.65% over twelve months — the best one-year return of the 16 large sectors. Sun Pharma, the index's biggest constituent, did most of the lifting: +3.32% at Rs 1,991.00, and the top Sensex gainer at +3.11% on that index's own weighting. Neuland Laboratories +4.87% at Rs 23,055.00 and Natco Pharma +4.62% at Rs 846.25 added to it. The sector's median P/E of 35.0 is well above the market's, which is why it needs a rotation day to outperform rather than just a flat one. (Angel One for the 30,623.25 close, the +1.32% and the 14/6 breadth; ET's all-indices table for the +398.80 points and the 30,224.45 previous close; Capital Market and flashfinance for the same percentage; flashfinance's Nifty 500 gainers table for the constituent moves and the 35.0 median P/E.)"
    },
    {
      name: "Nifty Media",
      changePct: 0.76,
      note: "1,652.65, up 0.76% on 24 advances to 37 declines — the percentage looks better than the breadth, which is what happens when one or two heavyweights carry a small index. It rose 7.45% over three months but is down 4.58% over one month, so this is a bounce inside a downtrend rather than a turn. PVR INOX +2.43% at Rs 1,687.00 was among the day's better media names. (researchandinvest and ET for the 1,652.65 close and the +0.76%; Capital Market and DSIJ for +0.79% on their provisional prints; flashfinance for the 24/37 breadth and the 1M and 3M returns; flashfinance's Nifty 500 gainers table for PVR INOX.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: 0.33,
      note: "32,039.75, up 0.33% — and the reason the Nifty finished green. The last-hour bid that pulled the benchmark off 25,798 was concentrated here: the private banks are the sector least exposed to the Supreme Court's pension order, which falls on public-sector banks, so money rotated from one to the other inside banking rather than leaving the sector. HDFC Bank, Kotak Mahindra Bank and Bajaj Finance all closed higher on the Sensex. (researchandinvest for the 32,039.75 close, the +0.33% and the 31,932.85 previous close; India Today and BusinessLine for the late buying in private banks; flashfinance for the 11/30 breadth in the broader Bank index.)"
    },
    {
      name: "Nifty Metal",
      changePct: 0.3,
      note: "11,676.60, up 0.30% on 56 advances to 109 declines — the same pattern as media, a positive index over negative breadth, because the gains were in the large names and the losses were everywhere else. Hindalco +2.03% at Rs 923.80 was the second-best Nifty 50 stock of the day; Vedanta Iron and Steel +3.58% was among the Nifty 500's better performers. The sector is still down 8.95% over a month and 13.06% over three, the worst three-month return of the 16 large sectors, so one green day does not change the trend. (researchandinvest and ET for the 11,676.60 close and the +0.30%; flashfinance for the 56/109 breadth and the 1M and 3M returns; Upstox and Strota for the Hindalco close; flashfinance's Nifty 500 gainers table for Vedanta Iron and Steel.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 0.2,
      note: "28,977.75, up 0.20% on 92 advances to 128 declines. The index is broader than banking and includes the asset managers and brokerages, and they were the day's quiet winners: Angel One +4.72% at Rs 406.00, CAMS +4.70% at Rs 762.40, Nippon Life India AMC +4.55% at Rs 1,061.20, Kfin Technologies +2.95%, HDFC AMC +2.81%, CDSL +2.57% and IREDA +2.79% were all in the Nifty 500's top 30. Capital-markets names rally when the tape is flat and volumes are high, and Monday's turnover was high enough. (researchandinvest for the 28,977.75 close, the +0.20% and the 28,920.05 previous close; Capital Market and flashfinance for the same percentage; flashfinance for the 92/128 breadth; flashfinance's Nifty 500 gainers table for every constituent move named.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: -0.08,
      note: "9,367.75, down 0.08% on 98 advances to 182 declines. This is the index that carries the airports, the roads and the EPC contractors, and it was where the day's second-largest single-stock damage sat: GMR Airports -3.52% at Rs 92.93 on Rs 3,048 crore of traded value, the highest turnover of any Nifty 500 loser; Afcons Infrastructure -4.57%, KEC International -3.88% and Anant Raj -4.14% followed. On the other side, Lodha +4.44% and Godrej Properties +3.28% were the realty names inside it. (researchandinvest for the 9,367.75 close, the -0.08% and the 9,374.95 previous close; flashfinance for the same percentage and the 98/182 breadth; researchandinvest's and flashfinance's Nifty 500 losers tables for GMR, Afcons and KEC; flashfinance's gainers table for Lodha and Godrej Properties.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.09,
      note: "28,675.75, down 0.09% on 43 advances to 74 declines, and a session of two halves inside one sector. The two-wheeler and component names that the market wanted were up hard — Endurance Technologies +7.69% at Rs 2,970.00 and Minda Corporation +7.85% at Rs 780.60, both top-five Nifty 500 gainers, with Motherson Sumi Wiring +3.45% and Force Motors +4.18% behind them. The names it did not want were the big original equipment makers: Hero MotoCorp -4.45% at Rs 5,257.50 and Tata Motors -3.05% at Rs 413.40. Bajaj Auto +1.44% was the exception among the large caps. (researchandinvest for the 28,675.75 close, the -0.09% and the 28,700.35 previous close; Capital Market and DSIJ for the same percentage; flashfinance for the 43/74 breadth; flashfinance's Nifty 500 gainers and losers tables for every constituent move named.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.12,
      note: "36,657.00, down 0.12% on 15 advances to 18 declines — a genuinely split sector with thin breadth either way. Brent's 1.4% rebound to $86 after Friday's four-month low helped the upstream names and hurt the refiners, and Chennai Petroleum -4.16% at Rs 1,125.90 was in the Nifty 500's bottom ten. The sector is up only 4.90% over twelve months and has just 3% of its stocks above their 200-day moving average, the weakest trend reading of the 16 large sectors. (researchandinvest for the 36,657.00 close, the -0.12% and the 36,702.10 previous close; flashfinance for the same percentage, the 15/18 breadth and the 3% above 200-DMA; researchandinvest's Nifty 500 losers table for Chennai Petroleum; ETBFSI-Reuters for the Brent move.)"
    },
    {
      name: "Nifty Chemicals",
      changePct: -0.15,
      note: "Down 0.15% on 41 advances to 119 declines, but with the day's most surprising single winner inside it: Paradeep Phosphates +7.64% at Rs 148.45 on Rs 1,078 crore of traded value, the fifth-biggest Nifty 500 gain. Navin Fluorine +2.81% at Rs 11,726.00 and Coromandel International +2.81% at Rs 2,049.50 followed, so the fertiliser and speciality names were bid while the bulk of the sector was not. It is up 4.00% over a month but down 1.31% over three. (flashfinance for the -0.15%, the 41/119 breadth and the 1M and 3M returns; flashfinance's Nifty 500 gainers table for Paradeep, Navin Fluorine and Coromandel; researchandinvest and ET for the same direction on the day.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -0.19,
      note: "Down 0.19% on 47 advances to 85 declines. The sector carries the white goods, the jewellery and the consumer electricals names, and the day's rotation away from consumption was visible in it: Crompton Greaves Consumer Electricals +2.47% at Rs 207.72 was the exception, while Thangamayil Jewellery -3.08% at Rs 3,542.00 was in the Nifty 500's bottom 25. It is down 0.80% over a month and 1.97% over three, and trades at a median P/E of 30.7. (flashfinance for the -0.19%, the 47/85 breadth, the 1M and 3M returns and the 30.7 median P/E; flashfinance's Nifty 500 gainers table for Crompton; flashfinance's Nifty 500 losers table for Thangamayil.)"
    },
    {
      name: "Nifty India Defence",
      changePct: -0.2,
      note: "Down 0.20% on just 6 advances to 22 declines — the weakest breadth of any sector that did not fall more than a quarter of a percent, which tells you the losses were small and spread out. Zen Technologies -3.98% at Rs 1,914.60 was the sector's biggest fall. Defence is still the second-best one-year sector at +24.40% and the most expensive on the page at a 66.8 median P/E, with 70% of its stocks above their 200-day moving average; a 0.20% down day is noise against that. (flashfinance for the -0.20%, the 6/22 breadth, the 1Y return, the 66.8 median P/E and the 70% above 200-DMA; researchandinvest's Nifty 500 losers table for Zen Technologies.)"
    },
    {
      name: "Nifty Bank",
      changePct: -0.25,
      note: "64,391.65, down 0.25% or 161.25 points from 64,552.90, between a 64,682.60 high and a 63,899.45 low. The headline number badly understates what happened inside it: the index's 12 public-sector constituents fell between 2.6% and 5.1% while its private constituents rose, so the aggregate is a wash between two opposite moves. Breadth was 11 up to 30 down across the 41 tracked banking stocks. Bajaj Finance and Kotak Mahindra Bank higher, SBI -1.42% lower. (researchandinvest for the 64,391.65 close, the -0.25%, the 64,682.60 high, the 63,899.45 low and the 64,552.90 previous close; ET's all-indices table for the -161.25 points; flashfinance for the 11/30 breadth; Upstox and Strota for the constituent moves.)"
    },
    {
      name: "Nifty Services Sector",
      changePct: -0.25,
      note: "33,860.65, down 0.25% from 33,944.35, between 34,046.95 and 33,717.50. The index is dominated by IT services and the consumer-internet names, and both were sold: Infosys -1.55% and TCS lower inside IT, Swiggy -5.99% at Rs 204.21 as traders took profit on a 23% three-session rally, and Ola Electric -7.16% at Rs 30.99. Against that, the day's best stock, Avanti Feeds +10.42%, is not in this index at all. (researchandinvest for the 33,860.65 close, the -0.25%, the 34,046.95 high, the 33,717.50 low and the 33,944.35 previous close; Upstox for the Infosys move; phoenixscreener for the Swiggy profit-taking explanation; researchandinvest's Nifty 500 losers table for Swiggy and Ola Electric.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: -0.38,
      note: "Down 0.38% on 9 advances to 37 declines — the worst breadth of any sector on the page short of PSU Bank, and a direct read on Brent's 1.4% bounce to $86. A higher crude price is a cost for the refiners and the city-gas distributors and a revenue line for the upstream producers, and the market treated it as a cost: Chennai Petroleum -4.16% and the gas names mixed, with Mahanagar Gas +3.08% at Rs 1,112.30 and Vedanta Oil and Gas +2.49% at Rs 29.65 the exceptions. It is down 1.66% over a month. (flashfinance for the -0.38%, the 9/37 breadth and the 1M return; researchandinvest's Nifty 500 losers table for Chennai Petroleum; flashfinance's Nifty 500 gainers table for Mahanagar Gas and Vedanta Oil and Gas; ETBFSI-Reuters for Brent at $86.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.71,
      note: "48,800.55, down 0.71% from 49,150.25 on 4 advances to 11 declines, and home to the Nifty's two worst stocks: ITC -1.65% at Rs 300.45 and Trent -1.92% at Rs 3,163.00. Patanjali Foods +6.13% at Rs 353.95 was the sector's one bright spot and the sixth-biggest Nifty 500 gain, after the company said its board will meet on 16 December to consider a share buyback. A 6.17% CPI print with food inflation at 9.04% is not a helpful backdrop for a sector that cannot pass costs on quickly. (researchandinvest for the 48,800.55 close, the -0.71% and the 49,150.25 previous close; Angel One for the 4/11 breadth; Capital Market and flashfinance for the same percentage; Upstox and Strota for ITC and Trent; phoenixscreener for the Patanjali buyback.)"
    },
    {
      name: "Nifty IT",
      changePct: -0.74,
      note: "33,937.50, down 0.74% or 254.10 points from 34,191.60, between a 34,345.80 high and a 33,845.45 low, on 5 advances to 5 declines. It gave back part of last week's 3.85% gain: Infosys -1.55% at Rs 1,185.30, TCS lower, Tata Elxsi -3.04% at Rs 3,796.00 in the Nifty 500's bottom 25, and Cyient +2.67% and Tata Technologies +2.26% the exceptions. The sector is still 10.87% down over twelve months, the worst one-year return on the page, and trades at a 21.9 median P/E. (researchandinvest for the 33,937.50 close, the -0.74%, the 34,345.80 high, the 33,845.45 low and the 34,191.60 previous close; ET's all-indices table for the -254.10 points; Angel One for the 5/5 breadth; flashfinance for the 1Y return and the 21.9 median P/E; Upstox and Strota for Infosys; researchandinvest's Nifty 500 losers table for Tata Elxsi.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -2.59,
      note: "9,593.90, down 2.59% or 254.86 points from 9,848.75 — the worst sector by 1.85 percentage points — with all 12 constituents lower and not one advance. The cause was the Supreme Court's direction that public-sector banks revise retirees' pensions on the RBI formula, with arrears applicable retrospectively from 1 March 2019; ICICI Securities put the sector's additional annual liability at about Rs 3,524 crore, and the market priced it as a permanent hit to book value rather than a one-off. Union Bank of India -5.05% at Rs 202.56, PNB -4.01% at Rs 144.89, Central Bank of India -3.88% at Rs 34.22, Canara Bank -3.58% at Rs 131.13 and Bank of India -3.34% at Rs 173.11 led the fall; Bank of Maharashtra -2.97% followed. The 4.09-percentage-point gap to realty was the day's whole story. (Angel One for the 9,593.90 close, the -2.59% and the 0/12 breadth; ET's all-indices table for the -254.86 points and the 9,848.75 previous close; Wealthy for the 9,593.9 close and the constituent moves; Capital Market and ETBFSI-Reuters for the Supreme Court order and the ICICI Securities estimate; flashfinance's Nifty 500 losers table for the prices.)"
    },
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Avanti Feeds",
        changePct: 10.42,
        cap: "Smallcap",
        note: "Rs 793.90, up 10.42% from Friday's close — the biggest gain in the Nifty 500 — on Rs 2,248 crore of traded value and a market cap of about Rs 9,837 crore. It is a shrimp-feed and processed-food exporter, and it rose with the rest of the aqua and frozen-food complex rather than on company news; there was no filing behind the move. The stock has been volatile: it is up about 10% today after a weak November, and the day's turnover was several times its recent average. Two other prints exist for the same close — a 3:30 PM feed showing Rs 798.70 and +11.09%, and an intraday 15:41 reading of the same Rs 793.90 at +10.42% — so the exact percentage is source-dependent, but the ranking is not. (flashfinance's Nifty 500 top-gainers table for the Rs 793.90, the +10.42%, the Rs 2,248 crore traded value and the Rs 9,837 crore market cap; LiveMint's Nifty 500 positive-contributors table for the identical Rs 793.90 and +10.42%; Alphave's NSE close table for the alternative Rs 798.70 and +11.09%.)"
      },
      {
        name: "Tata Communications",
        changePct: 8.64,
        cap: "Midcap",
        note: "Rs 1,884.30, up 8.64% or Rs 149.90 — the second-biggest Nifty 500 gain and the best performer in the Nifty Next 50, which fell 0.33% on the day. It is a digital-infrastructure and connectivity business, so it sat on the right side of the session's rotation out of IT services and into the data and network names. The move was worth Rs 518 crore of traded value. It is one of the few large names in this market that has kept rising while the IT index lost 10.87% over twelve months. (Alphave's NSE close table for the Rs 1,884.30 and the +8.64%; LiveMint's Nifty 500 positive-contributors table for the same Rs 1,884.30 and +8.64%, and the Rs 149.90 point change; flashfinance's Nifty 500 top-gainers table for the Rs 518 crore traded value and the Rs 47,438 crore market cap; the same sources for the Nifty Next 50's -0.33% day.)"
      },
      {
        name: "Minda Corporation",
        changePct: 7.85,
        cap: "Smallcap",
        note: "Rs 780.60, up 7.85% or Rs 56.80, on Rs 528 crore of traded value and a market cap of about Rs 13,933 crore. It makes auto components — wiring harnesses, security systems, die-castings — and it rose with the component makers rather than with the vehicle manufacturers: Endurance Technologies +7.69% and Motherson Sumi Wiring +3.45% were higher while Hero MotoCorp -4.45% and Tata Motors -3.05% fell. That split inside Nifty Auto, which closed -0.09%, is the cleanest read of the day's stock-level rotation. (Alphave's NSE close table for the Rs 780.60 and the +7.85%; LiveMint's Nifty 500 positive-contributors table for the same Rs 780.60, the +7.85% and the Rs 56.80 point change; flashfinance's Nifty 500 top-gainers table for the Rs 528 crore traded value and the Rs 13,933 crore market cap, and its losers table for Hero MotoCorp and Tata Motors.)"
      },
      {
        name: "Endurance Technologies",
        changePct: 7.69,
        cap: "Midcap",
        note: "Rs 2,970.00, up 7.69% or Rs 212.20 — the fourth-biggest Nifty 500 gain, on Rs 960 crore of traded value and a market cap of about Rs 32,924 crore. It is the largest listed Indian maker of aluminium die-castings and suspension for two-wheelers, and its move with Minda Corporation and Motherson Sumi Wiring is a single trade: buy the component supply chain, sell the vehicle brands. The 3:30 PM feed prints Rs 2,970.40 at +7.71%, a rupee-level difference that does not change the ranking. (LiveMint's Nifty 500 positive-contributors table for the Rs 2,970.00, the +7.69% and the Rs 212.20 point change; flashfinance's Nifty 500 top-gainers table for the same Rs 2,970.00 and +7.69%, the Rs 960 crore traded value and the Rs 32,924 crore market cap; Alphave's NSE close table for the alternative Rs 2,970.40 and +7.71%.)"
      },
      {
        name: "Paradeep Phosphates",
        changePct: 7.64,
        cap: "Smallcap",
        note: "Rs 148.45, up 7.64% or Rs 10.54, on Rs 1,078 crore of traded value — the fifth-biggest Nifty 500 gain and the highest turnover of any of the day's top five — on a market cap of about Rs 14,157 crore. It makes phosphatic fertilisers, and it rose with Coromandel International +2.81% and the rest of the fertiliser complex while Nifty Chemicals as a whole fell 0.15% on 41 advances to 119 declines. Fertiliser demand is a monsoon and subsidy story, not a market-beta story, which is why it can gain 7.6% on a day the index is flat. An intraday print showed +12.16% at Rs 154.68 earlier in the session, so it gave back part of the move into the close. (Alphave's NSE close table for the Rs 148.45 and the +7.64%; LiveMint's Nifty 500 positive-contributors table for the same Rs 148.45, the +7.64% and the Rs 10.54 point change; flashfinance's Nifty 500 top-gainers table for the Rs 1,078 crore traded value, the Rs 14,157 crore market cap and the Coromandel close; Strota's intraday table for the earlier Rs 154.68 and +12.16%.)"
      }
    ],
    losers: [
      {
        name: "Ola Electric Mobility",
        changePct: -7.16,
        cap: "Smallcap",
        note: "Rs 30.99, down 7.16% or Rs 2.39 — the biggest fall in the Nifty 500 — on Rs 254 crore of traded value and 8.19 crore shares changing hands, the heaviest volume of any of the day's losers. There was no company announcement behind it; the stock has been the market's favourite short in the electric two-wheeler space and it trades near the bottom of its 52-week range of Rs 22.25 to Rs 49.05. One feed prints a steeper -7.52% at Rs 30.87 on Rs 260 crore, which is the same move on a slightly earlier snapshot. (researchandinvest's Nifty 500 top-losers table for the Rs 30.99, the -7.16%, the 8.19 crore shares, the Rs 254 crore traded value and the 52-week range; LiveMint's Nifty 500 negative-contributors table for the same Rs 30.99 and -7.16%; flashfinance's Nifty 500 top-losers table for the alternative Rs 30.87, -7.52% and Rs 260 crore.)"
      },
      {
        name: "Swiggy",
        changePct: -5.99,
        cap: "Midcap",
        note: "Rs 204.21, down 5.99% or Rs 13.02, on Rs 2,217 crore of traded value and 10.76 crore shares — the second-biggest Nifty 500 fall and, in rupee terms, the day's most expensive single stock to own. The cause was profit-taking, not news: the stock had risen about 23% over the previous three sessions after the company said it would change how its Instamart quick-commerce business runs in smaller cities, and Monday gave back a quarter of that. It is still 9.4% higher over twenty days and 51% below its 52-week high of Rs 421.60. (flashfinance's Nifty 500 top-losers table for the Rs 204.21, the -5.99%, the Rs 2,217 crore traded value and the Rs 10.76 crore shares; LiveMint's negative-contributors table for the same Rs 204.21 and -5.99%; researchandinvest's top-losers table for the Rs 421.60 52-week high; phoenixscreener for the profit-taking explanation and the 20-day +9.4%.)"
      },
      {
        name: "Cupid",
        changePct: -5.64,
        cap: "Smallcap",
        note: "Rs 438.95, down 5.64% or Rs 26.25 — the third-biggest Nifty 500 fall — after a run that had taken it from Rs 67.42 to a 52-week high of Rs 475.00. It makes condoms and contraceptive devices for institutional and export buyers, and it has been one of the small-cap market's most violent movers this year; a 5.6% down day after that run is ordinary volatility rather than a change in the business. A second feed prints Rs 437.75 at -5.90%, a rupee-level difference. (flashfinance's Nifty 500 top-losers table for the Rs 438.95 and the -5.64%; LiveMint's negative-contributors table for the same Rs 438.95, the -5.64% and the Rs 26.25 point change; researchandinvest's top-losers table for the alternative Rs 437.75, the -5.90% and the Rs 67.42 to Rs 475.00 52-week range.)"
      },
      {
        name: "Emmvee Photovoltaic Power",
        changePct: -5.29,
        cap: "Smallcap",
        note: "Rs 247.00, down 5.29% or Rs 13.80, on Rs 54 crore of traded value — a small, recently listed solar-cell manufacturer, and one of the stocks where a 5% move says more about liquidity than about news. It sits between a 52-week low of Rs 171.51 and a high of Rs 371.55, so it is 33% below its high and 44% above its low: a stock in the middle of its own range, drifting with the sentiment on solar manufacturing capacity rather than with the index. (researchandinvest's Nifty 500 top-losers table for the Rs 247.00, the -5.29% and the 52-week range; LiveMint's negative-contributors table for the same Rs 247.00, the -5.29% and the Rs 13.80 point change; flashfinance's Nifty 500 top-losers table for the Rs 54 crore traded value and the alternative -5.21% at Rs 247.20.)"
      },
      {
        name: "Union Bank of India",
        changePct: -5.05,
        cap: "Largecap",
        note: "Rs 202.56, down 5.05% or Rs 10.78, on Rs 528 crore of traded value and a market cap of about Rs 1,58,229 crore — the biggest of the public-sector banks to fall and the clearest read on the Supreme Court's pension order. The court directed that retirees' pensions be revised on the RBI formula with arrears from 1 March 2019, and the market treated the resulting liability as a permanent charge against book value. It was one of five PSU banks in the Nifty 500's bottom ten, alongside PNB -4.01%, Central Bank of India -3.88%, Canara Bank -3.58% and Bank of India -3.34%, and Nifty PSU Bank closed 2.59% lower with all 12 constituents down. (researchandinvest's Nifty 500 top-losers table for the Rs 202.56, the -5.05%, the Rs 10.78 point change and the Rs 528 crore traded value; LiveMint's negative-contributors table and phoenixscreener's F&O table for the identical Rs 202.56 and -5.05%; flashfinance's top-losers table for the Rs 1,58,229 crore market cap; Business Standard and ETBFSI-Reuters for the Supreme Court order and the arrears date.)"
      }
    ],
    source: "Nifty 500 constituents as NSE lists them, ranked by the day's change from the 11 December 2026 close. Prices, percentages and traded value from flashfinance's Nifty 500 top-gainers and top-losers tables (as of 15:45-15:50 IST), LiveMint's Nifty 500 positive- and negative-contributors tables (15:41 IST), researchandinvest's NIFTY 500 top-losers table (16:08 IST) and Alphave's NSE close table (3:30 PM IST); where those feeds disagree by a few paise or a tenth of a percentage point, the figure carried by two of them is used and the alternative is noted in the stock's own note. The size band on each stock is by market cap on a simple three-way split used consistently across this page — above Rs 1,00,000 crore is Largecap, Rs 30,000 crore to Rs 1,00,000 crore is Midcap, below Rs 30,000 crore is Smallcap — not Nifty's own index-membership classification. Market caps are flashfinance's column and are quoted as printed."
  },

  watch: [
    {
      title: "Tuesday is the first session that trades on a 6.17% CPI print, and the number is above the RBI's ceiling for a second month",
      detail: "November consumer inflation came in at 6.17%, up from 6.09% in October, and food inflation at 9.04% from 8.94% — both released after Monday's close, so neither is in the 25,931.50 print. The RBI's mandate is 2% to 6%, and this is the second consecutive month outside it, after the central bank raised rates 75 basis points through the autumn. That makes Tuesday a test of whether the market reads the number as a lagging read on old crude prices — Brent fell to a four-month low on Friday before bouncing 1.4% to $86 on Monday — or as a reason to expect another hike. Watch the rate-sensitive sectors first: realty +1.46% and private banks +0.33% were Monday's winners and both are the first to reprice."
    },
    {
      title: "The PSU bank pension liability is not a one-day story — the arrears run back to March 2019",
      detail: "Nifty PSU Bank fell 2.59% with all 12 constituents lower after the Supreme Court ordered pension revision on the RBI formula with retrospective arrears from 1 March 2019. ICICI Securities' estimate of about Rs 3,524 crore a year for the sector is the recurring cost; the one-off catch-up payment for six years of arrears is the number the market has not yet been given, and it will arrive with each bank's own disclosure. Union Bank of India -5.05%, PNB -4.01% and Canara Bank -3.58% were sold hardest. The index closed at 9,593.90 and is still up 4.00% over a month and 16.00% over a year, so the market has a lot of prior gains to give back if the provisions come in large."
    },
    {
      title: "Breadth has been negative for two sessions while the index has gone nowhere — that is a distribution pattern",
      detail: "Monday's Nifty 500 breadth was 216 up to 281 down with a median move of -0.22%, against an index that fell 0.02%: the average stock did worse than the index, which means the gains were in a handful of large names. Nifty 50 breadth was 24 up to 26 down, and only 99 of 218 F&O stocks closed higher. The Nifty has now failed to close above 26,000 for a month, and Monday's 26,046.40 high was the fifth intraday attempt in that stretch. If breadth stays negative while the index holds 25,900, the risk is a break of the 25,798 low rather than a breakout."
    },
    {
      title: "The IT and FMCG complex is where the year's money has gone wrong, and both fell again",
      detail: "Nifty IT lost 0.74% on Monday after gaining 3.85% last week, and it is still down 10.87% over twelve months — the worst one-year return of the 16 large sectors — with Infosys -1.55% and Tata Elxsi -3.04%. Nifty FMCG fell 0.71% with ITC -1.65% and Trent -1.92%, and it is down 10.97% over a year. Both sectors are the ones that cannot pass through a 6.17% inflation print quickly. The question for the rest of December is whether last week's IT rotation was the start of a re-rating or a three-day squeeze; Monday's give-back suggests the latter."
    },
    {
      title: "Two calendar dates matter more than any single stock: 25 December, when the exchanges shut, and the December IPO queue",
      detail: "Christmas, Friday 25 December, is the only remaining scheduled trading holiday in 2026, so the year has eight sessions left after this week. That makes the next two weeks a liquidity story as much as a fundamental one: December's IPO pipeline is still running, and equity mutual fund inflows fell about 80% in November to roughly Rs 7,000 crore while IPOs raised $4.6 billion. When domestic flows thin and foreign investors are net sellers — FIIs sold Rs 1,593.41 crore in the week to 11 December, ending a six-week buying streak — a thin December tape magnifies whatever the CPI reaction does on Tuesday."
    }
  ],

  reads: [
    {
      title: "Sensex, Nifty end flat as retail inflation rises over 6% in November",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty-end-flat-as-retail-inflation-rises-over-6-in-november/article71813777.ece"
    },
    {
      title: "Taking Stock: Nifty ends at 25,930, Sensex closes flat; PSU Bank index down 2.5%, pharma, realty shine",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/stocks/taking-stock-nifty-ends-at-25-930-sensex-closes-flat-psu-bank-index-down-2-5-pharma-realty-shine-14103231.html"
    },
    {
      title: "Indian shares end flat as investors await inflation data; Nifty edges up 0.04%",
      source: "ETBFSI / Reuters",
      url: "https://bfsi.economictimes.indiatimes.com/articles/india-stocks-indian-shares-end-flat-on-caution-ahead-of-inflation-data/136724435"
    },
    {
      title: "Barometers end near flat line; realty index outperforms",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/live-news/barometers-end-near-flat-line;-realty-index-outperforms/1754439"
    },
    {
      title: "Top gainers and losers, Dec 14: Sun Pharma jumps 3%, Hindalco rises 2%, ITC falls 2%",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/top-gainers-and-losers-dec-14-sun-pharma-jumps-3-hindalco-rises-2-itc-falls-2-check-list/article-205007/"
    }
  ],

  ratio: {
    name: "Return on Equity (ROE)",
    category: "Profitability / shareholder return",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 325 is PDF p. 295, and printed p. 318 is PDF p. 288 — so in the PDF every page cited below is 30 lower than the printed page. Same company as last week, a new ratio: this is the fourth in the series on Infosys, and it stays on the same audited statements so the numbers can be read against each other. The Consolidated Balance Sheet is on printed p. 316-317 (PDF p. 286-287) and the Consolidated Statement of Profit and Loss on printed p. 318 (PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Return on equity = profit for the year ÷ total equity. It answers one question: for every Rs 100 of shareholders' money left in the business, how many rupees of profit did the company make on it? Equity here is the balance-sheet total — share capital plus all reserves, retained earnings and other comprehensive income — and it is the money that has no repayment date and no interest bill. ROE is the single number that compares companies across industries, because it needs no share price: two firms with the same profit but different equity are not equally good businesses. The choice that decides the answer is which equity to divide by: the closing balance, or the average of the opening and closing balances. This page works both.",
    formulaNote: "Three conventions sit inside this one division, and each moves the answer by a few tenths of a point. (1) Closing or average equity. The average is the textbook choice because the year's profit was earned on capital that was there all year, not just on 31 March; the closing balance is what the company itself uses in its headline. Infosys' own reported ROE of 31.6% for fiscal 2026 reproduces exactly on the closing total equity, not the average. (2) Total equity or equity attributable to owners. Total equity includes the Rs 445 crore belonging to non-controlling interests in subsidiaries; profit for the year includes the Rs 34 crore earned for those minorities. Dividing owners' profit by owners' equity is the cleaner pairing, and it is what most screeners do. (3) Which profit. This page uses profit for the year after the Rs 1,289 crore exceptional charge for the Labour Codes, because that is the audited bottom line; using profit before the exceptional item would flatter the ratio. One warning: the report's own ratio schedule labels its 31.6% as being in USD terms, computed on average equity from the IFRS statements, so it will not tie to the rupee Ind AS arithmetic to the decimal — this page uses the rupee Ind AS statements throughout, and the reconciliation to 31.6% is shown in the working.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Profit for the year, FY26 — the numerator",
        value: "Rs 29,474 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, last line before the attribution split"
      },
      {
        label: "Profit attributable to owners of the Company, FY26 — the numerator for the owners' version",
        value: "Rs 29,440 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, attribution line; the remaining Rs 34 crore is non-controlling interests"
      },
      {
        label: "Total equity, 31 March 2026 — the closing denominator",
        value: "Rs 93,297 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet, equity and liabilities, last equity line"
      },
      {
        label: "Total equity, 31 March 2025 — the opening denominator, for the average",
        value: "Rs 96,203 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same line"
      },
      {
        label: "Total equity attributable to owners, 31 March 2026",
        value: "Rs 92,852 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet, equity share capital Rs 2,024 crore plus other equity Rs 90,828 crore"
      },
      {
        label: "Total equity attributable to owners, 31 March 2025",
        value: "Rs 95,818 crore",
        page: "p. 317 (PDF p. 287) — prior-year column: share capital Rs 2,073 crore plus other equity Rs 93,745 crore"
      },
      {
        label: "Non-controlling interests, 31 March 2026 and 2025 — the strip that separates total equity from owners' equity",
        value: "Rs 445 crore and Rs 385 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet, the line between owners' equity and total equity"
      },
      {
        label: "Profit for the year, FY25 — prior-year comparison on the closing-equity basis",
        value: "Rs 26,750 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the Consolidated Statement of Profit and Loss"
      },
      {
        label: "Revenue from operations, FY26 — to express the return against the top line",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Profit before tax, FY26 — the line above the tax charge, and the denominator of the effective tax rate used in the cross-check",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, after the Rs 1,289 crore Labour Codes exceptional item"
      },
      {
        label: "Income tax expense, FY26 — to show what the equity return is earned before and after tax",
        value: "Rs 10,521 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      }
    ],
    working: "Step 1 — Average the year's equity: opening Rs 96,203 crore plus closing Rs 93,297 crore is Rs 1,89,500 crore, divided by two is Rs 94,750 crore (both printed p. 317, PDF p. 287). Step 2 — Divide profit by that average: 29,474 ÷ 94,750 = 0.3111, so 31.11%. That is the textbook ROE, and it is the lowest of the three answers because equity fell during the year, so the average sits above the closing balance. Step 3 — Divide by the closing balance instead: 29,474 ÷ 93,297 = 0.3159, so 31.59%. That is 0.48 percentage points higher, and it is the basis on which Infosys' own headline of 31.6% reproduces. Step 4 — Do the owners' version, profit attributable to owners over equity attributable to owners: 29,440 ÷ 92,852 = 0.3171, so 31.71%; on the average of Rs 94,335 crore (92,852 plus 95,818, over two) it is 31.21%. Step 5 — Compare with last year on the same closing basis: 26,750 ÷ 96,203 = 0.2781, so 27.81% in FY25 against 31.59% in FY26, a rise of 3.78 percentage points even though profit grew only 10.2% — because buybacks and dividends shrank the equity base by Rs 2,906 crore. Step 6 — Express it against the top line for context: profit after tax is 29,474 ÷ 1,78,650 = 16.50% of revenue, and the effective tax rate is 10,521 ÷ 39,995 = 26.31%, so the ROE is a 22.39% pre-tax margin on revenue, taxed at 26.31%, applied to an equity base of about half of revenue.",
    result: "31.59% on the closing balance sheet, 31.11% on the year's average equity, and 31.71% on owners' profit over owners' equity. Take 31.6% as the headline: for every Rs 100 of equity left in Infosys on 31 March 2026, the year produced Rs 31.59 of profit. It is up from 27.81% in FY25 on the same basis, and the rise came from the denominator as much as the numerator — profit grew 10.2% to Rs 29,474 crore while total equity fell 3.0% to Rs 93,297 crore, because the company paid Rs 18,653 crore of dividends and bought back Rs 18,058 crore of its own shares during the year.",
    meaning: "A 31.6% ROE from an IT services business is high, and it is high for a reason that is visible in the balance sheet rather than hidden in an accounting choice: Infosys carries no borrowings, so there is no leverage inflating the return, and its equity is small relative to its revenue because it keeps returning capital instead of retaining it. Total equity of Rs 93,297 crore against revenue of Rs 1,78,650 crore is a ratio of 0.52, which is unusually thin for a company of this size — most businesses that earn 30%-plus on equity do it with debt. The composition is what matters next. Roughly Rs 22,201 crore of cash and Rs 12,950 crore of current investments sit inside that equity, so a large slice of the denominator is not operating capital at all; strip the cash out and the operating return on the capital actually employed in the business is far above 31.6%. That is why the same report shows return on capital employed of about 40% alongside this 31.6% ROE — ROCE adds borrowings back into the denominator and takes other income out of the numerator, and for a debt-free company with a large treasury, the two numbers diverge by design. The warning line for ROE is not a high number; it is a rising one achieved by shrinking equity faster than profit grows, because buybacks can only lift the ratio until the equity base gets too small to run the business on.",
    crossCheck: "The arithmetic reconciles across four independent screens, with a convention gap worth naming. Trendlyne's Infosys key-metrics panel prints ROE Annual of 31.7%, which is exactly the owners' version computed in step 4 — profit attributable to owners of Rs 29,440 crore over closing equity attributable to owners of Rs 92,852 crore, to the second decimal. Screener.in's key-ratio panel prints ROE of 31.9% for FY26 alongside ROCE of 40.0%, book value of Rs 244 and a 3-year ROE track record of 30.8%; its 31.9% sits 0.2 points above every base computed here, which points to a numerator or period difference rather than a different equity base, since its panel also carries a TTM column and a reclassified PAT. Two further screens — MarketDeck, which publishes its own source trace, and Topstockresearch — both print 31.71%, matching step 4 exactly, and MarketDeck's trace shows the identical two filed elements: Rs 2,94,40,00,00,000 over Rs 9,28,52,00,00,000. The report's own schedule of ratios prints ROE of 31.6% for fiscal 2026 against 29.0% for fiscal 2025, but labels it as being in USD terms on average equity from the IFRS statements, which is why its FY25 figure of 29.0% does not equal the 27.81% this page computes on closing rupee Ind AS equity. Anyone taking Trendlyne's 31.7% and dividing it by Screener's book value of Rs 244 will get a different per-share answer again, because Screener's book value is on a different share count after the buyback. The audited Q4 FY26 consolidated results filed under Ind AS carry the same lines — total equity Rs 93,297 crore, profit Rs 29,474 crore, owners' equity Rs 92,852 crore, owners' profit Rs 29,440 crore — so the ratio recomputes identically from the filing, the annual report and the screens.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 316 (PDF p. 286) for total current assets of Rs 1,03,489 crore, total assets of Rs 1,55,967 crore and the current-asset detail including cash and cash equivalents of Rs 22,201 crore and current investments of Rs 12,950 crore; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for equity share capital of Rs 2,024 crore and Rs 2,073 crore, other equity of Rs 90,828 crore and Rs 93,745 crore, total equity attributable to equity holders of the Company of Rs 92,852 crore and Rs 95,818 crore, non-controlling interests of Rs 445 crore and Rs 385 crore, total equity of Rs 93,297 crore and Rs 96,203 crore, and total current liabilities of Rs 52,322 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore, the Rs 1,289 crore Labour Codes exceptional item, profit before tax of Rs 39,995 crore, income tax expense of Rs 10,521 crore, profit for the year of Rs 29,474 crore, profit attributable to owners of the Company of Rs 29,440 crore and non-controlling interests of Rs 34 crore; and the report's own ratio schedule, which states return on equity of 31.6% for fiscal 2026 and 29.0% for fiscal 2025 in USD terms on average equity, and an effective tax rate of 26.31%."
  }

};
