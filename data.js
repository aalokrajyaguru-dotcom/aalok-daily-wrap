const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Thursday, 3 December 2026, 5:30 PM IST — Market Close (the fourth session of the week)",
  asOfLabel: "Closing levels as of the 3 December 2026 close (3:30 PM IST), the fourth session of the week; every day move is measured from the 2 December 2026 close, and every week-to-date move from the 27 November 2026 close, the last close of the previous week. Tuesday 24 November was a market holiday for Prakash Gurpurb Sri Guru Nanak Dev, which is why the five-session board below runs 27 and 30 November and 1, 2 and 3 December",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25648.5,
      dayChange: -21.5,
      dayChangePct: -0.08,
      weekChangePct: 0.16, // measured from the 27 Nov close of 25,607.20 — four sessions of the new week
      spark: [25607.2, 26150.55, 25893.25, 25670.0, 25648.5], // the last five sessions: 27 and 30 Nov and 1, 2 and 3 Dec — 24 Nov was the Guru Nanak Jayanti holiday
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,648.50, down 21.50 points or 0.08% from Wednesday's 25,670.00 — the third straight fall, and by far the smallest of the three, which is the whole story of the day. It opened at 25,779.85, made its high of 25,820.00 early, then fell 1.08% to 25,480.75 before buying in pharma and healthcare pulled 168 points back into the close. Of the 50 constituents 23 rose and 27 fell. The drag was the rate-sensitive end: PSU Bank -1.76%, IT -0.77%, Metal -0.61% and Realty -0.51%, with Grasim -2.38% to Rs 3,037.80, HDFC Life -1.89% to Rs 574.40, SBI -1.54% to Rs 1,116.00, ITC -1.48% to Rs 299.00 and UltraTech -1.43% to Rs 12,223.00 the five worst. Max Healthcare +5.92% to Rs 1,110.00, Apollo Hospitals +3.03% to Rs 9,384.00, Dr Reddy's +2.87% to Rs 1,405.00, BSE Ltd +2.74% to Rs 4,078.60 and Cipla +2.15% to Rs 1,464.00 led the other way. Over the three sessions since Monday's 2.12% gain the index has lost 1.92%; it rose 13.4% in November. India VIX fell 4.91% to 15.31, so nothing about today priced fear of Friday's RBI decision. (NSE's closing data as compiled by researchandinvest for the 25,648.50 close, the -21.50 point change, the -0.08%, the 25,779.85 open, the 25,820.00 high, the 25,480.75 low and the 25,670.00 previous close; The Hindu BusinessLine, India Today, Trendlyne, News18, Capital Market and 5paisa for the identical close, change and percentage; Strota, Angel One and flashfinance for the constituent table and the 23/27 breadth; Capital Market and BusinessLine for the 1.92% three-session loss and the 13.4% November gain; researchandinvest and screenercharts for the 15.31 VIX.)"
    },
    {
      name: "Nifty Next 50",
      close: 73410.85,
      dayChange: -22.15,
      dayChangePct: -0.03,
      weekChangePct: 1.04, // measured from the 27 Nov close of 72,656.95
      spark: [72656.95, 73978.65, 73801.1, 73433.0, 73410.85], // the last five sessions: 27 and 30 Nov and 1, 2 and 3 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "73,410.85, down 22.15 points or 0.03% from 73,433.00 — effectively unchanged, and 5 basis points better than the benchmark, the fourth session running in which the second line has outlasted the Nifty. It ran between 73,004.85 and 73,847.60, so the intraday swing was 1.15% against a closing move of 0.03%: the index was sold with everything else in the morning and bought back with everything else in the afternoon. The composition explains the resilience again — this basket carries almost none of the PSU banks and fewer of the IT names that fell today, and it does carry the healthcare and consumer names that rose. It is 1.04% up on the week and 2.85% up over the month. One caution on the print: Strota's table shows 73,402.10 and -0.04% for the same close, a 9-point difference in the last tick. (researchandinvest and 5paisa for the 73,410.85 close, the -22.15 point change, the -0.03% and the 73,847.60/73,004.85 range; ET's index table for 73,411 and the same direction; Strota for the 73,402.10/-0.04% alternative.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22725.3,
      dayChange: 9.75,
      dayChangePct: 0.04,
      weekChangePct: 0.32, // measured from the 27 Nov close of 22,652.70
      spark: [22652.7, 23037.7, 22945.15, 22715.55, 22725.3], // the last five sessions: 27 and 30 Nov and 1, 2 and 3 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "22,725.30, up 9.75 points or 0.04% — a green close on a day the Nifty fell, after two sessions in which this index had been the worst of the cards. It opened at 22,800.10, made its high of 22,813.20 in the first hour, fell to 22,601.15 and then recovered all of it. The turnaround is the healthcare complex: Fortis +8.28%, Max Healthcare +5.92% and Apollo +3.03% are all in this size band, and the mid-cap pharma and hospital names did the work that the index-level 0.04% hides. Moneycontrol's own table prints 22,698.90 and -0.07% for the same session, which is a 26-point difference in the last tick and the one print on today's board I would not treat as settled. It is 0.32% up on the week. (researchandinvest, 5paisa and ET for the 22,725.30 close, the +9.75 point change, the +0.04% and the 22,813.20/22,601.15 range; Capital Market's provisional wrap for the same +0.04%; Moneycontrol for the 22,698.90/-0.07% alternative; Strota's Nifty 500 table for the constituent moves.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18051.1,
      dayChange: 35.8,
      dayChangePct: 0.2,
      weekChangePct: 1.24, // measured from the 27 Nov close of 17,829.90
      spark: [17829.9, 17943.45, 18098.95, 18015.3, 18051.1], // the last five sessions: 27 and 30 Nov and 1, 2 and 3 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "18,051.10, up 35.80 points or 0.20% — the best of the four NSE cards for the third session running, and its highest close since 1 December. It opened at 18,077.90, made 18,132.35 and held 17,997.90, so it never traded below Wednesday's close by more than a rounding tick. The index-level gain is thin, though, and the stock-level dispersion inside it was the widest on the board: the day's five biggest Nifty 500 gainers were Cyient +7.03%, Cohance +6.57% and Netweb +6.35% from this band, while four of the five biggest losers — Crompton -8.61%, Swiggy -5.83%, Afcons -4.93% and City Union Bank -4.77% — came from the same band. A 0.20% index move built out of ±8% single stocks is a market being picked over, not one being bought. It is 1.24% up on the week. (researchandinvest, 5paisa and ET for the 18,051.10 close, the +35.80 point change, the +0.20% and the 18,132.35/17,997.90 range; Capital Market for the same +0.20%; Strota's and flashfinance's Nifty 500 tables for the constituent moves; Strota for the 18,042.10/+0.15% alternative print.)"
    },
    {
      name: "BSE SME Index",
      close: 114743.33,
      dayChange: 568.4,
      dayChangePct: 0.5,
      weekChangePct: 1.26, // measured from the 27 Nov close of 1,13,313.68
      spark: [113313.68, 113715.79, 113759.22, 114174.93, 114743.33], // the last five sessions: 27 and 30 Nov and 1, 2 and 3 Dec — every point printed
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "1,14,743.33, up 568.40 points or 0.50% — the best of the five cards and its second straight gain, on a day the Sensex fell 0.31%. It opened at 1,14,382.82, ran to 1,14,999.06 and held a low of 1,14,365.55, so it closed 256 points off its high but never gave up the previous close. Breadth inside the platform was 97 advances to 92 declines, which is the healthiest reading any index on this board produced today: the SME platform is where the domestic, non-institutional money sits, and it was not for sale into an RBI decision. It is 1.26% up on the week, 7.0% below its 52-week high of 1,23,353.65 and 55.3% above its low of 73,866.86. One print to ignore: Goodreturns shows 1,14,695.03 and +0.46%, which is a mid-session snapshot rather than the close. (ET's BSE SME IPO page and LiveMint's index page for the 1,14,743.33 close, the 568.40 point change, the 0.49-0.50%, the 1,14,382.82 open, the 1,14,999.06 high, the 1,14,365.55 low, the 1,14,174.93 previous close and the 97/92 breadth; BSE Indices' own chart data for the 1 and 2 December closes; Goodreturns and Moneycontrol for the intraday 1,14,695.03 print.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Nifty ends at 25,648.50 and the Sensex at 83,367.37, down 0.08% and 0.31%, as a third straight fall is cushioned by pharma while PSU banks and IT give way",
    summary: "Thursday was the third loss in a row and the mildest of the three, which tells you what kind of day it was: the market spent the morning selling the rate-sensitive end ahead of Friday's RBI decision, then bought it back in the afternoon through the one sector that does not care about interest rates. The Nifty 50 lost 21.50 points or 0.08% to 25,648.50 and the Sensex 263.32 points or 0.31% to 83,367.37; at the low the Nifty was at 25,480.75, down 1.08%, and the Sensex at 83,001.21, down 0.75%, so roughly 170 Nifty points and 366 Sensex points were recovered after lunch. Over three sessions the two benchmarks have lost 1.92% and 1.94%. The selling was concentrated and political rather than broad: Nifty PSU Bank fell 1.76% with all 12 constituents lower — Central Bank of India -3.22%, Punjab National Bank -2.76%, Bank of India -2.35% — because state-owned lenders are the most levered to a repo hike, and Nifty Cement fell 1.40% with 11 of 12 down on the same logic. IT lost 0.77% with TCS -0.88%, Infosys -1.83%, Tech Mahindra -1.16% and HCL Technologies -1.18%, Metal 0.61%, Realty 0.51%. The offset came from healthcare: Nifty Healthcare +1.70% to 18,314.75 with 16 of 20 constituents up, Nifty Pharma +0.94% to 29,890.80, Nifty Media +0.78%, and inside the Nifty the day's five best were Max Healthcare +5.92%, Apollo Hospitals +3.03%, Dr Reddy's +2.87%, BSE Ltd +2.74% and Cipla +2.15%. The broader market was flat to better — Nifty 500 -0.02% to 24,049.25, Midcap 150 +0.04%, Smallcap 250 +0.20%, BSE SME index +0.50% — and India VIX fell 4.91% to 15.31, its lowest close in a week. The event everyone is waiting for is tomorrow: the Monetary Policy Committee announces at 10:00 IST with the repo at 5.50% after October's 25 basis-point hike, and the market's own pricing has moved from a cut to a 25 or even 50 basis-point increase, with Brent near $95-96 a barrel and the rupee close to 93 against the dollar as the two inputs driving it.",
    stats: [
      "Nifty -0.08%",
      "Sensex -0.31%"
    ],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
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
    },
    {
      date: "2026-12-03",
      label: "Thu 3 Dec",
      niftyClose: 25648.5,
      niftyChangePct: -0.08,
      sensexChangePct: -0.31,
      note: "The third fall in a row, and the one that did least damage. The Nifty lost 21.50 points or 0.08% to 25,648.50 from a 25,779.85 open, a 25,820.00 high and a 25,480.75 low; the Sensex lost 263.32 points or 0.31% to 83,367.37, having traded between 84,176.95 and 83,001.21. The three-session loss is now 1.92% on the Nifty and 1.94% on the Sensex. This was a positioning day before Friday's RBI decision and it split cleanly along rate sensitivity: PSU Bank -1.76% with 0 of 12 constituents up and Cement -1.40% with 0 of 11 up were the worst, Realty -0.51%, IT -0.77% and Metal -0.61% followed, while Healthcare +1.70%, Pharma +0.94% and Media +0.78% were the only three of 18 sector indices in the green. Nifty Bank fell 0.80% to 63,275.70 and Private Bank 0.39%. The broader market did not join in: Nifty 500 -0.02% to 24,049.25, Midcap 150 +0.04% to 22,725.30, Smallcap 250 +0.20% to 18,051.10, BSE SME +0.50% to 1,14,743.33. India VIX fell 4.91% to 15.31 even with the policy decision hours away, which is the day's most interesting number: the market is hedged, not frightened. Breadth counts differ by source — NSE 1,767 up and 1,824 down per marketvigil, 1,326 up and 1,468 down of 2,874 traded per Trendlyne, BSE 1,941 up and 2,344 down per Capital Market — and all three say the same thing: slightly more stocks fell than rose. (researchandinvest, 5paisa, News18, Capital Market and Strota for every index level, point change, percentage and range above; screenercharts' and marketvigil's sector tables for the sector percentages and the 3-of-18 count; Angel One for the sector breadth of 0/12 and 0/11 and the Nifty 50 constituent moves; Trendlyne, marketvigil, Capital Market and Moneycontrol for the breadth counts and the VIX.)"
    }
  ],

  sectors: [
    {
      name: "Nifty Healthcare",
      changePct: 1.7,
      note: "18,314.75, up 1.70% — the best sector on the board and the reason the Nifty closed only 0.08% lower. Breadth inside it was 16 advances to 4 declines, the cleanest of any index today, and the moves were large rather than marginal: Fortis Healthcare +8.28%, Max Healthcare +5.92%, Rainbow Children's Medicare +4.95%, Aster DM +4.08%, Medanta (Global Health) +3.92%, Narayana Hrudayalaya +3.06% and Apollo Hospitals +3.03%. There was no policy news behind it; this is money that was in PSU banks and cement at the open and in hospitals by the close, ahead of a rate decision that cannot touch a hospital's revenue. The wider Nifty500 Healthcare index rose 1.64% to 23,833.50 and the Nifty Midsmall Healthcare 1.28%. (screenercharts' sector table and marketvigil's sector strip for the 1.70%; Angel One's sectoral table for the 18,314.75 close, the 16/4 breadth and the Nifty500 Healthcare 23,833.50; News18 and India Today for the same +1.70%; Strota's Nifty 500 table for the constituent moves.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 0.94,
      note: "29,890.80, up 278.20 points or 0.94% — the second-best sector and its second consecutive gain, which makes pharma the only large sector with a two-day winning streak. It opened at 29,671.00, made its high of 29,890.80 at the close and held a low of 29,541.40. Dr Reddy's +2.87% to Rs 1,405.00 and Cipla +2.15% to Rs 1,464.00 carried the index from the Nifty 50 side, with Biocon +3.92%, Piramal Pharma +2.56%, Aurobindo +2.32% and GlaxoSmithKline +2.27% behind them. Pharma has now risen 9.82% in a month, which is the other half of the story: this is not just a defensive bid today, it is a trend that has been running since the RBI's October hike. (screenercharts' sector table for the 29,890.80 close and +0.94%; ET's index table for 29,891 and the same percentage; 5paisa for the 29,671.00 open, the 29,890.80 high, the 29,541.40 low, the 278.20 point change and the 29,612.60 previous close; Capital Market's Quick Wrap for the same +0.94%; marketowl for the 9.82% one-month return; Strota and flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Media",
      changePct: 0.78,
      note: "1,690.95, up 13.10 points or 0.78% — the third and last sector index to close higher, and a second straight gain after Wednesday's 0.78%-style advance. It opened at 1,682.70, ran to 1,697.70 and held 1,676.60. Media is a nine-stock index, so the move is really one or two names: Prime Focus +3.97% and the Zee/Sun TV complex doing the lifting. Do not read a sector signal into a 0.78% move on a basket this small — read it as the same rotation into non-rate-sensitive domestic names that lifted healthcare and pharma. (screenercharts' sector table for the 1,690.95 close and +0.78%; ET for 1,691 and the same percentage; 5paisa for the 1,682.70 open, the 1,697.70 high, the 1,676.60 low and the 13.10 point change; flashfinance's Nifty 500 table for Prime Focus.)"
    },
    {
      name: "Nifty Energy",
      changePct: 0.33,
      note: "37,256.95, up 0.33% — a modest gain that matters because energy is where the crude price lands, and Brent at $95-96 is supposed to be a headwind for the users of energy and a tailwind for the producers. Today the producers won: ONGC +1.10% to Rs 223.44 and the refiners held, while the power names were mixed. This is the one sector on the board whose direction is set overnight in the oil market rather than in Mumbai, so treat it as a read on crude, not on Indian demand. (screenercharts' sector table for the 37,256.95 close and +0.33%; marketvigil's sector strip for the same +0.33%; Strota's Nifty 50 table for the ONGC move.)"
    },
    {
      name: "Nifty Infra",
      changePct: 0.18,
      note: "9,465.95, up 0.18% — a small green close in a sector that usually trades with cement, which fell 1.40% today. The divergence is the point: the index carries Adani Ports +0.94% to Rs 1,921.90, Larsen & Toubro +0.49% to Rs 4,130.00 and Bharti Airtel +0.19% to Rs 2,053.90, all of which are large enough to outweigh the cement and construction names inside it. It is a weighting story rather than a sector view. (screenercharts' sector table for the 9,465.95 close and +0.18%; marketvigil's sector strip for the same +0.18%; Strota's and flashfinance's Nifty 50 tables for the constituent moves.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -0.06,
      note: "Down 0.06% — effectively flat, and a much better day than Wednesday's -1.04%. Titan +0.25% to Rs 4,612.40 and Asian Paints +0.51% to Rs 2,586.80 offset weakness in the white-goods names, and Kalyan Jewellers gave back 2.95% after Tuesday's gain. One caveat on the print: only marketvigil's sector strip carries this index today, and a 0.06% move is inside the rounding of most tables, so treat the sign as indicative rather than settled. (marketvigil's sector strip for the -0.06%; Strota's Nifty 500 and Nifty 50 tables for the constituent moves.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -0.22,
      note: "48,801.15, down 0.22% — a third straight fall, but a small one after Wednesday's -1.45%, and the composition is what matters. ITC -1.48% to Rs 299.00 and Hindustan Unilever did the damage while Tata Consumer +1.24% to Rs 1,125.80, Nestle +0.26% and Varun Beverages held, so the index-level fall is one heavyweight rather than a sector-wide exit. FMCG is the sector foreign money parks in when it wants defensives; a flat-to-slightly-down day here on a day the market fell 0.08% says the foreign selling of the last two sessions has slowed. (screenercharts' sector table for the 48,801.15 close and -0.22%; marketvigil's sector strip for the same -0.22%; News18 and India Today for the -0.22%; Strota's Nifty 50 table for the constituent moves.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.25,
      note: "28,128.90, down 0.25% — a second small loss after Tuesday's -1.96% and Wednesday's +0.08%, so the sector has stopped falling but has not turned. Bajaj Auto -1.19% to Rs 10,170.00 and M&M -1.09% to Rs 3,391.00 were the drags from the Nifty 50, offset by Eicher Motors +0.89% to Rs 8,172.00 and by the ancillary names — UNO Minda +3.54%, Sona BLW +2.72%, JK Tyre +2.63%. Note the split: the vehicle makers are still working off disappointing November volumes, the suppliers are not. (screenercharts' sector table for the 28,128.90 close and -0.25%; marketvigil's sector strip for the same -0.25%; News18 for the -0.25%; Strota's Nifty 50 table and flashfinance's Nifty 500 table for the constituent moves.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.39,
      note: "31,393.30, down 0.39% — better than the PSU banks by 137 basis points and better than Bank Nifty, which is the pattern you want to see if you are long private lenders into a hike: the deposit franchise is a hedge, not a victim. HDFC Bank +0.45% to Rs 862.00 actually rose, which is the single most important line in this sector today; ICICI Bank and Kotak were modestly lower and Bajaj Finance +0.58% to Rs 1,091.10 held. (screenercharts' sector table for the 31,393.30 close and -0.39%; marketvigil's sector strip for the same -0.39%; News18 and India Today for the -0.39%; Strota's Nifty 50 table for the constituent moves.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.51,
      note: "953.85, down 0.51% — the fourth straight session below 1,000, and the smallest of the four falls after -1.67%, -1.02% and Monday's gain. Realty is the most rate-sensitive sector on the exchange, so a 0.51% fall the day before a policy decision is the market saying it expects something short of a shock. DLF, Lodha and Prestige were all modestly lower; there was no company news. (screenercharts' sector table for the 953.85 close and -0.51%; marketvigil's sector strip for the same -0.51%; News18 and India Today for the -0.51%.)"
    },
    {
      name: "Nifty Metal",
      changePct: -0.61,
      note: "11,823.80, down 0.61% — a second consecutive decline, and the sector that has now given back all of Monday's 1.40% gain. Hindalco -0.78% to Rs 914.25 and JSW Steel led the fall, with Tata Steel weak again after Wednesday's -1.16%. The driver is the dollar and US yields rather than anything Indian: metal prices are set globally in dollars, and a firmer dollar is a tax on the whole complex. (screenercharts' sector table for the 11,823.80 close and -0.61%; marketvigil's sector strip and India Today for the same -0.61%; News18 for the -0.61%; Strota's Nifty 50 table for the constituent moves.)"
    },
    {
      name: "Nifty IT",
      changePct: -0.77,
      note: "32,296.95, down 250.30 points or 0.77% — a third straight fall, but a third of Wednesday's -2.24%, and that deceleration is the news. Breadth inside the index was 1 advance to 9 declines, so it was broad; the sizes were the story: Infosys -1.83% was the worst of the large caps, Tech Mahindra -1.16%, HCL Technologies -1.18% and TCS -0.88% to Rs 2,500.00. The index is now 2.98% below its 26 November close, which means the 3.66% jump of that day has been more than given back. What the sector is telling you is that the global AI-trade unwind has stopped accelerating — a 0.77% fall on a day when the Nifty fell 0.08% is underperformance, not capitulation. (screenercharts' sector table for the 32,296.95 close and -0.77%; ET for 32,297 and the same percentage; 5paisa for the 250.30 point change, the 32,773.25 open, the 32,933.20 high, the 32,179.75 low and the 32,547.25 previous close; Angel One for the 1/9 breadth; News18 and India Today for the -0.77% and the constituent moves.)"
    },
    {
      name: "Nifty Bank",
      changePct: -0.8,
      note: "63,275.70, down 509.85 points or 0.80% — 72 basis points worse than the Nifty, which is the reverse of Wednesday and the right way round for a pre-policy session. It opened at 64,027.60, made a high of 64,086.95 and a low of 62,923.95, so the 1.83% intraday range was the widest of any large index today. The index has run 14% in a month on the expectation of exactly the hike it is now pricing, which is why the selling is happening here first: the trade is crowded and the event is tomorrow at 10 am. (screenercharts' sector table and researchandinvest for the 63,275.70 close and -0.80%; 5paisa for the 509.85 point change, the 64,027.60 open, the 64,086.95 high, the 62,923.95 low and the 63,785.55 previous close; News18 and India Today for the -0.80%; marketowl for the 14.23% one-month return in PSU Bank.)"
    },
    {
      name: "Nifty Cement",
      changePct: -1.4,
      note: "14,287.35, down 1.40% with 0 of 11 constituents up and 1 unchanged — the second-worst sector, and the cleanest expression of the rate trade on the board. Cement is a leveraged, capital-intensive, domestic-demand business that sells into construction, so a repo hike hits it twice: through the cost of capital and through the housing cycle. UltraTech -1.43% to Rs 12,223.00 and Grasim -2.38% to Rs 3,037.80, the Nifty's worst stock, sit in this index. (Angel One's sectoral table for the 14,287.35 close, the -1.40% and the 0/11/1 breadth; India Today and Bajaj Broking's close note for cement among the laggards; Strota's Nifty 50 table for the UltraTech and Grasim moves.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -1.76,
      note: "9,413.80, down 168.50 points or 1.76% with all 12 constituents lower and none higher — the worst sector by 36 basis points and the day's clearest signal. Central Bank of India -3.22%, Punjab National Bank -2.76% and Bank of India -2.35% led; even SBI, the safest name in the basket, fell 1.54% to Rs 1,116.00. Two things are happening at once: state-owned lenders are the most directly exposed to a repo hike through their bond books, and the index is up 14.23% in a month, so there is a month of profit to take. A sector that rises 14% into an event and then falls 1.76% the day before it is not predicting the outcome; it is reducing the bet. (screenercharts' sector table for the 9,413.80 close and -1.76%; Capital Market's Quick Wrap for the 9,413.80 close, the -1.76%, the 14.00% one-month and one-year returns and the constituent falls; Angel One for the 0/12 breadth; marketowl for the 14.23% one-month return; News18 and India Today for the -1.76% and the SBI move.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Kaynes Technology India",
        changePct: 8.65,
        cap: "Smallcap",
        note: "+8.65% to Rs 2,940.00 on Rs 1,320.7 crore of turnover — the biggest gain in the Nifty 500 on the largest turnover of any gainer, roughly 6% of a Rs 21,982 crore market capitalisation changing hands in one session. Kaynes is the electronics-manufacturing name on the defence and semiconductor-packaging theme, and it is the single stock that most directly expresses the 'domestic capex, not global AI' rotation that today's market was making: IT services fell 0.77% while the hardware and EMS names were bought. The move is not a one-day artefact — flashfinance's 14:35 snapshot had it at Rs 2,918.40 and +7.85%, so it gained through the afternoon. (Strota's Nifty 500 gainers table for the Rs 2,940.00 close, the +8.65% and the Rs 1,320.7 crore turnover; flashfinance's Nifty 500 page for the Rs 21,982 crore market cap and the Rs 2,918.40/+7.85% intraday print.)"
      },
      {
        name: "Fortis Healthcare",
        changePct: 8.28,
        cap: "Midcap",
        note: "+8.28% to Rs 872.75 on Rs 633.8 crore of turnover, against a Rs 55,036 crore market capitalisation — the second-biggest gain and the largest company in either list, and the reason Nifty Healthcare closed +1.70% as the best sector on the board. Fortis is a hospital operator, so its revenue does not care what the repo rate is on Friday; that is precisely why it was bought. The whole listed hospital complex moved together: Rainbow Children's Medicare +4.95%, Aster DM +4.08%, Medanta +3.92%, Narayana +3.06% and Max Healthcare +5.92%. (Strota's Nifty 500 gainers table for the Rs 872.75 close, the +8.28% and the turnover; flashfinance's Nifty 500 page for the Rs 55,036 crore market cap and the Rs 867.60/+7.64% intraday print; Angel One's sectoral table for the healthcare breadth.)"
      },
      {
        name: "Cyient",
        changePct: 7.03,
        cap: "Smallcap",
        note: "+7.03% to Rs 1,312.00 on Rs 782.1 crore of turnover against a Rs 11,350 crore market capitalisation — the third-biggest gain, and the one figure on either list where the two sources disagree most. flashfinance's 14:35 snapshot printed Rs 1,330.50 and +8.54% and had Cyient as the day's top gainer; by the close it had given back 18.50 rupees and fallen to third. That is the shape of an engineering-and-design services name being re-rated on order news and then meeting supply at Rs 1,330. The direction is agreed by both sources; the closing percentage used here is Strota's. (Strota's Nifty 500 gainers table for the Rs 1,312.00 close, the +7.03% and the turnover; flashfinance's Nifty 500 page for the Rs 11,350 crore market cap and the Rs 1,330.50/+8.54% intraday print.)"
      },
      {
        name: "Cohance Lifesciences",
        changePct: 6.57,
        cap: "Smallcap",
        note: "+6.57% to Rs 518.10 on Rs 866.5 crore of turnover — the fourth gain, on the second-largest turnover of any gainer, against a Rs 17,668 crore market capitalisation. Cohance is the contract-development-and-manufacturing arm of the pharma complex, so today it was bought twice over: once with pharma, which rose 0.94%, and once with the small-cap manufacturing trade that lifted Kaynes. A stock with a Rs 17,668 crore market cap turning over Rs 866 crore in a day is being re-priced by institutions, not by retail. flashfinance had it at Rs 522.55 and +7.49% at 14:35, so it also faded into the close. (Strota's Nifty 500 gainers table for the Rs 518.10 close, the +6.57% and the turnover; flashfinance's Nifty 500 page for the Rs 17,668 crore market cap and the Rs 522.55/+7.49% intraday print.)"
      },
      {
        name: "Netweb Technologies India",
        changePct: 6.35,
        cap: "Smallcap",
        note: "+6.35% to Rs 4,465.00 on Rs 942.8 crore of turnover — the fifth gain and the largest turnover of any gainer after Kaynes, against a Rs 24,802 crore market capitalisation. Netweb builds high-performance computing and AI servers, which makes it the mirror image of the IT-services sell-off: on a day the market punished software exporters for the global AI-trade unwind, it rewarded the Indian company that sells AI hardware into domestic data centres. Its intraday print was Rs 4,466.60 and +6.39%, so unlike the three names above it held its gain into the close. (Strota's Nifty 500 gainers table for the Rs 4,465.00 close, the +6.35% and the turnover; flashfinance's Nifty 500 page for the Rs 24,802 crore market cap and the Rs 4,466.60/+6.39% intraday print.)"
      }
    ],
    losers: [
      {
        name: "Crompton Greaves Consumer Electricals",
        changePct: -8.61,
        cap: "Smallcap",
        note: "-8.61% to Rs 193.57 on Rs 576.5 crore of turnover — the biggest fall in the Nifty 500 and, at 6% of a Rs 12,948 crore market capitalisation, a genuine institutional exit rather than a thin-market wobble. Crompton sells fans, pumps, lighting and appliances into Indian households, which is a consumer-discretionary business with a housing cycle attached; Consumer Durables closed -0.06% and the stock fell 8.61%, so most of this is company-specific. Both sources print the identical Rs 193.57 and -8.61%. (Strota's Nifty 500 losers table and flashfinance's Nifty 500 losers page for the identical Rs 193.57 close and -8.61%; flashfinance for the Rs 12,948 crore market cap and Rs 588 crore turnover.)"
      },
      {
        name: "Karur Vysya Bank",
        changePct: -5.87,
        cap: "Midcap",
        note: "-5.87% to Rs 332.00 on Rs 318.1 crore of turnover, against a Rs 32,784 crore market capitalisation — the second-biggest fall, and the private-sector version of the PSU bank trade. Karur Vysya is a Tamil Nadu-based lender with a heavy MSME and trade book, so it is levered to exactly the rate decision that took 1.76% off the PSU bank index today. City Union Bank, another southern MSME lender, fell 4.77% alongside it — the pair moving together is the tell that this is a sector call on small-business credit, not stock news. (Strota's Nifty 500 losers table and flashfinance's Nifty 500 losers page for the identical Rs 332.00 close and -5.87%; flashfinance for the Rs 32,784 crore market cap and the turnover.)"
      },
      {
        name: "Swiggy",
        changePct: -5.83,
        cap: "Midcap",
        note: "-5.83% to Rs 181.76 on Rs 531.6 crore of turnover — the third-biggest fall, on a Rs 47,933 crore market capitalisation and the largest turnover of any loser. A loss-making consumer-internet platform is the longest-duration asset in the market: its value is a discounted stream of cash flows that arrive years from now, so when the risk-free rate is about to rise it falls before any operating number changes. Zomato's successor Eternal rose 0.63% today, so this was Swiggy-specific as much as rate-driven. Both sources agree on Rs 181.76 and -5.83%. (Strota's Nifty 500 losers table and flashfinance's Nifty 500 losers page for the identical Rs 181.76 close and -5.83%; flashfinance for the Rs 47,933 crore market cap and the turnover; Strota's Nifty 50 table for Eternal's +0.63%.)"
      },
      {
        name: "Afcons Infrastructure",
        changePct: -4.93,
        cap: "Smallcap",
        note: "-4.93% to Rs 223.65 on Rs 77.7 crore of turnover — the fourth-biggest fall, and the thinnest turnover of either list against an Rs 8,868 crore market capitalisation, so the percentage overstates how much stock actually changed hands. Afcons carries the country's largest marine and metro project book; it has now fallen on two consecutive sessions and is the stock on this list most exposed to a slowdown in public capital expenditure if a hike tightens the fiscal arithmetic. Both sources print the same Rs 223.65 and -4.93%. (Strota's Nifty 500 losers table and flashfinance's Nifty 500 losers page for the identical Rs 223.65 close and -4.93%; flashfinance for the Rs 8,868 crore market cap and the Rs 79 crore turnover.)"
      },
      {
        name: "City Union Bank",
        changePct: -4.77,
        cap: "Smallcap",
        note: "-4.77% to Rs 225.40 on Rs 233.1 crore of turnover, against a Rs 22,772 crore market capitalisation — the fifth-biggest fall, and Karur Vysya's twin: a southern, MSME-heavy private bank with a large SLR and government-securities book that loses mark-to-market value the moment the repo goes up. Together the two banks account for two of the five worst Nifty 500 moves today, which is the single clearest read on what the market expects from Friday. Both sources agree on Rs 225.40 and -4.77%. (Strota's Nifty 500 losers table and flashfinance's Nifty 500 losers page for the identical Rs 225.40 close and -4.77%; flashfinance for the Rs 22,772 crore market cap and the turnover.)"
      }
    ],
    source: "NSE's closing data as compiled by Strota's top gainers and losers page (Nifty 500 table, final moves of the 3 December 2026 session, 238 up and 254 down of 495 priced constituents), cross-checked name by name and percentage by percentage against flashfinance's Nifty 500 gainers and losers pages, which carry the same five names on each side with identical closing prices and percentages; where the two differ it is in the intraday snapshot (flashfinance refreshed at 14:35 IST), and that difference is noted in the individual rows. The universe is the full Nifty 500 — Nifty 50 plus Nifty Next 50 plus Nifty Midcap 150 plus Nifty Smallcap 250 — not the Nifty 50 alone, which is why names such as Crompton, Karur Vysya and Cohance appear. Market-capitalisation and turnover figures are flashfinance's (market caps as of the 2 December close, which is the last set the exchange had published at the time). The size-band label is read off the market capitalisation printed alongside each row rather than off index membership — Midcap is Rs 25,000 crore and above, Smallcap below it — because NSE's index grouping is reviewed twice a year and a membership label would be staler than the number it describes."
  },

  watch: [
    {
      title: "The RBI announces at 10 am on Friday, and the market has spent three sessions positioning for a hike",
      detail: "The Monetary Policy Committee met on 2, 3 and 4 December 2026 and announces on Friday 4 December at 10:00 IST. The repo rate has been 5.50% since October's 25 basis-point increase, when the stance moved to calibrated tightening. The expectation is genuinely split: the Reuters poll carried into last week pointed to 25 basis points, while Capital Market's note described talk of 50. What the tape did today tells you which way the risk sits — Nifty PSU Bank -1.76% with all 12 constituents down, Nifty Cement -1.40% with 11 of 12 down, Nifty Realty -0.51%, while India VIX fell 4.91% to 15.31. That combination, sector-specific selling with falling volatility, is a market that expects a hike and is not afraid of one; the risk is a 50 basis-point move, which is not in the price. Watch Bank Nifty at 63,275.70 and Nifty Realty at 953.85 at 10:00 sharp."
    },
    {
      title: "PSU banks are up 14% in a month and fell 1.76% the day before the decision — that is a crowded trade being trimmed, not a forecast",
      detail: "Nifty PSU Bank closed at 9,413.80, down 1.76%, with zero advances and twelve declines: Central Bank of India -3.22%, Punjab National Bank -2.76%, Bank of India -2.35%, and even SBI -1.54% to Rs 1,116.00. The index has gained 14.23% over the past month against a Nifty that has fallen 1.30% over a year, which is why the profit-taking is happening here first. The question for Friday is not whether the banks fall on a hike — they have already started — but whether a 25 basis-point move is treated as 'priced' and bought back, or a 50 basis-point move forces a second leg. State-owned lenders hold large government-securities books, so the mark-to-market loss is immediate and mechanical; that is the number to work out before the announcement, not after."
    },
    {
      title: "Healthcare is the only sector with a two-day winning streak, and today it did the work that kept the Nifty above water",
      detail: "Nifty Healthcare +1.70% to 18,314.75 with 16 advances to 4 declines, Nifty Pharma +0.94% to 29,890.80, Nifty500 Healthcare +1.64%. Inside it: Fortis +8.28%, Max Healthcare +5.92%, Rainbow +4.95%, Aster DM +4.08%, Medanta +3.92%, Narayana +3.06%, Apollo +3.03%, Dr Reddy's +2.87%, Biocon +3.92%. Pharma has now risen 9.82% in a month. There was no policy news — this is the classic defensive rotation into revenue that does not depend on the cost of money, and it is the reason the Nifty recovered 168 points from its low. The thing to watch is whether it holds on a day the RBI surprises hawkish: if healthcare keeps rising while banks fall further, the rotation has legs; if it gives back Thursday's gain, today was a one-day parking spot."
    },
    {
      title: "Volatility fell to 15.31 on the eve of a policy decision, and the broader market refused to fall with the benchmarks",
      detail: "India VIX closed at 15.31, down 4.91%, having traded between 14.53 and 16.10 — its lowest close in a week and a fall on a day the Nifty fell. At the same time the Nifty 500 lost 0.02% to 24,049.25, the Midcap 150 rose 0.04%, the Smallcap 250 0.20% and the BSE SME index 0.50%, with 97 advances to 92 declines on the SME platform. Two readings are possible and Friday settles it: either the market is hedged and relaxed because a 25 basis-point hike is fully discounted, or the small-cap end is simply the last place the money has not yet left. Note also that the Nifty Smallcap 250's 0.20% was built out of ±8% single-stock moves on both sides, which is dispersion, not conviction."
    }
  ],

  reads: [
    {
      title: "Stock Market Today Highlights, December 3: Sensex falls 263 pts, Nifty slips 21 pts in third straight session of losses",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-live-updates-3rd-december-2026/article71769399.ece"
    },
    {
      title: "Sensex ends 263 points lower, Nifty below 25,700; PSU bank stocks drag market",
      source: "India Today",
      url: "https://www.indiatoday.in/business/market/story/market-closing-sensex-ends-263-points-lower-nifty-below-25700-psu-bank-stocks-drag-market-3052918-2026-12-03"
    },
    {
      title: "Closing Bell: Sensex sheds 263 pts, Nifty below 25,650; all eyes on RBI policy decision",
      source: "Moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/stock-market-live-updates-nifty50-share-price-sensex-share-price-crude-fii-gift-nifty-rupee-latest-updates-03-12-2026-alpha-liveblog-14094482.html"
    },
    {
      title: "Sensex, Nifty tumble for 3rd day; Nifty settles below 25,650 mark",
      source: "Capital Market",
      url: "https://www.capitalmarket.com/markets/news/live-news/sensex-nifty-tumbles-for-3rd-day;-nifty-settles-below-25-650-mark/1753187"
    },
    {
      title: "Top Gainers and Losers on December 3, 2026: Max Healthcare Institute and Apollo Hospitals Gain, While Grasim Drops Over 2%",
      source: "Angel One",
      url: "https://www.angelone.in/news/market-updates/top-gainers-and-losers-on-december-3-2026-max-healthcare-institute-and-apollo-hospitals-gain-while-grasim-drops-over-2"
    }
  ],

  ratio: {
    name: "Operating Margin",
    category: "Profitability / margin",
    company: "Infosys Ltd",
    companyNote: "IT services · Nifty 50 / Nifty 500",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore. The report's printed page numbers run 30 ahead of the PDF page number, so in the PDF every page cited below is 30 lower than the printed number you see in the report (printed p. 318 = PDF p. 288).",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Operating margin = operating profit ÷ revenue from operations, where operating profit is revenue minus every operating expense, before other income, before finance cost and before the exceptional item. Ind AS does not print an 'operating profit' line, so it has to be built: take total expenses, take the finance cost out of it — interest is a financing cost, not an operating one — and subtract the remainder from revenue.",
    formulaNote: "Four different numbers for the same company in the same year are in circulation, and the gap between them is convention, not performance. (1) Built from the Ind AS statement on printed p. 318, as above: 20.92%. (2) Infosys' own reported IFRS operating margin: 20.3%, because IFRS keeps the Rs 1,289 crore Labour Codes charge inside operating cost and keeps a Rs 165 crore asset-sale gain inside operating profit, while Ind AS puts both outside. (3) Adjusted non-IFRS, adding the Labour Codes charge back: 21.0%. (4) Any version that counts other income as operating profit: 23.11%, which is roughly what Trendlyne publishes (23.19%). A margin is only comparable to another margin when you know which of these four you are reading.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the denominator",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Total expenses, FY26 — includes the finance cost and excludes the exceptional item",
        value: "Rs 1,41,688 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Finance cost, FY26 — stripped out of total expenses, because it is financing not operating",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Other income, net, FY26 — excluded from the margin; added back further down to show the flattering version",
        value: "Rs 4,322 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Profit before exceptional items and tax, FY26 — the bridge check on the operating profit we build",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Exceptional item, FY26 — the Labour Codes charge, below total expenses in Ind AS and inside operating cost in IFRS",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year denominator",
        value: "Rs 1,62,990 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      },
      {
        label: "Total expenses, FY25 — the prior-year figure, with no exceptional item in it",
        value: "Rs 1,28,982 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      },
      {
        label: "Finance cost, FY25 — identical to FY26, at the same Rs 416 crore",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the same statement"
      }
    ],
    working: "Step 1 — Take the finance cost out of total expenses, because interest is a financing cost and an operating margin must be measured before financing: Rs 1,41,688 crore less Rs 416 crore = Rs 1,41,272 crore of operating cost (printed p. 318, PDF p. 288). Step 2 — Subtract that from revenue: Rs 1,78,650 crore less Rs 1,41,272 crore = Rs 37,378 crore of operating profit. Step 3 — Divide: 37,378 ÷ 1,78,650 = 20.92%. Step 4 — Check the bridge on the same page, so you know nothing has been left out: operating profit Rs 37,378 crore plus other income Rs 4,322 crore less finance cost Rs 416 crore = Rs 41,284 crore, which is exactly the 'profit before exceptional item and tax' the statement prints. Step 5 — Reconcile to the number Infosys headlines. Its reported IFRS operating profit is Rs 36,254 crore, or 20.3%: take our Rs 37,378 crore, subtract the Rs 1,289 crore Labour Codes charge that IFRS keeps inside operating cost, and add back the Rs 165 crore profit on sale of plant that IFRS keeps inside operating profit but Ind AS reports in other income, and you land on 36,254 — 37,378 − 1,289 + 165 = 36,254. The same page's footnote about the Rs 165 crore asset-sale gain inside other income is what makes that identity exact, and the IFRS 'other income, net of finance cost' of Rs 3,741 crore confirms it: 4,322 − 416 − 165 = 3,741. Step 6 — The flattering version: count other income as operating profit and you get (37,378 + 4,322) ÷ 1,78,650 = 23.34%, or 41,284 ÷ 1,78,650 = 23.11% if you stop before the finance cost. Step 7 — The prior year, for comparison: (1,62,990 − (1,28,982 − 416)) ÷ 1,62,990 = 34,424 ÷ 1,62,990 = 21.12%. Note that Rs 34,424 crore is precisely the IFRS operating profit Infosys reported for FY25 — in a year with no Labour Codes charge and no asset-sale distortion, the two conventions give the same answer, which is the cleanest proof that the method here is right.",
    result: "20.92% — Infosys kept Rs 20.92 of operating profit on every Rs 100 of revenue in FY26, down from 21.12% in FY25. On the IFRS presentation the company headlines, the reported figure is 20.3%, and 21.0% once the one-off Labour Codes charge is added back.",
    meaning: "A 20-basis-point decline in a margin sounds like nothing on a Rs 1,78,650 crore revenue base, and it is not nothing: 20 basis points is about Rs 357 crore of operating profit, and the whole of the fall is explained by the one-off. Strip the Rs 1,289 crore Labour Codes charge out and FY26 operating profit is Rs 38,667 crore, a margin of 21.64% — 52 basis points better than FY25, not 20 worse. That is the honest reading of this ratio for Infosys: the underlying business widened its margin in a year when revenue grew 9.6% in rupees but only 3.1% in constant currency, which means the growth came from price, role mix and currency rather than from volume, and the margin came from the same place. It also tells you what the margin cannot do: with revenue growth at 3.1% in constant currency and guidance of 1-2% for FY27, a 21% operating margin is not going to be defended by scale, so the levers left are pricing, utilisation and the mix shift into AI work — and that is the argument the stock is having with the market at a P/E of about 15.",
    crossCheck: "Three conventions, three published numbers, all reconcilable. Infosys' own FY26 fact sheet and its 20-F state reported IFRS operating profit of Rs 36,254 crore and a margin of 20.3%, with adjusted non-IFRS operating profit of Rs 37,543 crore and 21.0%; the 20-F's percentage-of-revenue table gets there independently, with gross margin 30.2% less total operating expenses 9.9% = 20.3%. Trendlyne prints OPM of 23.19% for the year ended March 2026 — 2.27 percentage points above the Ind AS figure built here — because its operating profit line includes other income, which is exactly the 23.11% version in Step 6 of the working, and its own US ADR page prints 20.28% for the same year on the IFRS basis, so Trendlyne's two pages disagree with each other by 2.9 points purely on presentation. Screener.in's Infosys page, read today (3 December 2026, price Rs 1,153), prints ROCE 40.0%, ROE 31.9%, book value Rs 244, P/E 14.8 and a dividend yield of 4.15%, and its operating-margin line is not in the panel I could read, so no comparison is claimed against it here. The gap to remember is the 2.2-point one between 20.9% (revenue only) and 23.1% (revenue plus other income): every Indian screen that reports an OPM above 22% for Infosys is counting the interest on its cash pile as operating profit.",
    source: "Infosys Integrated Annual Report 2025-26, Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), FY26 and FY25 columns, for revenue from operations, total expenses, finance cost, other income, profit before exceptional items and tax and the exceptional item; the same report's directors' report for the Rs 165 crore profit on sale of plant inside other income and the statement that the Labour Codes cut the consolidated operating margin by 0.7%; Infosys' Q4 FY26 fact sheet and Form 20-F for the reported IFRS operating profit of Rs 36,254 crore, the 20.3% margin, the Rs 37,543 crore adjusted figure and 21.0%; Trendlyne's financials page for the 23.19% OPM and its US ADR page for the 20.28% IFRS figure; Screener.in for the 3 December 2026 price of Rs 1,153 and the ROCE, ROE, book value, P/E and dividend yield quoted above."
  }
};
