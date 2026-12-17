const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Thursday, 17 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 17 December 2026 close (3:30 PM IST), the fourth session of the week; the exchanges were shut on Saturday 12 and Sunday 13 December, so the previous close everywhere on this page is Wednesday 16 December 2026. Every week change on an index card is measured from the Friday 11 December 2026 close, the last close of the previous week, so a Thursday week change spans four sessions; the five spark values are the closes of 11, 14, 15, 16 and 17 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25660.25,
      dayChange: -6.45,
      dayChangePct: -0.03,
      weekChangePct: -1.01, // measured from the 11 December close of 25,921.80 — four sessions, Monday to Thursday
      spark: [25921.8, 25931.5, 25900.6, 25666.7, 25660.25], // the five most recent closes: 11, 14, 15, 16 and 17 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,660.25, down 6.45 points or 0.03% from 25,666.70 — a fourth consecutive fall, but a close that hides the session it came from. The index opened lower at 25,596.20, slid to 25,455.90 — a fall of 0.82% at the low — and then climbed 204.35 points off that floor to a high of 25,679.65, finishing 19 points under it. The recovery came from pharma, healthcare, PSU banks and FMCG, and it was enough to hold the Nifty almost exactly flat while Nifty IT fell 2.10%. Inside the 50, 19 stocks rose and 31 fell. The best were Trent +2.74% at Rs 5,010.00, ITC +1.64%, Max Healthcare +1.53%, ICICI Bank +1.53% and Dr Reddy's Laboratories +1.48%; the worst were TCS -2.77% at Rs 2,495.00, Infosys -2.51% at Rs 1,095.20, HCL Technologies -1.95%, BSE -2.24% and Shriram Finance -1.75%. The week is now down 1.01%. India VIX fell 2.88% to 14.16, so the tape was calmer at the close than it was at the open. (NSE's index watch file for the 25,660.25 close, the 25,666.70 previous close, the 25,596.20 open, the 25,679.65 high and the 25,455.90 low; researchandinvest and MarketPing print the same levels and the -6.45 / -0.03%; Capital Market and FinMinutes for the same close and the VIX at 14.16; India Today, Zee Business and Upstox for the constituent moves, which differ by a few hundredths between vendors.)"
    },
    {
      name: "Nifty Next 50",
      close: 72793.85,
      dayChange: 55.0,
      dayChangePct: 0.08,
      weekChangePct: -1.11, // measured from the 11 December close of 73,612.55 — four sessions
      spark: [73612.55, 73366.35, 73355.0, 72738.85, 72793.85], // the five most recent closes: 11, 14, 15, 16 and 17 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "72,793.85, up 55.00 points or 0.08% from 72,738.85 — the first gain in three sessions and the second-best of the five cards. It opened at 72,770.30, ran to 72,920.45 and dipped to 72,388.95, a 531-point band, and closed 126 points off the high. The index is the purest read on the large-cap second tier, and today it tracked the mid-caps rather than the benchmark: the recovery in the last two hours was led by pharma and healthcare names that sit in this bucket, and the IT weight — which is smaller here than in the Nifty 50 — did less damage. The week is still down 1.11%, the worst of the five cards, because Monday and Wednesday both cost it more than 0.8%. (researchandinvest and MarketPing for the 72,793.85 close, the 72,738.85 previous close, the 72,770.30 open, the 72,920.45 high, the 72,388.95 low and the +55.00 / +0.08%; FinMinutes prints the same close and +0.08%; Jivani Markets for the level and the +0.08%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22724.0,
      dayChange: 63.85,
      dayChangePct: 0.28,
      weekChangePct: -0.41, // measured from the 11 December close of 22,816.80 — four sessions
      spark: [22816.8, 22825.1, 22826.25, 22660.15, 22724.0], // the five most recent closes: 11, 14, 15, 16 and 17 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,724.00, up 63.85 points or 0.28% from 22,660.15 — a second consecutive gain and a clear outperformance of the benchmark, which fell 0.03%. The mid-cap 100 was up 0.39% and the mid-cap 50 0.54%, so the smaller the size band the better it did: Vishal Mega Mart +6.07%, Apar Industries +5.61%, Glenmark Pharmaceuticals +5.31%, APL Apollo Tubes +5.05% and Laurus Labs +3.12% led the 100, against Patanjali Foods -5.15%, Swiggy -4.67%, Godrej Properties -2.67%, Prestige Estates -2.18% and PB Fintech -2.15% at the bottom. The week is down 0.41% — better than the Nifty's 1.01% — because this band never carried the IT weight that took the damage on Wednesday. (Capital Market and Jivani Markets for the 22,724.00 close, the +63.45 points and the +0.28%; Zee Business and MarketPing for the +0.28% and the Nifty Midcap 100 at 62,106.75 +0.39%; Upstox for the constituent moves inside the Midcap 100.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18045.75,
      dayChange: 108.7,
      dayChangePct: 0.61,
      weekChangePct: -0.23, // measured from the 11 December close of 18,086.95 — four sessions
      spark: [18086.95, 18078.8, 18037.55, 17937.05, 18045.75], // the five most recent closes: 11, 14, 15, 16 and 17 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "18,045.75, up 108.70 points or 0.61% from 17,937.05 — the best of the four NSE size cards and the third straight session in which the small-caps beat the Nifty. The small-cap 100 rose 0.92% and the small-cap 50 1.23%, so breadth improved as size fell, which is the opposite of what a risk-off tape looks like: 247 of the 497 Nifty 500 stocks rose against 249 that fell, and the median stock was flat at -0.01%. The week is down 0.23%, the smallest weekly fall of the five cards. (Capital Market and Jivani Markets for the 18,045.75 close and the +0.61%; Zee Business and MarketPing for the +0.61% against the small-cap 100's +0.92% and the small-cap 50's +1.23%; flashfinance's Nifty 500 table for the 247 / 249 breadth and the -0.01% median. Jivani prints the day's point change as +109.41 against this page's 108.70, a difference in the previous close it uses rather than in the level.)"
    },
    {
      name: "BSE SME Index",
      close: 113366.51,
      dayChange: 352.56,
      dayChangePct: 0.31,
      weekChangePct: -0.27, // measured from the 11 December close of 1,13,673.44 — four sessions
      spark: [113673.44, 113773.63, 112911.68, 113013.95, 113366.51], // the five most recent closes: 11, 14, 15, 16 and 17 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,13,366.51, up 352.56 points or 0.31% from 1,13,013.95 — a second consecutive gain, and the only card that rose on Wednesday as well. It opened at 1,13,023.02, ran to 1,13,655.40 and dipped to 1,12,940.17 before closing 289 points under the high, on 89 advances against 101 declines inside the index. The index is still 8.1% below its 52-week high of 1,23,353.65 and 0.27% lower on the week. The wider SME platform was mixed — the Nifty SME Emerge index rose 0.41% to 14,035.70 — so the gain is broad rather than one stock's doing. (Goodreturns' BSE sector watch and ET's Hindi indices page for the 1,13,366.51 close, the 1,13,013.95 previous close, the +352.56 / +0.31% and the 89 / 101 breadth; livemint prints 1,13,368.00 with +354.05 / +0.31% and the same range, a two-rupee difference in the last print; Jivani Markets for the Nifty SME Emerge level.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Sensex snaps a three-day slide with 49.23 points to 83,586.55 while the Nifty ends 6.45 points lower at 25,660.25, as IT falls 2.10% and pharma, PSU banks and FMCG hold the market up",
    summary: "The recovery was the story, not the close. The Nifty opened at 25,596.20, fell to 25,455.90 — down 0.82% at the low — and then climbed 204.35 points to close at 25,660.25, down just 6.45 points or 0.03%, its fourth consecutive decline. The Sensex was down 590.60 points or 0.70% at its low of 82,946.72 and finished at 83,586.55, up 49.23 points or 0.06%, snapping a three-day slide of 1,065 points. Three things drove it. First, the India-EU trade deal: optimism around the landmark agreement brought buyers into banks and domestic cyclicals through the afternoon. Second, the rotation was explicit — Nifty IT fell 2.10% to 32,258.30 with TCS -2.77% at Rs 2,495.00, Infosys -2.51% at Rs 1,095.20 and HCL Technologies -1.95%, because global money is still rotating out of Indian IT into the AI trade elsewhere, while Nifty Pharma rose 1.37% to 31,231.50, Nifty Healthcare 1.27% to 19,024.90 and Nifty PSU Bank 0.58% to 9,284.55. Third, technicals: the Nifty held the 25,400-25,550 support band that had been tested twice this week, and Anil Singhvi's read on Zee Business was blunt — oversold conditions into the weekly expiry and short covering, with no change in fundamentals. The broader market did better than the benchmark all day: Nifty Midcap 150 +0.28% to 22,724.00, Nifty Smallcap 250 +0.61% to 18,045.75, Nifty 500 +0.12% to 24,029.60, and inside the Nifty 500 247 stocks rose against 249 that fell with the median stock flat. India VIX fell 2.88% to 14.16. The backdrop that has not gone away: Brent rose 1.31% to $87.31 a barrel, the rupee weakened for a second session, and the market is still pricing a Federal Reserve hike in January and waiting on the Bank of Japan and the European Central Bank, both of which decide on Friday. One stock-specific note: Patanjali Foods fell 5.15% to Rs 313.00 and hit a 52-week low even as its board approved a buyback of up to Rs 965 crore at a maximum of Rs 400 a share.",
    stats: ["Nifty -0.03%", "Sensex +0.06%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
    },
    {
      date: "2026-12-16",
      label: "Wed 16 Dec",
      niftyClose: 25666.7,
      niftyChangePct: -0.9,
      sensexChangePct: -1.09,
      note: "The fall came from outside India and landed on the two sectors most tied to the US. The Nifty opened at 25,791.15, made its high of 25,880.40 in the first half hour and then slid to 25,637.00 before closing at 25,666.70, down 233.90 points or 0.90%. The Sensex fell 922.59 points or 1.09% to 83,537.32, having been down 1,010.1 points or 1.19% at 83,449.81 intraday — its third consecutive decline. Asian equities fell as much as 2% to an eight-month low on doubts over the durability of the AI trade and the prospect of rate hikes in 2027, and November US producer price data showing higher services costs raised the odds of a Fed hike in January, which is why Nifty IT fell 2.71% to 32,949.80 and Nifty PSU Bank 3.75% to 9,231.45. In the 50, HCL Technologies -4.37% at Rs 1,462.00, State Bank of India -4.06% at Rs 1,074.00, Infosys -3.12%, Bajaj Auto -2.63% and TCS -2.58% led the falls; Sun Pharma +2.04% at Rs 2,084.30, Nestle India +2.03%, Tata Steel +1.41%, Max Healthcare +0.92% and JSW Steel +0.77% were the only five gainers of size. Fourteen of the sixteen sectors fell and only Nifty FMCG (+0.28% to 48,712.30) and Nifty Metal (+0.06% to 11,647.00) held. Breadth was negative across the market — 1,583 advances against 2,600 declines and 196 unchanged on NSE, and within the Nifty 500 only 144 of 497 rose with the median stock 0.69% lower — but the smaller size bands held better than the benchmark, with Midcap 150 -0.73% to 22,660.15, Smallcap 250 -0.56% to 17,937.05 and the BSE SME IPO index actually up 0.09% to 1,13,013.95. India VIX rose 2.32% to 14.58. The rupee slipped 12 paise to 92.11 against the dollar after Tuesday's nine-month high of 91.99, and InCred Holdings and Veritas Finance listed flat to 7.4% below their issue prices. (NSE's index watch file for the 25,666.70 close, the 25,900.60 previous close, the 25,791.15 open, the 25,880.40 high, the 25,637.00 low and every sector level above; Moneycontrol for the close, the -922.59 points, the 1,583 / 2,600 breadth and the rupee; Business Standard and The Hindu for the AI-trade and US PPI framing; flashfinance for the 144/497 Nifty 500 breadth and the -0.69% median.)"
    },
    {
      date: "2026-12-17",
      label: "Thu 17 Dec",
      niftyClose: 25660.25,
      niftyChangePct: -0.03,
      sensexChangePct: 0.06,
      note: "The index fell 6.45 points and the session it fell in was the most violent of the week. The Nifty opened at 25,596.20, sank to 25,455.90 — 0.82% below Wednesday's close — and then climbed 204.35 points to a high of 25,679.65, closing at 25,660.25, down 6.45 points or 0.03% and a fourth consecutive decline. The Sensex went the other way: down 590.60 points or 0.70% at its low of 82,946.72, it closed at 83,586.55, up 49.23 points or 0.06%, ending a three-day slide. The recovery was led by the sectors that do not depend on US demand: Nifty Pharma +1.37% to 31,231.50, Nifty Healthcare +1.27% to 19,024.90 and Nifty PSU Bank +0.58% to 9,284.55, with Nifty Bank +0.52% to 63,579.75 and Nifty FMCG +0.35% to 48,883.05 behind them. Nifty IT was the worst sector for a second day, down 2.10% to 32,258.30, with TCS -2.77%, Infosys -2.51%, HCL Technologies -1.95% and LTIMindtree -3.00%. In the 50, Trent +2.74% at Rs 5,010.00, ITC +1.64%, Max Healthcare +1.53%, ICICI Bank +1.53% and Dr Reddy's +1.48% led, and 19 of the 50 closed higher. The wider market was better than the benchmark: Nifty Midcap 150 +0.28%, Nifty Smallcap 250 +0.61%, Nifty 500 +0.12% to 24,029.60, and inside the Nifty 500 247 stocks rose against 249 that fell with the median stock flat at -0.01%. India VIX fell 2.88% to 14.16. Brent rose 1.31% to $87.31 and the rupee weakened for a second session. Patanjali Foods fell 5.15% to Rs 313.00 and touched a 52-week low even after its board approved a buyback of up to Rs 965 crore at a maximum of Rs 400 a share. (NSE's index watch file and researchandinvest for the 25,660.25 close, the 25,666.70 previous close, the 25,596.20 open, the 25,679.65 high, the 25,455.90 low, the 83,586.55 / 83,537.32 Sensex pair and every sector level; MarketPing and Jivani Markets for the identical index and sector table; India Today, Zee Business and The Hindu for the constituent moves, the India-EU framing and Brent at $87.31; flashfinance for the Nifty 500 breadth and median; phoenixscreener and Business Standard for the Patanjali buyback and the 52-week low.)"
    }
  ],

  sectors: [
    {
      name: "Nifty Pharma",
      changePct: 1.37,
      note: "31,231.50, up 1.37% and the best of the seventeen sector indices — the second session running in which pharma led the recovery. The buying was in the large-cap generics rather than one name: Dr Reddy's Laboratories +1.48%, Zydus Lifesciences +6.41% at Rs 1,333.50, Glenmark Pharmaceuticals +5.31%, IPCA Laboratories +5.22%, Laurus Labs +3.12% and Syngene International +4.99%. The read is the same one that has held all week: when the selling is in IT because of a US rate scare and in PSU banks because of microfinance stress, the money that stays in equities goes to the part of the market whose revenue is dollar-denominated but whose demand is not cyclical. Pharma is also the sector least exposed to the crude price at $87.31. (MarketPing and Jivani Markets for the 31,231.50 close and the +1.37%; India Today and Zee Business print the same +1.37%; flashfinance's Nifty 500 table for the constituent moves.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 1.27,
      note: "19,024.90, up 1.27% — pharma's sister index and the second-best of the day, with the two together accounting for the entire gain at the top of the board. Max Healthcare Institute +1.53% at Rs 1,178.00 was the Nifty 50's third-best stock, and the broader hospital and diagnostics names did the rest. The midsmall healthcare index was the single strongest index on the exchange at +1.71%, which says the buying went down the market cap ladder rather than into the two or three large hospitals alone. (MarketPing and Jivani Markets for the 19,024.90 close and the +1.27%; India Today and Zee Business for the same +1.27%; FinMinutes for the Midsmall Healthcare index at +1.71%.)"
    },
    {
      name: "Nifty Energy",
      changePct: 0.78,
      note: "36,451.70, up 0.78% — a gain that looks odd next to crude at $87.31 until you look inside it. Reliance Industries, the index's heaviest weight, held up after Wednesday's 2.44% fall, and the power utilities rose with the broader domestic cyclicals. Oil & Gas, which carries the upstream producers, rose only 0.34% to 10,939.10, so the move is a refining-and-utility gain rather than a bet on a higher crude price. (MarketPing for the 36,451.70 close and the +0.78%; Marketcalls and Jivani Markets for the +0.78% and the Oil & Gas +0.34%.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: 0.58,
      note: "9,284.55, up 0.58% — a bounce after Wednesday's 3.75% fall, not a recovery of it. The index is still 0.9% below Monday's close of 9,593.90 and 3.2% below where it started the week, because the two worries that caused the fall are unresolved: reports of stress in the microfinance segment, and the Supreme Court's 14 December pension-revision order, which none of the banks has yet quantified. State Bank of India +0.86% led the bounce, with the private bank index up 0.43% and the Bank index up 0.52% to 63,579.75. (MarketPing and Jivani Markets for the 9,284.55 close and the +0.58%; Zee Business and India Today for the same +0.58% and the SBI +0.86%.)"
    },
    {
      name: "Nifty Bank",
      changePct: 0.52,
      note: "63,579.75, up 328.80 points or 0.52% from 63,250.95 — a second consecutive gain and the steadiest large sector of the day, with a 842-point range between 62,860.15 and 63,702.70. ICICI Bank +1.53% and Kotak Mahindra Bank were the engines, and the BSE Bankex rose 0.54% to 71,581.95. The private bank index gained 0.43% to 31,747.90 while financial services as a whole fell 0.06% to 28,552.80, which is the tell: the money went to lenders and not to the NBFCs and insurers. (researchandinvest and MarketPing for the 63,579.75 close, the 63,250.95 previous close, the +328.80 / +0.52% and the day's range; Marketcalls and Jivani Markets for the same close and +0.52%; Jivani for the Bankex at 71,581.95.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: 0.43,
      note: "31,747.90, up 0.43% — a smaller gain than the PSU index and a smaller gain than the Bank index, which is unusual: normally the private banks lead a bank rally. The reason is composition. ICICI Bank, the largest private weight, rose 1.53% and HDFC Bank was steady, but the mid-sized private banks that carry microfinance and unsecured retail exposure were sold with the PSU lenders on Wednesday and did not fully bounce. (Jivani Markets for the 31,747.90 close and the +0.43%; Zee Business and India Today for the same +0.43%; MarketPing for the sector table.)"
    },
    {
      name: "Nifty Chemicals",
      changePct: 0.43,
      note: "29,453.75, up 0.43% — a quiet gain that matters for one reason: it is the sector most exposed to the rupee, and the rupee weakened for a second session. Apar Industries +5.61%, Sumitomo Chemical India +5.48%, Aether Industries +3.79% and Clean Science +3.08% led, and the move tracks the same dollar-earning logic as pharma rather than any domestic demand data. (Jivani Markets for the 29,453.75 close and the +0.43%; flashfinance's Nifty 500 table for the constituent moves.)"
    },
    {
      name: "Nifty Media",
      changePct: 0.36,
      note: "1,636.45, up 0.36% — the smallest of the seven gainers and a gain that sits awkwardly beside the index's own constituents: Zee Entertainment fell 2.86% to Rs 64.09, Prime Focus 2.06% and the print and digital names were mixed. The advance is carried by the handful of media stocks that trade with the domestic consumption basket, and on a day when the Nifty Consumer Durables index fell 0.05% that is a thin foundation. (MarketPing for the 1,636.45 close and the +0.36%; Marketcalls, India Today and Zee Business for the same +0.36%; flashfinance for the Zee Entertainment -2.86%.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.35,
      note: "48,883.05, up 0.35% — a second consecutive gain after Wednesday's 0.28%, and this time it came from the heavyweights rather than the mid-caps. ITC +1.64% and Trent +2.74% at Rs 5,010.00 were two of the Nifty 50's four best stocks, with Varun Beverages +3.89% at Rs 433.00 and Honasa Consumer +5.89% behind them. The index is 0.4% below its 16 December high but the defensive bid is intact, which is what you would expect with food inflation at 9.04% and the market still pricing a US hike. (MarketPing and Jivani Markets for the 48,883.05 close and the +0.35%; India Today and Zee Business for the same +0.35%; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: 0.34,
      note: "10,939.10, up 0.34% — a modest gain on a day when Brent rose 1.31% to $87.31, which is the opposite of the usual relationship: higher crude normally hurts the refiners and the city gas distributors that make up most of this index. Petronet LNG +2.82% at Rs 335.50 and Aegis Logistics +3.17% led, and the upstream names were mixed. It is a stock-level move inside a flat sector, not a crude call. (MarketPing for the 10,939.10 close and the +0.34%; India Today and Zee Business for the same +0.34%; The Hindu for Brent at $87.31, up 1.31%.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: 0.23,
      note: "9,336.25, up 0.23% — a gain that hides a split. Ircon International +3.72%, Railtel +4.92%, HFCL and the railway PSUs rose, while Godrej Properties -2.67%, Prestige Estates -2.18%, Nuvoco Vistas -1.98% and Dalmia Bharat -2.11% fell hard inside the same index. The Nifty India Railways PSU index was up 0.84%, so the money was in the government capex names, not in the builders. (MarketPing for the 9,336.25 close and the +0.23%; Marketcalls and Zee Business for the same +0.23%; flashfinance for the constituent moves and FinMinutes for the Railways PSU index at +0.84%.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -0.05,
      note: "38,008.35, down 0.05% — the first of the losers and, at five basis points, barely one. The split is inside it: Titan Company -1.05% in the Nifty 50 and Berger Paints -3.59% at Rs 439.00 in the Nifty 500 fell, while the white-goods names held. A flat close here on a day when the Nifty was flat is the honest description of a market with no direction. (MarketPing and Jivani Markets for the 38,008.35 close and the -0.05%; flashfinance for Berger Paints at -3.59% and India Today for Titan at -1.05%.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.06,
      note: "28,552.80, down 15.95 points or 0.06% from 28,568.75 — and the most instructive fall of the day, because the banks rose while this index fell. It carries the NBFCs, the insurers and the capital-market names: PB Fintech -2.15%, Piramal Finance -3.10%, Choice International -3.27%, Sundaram Finance -2.72%, BSE -2.24% and Indian Energy Exchange -2.15% were all sold, and that selling was heavier than the +0.52% in Nifty Bank. (researchandinvest and MarketPing for the 28,552.80 close, the 28,568.75 previous close and the -15.95 / -0.06%; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.28,
      note: "947.05, down 0.28% — the first sector to fall with any size, and it gave back Monday's 1.46% gain over three sessions. Godrej Properties -2.67%, Prestige Estates -2.18% and Signatureglobal, which had risen earlier in the week, led the falls while the index's smaller names were mixed. Realty is the most rate-sensitive sector on the board, so a market still pricing a US hike in January and a rupee at 92 does not fund it. (MarketPing for the 947.05 close and the -0.28%; Marketcalls, Jivani Markets and Zee Business for the same -0.28%; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.36,
      note: "28,436.25, down 0.36% — a second consecutive fall and a quiet one, with the damage spread across the ancillaries rather than concentrated in the makers. Ather Energy +6.09% at Rs 2,175.00 was the exception and the fifth-best stock in the Nifty 500, on the electric two-wheeler order flow; Shriram Pistons -3.02%, Ola Electric -2.35%, CEAT -2.21% and UNO Minda -1.85% were the drags. Maruti Suzuki and Bajaj Auto were both lower in the 50. (MarketPing and Jivani Markets for the 28,436.25 close and the -0.36%; India Today, Zee Business and Marketcalls for the same -0.36%; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.48,
      note: "11,590.85, down 0.48% — a reversal of Wednesday's +0.06%, and the fall is bigger than the benchmark's because of two stocks. Vedanta Aluminium fell 5.10% to Rs 365.00 and is the second-biggest fall in the Nifty 500, with Vedanta Iron and Steel -2.71%, Jindal Steel and Graphite India mixed and APL Apollo Tubes +5.05% at Rs 1,670.00 the one strong name. The sector also had to absorb a higher crude price, which is a direct cost for the aluminium and zinc smelters. (MarketPing and Jivani Markets for the 11,590.85 close and the -0.48%; India Today and Zee Business for the same -0.48%; flashfinance for the Vedanta Aluminium -5.10% and APL Apollo +5.05%.)"
    },
    {
      name: "Nifty IT",
      changePct: -2.1,
      note: "32,258.30, down 2.10% — the worst sector for the second consecutive session and the only one of the seventeen to fall more than half a percent. TCS -2.77% at Rs 2,495.00, Infosys -2.51% at Rs 1,095.20, HCL Technologies -1.95% at Rs 1,433.50, LTIMindtree -3.00% at Rs 4,195.00 and MphasiS -1.91% all fell, and the BSE Focused IT index fell 1.67%. The index is now down 4.75% over two sessions and 6.7% from its 8 December high, and the cause has not changed since Wednesday: global money is rotating out of Indian IT services into the AI hardware and platform trade, and a rupee at 92 does not compensate for a client base that is deferring discretionary spend. (MarketPing, Jivani Markets and FinMinutes for the 32,258.30 close and the -2.10%; India Today, Zee Business and Upstox for the constituent moves; flashfinance for the LTIMindtree -3.00% and MphasiS -1.91%.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "BLS International Services",
        changePct: 13.18,
        cap: "Smallcap",
        note: "Rs 281.10, up 13.18% — the biggest gain in the Nifty 500 on a day when 249 of the 497 traded constituents fell, on Rs 1,191 crore of traded value and a market capitalisation of about Rs 9,292 crore. It runs visa and consular outsourcing desks for governments, which is the one services business on the exchange whose revenue is contracted in dollars and billed per application rather than per project — so a rupee at 92 is a margin gain and a client deferral cycle does not touch it. That is the whole explanation for a 13% move on a day Nifty IT fell 2.10%: the same dollar tailwind, without the discretionary-spend risk. There was no company filing behind the move. (flashfinance's Nifty 500 top-gainers table for the Rs 281.10 close, the +13.18%, the Rs 1,191 crore traded value and the Rs 9,292 crore market cap; researchandinvest prints Rs 280.50 and +12.94% at its 16:08 snapshot, the same stock and the same rank with a slightly different last price.)"
      },
      {
        name: "INOX India",
        changePct: 10.93,
        cap: "Smallcap",
        note: "Rs 2,645.00, up 10.93% — the second-biggest gain, on Rs 1,194 crore of traded value, the highest turnover of any stock in the top five, and a market cap of about Rs 19,168 crore. It makes cryogenic tanks and equipment for industrial gases, LNG and hydrogen, which puts it on the capital-goods side of the energy transition rather than the commodity side. The move came with the rest of the capital-goods complex: the Nifty Capital Goods sector rose 0.88% and 43 of its 69 stocks were up, so this is a 10.9% move inside a 0.9% sector — stock-specific, with no filing behind it. (flashfinance's Nifty 500 top-gainers table for the Rs 2,645.00 close, the +10.93%, the Rs 1,194 crore traded value and the Rs 19,168 crore market cap; researchandinvest prints Rs 2,686.40 and +12.67%, a wider move on a higher last price, and the two agree on the rank.)"
      },
      {
        name: "Kirloskar Brothers",
        changePct: 8.2,
        cap: "Smallcap",
        note: "Rs 1,720.50, up 8.20% on only Rs 38 crore of traded value and a market cap of about Rs 12,368 crore — the thinnest turnover in the top five, which is what makes an 8% move in a pump maker possible. It makes pumps and fluid-handling systems for irrigation, power and water infrastructure, and it rose with the railway and government capex names: Ircon International +3.72%, Railtel +4.92% and the Nifty India Railways PSU index +0.84%. Note the name confusion risk — this is Kirloskar Brothers, not Kirloskar Oil Engines, which was the second-biggest gainer on Wednesday. (flashfinance's Nifty 500 top-gainers table for the Rs 1,720.50 close, the +8.20%, the Rs 38 crore traded value and the Rs 12,368 crore market cap; researchandinvest prints Rs 1,706.70 and +7.33%, and both place it third.)"
      },
      {
        name: "Zydus Lifesciences",
        changePct: 6.41,
        cap: "Largecap",
        note: "Rs 1,333.50, up 6.41% on Rs 746 crore of traded value and a market cap of about Rs 1,16,838 crore — the only large-cap in the top five and the reason the pharma rally was not just a small-cap story. It is the biggest single contributor to Nifty Pharma's +1.37% and to Nifty Healthcare's +1.27%, and it rose with Glenmark +5.31%, IPCA +5.22% and Laurus Labs +3.12%. The trigger is sector-wide rather than company-specific: pharma was the only place in the market with a dollar-denominated revenue line and no US rate sensitivity on a day when IT fell 2.10%. (flashfinance's Nifty 500 top-gainers table for the Rs 1,333.50 close, the +6.41%, the Rs 746 crore traded value and the Rs 1,16,838 crore market cap; researchandinvest and phoenixscreener both print +6.41% at the same Rs 1,333.50.)"
      },
      {
        name: "Ather Energy",
        changePct: 6.09,
        cap: "Midcap",
        note: "Rs 2,175.00, up 6.09% on Rs 799 crore of traded value and a market cap of about Rs 55,243 crore, and the fifth-biggest gain in the Nifty 500 on a day when Nifty Auto fell 0.36%. That divergence is the point: the electric two-wheeler maker rose while the internal-combustion ancillaries — Shriram Pistons -3.02%, CEAT -2.21%, UNO Minda -1.85% — fell, so the money inside autos moved from the old supply chain to the new one. No company filing was behind it; the volume is 799 crore of value, which is real participation rather than a thin squeeze. (flashfinance's Nifty 500 top-gainers table for the Rs 2,175.00 close, the +6.09%, the Rs 799 crore traded value and the Rs 55,243 crore market cap; researchandinvest and phoenixscreener print the same +6.09% and Rs 2,175.00.)"
      }
    ],
    losers: [
      {
        name: "Patanjali Foods",
        changePct: -5.15,
        cap: "Midcap",
        note: "Rs 313.00, down 17.00 or 5.15% — the biggest fall in the Nifty 500, on Rs 1,725 crore of traded value and a market cap of about Rs 37,681 crore, and it hit a 52-week low of Rs 299.20 during the session before closing 14 rupees above it. The move is the odd one of the day because the news was good: the board approved an open-market buyback of up to Rs 965 crore at a maximum of Rs 400 a share, with promoters excluded, which is 28% above today's close. The market read it the other way — a buyback at Rs 400 on a stock that has fallen 21.9% in twenty sessions says the company sees its own price as depressed, not that the business has turned. (flashfinance's Nifty 500 top-losers table for the Rs 313.00 close, the -5.15%, the Rs 1,725 crore traded value, the Rs 37,681 crore market cap and the 52-week low; livemint, Anand Rathi, ScanX and phoenixscreener all print the same Rs 313.00 and -5.15%; phoenixscreener and Business Standard for the Rs 965 crore buyback at a maximum of Rs 400 and the 21.9% twenty-session fall.)"
      },
      {
        name: "Vedanta Aluminium Metal",
        changePct: -5.1,
        cap: "Largecap",
        note: "Rs 365.00, down 19.60 or 5.10%, on Rs 415 crore of traded value and a market cap of about Rs 1,45,606 crore — the largest company in either list and the second-biggest fall. It is the demerged aluminium arm of the Vedanta group, listed recently, and it fell with Vedanta Iron and Steel -2.71% and the whole Vedanta complex on a day when Nifty Metal lost 0.48%: the stock fell ten times harder than its sector. The pressure is two-sided, with Brent at $87.31 raising the power and fuel cost of a smelter and the group's holding-company debt structure keeping a discount on every listed entity. (flashfinance's Nifty 500 top-losers table for the Rs 365.00 close, the -5.10%, the Rs 415 crore traded value and the Rs 1,45,606 crore market cap; livemint's Nifty 500 negative-contributors table prints the same Rs 365.00 and -5.10%; 5paisa's Nifty 500 heatmap and Anand Rathi agree on the ranking.)"
      },
      {
        name: "Avanti Feeds",
        changePct: -4.84,
        cap: "Smallcap",
        note: "Rs 765.00, down 4.84% on Rs 129 crore of traded value and a market cap of about Rs 9,837 crore — a shrimp feed and processed-shrimp exporter, and the third-biggest fall in the Nifty 500. It is the mirror image of the BLS and pharma trade at the top of the list: this is a dollar earner too, but its revenue depends on US and Japanese retail demand for shrimp and on soya and fishmeal input costs, and neither moved in its favour today. The stock has now given back most of what it gained in the first half of December. (flashfinance's Nifty 500 top-losers table for the Rs 765.00 close, the -4.84%, the Rs 129 crore traded value and the Rs 9,837 crore market cap. This is the one name in the two lists that appears on the Nifty 500 table alone: flashfinance's separate 500-largest-companies table drops it and Swan Corp and ranks Cartrade Tech -3.78% and Berger Paints -3.59% next, so the third and fourth places can shift by a name depending on the vendor's cut-off.)"
      },
      {
        name: "Swan Corp",
        changePct: -4.7,
        cap: "Smallcap",
        note: "Rs 265.50, down 4.70% on only Rs 18 crore of traded value and a market cap of about Rs 8,429 crore — the thinnest turnover of any stock in either list, which is what a 4.7% fall looks like when there is no bid. It is a recent listing in the packaging and specialty-films space and it trades at the small end of the Nifty 500, where a single seller can move the price. No company filing was behind the move. (flashfinance's Nifty 500 top-losers table for the Rs 265.50 close, the -4.70%, the Rs 18 crore traded value and the Rs 8,429 crore market cap; the same caveat as above applies — flashfinance's 500-largest table omits it, so treat the fourth place as a cut-off difference rather than a disagreement on the price.)"
      },
      {
        name: "Swiggy",
        changePct: -4.67,
        cap: "Midcap",
        note: "Rs 209.04, down 10.24 or 4.67%, on Rs 1,997 crore of traded value — the highest turnover of any stock in the top ten of either list — and a market cap of about Rs 47,933 crore. Volume was 2.8 times its usual level, so large orders were behind it rather than retail. No confirmed company news explains the fall; it comes after a 15.8% rise over twenty sessions, which makes this a give-back of a third of that run in one session, and it happened alongside the rest of the internet and new-age complex: Cartrade Tech -3.78% and PB Fintech -2.15% fell with it. (flashfinance's Nifty 500 top-losers table for the Rs 209.04 close, the -4.67%, the Rs 1,997 crore traded value and the Rs 47,933 crore market cap; livemint, Anand Rathi, 5paisa and phoenixscreener print the same Rs 209.04 and -4.67%; phoenixscreener for the 2.8x volume, the Rs 219.28 previous close and the absence of company news.)"
      }
    ],
    source: "Nifty 500 constituents as NSE lists them, ranked by the day's change from the 16 December 2026 close. Percentages and levels from flashfinance's Nifty 500 top-gainers and top-losers tables at 16:00 IST on 17 December, cross-checked against researchandinvest's market-wide movers table at 16:08, livemint's Nifty 500 contributor tables, 5paisa's Nifty 500 heatmap, Anand Rathi's top-losers list, ScanX's Nifty 500 top-loser screen and phoenixscreener's NSE bhavcopy-based table. The two closing screens agree on the ranking of all ten names but differ on three last prices: BLS Rs 281.10 against Rs 280.50, INOX India Rs 2,645.00 against Rs 2,686.40 and Kirloskar Brothers Rs 1,720.50 against Rs 1,706.70, with the flashfinance prints published here and the alternative shown in each note. livemint, Anand Rathi, ScanX and 5paisa independently confirm Patanjali Foods -5.15% at Rs 313.00, Vedanta Aluminium -5.10% at Rs 365.00 and Swiggy -4.67% at Rs 209.04. Avanti Feeds -4.84% and Swan Corp -4.70% appear only on flashfinance's Nifty 500 table; its separate 500-largest table ranks Cartrade Tech -3.78% and Berger Paints -3.59% in their places, so the third and fourth losers can shift by one or two names depending on the vendor's cut-off. MarketPing's and Jivani's market-wide gainers lists carry smaller non-Nifty 500 names (Supreme Facility Management +22.99%, Manaksia +20.72%, Unichem Laboratories +20.29%) and are excluded here. Prices, traded value and market capitalisation are from flashfinance's Nifty 500 tables. Cap buckets follow NSE's large-cap (top 100), mid-cap (101-250) and small-cap (251-500) split by market capitalisation."
  },

  watch: [
    {
      title: "The Bank of Japan and the European Central Bank both decide on Friday, and the yen carry trade is what an Indian investor is actually exposed to",
      detail: "The Nifty's whole week has been a US-rates story — November producer prices on Wednesday, a Fed hike priced for January, IT sold for two sessions. Friday's two decisions are the other half of that trade. A Bank of Japan hike, or even a hawkish hold with a higher inflation forecast, strengthens the yen and unwinds part of the carry trade that has funded emerging-market equity buying all year; that is the channel through which a Tokyo decision reaches a Mumbai close, and it is faster than any domestic data. The ECB matters for the other side: a hold with a softer 2027 outlook would weaken the euro against the dollar, push the dollar index up and the rupee towards 92.50, which is good for IT and pharma margins in rupees and bad for the import bill. Watch the rupee's 92.11 close first on Friday morning — it weakened for a second session on Thursday and is the cheapest real-time read on how the market is pricing both decisions."
    },
    {
      title: "IT has fallen 4.75% in two sessions and 6.7% from its December high, and the 32,000 level on Nifty IT is now the line that decides whether this is rotation or a trend",
      detail: "Nifty IT closed at 32,258.30, down 2.10%, the worst sector for a second straight day, with TCS -2.77% at Rs 2,495.00 and Infosys -2.51% at Rs 1,095.20. Two sessions have now taken 4.75% off the index and 6.7% off its 8 December high, and the selling is not stock-specific — every large IT name fell, LTIMindtree by 3.00% and MphasiS by 1.91%. The 32,000 level is the one to watch: it is where the index spent three weeks in October before the AI-driven rally began, and a close below it would turn a rotation into a downtrend. The other side of the trade is the rupee. At 92.11 the currency adds roughly 1.5% to a dollar-billed book for every 1% it falls, so an orderly slide cushions the earnings; a disorderly one does not, because it comes with the global risk-off that takes the multiples down faster than the earnings go up."
    },
    {
      title: "Patanjali Foods is buying back stock at Rs 400 while the market pays Rs 313, and that gap is the market's verdict on the buyback, not a free lunch",
      detail: "The board approved an open-market buyback of up to Rs 965 crore at a maximum of Rs 400 a share, with promoters excluded, and the stock fell 5.15% to Rs 313.00 and hit a 52-week low of Rs 299.20 in the same session. Read the arithmetic: the buyback cap is 28% above the closing price, which means the company is offering to buy at a level the market does not believe it is worth, and an open-market buyback at a ceiling is a commitment to spend up to Rs 965 crore only if the price gets there. What to watch is the acceptance ratio and the pace of the daily purchases once the offer opens, and whether the Rs 299.20 low holds. The stock is down 21.9% in twenty sessions, so the buyback is a floor argument, not a re-rating one."
    },
    {
      title: "PSU banks bounced 0.58% but the pension-arrears liability from the Supreme Court order is still unquantified, and one bank putting a number on it will reprice the sector",
      detail: "Nifty PSU Bank rose 0.58% to 9,284.55 after Wednesday's 3.75% fall, but it is still 3.2% below where it started the week and the two causes of the fall are both unresolved. The Supreme Court's 14 December order applies the RBI pension formula to bank retirees with arrears from 1 March 2019, and no bank has yet disclosed the catch-up provision in rupees; the microfinance stress reports that hit Bank of Maharashtra -9.03% on Wednesday have not been confirmed or denied either. Watch for the first bank to quantify the pension liability in an exchange filing — that number will set the sector's provision benchmark for the March quarter — and for microfinance disbursement and collection data, because the sector's 5.8% two-session fall was a credit-cost repricing, not a funding problem yet."
    },
    {
      title: "The India-EU trade deal is now doing real work in the price, and the detail that matters is which sectors get the tariff line",
      detail: "Thursday's recovery from a 0.82% intraday fall was attributed by three separate houses to optimism over the India-EU trade agreement, and it showed up exactly where a tariff deal would: Nifty Pharma +1.37%, Nifty Healthcare +1.27%, Nifty Auto -0.36% despite the headline, and Nifty IT -2.10% because services are the part of an EU deal that takes longest to negotiate. The framework is the easy part; the schedules are not. Watch for the published tariff lines on pharmaceuticals, textiles, leather and auto components, because those are the sectors where an Indian exporter's realisations change within a quarter, and for any EU safeguard or rules-of-origin clause that limits how much of the benefit actually lands. A deal headline lifts the market for a day; a tariff schedule changes earnings for a year."
    }
  ],

  reads: [
    {
      title: "Sensex snaps 3-day slide on buying in healthcare, bank stocks, optimism over EU trade deal",
      source: "The Hindu",
      url: "https://www.thehindu.com/business/markets/sensex-snaps-3-day-slide-on-buying-in-healthcare-bank-stocks-optimism-over-eu-trade-deal/article71826882.ece"
    },
    {
      title: "Sensex and Nifty end flat on December 17; IT stocks drag as pharma and PSU banks support",
      source: "ET Now",
      url: "https://www.etnownews.com/markets/sensex-nifty-recover-intraday-losses-end-flat-it-stocks-drag-article-156688609"
    },
    {
      title: "Closing Bell: Sensex rebounds 640 points from day's low, Nifty ends flat; IT stocks drag, pharma and PSU banks gain",
      source: "Zee Business",
      url: "https://www.zeebiz.com/market-news/news-closing-bell-sensex-rebounds-723-points-nifty-recovers-224-points-from-days-low-what-triggered-rebound-407252"
    },
    {
      title: "Stock Market Close: Sensex edges 49 pts higher in muted trade; Nifty ends at 25,660; SMIDs shine",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-17-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-listing-today-126121700093_1.html"
    },
    {
      title: "Top gainers and losers, Dec 17: TCS shares fall 3%, Infosys down 2%, Trent surges 2%",
      source: "Upstox",
      url: "https://upstox.com/news/market-news/stocks/top-gainers-and-losers-dec-17-tcs-shares-fall-3-infosys-down-2-trent-surges-2-check-list/article-205229/"
    }
  ],

  ratio: {
    name: "Operating Margin",
    category: "Profitability",
    company: "Infosys Ltd",
    companyNote: "India's second-largest IT services exporter, and the rare large company whose income statement can be read end to end without a single judgment call about inventory, provisions or capitalisation. Revenue is billed in dollars, most of the cost is people, and there are no factories. That makes it the cleanest place to learn what an operating margin actually measures.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288, printed p. 317 is PDF p. 287 and printed p. 316 is PDF p. 286 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the seventh in the series on Infosys, and after six editions on the balance sheet and the capital base it moves to the income statement. The Consolidated Statement of Profit and Loss is on printed p. 318 (PDF p. 288), and every line item used below is on that one page.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Operating margin = operating profit ÷ revenue from operations, expressed as a percentage. Operating profit here is revenue minus every operating cost — employee benefits, sub-contractors, software, travel, communication, consultancy, depreciation and other expenses — with finance cost and the one-off exceptional item left out, because neither is a cost of running the business. The ratio answers the question a customer would ask if they could see the invoice: of every Rs 100 Infosys bills, how many rupees are left after the people and the software are paid for? It is the single number that decides whether revenue growth is worth anything, because a company can grow revenue for years at a falling margin and end up with less profit than it started with.",
    formulaNote: "Three conventions decide the answer, and on Infosys all three matter. (1) Whether other income is inside the numerator. Infosys earns Rs 4,322 crore of interest and treasury income on a Rs 35,000-crore cash pile; the Ind AS profit and loss statement puts it above profit before tax, so an EBIT built from that statement includes it and the margin comes out at 23.3% instead of 20.9%. This page takes it out, because interest on cash is not a return on billing clients. (2) Depreciation. The statement charges Rs 4,902 crore, and whether you stop above it (EBITDA, which is what Screener.in prints, giving 24%) or below it (EBIT, 20.9%) is a 3-percentage-point swing. (3) The exceptional item. FY26 carries a Rs 1,289 crore charge for the Labour Codes, shown below operating profit but inside total expenses for the year; leaving it in takes the margin to 20.2% and leaving it out keeps it at 20.9%. The headline below names its convention on all three.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the denominator",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Total expenses, FY26 — every operating cost plus finance cost",
        value: "Rs 1,41,688 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, total expenses line"
      },
      {
        label: "Finance cost, FY26 — taken out of total expenses to leave operating cost",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, finance cost line"
      },
      {
        label: "Depreciation and amortisation, FY26 — the line that separates EBITDA from EBIT",
        value: "Rs 4,902 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, depreciation and amortization expenses"
      },
      {
        label: "Other income, net, FY26 — the treasury income that must come out of EBIT",
        value: "Rs 4,322 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, other income line"
      },
      {
        label: "Profit before exceptional items and tax, FY26 — the reported profit the margin has to reconcile to",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Exceptional item, impact of Labour Codes, FY26 — the one-off that sits below operating profit",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item"
      },
      {
        label: "Employee benefit expenses, FY26 — the largest single cost, 53% of revenue",
        value: "Rs 95,094 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first expense line"
      },
      {
        label: "Employee benefit expenses, FY25 — the same line a year earlier",
        value: "Rs 85,950 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same line"
      },
      {
        label: "Cost of technical sub-contractors, FY26 — the fastest-growing cost line",
        value: "Rs 15,421 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year denominator",
        value: "Rs 1,62,990 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the first line"
      },
      {
        label: "Total expenses, FY25 — the prior-year cost base",
        value: "Rs 1,28,982 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of total expenses"
      },
      {
        label: "Other income, net, FY25 — the prior-year treasury income to strip out",
        value: "Rs 3,600 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the other income line"
      },
      {
        label: "Profit before tax, FY25 — the prior-year reconciliation point",
        value: "Rs 37,608 crore",
        page: "p. 318 (PDF p. 288) — prior-year column, profit before exceptional items and tax"
      }
    ],
    working: "Step 1 — Build operating cost from the two printed lines on p. 318: total expenses 1,41,688 minus finance cost 416 = 1,41,272. That figure is the cost of running the business and nothing else. Step 2 — Subtract it from revenue: 1,78,650 − 1,41,272 = 37,378. This is operating profit before other income and before the exceptional item. Step 3 — Divide: 37,378 ÷ 1,78,650 = 0.20924, so 20.9%. Step 4 — Reconcile the other way, which is the check that matters: 37,378 + other income 4,322 = 41,700, and 41,700 ÷ 1,78,650 = 23.3%; add back finance cost 416 to 41,284 and the reported profit before exceptional items and tax ties exactly, so nothing has been double-counted or lost. Step 5 — Do the after-exceptional variant: 37,378 − 1,289 = 36,089, and 36,089 ÷ 1,78,650 = 20.2%. The Labour Codes charge costs 0.7 percentage points of margin. Step 6 — Do the EBITDA variant, which is what most screens print: add depreciation 4,902 back to 37,378 and you get 42,280, which is 42,280 ÷ 1,78,650 = 23.7%. The gap between 20.9% and 23.7% is depreciation, and it is the single biggest reason two websites can disagree about the same company's margin by three points. Step 7 — Do FY25 on exactly the same lines: (1,62,990 − (1,28,982 − 416)) = 34,424, and 34,424 ÷ 1,62,990 = 21.12%. The margin has fallen 0.2 percentage points. Step 8 — Attribute the fall, which is the part that teaches: revenue grew 9.61% while operating profit grew 8.58%, and the whole difference is in two cost lines. Employee benefit expenses rose 10.6% — 95,094 against 85,950 — taking wage cost from 52.7% of revenue to 53.2%, and cost of technical sub-contractors rose 19.2% to 15,421. Everything else was flat or better: cost of software packages fell 1.2%, communication fell 2.7%, and depreciation grew only 1.9%. Step 9 — Split the rupee of revenue: 53.2 paise to employees, 8.6 paise to sub-contractors, 8.8 paise to software, 2.7 paise to depreciation, 5.7 paise to everything else, which leaves 20.9 paise of operating profit and 2.4 paise of treasury income, or 23.3 paise before interest and tax. Step 10 — Read it against the exceptional item honestly: Infosys' own ratio analysis reports the margin as 20.3% on the IFRS statements and 21.0% adjusted for the Labour Codes, so the 20.9% here sits between the two and differs from the reported IFRS figure by 0.6 points for a presentation reason named in the cross-check below.",
    result: "20.9% for FY26 against 21.1% for FY25 — Infosys kept 20.9 paise of operating profit on every rupee of the Rs 1,78,650 crore it billed, down from 21.1 paise on Rs 1,62,990 crore a year earlier. On the EBITDA basis the margin is 23.7%, and on the EBIT-including-other-income basis it is 23.3%. After the Rs 1,289 crore Labour Codes charge it is 20.2%.",
    meaning: "A 20.9% operating margin on Rs 1.78 lakh crore of revenue is Rs 37,378 crore of operating profit, and the number to hold on to is not the level but the direction: revenue grew 9.6% and operating profit grew 8.6%, so growth is now costing a little margin. That is not a warning sign on its own — Infosys has held a 20-21% margin for four years through a pandemic, a wage cycle and an AI transition — but the mechanism is worth understanding, because it is the same in every services business. The company hired and raised pay ahead of the revenue: employee costs rose 10.6% against revenue growth of 9.6%, and sub-contractor costs rose 19.2%, which is what you pay when you buy capacity instead of building it. If the revenue catches up next year, the margin recovers without anything being done; if it does not, the margin is the thing that gives. The other half of the reading is the cash. Infosys earned Rs 4,322 crore of other income, 2.4% of revenue, which is treasury yield on a cash pile rather than a return on software — and because it is inside profit before tax but outside this margin, the 20.9% is the honest measure of the business and the 23.3% is the measure of the company. The number that would change the story is not a single quarter's margin but the rupee: with 97% of revenue billed abroad, every 1% of rupee depreciation adds roughly Rs 1,700 crore to revenue that falls almost entirely to operating profit, which is about 0.9 percentage points of margin — four years of the drift seen this year, in one currency move.",
    crossCheck: "The inputs reconcile exactly and the conventions do not, which is the point of this page. On the same Ind AS statements: revenue Rs 1,78,650 crore, total expenses Rs 1,41,688 crore and other income Rs 4,322 crore produce operating profit of Rs 37,378 crore and a margin of 20.9%, and the FY25 arithmetic — Rs 34,424 crore over Rs 1,62,990 crore — reproduces the IFRS operating profit of Rs 34,424 crore to the rupee, which is the proof that the method is right. Three published numbers sit around it. Screener.in's consolidated profit and loss prints FY26 sales of Rs 1,78,650 crore, expenses of Rs 1,36,370 crore, operating profit of Rs 42,280 crore and OPM of 24%: that is EBITDA, because Screener's expenses exclude both depreciation of Rs 4,902 crore and finance cost of Rs 416 crore, and 1,41,688 − 4,902 − 416 = 1,36,370 exactly. Infosys' own ratio analysis, published with the FY26 results, reports operating profit / revenue of 20.3% for FY26 against 21.1% for FY25 on the IFRS statements, and 21.0% adjusted for the Labour Codes. Trendlyne's Q4FY26 review quotes the company's full-year adjusted margin at 21%. So the range across four credible sources is 20.2% to 24.0%, and every point of it is a definition, not an error: EBITDA 23.7% (24% on Screener), EBIT including other income 23.3%, EBIT excluding other income 20.9% (this page), after the Labour Codes charge 20.2%, IFRS reported 20.3%, IFRS adjusted 21.0%. The residual 0.6-point gap between this page's 20.9% and the company's IFRS 20.3% is a presentation difference between the Ind AS expense total of Rs 1,41,688 crore and the IFRS cost lines, which sum to Rs 1,42,396 crore — Rs 1,124 crore of the same costs classified on different lines, not Rs 1,124 crore of extra cost. When a screen and an annual report disagree on a margin, the first question is always which of these six numbers you are looking at.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore (prior year Rs 1,62,990 crore), other income, net of Rs 4,322 crore (Rs 3,600 crore), employee benefit expenses of Rs 95,094 crore (Rs 85,950 crore), cost of technical sub-contractors of Rs 15,421 crore, cost of software packages and others of Rs 15,722 crore, depreciation and amortization of Rs 4,902 crore, finance cost of Rs 416 crore, other expenses of Rs 5,343 crore, total expenses of Rs 1,41,688 crore (Rs 1,28,982 crore), profit before exceptional items and tax of Rs 41,284 crore (Rs 37,608 crore), the exceptional item for the impact of the Labour Codes of Rs 1,289 crore, and profit before tax of Rs 39,995 crore. The IFRS comparison figures — operating profit of Rs 36,254 crore and Rs 34,424 crore, operating margin of 20.3% and 21.1%, and the adjusted margin of 21.0% — are the company's own ratio analysis published with the FY26 results and reproduced in the annual report's business highlights. Screener.in's consolidated profit and loss for Infosys supplied the EBITDA-basis comparison of Rs 42,280 crore and 24%."
  }

};
