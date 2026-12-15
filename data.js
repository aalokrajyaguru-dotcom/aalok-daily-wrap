const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Tuesday, 15 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 15 December 2026 close (3:30 PM IST), the second session of the week; the exchanges were shut on Saturday 12 and Sunday 13 December, so the previous close everywhere on this page is Monday 14 December 2026. Every week change on an index card is measured from the Friday 11 December 2026 close, the last close of the previous week, so a Tuesday week change spans two sessions; the five spark values are the closes of 9, 10, 11, 14 and 15 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25900.6,
      dayChange: -30.9,
      dayChangePct: -0.12,
      weekChangePct: -0.08, // measured from the 11 December close of 25,921.80 — two sessions, Monday and Tuesday
      spark: [25963.35, 25719.45, 25921.8, 25931.5, 25900.6], // the five most recent closes: 9, 10, 11, 14 and 15 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,900.60, down 30.90 points or 0.12% from 25,931.50, after opening above the 26,000 mark at 26,017.20 and touching 26,050.20 in the first twenty minutes. The afternoon took it to 25,815.25 and the close left it 235 points under the high. It is the fifth session in six in which the index has traded above 26,000 without holding it, and the second consecutive close below it. Breadth was mildly negative on the constituents — 24 of the 50 rose, 26 fell — and the sector split was the real story: pharma +1.22% and auto +0.81% against media -1.17% and energy -0.84%. Sun Pharma +2.59% at Rs 2,042.60, SBI Life +2.20% at Rs 1,813.00, L&T +2.05% at Rs 4,261.00, Eicher Motors +1.59% and Apollo Hospitals +1.45% led; Infosys -2.11% at Rs 1,164.10, Power Grid -1.77%, BSE -1.43%, Adani Ports -1.32% and Kotak Mahindra Bank -1.19% dragged. India VIX fell 4.81% to 14.25, so the give-back came with less fear, not more. (NSE's index watch for the 25,900.60 close, the 25,931.50 previous close, the open, high and low; the same levels on researchandinvest and MarketPing; marketcalls and Alphave for the constituent moves and the 24/26 breadth.)"
    },
    {
      name: "Nifty Next 50",
      close: 73355.0,
      dayChange: -11.35,
      dayChangePct: -0.02,
      weekChangePct: -0.35, // measured from the 11 December close of 73,612.55
      spark: [73678.75, 73414.5, 73612.55, 73366.35, 73355.0], // the five most recent closes: 9, 10, 11, 14 and 15 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,355.00, down 11.35 points or 0.02% from 73,366.35 — the smallest move of the five cards, and a flat close that hid a 683-point range. It opened at 73,579.10, made a high of 73,683.90, fell to 73,001.10 and came back to within 11 points of Monday's close. The index is 0.35% lower over the two sessions since Friday. The drags were in the IT and telecom mid-caps — Tata Communications -3.25% at Rs 1,823.00 and Cyient -4.68% at Rs 1,408.50 — and the offsets were in IT services and pharma: Mphasis +4.33% at Rs 2,524.80, Glenmark +4.37% at Rs 3,083.10 and Piramal Pharma +3.05%. Nifty Next 50 is the one card here that has not recovered its 8 December level, and it trades 2.2% below its 52-week high of 75,000.40. (NSE's index watch for the close, the previous close and the range; researchandinvest, MarketPing and ET carry the identical 73,355.00; flashfinance's Nifty 500 tables for the constituent moves.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22826.25,
      dayChange: 1.15,
      dayChangePct: 0.01,
      weekChangePct: 0.04, // measured from the 11 December close of 22,816.80
      spark: [22965.2, 22787.6, 22816.8, 22825.1, 22826.25], // the five most recent closes: 9, 10, 11, 14 and 15 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,826.25, up 1.15 points or 0.01% from 22,825.10 — a fourth straight session of gains, and the only one of the five cards to close higher. The range was the widest relative to the move of any index here: a 22,906.05 open, a 22,924.35 high and a 22,703.60 low, so it spent the afternoon 220 points under water before a late bid took it back above Monday's close. That is what a 0.01% print looks like underneath: pharma and auto, which are mid-cap-heavy, rose 1.22% and 0.81%, and energy, realty and private banks, which are not, fell 0.84%, 0.63% and 0.56%. The mid-cap indices were also the day's quiet winners over the week — this one is up 0.04% since Friday while the Nifty is down 0.08%. (NSE's index watch for the close, the previous close and the range; researchandinvest, ET and marketcalls all print 22,826.25 and +0.01%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18037.55,
      dayChange: -41.25,
      dayChangePct: -0.23,
      weekChangePct: -0.27, // measured from the 11 December close of 18,086.95
      spark: [18253.1, 18130.7, 18086.95, 18078.8, 18037.55], // the five most recent closes: 9, 10, 11, 14 and 15 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,037.55, down 41.25 points or 0.23% from 18,078.80 — the worst of the five cards on the day and the third straight lower close. It opened at 18,166.35, made a high of 18,203.00 and a low of 17,979.60, so the close sits 165 points under the high and the index never traded above Monday's close after the first hour. The fall is breadth, not size: the day's biggest Nifty 500 gainers were small-caps — CMPDI +8.35%, Shriram Pistons & Rings +8.14%, Ramkrishna Forgings +6.93%, SJVN +6.24% and Avanti Feeds +6.25% — and so were most of its biggest losers, Nuvoco Vistas -5.62%, Great Eastern Shipping -5.30% and Tata Chemicals -4.96%, with 276 of the 497 traded Nifty 500 stocks down. The index is 2.8% below its 52-week high of 18,551.00 and has now given back three sessions in a row. (NSE's index watch for the close, the previous close and the range; researchandinvest, Strota and marketcalls all print 18,037.55 and -0.23%; flashfinance for the constituent moves.)"
    },
    {
      name: "BSE SME Index",
      close: 112911.68,
      dayChange: -861.95,
      dayChangePct: -0.76,
      weekChangePct: -0.67, // measured from the 11 December close of 1,13,673.44
      spark: [114231.32, 113426.44, 113673.44, 113773.63, 112911.68], // the five most recent closes: 9, 10, 11, 14 and 15 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,12,911.68, down 861.95 points or 0.76% from 1,13,773.63 — the first fall after two up sessions and the weakest of the five cards in percentage terms. It opened at 1,13,684.25, ran to 1,14,072.91 in the morning and then slid to 1,12,795.57, closing near the low of a 1,277-point band. Breadth was decisively negative: 80 advances against 110 declines on the ET print, and the platform's own stock-level screens showed Unisem Agritech +11.67% against Vahh Chemicals -12.90% as the extremes. This is the one card on the page where the vendors do not agree to the point: LiveMint's 15:56 print is 1,12,911.68 (-0.76%), Goodreturns carries 1,12,992.28 (-0.69%) and ET's 15:13 snapshot 1,13,042.55 (-0.64%), so the close here is the latest of the three and the day's change is right to within about 0.1 percentage point. The index is still 8.5% below its 52-week high of 1,23,353.65. (LiveMint for the close, open, range and previous close; Goodreturns and ET for the cross-check; the BSE SME IPO 52-week range is identical across all three.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty gives back an opening above 26,000 to close 30.90 points lower at 25,900.60 and the Sensex 142.64 points lower at 84,459.91, as pharma and autos rally on the US trade deal and IT, oil & gas and the capital-market stocks are sold",
    summary: "The Nifty opened at 26,017.20, touched 26,050.20 at 09:21 and then spent the rest of the session giving it back, bottoming at 25,815.25 before closing at 25,900.60, down 30.90 points or 0.12% on a weekly expiry day. The Sensex ran from a 84,907.71 open to 84,984.44 and closed at 84,459.91, down 142.64 points or 0.17%, 525 points off the high. Two forces pulled in opposite directions and the bearish one won. The positive force was the India-US interim trade agreement: New Delhi and Washington announced the substantial conclusion of negotiations on Monday night, with India committing to buy over $500 billion of US goods over five years, and export-facing names rallied — textiles, seafood and gems and jewellery — while Nifty Pharma rose 1.22% and Nifty Auto 0.81%. The negative force was the November CPI print of 6.17%, up from 6.09% in October and above the RBI's 6% upper tolerance limit for a second month, released after Monday's close and therefore not in Monday's prices; traders took it as a reason not to add risk before the trade deal's implementation timeline is known. Nifty Oil & Gas -1.26% was the worst of the sector indices, Nifty Media -1.17% and Nifty Energy -0.84% followed, and Nifty Private Bank -0.56% leaked with them. In the 50, Sun Pharma +2.59%, SBI Life +2.20%, L&T +2.05%, Eicher Motors +1.59% and Apollo Hospitals +1.45% were the winners; Infosys -2.11%, Power Grid -1.77%, BSE -1.43%, Adani Ports -1.32% and Kotak Mahindra Bank -1.19% were the losers. Breadth was negative across the market — 276 of the 497 traded Nifty 500 stocks fell and 1,739 NSE stocks declined against 1,376 advances — but India VIX fell 4.81% to 14.25, so this was profit-taking, not de-risking. The rupee closed below 92 to the dollar for the first time since 10 March and Brent fell about 2.9% even after Iran's navy said two tankers hit mines in the Strait of Hormuz.",
    stats: ["Nifty -0.12%", "Sensex -0.17%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
    },
    {
      date: "2026-12-14",
      label: "Mon 14 Dec",
      niftyClose: 25931.5,
      niftyChangePct: 0.04,
      sensexChangePct: 0.0,
      note: "A flat close over a violent intraday range. The Nifty rose 9.70 points or 0.04% to 25,931.50 from a 25,989.15 open, having touched 26,046.40 early and 25,798.10 in the afternoon — a 248-point band that ended almost exactly where it started. The Sensex fell 2.64 points to 84,602.55, between 84,098.32 and 84,980.45. The sector spread was the story: Nifty PSU Bank -2.59% to 9,593.90 with all 12 constituents down, after the Supreme Court ordered pension revision for bank retirees on the RBI formula with arrears from 1 March 2019; Union Bank of India -5.05%, PNB -4.01%, Central Bank of India -3.88%, Canara Bank -3.58% and Bank of India -3.34%. Against that, Realty +1.46% to 960.35 (8 up, 2 down), Healthcare +1.37% to 18,667.55 and Pharma +1.32% to 30,623.25 led, with Media +0.76%. IT fell 0.74% to 33,937.50 with Infosys -1.55% and TCS lower, and FMCG fell 0.71% to 48,800.55 with ITC -1.65% and Trent -1.92% the Nifty's two worst stocks. Breadth was negative: 216 of 497 Nifty 500 stocks up and 281 down, median move -0.22%. The broader market held better than the benchmark — Midcap 150 +0.04% to 22,825.10, Smallcap 250 -0.05% to 18,078.80, Nifty 500 -0.02% to 24,223.10, BSE SME +0.09% to 1,13,773.63 — and India VIX rose 0.81% to 14.97. After the close, November CPI printed 6.17% against 6.09% in October, above the RBI's upper tolerance limit for a second month, with food inflation at 9.04%; WPI softened to 11.92%. InterGlobe Aviation ended 1.21% lower after cancelling 287 flights on a global Microsoft Azure outage. (NSE's index watch file and Capital Market for the benchmark closes, points and percentages; The Hindu BusinessLine, ETBFSI-Reuters, The Tribune and India Today for the CPI, WPI, Brent and Azure details; researchandinvest and Angel One for every sector level and change above; flashfinance for the Nifty 500 breadth of 216/281 and the median move; Upstox and Strota for the Nifty 50 constituent moves.)"
    },
    {
      date: "2026-12-15",
      label: "Tue 15 Dec",
      niftyClose: 25900.6,
      niftyChangePct: -0.12,
      sensexChangePct: -0.17,
      note: "A rally that lasted twenty minutes. The Nifty opened above the 26,000 mark at 26,017.20, printed its high of 26,050.20 at 09:21 and then gave the whole thing back, sliding to 25,815.25 before closing at 25,900.60, down 30.90 points or 0.12% — the fifth time in six sessions the index has touched 26,000 without holding it. The Sensex opened at 84,907.71, ran to 84,984.44 and closed at 84,459.91, down 142.64 points or 0.17%, 525 points off its high. Two things drove the fade. The November CPI print of 6.17%, released after Monday's close, kept consumer inflation above the RBI's 6% ceiling for a second month, and the relief over the substantial conclusion of the India-US interim trade talks was not enough to hold the opening bid on a weekly expiry day. The sector spread was 2.39 percentage points: Nifty Pharma +1.22% and Nifty Auto +0.81% led, Nifty Media -1.17% and Nifty Energy -0.84% trailed, and Nifty Oil & Gas -1.26% was the worst of the sector indices. Sun Pharma +2.59%, SBI Life +2.20% and L&T +2.05% held the Nifty up; Infosys -2.11%, Power Grid -1.77% and BSE -1.43% pulled it down. Breadth was negative — 276 of the 497 traded Nifty 500 stocks fell — and India VIX dropped 4.81% to 14.25, so the fade was orderly rather than fearful. The rupee closed below 92 to the dollar for the first time since 10 March."
    }
  ],

  sectors: [
    {
      name: "Nifty Pharma",
      changePct: 1.22,
      note: "30,997.65, up 1.22% and the best sector of the day, for the second session running. The buying was broad rather than defensive: Sun Pharma +2.59% at Rs 2,042.60 led the Nifty 50 gainers, Glenmark +4.37% at Rs 3,083.10 and Piramal Pharma +3.05% were among the biggest Nifty 500 gains, and Rubicon Research +3.45%, Granules +2.08%, Laurus Labs +1.86% and Sai Life Sciences +1.90% filled out the mid-caps. The read is straightforward — pharma is a domestic earner with a US export leg, so it is the one sector that gains from both the trade agreement and a weak rupee, and the rupee closed below 92 to the dollar for the first time since March. (Screenercharts for the 30,997.65 close and the +1.22%; marketcalls for the identical number; flashfinance's Nifty 500 gainers table for the constituent moves; India Today for the sector attribution.)"
    },
    {
      name: "Nifty Auto",
      changePct: 0.81,
      note: "28,906.65, up 0.81% — the second-best sector and the day's other clean rotation trade. TVS Motor +1.94% at Rs 4,475.20, Eicher Motors +1.59% at Rs 8,460.00 and Bajaj Auto +1.2% carried it while Maruti Suzuki and M&M were flat to slightly lower, so the move was two-wheelers and premium rather than the mass-market car makers. Sona BLW +1.94%, UNO Minda +2.41% and Belrise +2.25% in the component chain were higher too, which is the more interesting signal: the suppliers outperformed the vehicle brands. (Screenercharts for the 28,906.65 close and the +0.81%; marketcalls for the same; flashfinance and Alphave for the constituent moves.)"
    },
    {
      name: "Nifty Infra",
      changePct: 0.05,
      note: "9,372.35, up 0.05% — a flat close that was really one stock. L&T rose 2.05% to Rs 4,261.00 and is the heaviest weight in the index, so the index could not fall while L&T rose; underneath, RVNL -0.8%, NBCC -0.4% and Kalpataru Projects -1.2% were lower and only Cemindia +1.7% joined L&T on the upside. L&T's move is the trade-deal read: it is the purest large-cap play on capital goods orders and on any pick-up in US-linked industrial activity. (Screenercharts for the 9,372.35 close and the +0.05%; marketcalls for the same; screenercharts' Nifty 500 industry table for the constituent moves.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -0.03,
      note: "9,591.45, down 0.03% — effectively flat, and a complete change of character from Monday's 2.59% fall on the Supreme Court pension order. The stabiliser was stock-specific: the tax tribunal upheld a Rs 30,990 crore deduction on written-off bad debts for Union Bank of India, the same stock that led Monday's decline at -5.05%, and the sector stopped falling once the market had a reason to distinguish between the banks' pension liability and their tax positions. One day is not a resolution — the arrears still run back to 1 March 2019 and the one-off catch-up payment has not been quantified by the banks. (Screenercharts for the 9,591.45 close and the -0.03%; marketcalls for the identical print; marketcalls' stock-in-focus note for the Union Bank tribunal order.)"
    },
    {
      name: "Nifty IT",
      changePct: -0.21,
      note: "33,867.05, down 0.21%, and the day's most misleading number: the index barely moved while its biggest constituent fell 2.11%. Infosys was the single largest drag on both the Nifty 50 and the Sensex, closing at Rs 1,164.10, while TCS +0.6%, HCL Technologies +0.5% and LTIMindtree +0.9% rose and Wipro -1.0% fell. So this was not an IT sell-off; it was an Infosys sell-off inside a flat sector, which is what a stock-specific de-rating looks like when the sector weight hides it. The trade deal cuts both ways for the sector — a weaker rupee helps margins, tighter US visa and offshoring rules hurt — and the market has not yet decided which dominates. (Screenercharts for the 33,867.05 close and the -0.21%; marketcalls for the same; marketcalls and Alphave for the constituent moves.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.31,
      note: "11,640.10, down 0.31%, with the split running the wrong way for the index: Hindustan Zinc +1.1% and Jindal Saw +2.53% and Welspun Corp +2.58% were higher, while the heavyweights Tata Steel -0.6%, JSW Steel -0.5% and Hindalco -0.1% slipped and Adani Enterprises -0.9% did the rest of the damage. Bharat Forge +3.14% and Ramkrishna Forgings +6.93% were the standouts — forging order books are being priced for the capital-goods cycle rather than for metal prices. (Screenercharts for the 11,640.10 close and the -0.31%; marketcalls for the same; screenercharts' industry table and flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.46,
      note: "48,576.30, down 0.46% — the sector where the 6.17% CPI print bites first, because food inflation at 9.04% is both a cost and a demand problem for these companies. ITC -0.5%, Hindustan Unilever -0.2% and Varun Beverages -1.9% fell; Nestle +0.1% and Marico +1.6% rose. Patanjali Foods -6.91% at Rs 329.50 was the biggest Nifty 500 fall after GAIL, ahead of its board meeting on Wednesday to consider a share buyback — a stock-specific move inside a weak sector, and one that says the market expects the buyback rather than fears it. (Screenercharts for the 48,576.30 close and the -0.46%; marketcalls for the same; flashfinance and Alphave for the constituent and Patanjali moves.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.56,
      note: "31,861.75, down 0.56% — the day's quiet leak, and the more consequential one for the index because private banks carry the heaviest weight in the Nifty after IT. Kotak Mahindra Bank -1.2% at Rs 516.20 was the worst of the large private banks, Bajaj Finance -0.8% and ICICI Bank -0.7% followed, and only HDFC Bank held at -0.1%. The cause is the same CPI print: a second month above the RBI's 6% ceiling pushes out the timing of any rate cut, and lenders are priced off that expectation. (Screenercharts for the 31,861.75 close and the -0.56%; marketcalls for the same; screenercharts' industry table for the constituent moves.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.63,
      note: "954.30, down 0.63% — Monday's best sector at +1.46% gave back less than half of it, which is the market saying the rate story is not settled. DLF +1.3% rose while the rest of the index fell: Prestige Estates -3.1%, Oberoi Realty -2.1%, Lodha -0.9% and Phoenix Mills -0.7%. Prestige was the single biggest drag and there was no company announcement behind it, so this reads as profit-taking after the sector's run rather than a repricing of the rate path. (Screenercharts for the 954.30 close and the -0.63%; marketcalls for the same; screenercharts' industry table for the constituent moves.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.84,
      note: "36,348.45, down 0.84%, and the sector that explains most of the Sensex's fall: Reliance Industries -1.0% is its largest constituent by weight in both indices. ONGC -0.9% and Coal India -0.7% fell with it while the refiners held — Indian Oil +0.1% and BPCL +0.1% — which is the crude-price trade working exactly as it should: Brent fell about 2.9% on surplus worries even after Iran's navy reported two tankers hit mines in the Strait of Hormuz, so upstream producers fell and the refiners who buy crude were flat to higher. Nifty Oil & Gas, the narrower index, fell 1.26% and was the worst of the sector indices on the day. (Screenercharts for the 36,348.45 close and the -0.84%; marketcalls for the same; screenercharts' industry table for the constituent moves; India Today for the -1.26% on Nifty Oil & Gas.)"
    },
    {
      name: "Nifty Media",
      changePct: -1.17,
      note: "1,633.35, down 1.17% — the worst of the eleven sector indices carried here, and the second straight session at the bottom. There was no sector news: Sun TV -1.5%, Prime Focus -1.7%, PVR Inox -1.5% and Zee Entertainment -1.2% all fell together, which is what a small, illiquid sector does when the tape turns — the same names that gapped on Monday's rotation gave it back on Tuesday's fade. The index has now lost 2.0% over two sessions and remains the smallest of the sector indices by market capitalisation. (Screenercharts for the 1,633.35 close and the -1.17%; marketcalls for the identical print; screenercharts' industry table for the constituent moves.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "CMPDI",
        changePct: 8.35,
        cap: "Smallcap",
        note: "Rs 208.23, up 8.35% from Rs 192.19 — the biggest gain in the Nifty 500 — on 2.17 crore shares, the heaviest volume it has traded since listing, and a market cap of about Rs 14,868 crore. It is Central Mine Planning & Design Institute, the Ranchi-based coal and mineral consultancy carved out of Coal India and listed in 2025, and it rose without a company filing: the move is the coal-exploration and mine-planning order pipeline being repriced, not news. It trades at 24.2 times trailing earnings, between a 52-week low of Rs 150.16 and a high of Rs 283.69, and it is 27% below that high. (CNBC-TV18 for the Rs 208.23 close, the +8.35% and the Rs 14,867.62 crore market cap; Strota's Nifty 500 gainers list for the same +8.35%; Screener for the Rs 14,758 crore market cap and the 52-week range.)"
      },
      {
        name: "Shriram Pistons & Rings",
        changePct: 8.14,
        cap: "Smallcap",
        note: "Rs 4,721.00, up 8.14% or about Rs 355 — the second-biggest Nifty 500 gain — on Rs 349 crore of traded value and a market cap of about Rs 19,886 crore. It makes pistons, rings and engine components for two- and four-wheelers, and it moved with the rest of the auto-component chain on the day Nifty Auto rose 0.81%: UNO Minda +2.41%, Sona BLW +1.94% and Belrise +2.25% were all higher while the vehicle makers were flat. That is the day's cleanest sector signal — the market bought the suppliers, not the brands. (Strota's Nifty 500 gainers list and Alphave's market-wide gainers list both print +8.14%; flashfinance's 15:50 table has the Rs 4,721.00 price, the Rs 349 crore traded value and the Rs 19,886 crore market cap.)"
      },
      {
        name: "Ramkrishna Forgings",
        changePct: 6.93,
        cap: "Smallcap",
        note: "Rs 910.55, up 6.93% — the third-biggest Nifty 500 gain — on Rs 421 crore of traded value and a market cap of about Rs 12,902 crore. It makes forged and machined components for commercial vehicles, railways and, increasingly, the defence and oil-and-gas supply chains, so it is levered to the capital-goods order cycle rather than to any single end market. It rose alongside Bharat Forge +3.14% and Welspun Corp +2.58%, which is the forging and pipe complex moving as one block on the trade-deal read. (Strota's Nifty 500 gainers list and Alphave's market-wide list both print +6.93%; flashfinance's 15:50 table carries the price, traded value and market cap.)"
      },
      {
        name: "Avanti Feeds",
        changePct: 6.25,
        cap: "Smallcap",
        note: "Rs 848.65, up 6.25% or about Rs 50 — the fourth-biggest Nifty 500 gain — on Rs 1,105 crore of traded value, the highest turnover of any of the day's top five and a market cap of about Rs 9,837 crore. It makes shrimp feed and processed seafood, and it is the purest listed play on the India-US interim trade agreement: seafood was one of the export categories named for preferential treatment, and the stock has now risen two sessions running. The risk inside the move is that the agreement is explicitly interim, with the tariff schedule and an implementation timeline still to be published. (Strota's Nifty 500 gainers list and flashfinance's 15:50 table both print +6.25%; flashfinance carries the Rs 848.65 price, the Rs 1,105 crore traded value and the Rs 9,837 crore market cap; marketcalls names seafood among the export categories that rallied on the deal.)"
      },
      {
        name: "SJVN",
        changePct: 6.24,
        cap: "Smallcap",
        note: "Rs 55.43, up 6.24% — the fifth-biggest Nifty 500 gain — on Rs 962 crore of traded value and a market cap of about Rs 19,602 crore. It is the state-owned hydro and renewable power generator, and it rose on a day Nifty Energy fell 0.84%: the divergence is the point, because SJVN's earnings are tied to commissioned capacity and tariff orders rather than to the crude price that dragged Reliance and ONGC down. CESC +1.94% rose with it; Torrent Power -3.41% did not. (Strota's Nifty 500 gainers list and Alphave's market-wide list both print +6.24%; flashfinance's 15:50 table carries the Rs 55.43 price, the Rs 962 crore traded value and the Rs 19,602 crore market cap.)"
      },
    ],
    losers: [
      {
        name: "GAIL (India)",
        changePct: -7.08,
        cap: "Largecap",
        note: "Rs 186.65, down 7.08% — the biggest fall in the Nifty 500 and the largest by market capitalisation at about Rs 1,09,935 crore, on Rs 558 crore of traded value. It is the state gas transmission and marketing monopoly, and it fell as Brent dropped about 2.9% and the whole gas value chain repriced: Petronet LNG -4.90%, the other large gas name, fell with it. GAIL's marketing segment earns a spread between the gas it buys and the gas it sells, and that spread narrows when the crude-linked contract prices fall faster than domestic tariffs. (Strota's Nifty 500 losers list and Alphave's market-wide losers list both print -7.08%; flashfinance's 15:50 table carries the Rs 186.65 price, the Rs 558 crore traded value and the Rs 1,09,935 crore market cap.)"
      },
      {
        name: "Patanjali Foods",
        changePct: -6.91,
        cap: "Midcap",
        note: "Rs 329.50, down 6.91% — the second-biggest Nifty 500 fall — on Rs 1,037 crore of traded value and a market cap of about Rs 37,681 crore, the day before its board meets to consider a share buyback. The fall is not a buyback story in the usual sense: the stock had run up into the announcement and the market sold the expectation, which is the standard pattern when a buyback is flagged in advance and the price has already moved. It is also an edible-oil and food company on the day food inflation printed 9.04%, which caps how much of the input cost it can pass on. (Strota's Nifty 500 losers list and Alphave's market-wide list both print -6.91%; flashfinance carries the price, traded value and market cap; marketcalls for the Wednesday board meeting.)"
      },
      {
        name: "Nuvoco Vistas",
        changePct: -5.62,
        cap: "Smallcap",
        note: "Rs 332.20, down 5.62% — the third-biggest Nifty 500 fall — on a thin Rs 20 crore of traded value and a market cap of about Rs 12,154 crore. It is the fifth-largest cement maker in India, and it fell with the construction-materials complex: Ambuja Cements -1.8%, UltraTech -0.9% and Shree Cement -0.6% were all lower while Grasim +0.7% and JK Cement +0.3% held. A 5.6% fall on Rs 20 crore of turnover is a liquidity event as much as a fundamental one — the stock is small enough that one seller moves it. (Strota's Nifty 500 losers list prints -5.62% and Alphave's market-wide list -5.62%; flashfinance carries the Rs 332.20 price, the Rs 20 crore traded value and the Rs 12,154 crore market cap.)"
      },
      {
        name: "Great Eastern Shipping",
        changePct: -5.30,
        cap: "Smallcap",
        note: "Rs 1,556.90, down 5.30% — the fourth-biggest Nifty 500 fall — on Rs 71 crore of traded value and a market cap of about Rs 21,164 crore. It is India's largest private-sector shipping company, with a fleet split between dry bulk and crude tankers, and it fell on the day two tankers were reported hit by mines in the Strait of Hormuz: for a tanker owner, a chokepoint incident cuts both ways — freight rates spike, but so do war-risk insurance and the chance that the route is avoided altogether. Brent's 2.9% fall says the market read the incident as a supply risk that did not materialise. (Strota's Nifty 500 losers list prints -5.30% and Alphave's -5.30%; flashfinance carries the Rs 1,556.90 price, the Rs 71 crore traded value and the Rs 21,164 crore market cap; marketcalls for the Hormuz report.)"
      },
      {
        name: "Petronet LNG",
        changePct: -4.90,
        cap: "Midcap",
        note: "Rs 330.90, down 4.90% — the fifth-biggest Nifty 500 fall — on Rs 171 crore of traded value and a market cap of about Rs 43,155 crore. It imports and regasifies liquefied natural gas at Dahej and Kochi, and its margin is the regasification fee plus whatever it earns on spot cargoes, so it falls when the gas complex falls: GAIL -7.08% and the wider Nifty Oil & Gas index -1.26% were the day's weakest large-cap pocket. This is the crude-and-gas complex's second consecutive down session, and it is the mirror image of the export names that rallied on the trade deal. (Strota's Nifty 500 losers list prints -4.90%; flashfinance's 15:50 table carries the Rs 330.90 price, the Rs 171 crore traded value and the Rs 43,155 crore market cap, with -4.90% on the same row.)"
      }
    ],
    source: "Nifty 500 constituents as NSE lists them, ranked by the day's change from the 14 December 2026 close. Percentages cross-checked across Strota's Nifty 500 gainers and losers tables (500 constituents, 214 advancing and 279 declining) and Alphave's market-wide gainers and losers lists at the 15 Dec close, which agree on CMPDI +8.35%, Shriram Pistons & Rings +8.14%, Ramkrishna Forgings +6.93%, SJVN +6.24%, Avanti Feeds +6.25%, GAIL -7.08%, Patanjali Foods -6.91%, Nuvoco Vistas -5.62%, Great Eastern Shipping -5.30% and Petronet LNG -4.90%. Prices, traded value and market capitalisation are from flashfinance's Nifty 500 top-gainers and top-losers tables as of 15:50 IST, with CMPDI's close from CNBC-TV18 at 15:56 IST because flashfinance's row was still carrying its 15:50 snapshot. One convention gap: flashfinance's 15:50 snapshot has CMPDI at +9.11% and Shriram Pistons at +7.75%, roughly 0.4-0.8 percentage points above the two closing screens, so the ranks near the top of the list can shift by one place depending on the vendor's cut-off. Medplus Health Services -6.86% appears on Alphave's market-wide list but not on the Nifty 500 list, so it is excluded here. Cap buckets follow NSE's large-cap (top 100), mid-cap (101-250) and small-cap (251-500) split by market capitalisation."
  },

  watch: [
    {
      title: "The Patanjali Foods buyback decision lands on Wednesday, with the stock already 6.91% lower going into it",
      detail: "Patanjali Foods' board meets on Wednesday to consider a share buyback, and the stock fell 6.91% to Rs 329.50 on Tuesday ahead of it — the second-biggest fall in the Nifty 500. That ordering matters: the market sold the expectation rather than buying it, which usually means the size or the price has already been discounted in a run-up, and the risk on Wednesday is that a buyback at or below the current price reads as a signal that the company sees no better use for the cash. Watch the buyback price as a percentage of the Rs 329.50 close — anything under about 10% is a formality, and the market will look past it to the December quarter's edible-oil margins, which is where food inflation at 9.04% actually bites."
    },
    {
      title: "Two listings and two IPO opens on Wednesday test whether the primary market is still absorbing supply",
      detail: "Veritas Finance and InCred Holdings list on Wednesday, Sillverton Industries and Svatantra Microfin open their issues, and Atomberg Technologies and Oravel Stays (Oyo) move to allotment. That is six primary-market events in one session, which is the kind of cluster that tells you whether the IPO bid is still deep or has started to thin: the listing gains on Veritas and InCred against their issue prices are the number to watch, and Mehta Hitech's 12.5% listing premium on Tuesday (Rs 270 against a Rs 240 issue price) is the marker to beat. A flat-to-negative listing on either of Wednesday's two would be the first sign that the SME and small-cap bid that has run all year is meeting resistance."
    },
    {
      title: "Nifty has now touched 26,000 in five of six sessions without holding it — Wednesday's close above or below decides the range",
      detail: "The index opened above 26,000 at 26,017.20 on Tuesday, touched 26,050.20 at 09:21 and closed at 25,900.60, the second straight close below the mark. The pattern is a ceiling, not a floor: five attempts in six sessions have each failed inside the first hour. The 52-week high is 26,373.20 and the 20-session base is around 25,700, so the range that matters is 25,700 to 26,050, and the put-call ratio for the 29 December monthly expiry at 1.02 with the heaviest call open interest at the 26,000 strike says the options market is positioned for the ceiling to hold. A close above 26,050 would force those call writers to cover; a close below 25,800 opens the 25,700 base."
    },
    {
      title: "The rupee closed below 92 to the dollar for the first time since 10 March, and that is now an earnings input for two sectors",
      detail: "The rupee's close below 92 is a nine-month low and it cuts through this market in two directions. For IT services it is a margin tailwind — Infosys, TCS and the rest bill in dollars and pay in rupees — but Infosys fell 2.11% on Tuesday anyway, which tells you the market is pricing deal wins and pricing pressure over the currency. For importers it is a cost: crude, edible oil and electronics all get more expensive, which is the second channel through which a weak rupee feeds the CPI print that is already above 6%. Watch the RBI's intervention at the 92 level and whether the IT index starts to trade on the currency rather than on the AI-spending headlines that hit it overnight."
    },
    {
      title: "The India-US interim trade deal is agreed in principle and not yet in writing — the tariff schedule is the next catalyst",
      detail: "Monday night's announcement was of the substantial conclusion of negotiations, with India committing to buy over $500 billion of US goods over five years, and officials were explicit that it is an interim agreement. Tuesday's market priced the announcement, not the document: textiles, seafood and gems and jewellery rallied (Avanti Feeds +6.25%) and pharma rose 1.22%, while IT and the capital-market names fell. The next leg depends on the published tariff schedule and an implementation date, and on whether the interim deal covers the categories the market has already bought. Any delay or narrowing of the schedule reverses Tuesday's export-stock gains faster than they were made."
    }
  ],

  reads: [
    {
      title: "Nifty slips below 26,000 again as trade deal cheer fades",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/nifty-slips-below-26000-again-as-trade-deal-cheer-fades/article71817824.ece"
    },
    {
      title: "Stock markets end lower on elevated domestic inflation, weak global trends",
      source: "The Hindu",
      url: "https://www.thehindu.com/business/stock-markets-end-lower-on-elevated-domestic-inflation-weak-global-trends/article71817815.ece"
    },
    {
      title: "Trade deal optimism fades: Sensex falls 143 points, Nifty sheds 31 points",
      source: "India Today",
      url: "https://www.indiatoday.in/business/market/story/sensex-nifty-fall-india-us-trade-deal-optimism-inflation-global-markets-3061717-2026-12-15"
    },
    {
      title: "Market closes flat, weighed down by losses in capital markets and oil & gas stocks",
      source: "Trendlyne",
      url: "https://trendlyne.com/posts/5983954/market-closes-flat-weighed-down-by-losses-in-capital-markets-and-oil-gas-stocks"
    },
    {
      title: "SBI Life, Sun Pharma, Power Grid, Infosys top gainers and losers on Nifty and Sensex on Tuesday",
      source: "The Economic Times",
      url: "https://economictimes.indiatimes.com/markets/stocks/news/sbi-life-sun-pharma-power-grid-infosys-top-gainers-and-losers-on-nifty-and-sensex-on-tuesday/articleshow/136757011.cms"
    }
  ],

  ratio: {
    name: "Current Ratio",
    category: "Liquidity / short-term solvency",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288, and printed p. 316 is PDF p. 286 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the fifth in the series on Infosys, and it moves from the profit-and-loss side of the statements to the balance sheet, which is where liquidity lives. The Consolidated Balance Sheet is on printed p. 316 (PDF p. 286) for the assets and printed p. 317 (PDF p. 287) for the equity and liabilities.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Current ratio = total current assets ÷ total current liabilities. It answers the plainest question in a balance sheet: if every short-term obligation came due at once, could the company pay it with the assets it expects to turn into cash within a year? Current assets are the ones expected to convert inside twelve months — cash, current investments, trade receivables, unbilled and other current assets. Current liabilities are the ones due inside twelve months — trade payables, accrued salaries and other financial liabilities, unearned revenue, provisions, current tax and the current slice of lease payments. A ratio below 1 means the company needs to refinance or sell something to meet its obligations; a ratio far above 2 usually means capital is sitting idle. Infosys has no inventories and no borrowings, which makes this one of the cleanest current ratios in the index: there is no inventory-valuation judgement and no working-capital loan sitting in the denominator.",
    formulaNote: "Three conventions sit inside this one division. (1) Consolidated or standalone. This page uses the consolidated statements, which include subsidiaries and therefore the group's receivables and payables; the report's own ratio schedule is built on the standalone statements, which is why it prints 2.0 against this page's 1.98. (2) Whether lease liabilities are current liabilities. Ind AS 116 puts the current portion of lease liabilities — Rs 3,160 crore for Infosys — inside current liabilities. Exclude it, on the argument that leases are debt-like and not a cash call in the ordinary sense, and the ratio rises to 2.11. Most screens include it, and so does this page. (3) One or two decimals. The report prints 2.0, most screens print 1.98, and the difference between them is nothing more than rounding at the second decimal.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Total current assets, 31 March 2026 — the numerator",
        value: "Rs 1,03,489 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, last line"
      },
      {
        label: "Total current liabilities, 31 March 2026 — the denominator",
        value: "Rs 52,322 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, last line"
      },
      {
        label: "Total current assets, 31 March 2025 — the prior-year numerator",
        value: "Rs 97,099 crore",
        page: "p. 316 (PDF p. 286) — prior-year column of the same line"
      },
      {
        label: "Total current liabilities, 31 March 2025 — the prior-year denominator",
        value: "Rs 42,850 crore",
        page: "p. 317 (PDF p. 287) — prior-year column of the same line"
      },
      {
        label: "Cash and cash equivalents, 31 March 2026",
        value: "Rs 22,201 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, financial assets"
      },
      {
        label: "Current investments, 31 March 2026",
        value: "Rs 12,950 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, financial assets"
      },
      {
        label: "Trade receivables, 31 March 2026",
        value: "Rs 35,234 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, financial assets"
      },
      {
        label: "Other financial assets (current), 31 March 2026",
        value: "Rs 15,890 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, financial assets"
      },
      {
        label: "Other current assets, 31 March 2026",
        value: "Rs 15,145 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets"
      },
      {
        label: "Income tax assets (net), current, and current loans, 31 March 2026",
        value: "Rs 1,835 crore and Rs 234 crore",
        page: "p. 316 (PDF p. 286) — Consolidated Balance Sheet, current assets, the two remaining lines"
      },
      {
        label: "Other financial liabilities (current), 31 March 2026 — the largest single current liability",
        value: "Rs 21,483 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, financial liabilities"
      },
      {
        label: "Other current liabilities, 31 March 2026 — unearned revenue and statutory dues",
        value: "Rs 15,779 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities"
      },
      {
        label: "Income tax liabilities (net), 31 March 2026",
        value: "Rs 5,644 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities"
      },
      {
        label: "Trade payables, 31 March 2026",
        value: "Rs 4,744 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, financial liabilities"
      },
      {
        label: "Current lease liabilities, 31 March 2026 — the line the convention question in formulaNote turns on",
        value: "Rs 3,160 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities, financial liabilities"
      },
      {
        label: "Provisions (current), 31 March 2026",
        value: "Rs 1,512 crore",
        page: "p. 317 (PDF p. 287) — Consolidated Balance Sheet (contd.), current liabilities"
      },
      {
        label: "Total assets and total equity, 31 March 2026 — to place the current block inside the whole balance sheet",
        value: "Rs 1,55,967 crore and Rs 93,297 crore",
        page: "p. 316 (PDF p. 286) for total assets; p. 317 (PDF p. 287) for total equity"
      },
      {
        label: "Revenue from operations, FY26 — to turn working capital into days of revenue",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      }
    ],
    working: "Step 1 — Add the current assets, line by line from printed p. 316: current investments 12,950 + trade receivables 35,234 + cash and cash equivalents 22,201 + current loans 234 + other financial assets 15,890 + income tax assets 1,835 + other current assets 15,145 = 1,03,489. That ties exactly to the Total current assets line on the same page, which is the check that nothing has been double-counted or left out. Step 2 — Add the current liabilities from printed p. 317: current lease liabilities 3,160 + trade payables 4,744 + other financial liabilities 21,483 + other current liabilities 15,779 + provisions 1,512 + income tax liabilities 5,644 = 52,322, again tying exactly to the printed total. Step 3 — Divide: 1,03,489 ÷ 52,322 = 1.9779, so 1.98. Step 4 — Do the prior year on the same lines: 97,099 ÷ 42,850 = 2.2660, so 2.27 for FY25. The ratio has fallen 0.29 times, or 12.7%, in one year. Step 5 — Check the fall against the report's own summary: the balance sheet's net current assets are 1,03,489 − 52,322 = 51,167, and the Board's Report's financial-position table prints exactly 51,167 for consolidated FY26 against 54,249 for FY25, so the two routes agree to the rupee. Step 6 — Attribute the fall. Current assets grew Rs 6,390 crore or 6.6%; current liabilities grew Rs 9,472 crore or 22.1%. Almost all of that came from three lines: other financial liabilities up Rs 3,345 crore, other current liabilities up Rs 4,014 crore and income tax liabilities up Rs 791 crore — accrued costs and unearned revenue growing faster than the receivables and cash that would pay them. Step 7 — Test the convention: strip the Rs 3,160 crore of current lease liabilities out of the denominator and the ratio is 1,03,489 ÷ 49,162 = 2.11. Step 8 — Look at what backs the ratio: cash 22,201 plus current investments 12,950 is Rs 35,151 crore, which is 67.2% of the Rs 52,322 crore of current liabilities, so two-thirds of the cover is already in cash and marketable securities rather than in receivables that have to be collected. Step 9 — Turn working capital into time: net current assets of 51,167 against daily revenue of 1,78,650 ÷ 365 = 489.5 is 104.5 days of revenue sitting in working capital.",
    result: "1.98 for FY26 against 2.27 for FY25. For every Rs 1 of liabilities due within twelve months, Infosys held Rs 1.98 of assets expected to turn into cash within twelve months — a comfortable cover on any reading, but a visibly thinner one than a year ago, and the thinnest since FY23's 1.81.",
    meaning: "A current ratio near 2 is the textbook healthy number, and for a company with no borrowings and no inventories it is close to a pure statement about working capital rather than about solvency risk: there is no debt to refinance, and the assets behind the ratio are receivables from large clients, cash and mutual funds. The composition is what makes it strong. Two-thirds of the cover — Rs 35,151 crore of the Rs 52,322 crore — is already cash and current investments, so the ratio does not depend on collecting a single invoice. The movement is the interesting part: a 12.7% fall in one year looks like deteriorating liquidity, but the cause is not a cash drain — cash and investments together fell only Rs 1,786 crore, from Rs 36,937 crore to Rs 35,151 crore — it is that the liability side grew 22%, driven by accrued employee costs and unearned revenue, both of which are the accounting signature of a business that is billing more in advance and accruing more at the year end. In an IT services firm, unearned revenue is a good problem: it is money already received for work not yet done. The number to watch is not the ratio itself but the receivables inside it — Rs 35,234 crore is 34% of current assets and equal to 72 days of revenue, and receivables are the one current asset that can quietly stop being current if clients stretch payment terms. Set against that, a current ratio that drifts below about 1.5 without a matching rise in cash would be the warning; 1.98 with two-thirds of the cover in cash is not.",
    crossCheck: "The arithmetic reconciles across five independent screens, and the one gap is a basis difference worth naming. ET Money, smart-investing.in and stockanalysis.com all print a current ratio of 1.98 for FY26 and 2.27 for FY25 on the consolidated statements — exactly the two numbers computed here, to the second decimal, from the same filed line items. Trendlyne's liquidity block prints Current Ratio Annual of 2 for Mar 2026 and 2.4 for Mar 2025, which is the same pair rounded to one decimal on the standalone statements. Infosys' own ratio schedule in the standalone financial statements prints Current ratio of 2.0 for FY26 against 2.4 for FY25, a variance of (16.5)%, and that is the standalone balance sheet: current assets of Rs 80,431 crore over current liabilities of Rs 39,637 crore is 2.03, which rounds to the 2.0 the schedule prints. So the gap between 1.98 and 2.0 is entirely standalone versus consolidated, not an arithmetic error — the consolidated entity carries proportionally more current liabilities through its subsidiaries. Screener.in does not publish a current ratio in its key-ratio panel; what it does publish is a working-capital-days line, which reads 42.0 days falling to 32.7 days, and that is a different measure — receivables plus inventory minus payables, divided by revenue — so it should not be compared with this ratio at all. Anyone who divides Screener's total assets of Rs 1,55,967 crore by its total liabilities will get a leverage ratio, not this one.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Balance Sheet, printed p. 316 (PDF p. 286), for current investments of Rs 12,950 crore, trade receivables of Rs 35,234 crore, cash and cash equivalents of Rs 22,201 crore, current loans of Rs 234 crore, other financial assets of Rs 15,890 crore, income tax assets of Rs 1,835 crore, other current assets of Rs 15,145 crore, total current assets of Rs 1,03,489 crore and Rs 97,099 crore, and total assets of Rs 1,55,967 crore; Consolidated Balance Sheet (contd.), printed p. 317 (PDF p. 287), for current lease liabilities of Rs 3,160 crore, trade payables of Rs 4,744 crore, other financial liabilities of Rs 21,483 crore, other current liabilities of Rs 15,779 crore, provisions of Rs 1,512 crore, income tax liabilities of Rs 5,644 crore, total current liabilities of Rs 52,322 crore and Rs 42,850 crore, and total equity of Rs 93,297 crore; Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore; the Board's Report's financial-position table for consolidated net current assets of Rs 51,167 crore and Rs 54,249 crore; and the standalone ratio schedule for the Current ratio of 2.0 and 2.4 printed on the standalone basis."
  }

};
