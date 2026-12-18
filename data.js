const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Friday, 18 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels as of the 18 December 2026 close (3:30 PM IST), the fifth and last session of the week; the exchanges are shut on Saturday 19 and Sunday 20 December, so the previous close everywhere on this page is Thursday 17 December 2026. Every week change on an index card is measured from the Friday 11 December 2026 close, the last close of the previous week, so a Friday week change spans five sessions; the five spark values are the closes of 14, 15, 16, 17 and 18 December 2026",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25728.55,
      dayChange: 68.3,
      dayChangePct: 0.27,
      weekChangePct: -0.75, // measured from the 11 December close of 25,921.80 — five sessions, Monday to Friday
      spark: [25931.5, 25900.6, 25666.7, 25660.25, 25728.55], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,728.55, up 68.30 points or 0.27% from 25,660.25 — the first gain in four sessions, and a close that says less about the day than the last five minutes of it. The index opened at 25,709.60, slid to 25,543.30 — down 0.46% at the low — and then climbed 276 points to a high of 25,819.60 before settling 91 points under it. Inside the 50, 32 stocks rose and 18 fell. Then the closing auction ran: after the normal session ended at 25,796.50, the index fell 284 points to 25,513 within minutes and recovered 216 of them to the official close, which is 68 points below where it stood before 3:30 pm. On the week it is down 0.75% from 25,921.80, and it is 2.4% below its 52-week high of 26,373.20. India VIX fell 5.44% to 13.39, its lowest close of the week. (NSE's end-of-day index file for the level, the 25,921.80 week-ago close, the range and the 52-week high; moneycontrol, The Hindu and Business Standard print the same 25,728.55 and +68.30; ET Markets for the closing-auction sequence.)"
    },
    {
      name: "Nifty Next 50",
      close: 73045.45,
      dayChange: 251.6,
      dayChangePct: 0.35,
      weekChangePct: -0.77, // measured from the 11 December close of 73,612.55 — five sessions
      spark: [73366.35, 73355.0, 72738.85, 72793.85, 73045.45], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "73,045.45, up 251.60 points or 0.35% from 72,793.85 — a second consecutive gain and a clear outperformance of the benchmark's 0.27%. It opened at 73,021.25, dipped to 72,568.65 and ran to 73,221.55, closing 176 points under the high. The gain is narrower than the small-cap indices and wider than the Nifty, which is the pattern all week: the further down the market-cap ladder you go, the better the bid. On the week it is down 0.77% from 73,612.55, so Friday recovered less than half of what Tuesday to Thursday lost. (NSE's end-of-day index file for the level, the range and the 73,612.55 week-ago close; FinMinutes and researchandinvest print the same 73,045.45 and +0.35%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22859.25,
      dayChange: 135.25,
      dayChangePct: 0.6,
      weekChangePct: 0.19, // measured from the 11 December close of 22,816.80 — five sessions
      spark: [22825.1, 22826.25, 22660.15, 22724.0, 22859.25], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,859.25, up 135.25 points or 0.60% from 22,724.00 — a third consecutive gain and a close exactly at the day's high, which is rare and tells you the buying was still there at 3:30 pm. It opened at 22,780.55 and never traded below 22,644.15. The size ladder held all the way down: Midcap 50 +0.45%, Midcap 100 +0.57%, Midcap 150 +0.60%, Midcap Select +1.02%. On the week the index is one of only two cards that rose, up 0.19% from 22,816.80, and it is 3.3% below its 52-week high of 23,647.50. (NSE's end-of-day index file for the level, the range and the 22,816.80 week-ago close; researchandinvest and Alphave print the same 22,859.25 and +0.60%.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18164.15,
      dayChange: 118.4,
      dayChangePct: 0.66,
      weekChangePct: 0.43, // measured from the 11 December close of 18,086.95 — five sessions
      spark: [18078.8, 18037.55, 17937.05, 18045.75, 18164.15], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "18,164.15, up 118.40 points or 0.66% from 18,045.75 — the best of the four NSE size cards for the third session running. It opened at 18,089.05, traded between 18,040.65 and 18,173.25, and closed 9 points under the high. The smaller the band the bigger the gain, again: Smallcap 50 +0.79%, Smallcap 100 +0.83%, Smallcap 250 +0.66%, while the MidSmallcap 400 rose 0.62%. On the week it is up 0.43% from 18,086.95 and 2.1% below its 52-week high of 18,551.00. (NSE's end-of-day index file for the level, the range and the 18,086.95 week-ago close; upstox and FinMinutes print the same 18,164.15 and +0.66%.)"
    },
    {
      name: "BSE SME Index",
      close: 114875.11,
      dayChange: 1508.6,
      dayChangePct: 1.33,
      weekChangePct: 1.06, // measured from the 11 December close of 1,13,673.44 — five sessions
      spark: [113773.63, 112911.68, 113013.95, 113366.51, 114875.11], // the five most recent closes: 14, 15, 16, 17 and 18 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,14,875.11, up 1,508.60 points or 1.33% from 1,13,366.51 — the best of the five cards by four times over, and the only one to gain more than a percent. It opened at 1,13,719.42, ran to 1,15,285.11 and held 1,13,700.45 at the low, closing 410 points under the high. The wider SME complex agreed: the BSE IPO index rose 1.54% to 21,165.14. On the week the index is up 1.06% from 1,13,673.44, which makes it the only card up more than half a percent, and it is still 6.9% below its 52-week high of 1,23,353.65 — a level it reached while the small-cap indices were making new highs. (Goodreturns' BSE sector watch, ET's IPO hub and livemint for the 1,14,875.11 close, the 1,13,366.51 previous close and the +1,508.60 / +1.33%; finology prints the same 1,14,875.11 and 1,508.60.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "Sensex ends 67.85 points higher at 83,654.40 and the Nifty at 25,728.55, up 68.30, as PSU banks jump 3.13% and pharma and IT recover — and the closing auction takes 68 points back off the bell",
    summary: "The market spent the morning falling and the afternoon climbing, and then lost a fifth of the gain in five minutes after the bell. The Nifty opened at 25,709.60, sank to 25,543.30 — down 0.46% — and then bought back 276 points to a high of 25,819.60, closing at 25,728.55, up 68.30 points or 0.27%, its first gain in four sessions. The Sensex ran from 83,170.22 to 83,987.30 and closed at 83,654.40, up 67.85 points or 0.08%. What did the lifting was the state-owned banks: Nifty PSU Bank rose 3.13% to 9,575.10 on reports that the government may raise the FDI ceiling for public-sector lenders, with Bank of India +4.35%, Bank of Baroda +4.07%, Union Bank +3.80% and SBI +2.70%. Pharma rose 1.48% and healthcare 1.43% on Sun Pharma +4.62% and Cipla +4.54%, and IT rose 1.35% after two sessions in which it fell 2.10% and 2.77%, with Tech Mahindra +3.15%. The drags were the private banks — ICICI Bank -1.40%, Axis Bank -1.70%, private bank index -0.46% — realty, down 1.83% and the worst sector for a second day, Bharti Airtel -1.75% and IndiGo -2.24%. The single biggest stock move in the Nifty 50 was BSE Ltd, up 9.21% to Rs 4,317.10, after the exchange raised transaction fees in Sensex and Bankex options while cutting equity-cash charges by 20%. Underneath the indices, the solar manufacturers were sold: the PM Surya Ghar portal stopped accepting new applications and JM Financial cut Premier Energies to reduce, and Premier fell 7.22% and Waaree Energies 8.28% — the two biggest falls in the Nifty 500. Breadth on the NSE was slightly negative at 1,813 advances against 1,832 declines even as the indices rose, which is the shape of a session carried by four sectors; the broader market still beat the benchmark, with Midcap 150 +0.60%, Smallcap 250 +0.66% and Nifty 500 +0.38% to 24,122.05. India VIX fell 5.44% to 13.39. Abroad, the Bank of Japan raised its policy rate 25 basis points to 1.5%, the highest since April 1995, and the Nikkei took it well, up 1.2%. For the week the Nifty lost 0.75% and the Sensex about 1%.",
    stats: ["Nifty +0.27%", "Sensex +0.08%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-14",
      label: "Mon 14 Dec",
      niftyClose: 25931.5,
      niftyChangePct: 0.04,
      sensexChangePct: 0.0,
      note: "A flat close over a violent intraday range. The Nifty rose 9.70 points or 0.04% to 25,931.50 from a 25,989.15 open, having touched 26,046.40 early and 25,880.40 late — a 166-point band that ended almost exactly where it began. The Sensex closed unchanged at 83,537.32 after trading in a 500-point range. The interesting part was under the surface: the Nifty IT index fell 1.4% on the day the US 10-year yield pushed higher, PSU banks fell 1.9% on microfinance stress, and the money that left both went into pharma and FMCG. Breadth was positive — 1,946 advances against 1,038 declines — which is why the small-caps rose while the benchmark did not. (NSE's end-of-day file, moneycontrol and Business Standard for the levels and the breadth.)"
    },
    {
      date: "2026-12-15",
      label: "Tue 15 Dec",
      niftyClose: 25900.6,
      niftyChangePct: -0.12,
      sensexChangePct: -0.17,
      note: "A rally that lasted twenty minutes. The Nifty opened above the 26,000 mark at 26,017.20, printed its high of 26,050.20 at 09:21 and then gave the whole of it back, closing at 25,900.60, down 30.90 points or 0.12%; the Sensex fell 0.17%. The reason was outside India: November US producer prices came in above forecast, the market moved to price a Fed hike rather than a cut for January, and the two Indian sectors most tied to US demand — IT and pharma — were sold. Nifty IT fell 2.4%, its second bad session in two days, and the rupee slipped past 92 to the dollar. The consolation was again breadth: 1,712 advances against 1,290 declines, with the mid-cap and small-cap indices closing higher while the benchmark fell. (NSE's end-of-day file, moneycontrol and Zee Business for the levels; ET Markets for the US producer-price print and its effect.)"
    },
    {
      date: "2026-12-16",
      label: "Wed 16 Dec",
      niftyClose: 25666.7,
      niftyChangePct: -0.9,
      sensexChangePct: -1.09,
      note: "The fall came from outside India and landed on the two sectors most tied to the US. The Nifty opened at 25,791.15, made its high of 25,880.40 in the first hour, and then fell steadily to 25,620.05 before closing at 25,666.70, down 233.90 points or 0.90% — the biggest one-day fall since November. The Sensex lost 1.09% to 83,488.09. Nifty IT fell 2.77% to 32,258.30, its worst day in six weeks, with TCS -2.77% and Infosys -2.51%; Nifty PSU Bank fell 3.75% on the Supreme Court pension-arrears order; and the rupee closed at 92.09. Breadth turned: 1,204 advances against 1,821 declines. The one thing that held was pharma, up 1.37%, and FMCG, up 0.28%. (NSE's end-of-day file, moneycontrol, ET Markets and The Hindu for the levels, the sector moves and the breadth.)"
    },
    {
      date: "2026-12-17",
      label: "Thu 17 Dec",
      niftyClose: 25660.25,
      niftyChangePct: -0.03,
      sensexChangePct: 0.06,
      note: "The index fell 6.45 points and the session it fell in was the most violent of the week. The Nifty opened at 25,596.20, sank to 25,455.90 — 0.82% down — and then climbed 204.35 points to close at 25,660.25, down 6.45 points or 0.03%, its fourth consecutive decline. The Sensex was down 590.60 points at its low of 82,946.72 and finished at 83,586.55, up 49.23 points or 0.06%, snapping a three-day slide. The recovery came from pharma (+1.37%), healthcare (+1.27%) and PSU banks (+0.58%), and the selling from IT (-2.10%), which fell for the second day running. Breadth was mixed, with 1,733 advances against 1,280 declines. The week's pattern by then was clear: the benchmark was going nowhere while the small-caps were quietly rising. (NSE's end-of-day file, moneycontrol, The Hindu and Business Standard for the levels and the sector moves.)"
    },
    {
      date: "2026-12-18",
      label: "Fri 18 Dec",
      niftyClose: 25728.55,
      niftyChangePct: 0.27,
      sensexChangePct: 0.08,
      note: "The gain came in the afternoon and it nearly did not survive the next five minutes. The Nifty opened at 25,709.60, fell to 25,543.30 in the first hour — down 0.46% — and then climbed 276 points to a high of 25,819.60 before settling at 25,728.55, up 68.30 points or 0.27%, the first gain in four sessions. The Sensex ran from 83,170.22 to 83,987.30 and closed at 83,654.40, up 67.85 points or 0.08%. PSU banks did the lifting, up 3.13% on reports of a higher FDI ceiling for state-owned lenders, with pharma +1.48%, healthcare +1.43% and IT +1.35% behind them, while realty -1.83%, private banks -0.46% and Bharti Airtel -1.75% held the index back. Breadth on the NSE was slightly negative at 1,813 advances against 1,832 declines, and the broader market beat the benchmark for the third session running: Midcap 150 +0.60%, Smallcap 250 +0.66%, Nifty 500 +0.38%. Then the closing auction ran: after the normal session ended at 25,796.50, the Nifty fell 284 points to 25,513 within minutes and recovered 216 of them, closing 68 points below where it stood before 3:30 pm; the Sensex swung 780 points in the same window. (NSE's end-of-day file, ET Markets, moneycontrol, FinMinutes and The Hindu for the levels, the breadth and the auction.)"
    }
  ],

  sectors: [
    {
      name: "Nifty PSU Bank",
      changePct: 3.13,
      note: "9,575.10, up 289.55 points or 3.13% from 9,284.55 — the best sector on the exchange by a distance, and the biggest single-day gain any sector index has posted this month. The trigger was a report that the government is considering raising the FDI ceiling for state-owned lenders, which would let foreign capital buy into banks it currently cannot, and the buying went across the board rather than into one name: Bank of India +4.35%, Bank of Baroda +4.07%, Union Bank +3.80%, Indian Bank +3.45%, PNB +3.36%, Canara Bank +3.31%, Central Bank +2.93% and SBI +2.70%. The index opened at 9,324.30, held 9,261.65 at the low and closed 0.10 points under its high of 9,575.20. It is still 4.1% below its 52-week high of 9,980.50 and 2.8% down on the week, because Wednesday's 3.75% fall on the pension-arrears order has not been recovered. (NSE's end-of-day index file for the level, the change, the range and the 52-week high; FinMinutes and India Today print the same +3.13%; ET Markets and The Hindu for the FDI-ceiling report and the stock moves.)"
    },
    {
      name: "Nifty Pharma",
      changePct: 1.48,
      note: "31,693.90, up 462.40 points or 1.48% from 31,231.50 — the third session running in which pharma has led the recovery, and this time it did it on the two largest names rather than on the mid-caps. Sun Pharma rose 4.62% to Rs 2,170.80 and Cipla 4.54% to Rs 1,589.50, the second and third best stocks in the Nifty 50 after BSE Ltd; behind them Natco Pharma +5.96%, Poly Medicure +6.14%, Wockhardt +5.31%, Emcure +5.31% and Lupin +3.76%. The index opened at 31,336.95, dipped to 31,084.40 and closed 76 points under its high of 31,769.55. It is now 0.24% below its own 52-week high of 31,769.55, which it printed today, and 4.9% up on the week from 30,224.45. (NSE's end-of-day index file for the level, the range and the week-ago close; flashfinance's Nifty 500 table for the constituent moves; FinMinutes and marketvigil print the same +1.48%.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: 1.43,
      note: "19,296.25, up 271.35 points or 1.43% from 19,024.90 — pharma's sister index, second only to it among the health indices and third on the board. The hospitals did most of it: Global Health (Medanta) +4.24%, Aster DM +2.28%, Narayana Hrudayalaya +1.89%, Fortis +1.66%, KIMS +1.43%, Max Healthcare +1.41% and Apollo Hospitals +0.55%. The index opened at 19,086.80 and closed 49 points under its high of 19,344.90, which is also its 52-week high. The wider health complex agreed — Nifty500 Healthcare +1.31% and the midsmall healthcare index +0.96% — so this was not a large-cap-only move. On the week it is up 4.8% from 18,414.90, the best five-session run of any sector here. (NSE's end-of-day index file for the level, the range and the week-ago close; finduniya and marketvigil print the same +1.43%; alphave for the constituent moves.)"
    },
    {
      name: "Nifty IT",
      changePct: 1.35,
      note: "32,692.70, up 434.40 points or 1.35% from 32,258.30 — a rebound after two sessions in which it fell 2.10% and 2.77%, and the one place where Thursday night's 4.14% Nasdaq rally did some work. Tech Mahindra +3.15%, Persistent +3.78%, Coforge +3.19%, KPIT +2.45%, TCS +1.80%, HCL Tech +0.88%, Infosys +0.34% and Wipro -0.48%. It opened at 32,444.65 and closed at its high of 32,692.70, having bottomed at 32,033.05, which means the buying was still arriving at 3:30 pm — a different shape from the rest of the market. Even so it is 4.4% down on the week from 34,191.60 and 18.9% below its 52-week high of 40,301.40, so Friday recovered a fifth of what Tuesday to Thursday lost. (NSE's end-of-day index file for the level, the range, the week-ago close and the 52-week high; FinMinutes and marketvigil print the same +1.35%; alphave for the constituent moves.)"
    },
    {
      name: "Nifty Oil & Gas",
      changePct: 0.82,
      note: "11,029.20, up 90.10 points or 0.82% from 10,939.10 — a gain that arrived as crude fell, which is the usual relationship and the opposite of Thursday's. Aegis Logistics +5.35%, OIL +1.86%, IOC +1.81%, Petronet LNG +1.36%, GAIL +1.35%, ONGC +0.70%, BPCL +0.64%, HPCL +0.58% and Reliance Industries +0.16%. The exception was Vedanta Oil and Gas, down 6.42% and the third biggest fall in the Nifty 500. The index opened at 10,942.60 and closed 47 points under its high of 11,075.90. It is still 3.2% down on the month and 6.9% down on the year — the one sector here that has lost money over twelve months. (NSE's end-of-day index file for the level, the range and the 12-month change; finduniya and FinMinutes print the same +0.82%; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: 0.54,
      note: "28,707.20, up 154.40 points or 0.54% from 28,552.80 — and the index that shows why 'financials rose' is not the same statement as 'banks rose'. Inside it, the exchange and the non-bank lenders did the work: BSE Ltd +9.21%, Piramal Finance +7.01%, Shriram Finance +2.00%, ABSL AMC +2.62%, Motilal Oswal +2.33%, MCX +2.16%, Bajaj Finance +1.44% and PFC +1.28%; while the private banks that carry the most weight — ICICI Bank -1.40% and Axis Bank -1.70% — pulled the other way. The Financial Services Ex-Bank index rose 1.57% and the Capital Markets index 2.98%, both far ahead of the composite. (NSE's end-of-day index file for the level and the change; FinMinutes and marketvigil print the same +0.54%; alphave and flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Bank",
      changePct: 0.52,
      note: "63,909.60, up 329.85 points or 0.52% from 63,579.75 — a second consecutive gain, and one that came entirely from the state-owned half. SBI +2.70%, Bank of Baroda +4.07%, Union Bank +3.80%, Indian Bank +3.45%, PNB +3.36%, Canara +3.31%, Bank of India +4.35% and IndusInd +3.02%, against HDFC Bank -0.12%, ICICI Bank -1.40%, Axis Bank -1.70% and Kotak +0.38%. The index opened at 63,697.20, held 63,229.00 at the low and closed 127 points under its high of 64,037.00. BSE's Bankex rose 0.59% to 72,004.15, and on the week the Bank index is down 1.0% from 64,552.90. (NSE's end-of-day index file for the level, the range and the week-ago close; FinMinutes, Zee Business and researchandinvest print the same 63,909.60 and +0.52%.)"
    },
    {
      name: "Nifty FMCG",
      changePct: 0.45,
      note: "49,103.90, up 220.85 points or 0.45% from 48,883.05 — a third consecutive gain, and the widest intraday range of the three: it opened at 48,878.05, fell to 48,223.80 and then ran 892 points back to a high of 49,115.75, closing 12 points under it. Nestle India +2.11% and Tata Consumer +1.80% did the heavy lifting, with Honasa Consumer +3.19% on the right side and Radico Khaitan -3.45% on the wrong one. It is 0.1% down on the week from 49,150.25 and 11.6% below its 52-week high of 55,559.05. (NSE's end-of-day index file for the level, the range, the week-ago close and the 52-week high; finduniya and marketvigil print the same +0.45%.)"
    },
    {
      name: "Nifty Metal",
      changePct: 0.41,
      note: "11,638.20, up 47.35 points or 0.41% from 11,590.85 — a reversal of Thursday's 0.48% fall, and a gain built at the small end of the index. Graphite India +8.22% was the second biggest riser in the Nifty 500, with Welspun Corp +4.62%, HEG Advanced Materials +4.27% and Jindal Stainless +3.08%; the large names split, Vedanta Aluminium -3.56% on Rs 3,109 crore of traded value — the highest turnover of any stock in either movers list — against Hindalco +2.38%. The index opened at 11,686.55, dipped to 11,615.35 and closed 75 points under its high of 11,713.15, and it is flat on the week at -0.03% from 11,642.25. (NSE's end-of-day index file for the level and the range; finduniya and researchandinvest print the same +0.41%; flashfinance and alphave for the constituent moves.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: 0.41,
      note: "38,163.30, up 154.95 points or 0.41% from 38,008.35 — the first gain in three sessions, and a gain that came from the electricals rather than the white goods. Crompton Greaves Consumer +3.49% and Dixon Technologies +2.07% rose while Whirlpool -1.98% and Titan -0.12% fell. The index opened at 38,109.85, traded between 37,868.50 and 38,195.60, and closed 32 points under the high. On the week it is down 0.2% from 38,226.40 and 6.8% below its 52-week high of 40,964.55. (NSE's end-of-day index file for the level, the range, the week-ago close and the 52-week high; finduniya and marketvigil print the same +0.41%.)"
    },
    {
      name: "Nifty Chemicals",
      changePct: 0.4,
      note: "29,572.50, up 118.75 points or 0.40% from 29,453.75 — a second consecutive gain, and the sector most exposed to the rupee, which weakened again to 92.31 to the dollar. FACT +4.14% led, with Apar Industries +4.01% in the adjacent electrical-equipment space; Himadri Speciality -1.85% and Clean Science -1.97% fell. The index opened at 29,506.55 and closed 14 points under its high of 29,586.40. On the week it is down 0.4% from 29,703.95 and 4.7% below its 52-week high of 31,026.95. (NSE's end-of-day index file for the level, the range and the week-ago close; finduniya and researchandinvest print the same +0.40%; FinMinutes for the USD/INR close.)"
    },
    {
      name: "Nifty Energy",
      changePct: 0.31,
      note: "36,566.40, up 114.70 points or 0.31% from 36,451.70 — a modest gain that hides a wide split between the generators. NLC India +6.40%, Torrent Power +2.10% and NTPC +1.43% on one side; Tata Power -1.24%, Adani Power -0.73%, Suzlon -1.36%, NHPC -0.21% and Vedanta Power -4.47% on the other, with Reliance Industries, the heaviest weight, adding 0.16%. The index opened at 36,517.25 and closed 132 points under its high of 36,698.20. It is 0.4% down on the week from 36,702.10 and 12.6% below its 52-week high of 41,828.55. (NSE's end-of-day index file for the level, the range, the week-ago close and the 52-week high; researchandinvest and finduniya print the same +0.31%; alphave for the constituent moves.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.14,
      note: "28,396.55, down 39.70 points or 0.14% from 28,436.25 — a third consecutive fall, and a small one, but a fall on a day when fourteen of the twenty sector indices rose. The damage was in the ancillaries and the two-wheelers rather than the car makers: JK Tyre -3.69%, Uno Minda -2.65%, Escorts Kubota -2.13%, Motherson -1.67% and Hyundai -1.26%, against Minda Corporation +3.51%, Balkrishna Industries +2.77%, Hero MotoCorp +1.62%, Eicher +0.66% and Maruti +0.51%. The index opened at 28,420.20, ran between 28,250.70 and 28,474.45, and is 1.1% down on the week from 28,700.35. (NSE's end-of-day index file for the level, the range and the week-ago close; researchandinvest and finduniya print the same -0.14%; alphave for the constituent moves.)"
    },
    {
      name: "Nifty Infrastructure",
      changePct: -0.14,
      note: "9,322.80, down 13.45 points or 0.14% from 9,336.25 — the second of the two indices to fall by less than a fifth of a percent, and the one that carries the property-adjacent names, which is why it fell at all. Phoenix Mills -4.54%, Brigade -3.89%, Prestige -2.31%, DLF -1.74%, ACC -3.06%, Ramco Cements -1.74%, Shipping Corporation -2.56% and Railtel -2.39% outweighed the gainers. The index opened at 9,353.35, held 9,289.60 at the low and closed 50 points under its high of 9,372.60. On the week it is down 0.6% from 9,374.95. (NSE's end-of-day index file for the level and the range; researchandinvest and finduniya print the same -0.14%; flashfinance for the constituent moves.)"
    },
    {
      name: "Nifty Media",
      changePct: -0.46,
      note: "1,628.90, down 7.55 points or 0.46% from 1,636.45 — the smaller of the two losers at the half-percent mark, and a sector that has now fallen in four of the last five sessions. Prime Focus +4.57% was the only large gainer inside it, against the weight of the broadcasting and print names. The index opened at 1,639.70, ran between 1,612.40 and 1,645.70, and is 0.7% down on the week from 1,640.20 and 9.5% below its 52-week high of 1,800.75. (NSE's end-of-day index file for the level, the range, the week-ago close and the 52-week high; researchandinvest and marketvigil print the same -0.46%; flashfinance for the constituent move.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.46,
      note: "31,602.50, down 145.40 points or 0.46% from 31,747.90 — the only large financial index to fall on a day the Bank index rose 0.52%, and the cleanest illustration of Friday's rotation: money left the private lenders and went to the state-owned ones. ICICI Bank -1.40%, Axis Bank -1.70%, IDFC First -1.49%, Federal Bank -0.87% and HDFC Bank -0.12% against Kotak +0.38%, IndusInd +3.02%, RBL +0.71%, Yes Bank +4.79% and Bandhan +1.13%. The index opened at 31,793.95, ran between 31,537.75 and 31,814.90, and is 1.0% down on the week from 31,932.85. (NSE's end-of-day index file for the level, the range and the week-ago close; researchandinvest prints the same 31,602.50 and -0.46%; alphave for the constituent moves.)"
    },
    {
      name: "Nifty Realty",
      changePct: -1.83,
      note: "929.70, down 17.35 points or 1.83% from 947.05 — the worst sector of the day by a wide margin and the only one to fall more than half a percent, for the second session running. Every large developer fell: Phoenix Mills -4.54%, Brigade -3.89%, Signature Global -3.34%, Prestige -2.31%, DLF -1.74% and, in the related cement names, ACC -3.06% and Ramco -1.74%. The index opened at 947.40, made its high of 947.65 in the first minutes and then fell all day to a low of 929.60, closing 0.10 points above it — the mirror image of the mid-cap index, which closed at its high. It has now given back all of Monday's 1.46% gain and more, is 1.8% down on the week from 946.55 and 7.4% below its 52-week high of 1,003.55. (NSE's end-of-day index file for the level, the range and the week-ago close; researchandinvest, India Today and ET Markets print -1.83% to -1.84%; flashfinance for the constituent moves.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "BSE Ltd",
        changePct: 9.21,
        cap: "Largecap",
        note: "Rs 4,317.10, up 9.21% — the biggest gain in the Nifty 500 and the only one of the top five that also moves the index, contributing 17.1 of the Nifty 500's 92.45 points. The cause was a fee decision: the exchange said it will raise transaction charges in Sensex and Bankex options while cutting equity-cash charges by 20%, which is a straightforward revenue mix shift toward the products it dominates. Turnover was Rs 6,452 crore, the highest of any stock in the top ten, on a market cap of about Rs 1,31,923 crore. It is now 9.2% above where it closed on Thursday and still below its 20 November record high."
      },
      {
        name: "Urban Company",
        changePct: 8.39,
        cap: "Midcap",
        note: "Rs 207.40, up 8.39% on Rs 632 crore of traded value and a market cap of about Rs 25,369 crore — the second biggest gain, and one with no company announcement behind it that this page can verify. It is the kind of move a newly listed consumer-internet name makes when a large holder finishes selling: the stock has traded in a Rs 60 band all month and Friday's gain took it to the top of that band on three times its recent volume."
      },
      {
        name: "Graphite India",
        changePct: 8.22,
        cap: "Smallcap",
        note: "Rs 868.00, up 8.22% on Rs 567 crore of traded value and a market cap of about Rs 14,567 crore — the third biggest gain and the largest of the graphite-electrode complex, which rose as a group: HEG Advanced Materials +4.27%. The two together are a steel-adjacent trade, and they rose on a day Nifty Metal gained only 0.41%, so this was stock-specific rather than sectoral."
      },
      {
        name: "City Union Bank",
        changePct: 7.57,
        cap: "Midcap",
        note: "Rs 209.00, up 7.57% on Rs 199 crore of traded value and a market cap of about Rs 22,772 crore — the fourth biggest gain, and part of the day's PSU-and-old-private-bank trade rather than a standalone story: the Nifty PSU Bank index rose 3.13% on reports of a higher FDI ceiling for state-owned lenders, and City Union, a 120-year-old Tamil Nadu bank with a small free float, moves hardest when that theme is in play."
      },
      {
        name: "DOMS Industries",
        changePct: 7.57,
        cap: "Smallcap",
        note: "Rs 2,560.00, up 7.57% on only Rs 73 crore of traded value and a market cap of about Rs 12,106 crore — the thinnest turnover of any stock in either top five, which is the honest caveat on the move: at Rs 73 crore traded, a single institutional order can produce a 7% day in a stock this size. It ties with City Union Bank on percentage and sits fifth on turnover."
      }
    ],
    losers: [
      {
        name: "Waaree Energies",
        changePct: -8.28,
        cap: "Largecap",
        note: "Rs 2,119.00, down 8.28% on Rs 1,467 crore of traded value and a market cap of about Rs 68,987 crore — the biggest fall in the Nifty 500, and the largest company in either list after Bharti Airtel's index-level move. The cause was two things at once: the PM Surya Ghar Muft Bijli Yojana portal stopped accepting fresh applications, and JM Financial warned that domestic solar cell capacity is heading for early overcapacity, with DCR module prices already down to Rs 17-18 per watt-peak from Rs 22-22.5 in Q2 FY27. JM kept its 'add' rating and Rs 2,449 target."
      },
      {
        name: "Premier Energies",
        changePct: -7.22,
        cap: "Midcap",
        note: "Rs 730.00, down 7.22% on Rs 1,674 crore of traded value — the highest turnover of any stock in either top five — and a market cap of about Rs 38,545 crore. JM Financial downgraded it to 'reduce' from 'buy' and cut its target to Rs 710 from Rs 1,050 on the same module-price call; the company's management told NDTV Profit that the report was speculation, that prices were stable above Rs 20 and that it holds a Rs 16,000 crore order book. The stock hit Rs 695 intraday before recovering to Rs 730."
      },
      {
        name: "Vedanta Oil and Gas",
        changePct: -6.42,
        cap: "Smallcap",
        note: "Rs 26.25, down 6.42% on Rs 178 crore of traded value and a market cap of about Rs 11,990 crore — the third biggest fall, and a reminder that the Vedanta group's demerged entities trade on their own logic: Vedanta Aluminium fell 3.56% and Vedanta Power 4.47% on the same day, while the parent's oil and gas arm fell hardest."
      },
      {
        name: "Emmvee Photovoltaic Power",
        changePct: -4.73,
        cap: "Smallcap",
        note: "Rs 227.70, down 4.73% on Rs 68 crore of traded value and a market cap of about Rs 17,651 crore — the fourth biggest fall and the third solar manufacturer in the list. JM Financial downgraded it to 'reduce' from 'buy' with a target of Rs 230 from Rs 365, and the stock is now trading within a rupee of that target. It fell as much as 8% intraday before recovering."
      },
      {
        name: "Phoenix Mills",
        changePct: -4.54,
        cap: "Midcap",
        note: "Rs 2,201.40, down 4.54% on Rs 337 crore of traded value and a market cap of about Rs 67,451 crore — the fifth biggest fall and the reason Nifty Realty lost 1.83%, the worst sector of the day. It is the retail-mall developer in the index rather than a residential one, so the fall is about consumption and mall rentals rather than housing sales, and it came with no company-specific news that this page can verify."
      }
    ],
    source: "Nifty 500 constituents as NSE lists them, ranked by the day's change from the 17 December 2026 close. Prices, percentage changes, traded value and market cap from flashfinance's Nifty 500 gainers and losers tables, taken at 15:50 IST; the index's own close of 24,122.05, up 0.38% or 92.45 points, is NSE's official figure and matches Alphave's post-closing-auction table, which is also where the index contribution of 17.1 points for BSE Ltd comes from. The two snapshots disagree on four names, and the disagreements are named here rather than hidden: Urban Company +8.39% at 15:50 against +7.79% after the auction, Graphite India +8.22% against +8.26%, Piramal Finance +7.01% against +7.46% (which would put it fifth instead of DOMS Industries), and Vedanta Oil and Gas -6.42% against -4.88%. Premier Energies' -7.22% is confirmed by livemint at -7.24%, and Emmvee's -4.73% against livemint's -4.54% after it recovered from an 8% intraday fall. Market-cap bands follow NSE's size classification: BSE Ltd and Waaree Energies are large-caps, Urban Company, Premier Energies and Phoenix Mills mid-caps, and the rest small-caps."
  },

  watch: [
    {
      title: "The closing auction is now the most violent five minutes of the session, and Friday's 780-point Sensex swing moved the official close, not just the tape",
      detail: "After the normal session ended at 3:30 pm with the Nifty at 25,796.50 and the Sensex near 83,956, the closing auction session took the Sensex down 780 points to 83,172.70 and the Nifty down 284 points to 25,513 within minutes, before both recovered most of it — the Nifty closing 68 points and the Sensex 300 points below where they stood before the auction began. The official close is the post-auction print, so every level on this page, every fund NAV and every derivative settlement for the day is that lower number. Nothing has been published by NSE or SEBI explaining Friday's imbalance, and until something is, the honest position is that the last five minutes of an Indian session are no longer a formality — for anyone marking a position to the close, the number that matters arrives after the bell."
    },
    {
      title: "Solar manufacturing lost 8% in a day on a portal closure and a downgrade, and the question for January is whether PM Surya Ghar gets a new outlay in the Budget",
      detail: "The PM Surya Ghar Muft Bijli Yojana portal stopped accepting fresh applications — registrations had closed on 10 December as applications approached the scheme's one-crore-household target — and a notice said a formal notification would follow when new slots open. On the same morning JM Financial said domestic solar cell capacity will nearly double from 50 GW in December 2026 to 90 GW by June 2027 while annual module demand stays at 45-50 GW, and that manufacturers are already quoting FY28 DCR modules at Rs 15-16 per watt-peak against Rs 17-17.5 now and Rs 22-22.5 in Q2 FY27. Waaree Energies fell 8.28%, Premier Energies 7.22% and Emmvee 4.73%. Two things to watch: whether the government announces fresh scheme funding in the February Budget, and whether the MNRE holds its 31 December 2026 deadline for approved-list cells, which it reaffirmed on Friday."
    },
    {
      title: "PSU banks rose 3.13% on a report about the FDI ceiling, and the entire move is worth nothing until the proposal is actually printed",
      detail: "Nifty PSU Bank jumped 3.13% to 9,575.10 on reports that the government may raise the foreign direct investment ceiling for state-owned lenders, with Bank of India +4.35%, Bank of Baroda +4.07% and Union Bank +3.80%. No cabinet note, gazette notification or official statement has been seen by this page. The index is still 4.1% below its 52-week high of 9,980.50 and 2.8% down on the week, because Wednesday's 3.75% fall on the Supreme Court pension-arrears order has not been recovered, and that liability is still unquantified by any of the banks. A report is not a policy; the confirmation, or its absence, is the trade."
    },
    {
      title: "Brent ended the week near $87 after a 5% weekly gain on five tanker attacks in the Gulf, and the rupee at 92.31 is where that shows up first",
      detail: "Crude rose for two sessions on attacks on commercial vessels in the Persian Gulf and the Strait of Hormuz — UK Maritime Trade Operations reported five in 24 hours, the most since the Iran war began — and then gave some back on Friday, with Brent at $87.16, down 2.79% on the day and still up about 5% on the week; PTI's 4:44 pm print had it at $89.12. The rupee closed at 92.31 to the dollar, weaker by 0.23%. For an Indian portfolio the transmission is direct: every $1 on Brent is roughly a $15 billion annual import bill, and a weaker rupee makes it worse in rupees. Watch the oil marketing companies and the paints and aviation names on Monday, and the rupee at 92.50, which is where the RBI has been defending."
    },
    {
      title: "The Bank of Japan raised rates to 1.5%, the highest since April 1995, and next week is a four-session week with Christmas on Friday",
      detail: "The BoJ raised its policy rate 25 basis points to 1.5% in a 7-2 vote, its third hike this year, with November core inflation at 2.6% — above target for a third month. The Nikkei rose 1.2% anyway, and that is the interesting part: the yen carry trade is still on, and the risk is not this hike but the next one. For Indian equities the channel is FII flow, which has been positive — foreign investors bought on 17 December, though the provisional and final exchange prints differ (Rs 1,472.66 crore per PTI, Rs 1,271.63 crore per NDTV Profit). Monday 21 December is the next session, and with Christmas Day on Friday 25 December a market holiday, the week has four sessions and thin volumes; the index is 2.4% below its 52-week high and 1.9% above its November low, which is where a Santa rally would have to start."
    }
  ],

  reads: [
    {
      title: "Taking Stock: Nifty ends above 25,700, Sensex gains, led by PSU banks, pharma and IT stocks",
      source: "moneycontrol",
      url: "https://www.moneycontrol.com/news/business/stocks/taking-stock-nifty-ends-above-25-700-sensex-gains-led-by-psu-banks-pharma-and-it-stocks-14106978.html"
    },
    {
      title: "CAS chaos: Sensex briefly tumbles 780 points from closing levels, Nifty slips up to 25,500. What lies ahead?",
      source: "The Economic Times",
      url: "https://economictimes.indiatimes.com/markets/stocks/news/cas-chaos-sensex-briefly-tumbles-780-points-from-closing-levels-nifty-slips-up-to-25500-what-lies-ahead/articleshow/136848430.cms"
    },
    {
      title: "Explained: Why Premier, Waaree Energies shares are down over 11% on Friday",
      source: "CNBC-TV18",
      url: "https://www.cnbctv18.com/market/premier-energies-waaree-emmvee-share-price-fall-pm-surya-ghar-yojana-downgrades-target-cut-capacity-concerns-20056875.htm"
    },
    {
      title: "Markets end higher on buying in PSU banks, healthcare stocks, FII inflows",
      source: "The Hindu",
      url: "https://www.thehindu.com/business/markets/markets-end-higher-on-buying-in-psu-banks-healthcare-stocks-fii-inflows/article71830847.ece"
    },
    {
      title: "Stock Market Today Updates: Sensex, Nifty close marginally firmer; BSE ends over 9% firmer",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-18th-december-2026/article71829641.ece"
    }
  ],

  ratio: {
    name: "Interest Coverage Ratio",
    category: "Solvency",
    company: "Infosys Ltd",
    companyNote: "India's second-largest IT services exporter, and the unusual case of a large company with almost no debt to cover. The interest on its profit and loss statement is not bond interest — it is the finance charge on lease liabilities under Ind AS 116, the rent it no longer shows as rent. That makes it the cleanest company in the index for learning what an interest coverage ratio actually measures, and what it stops telling you when the debt disappears.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288, printed p. 317 is PDF p. 287 and printed p. 316 is PDF p. 286 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the eighth in the series on Infosys, and the first that asks not how much the company earns but how easily it could pay a fixed charge. The Consolidated Statement of Profit and Loss is on printed p. 318 (PDF p. 288), and every line item used below is on that one page.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/reports-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Interest coverage = earnings before interest and tax (EBIT) ÷ finance cost, expressed as a multiple. EBIT is built from the top of the statement here: revenue from operations minus total expenses, with finance cost added back, because the finance cost is the thing being covered and must not sit inside the numerator. The answer says how many times over the company could have paid its interest bill out of the profit it made before paying any of it — 90 times means a doubling of the interest rate, or a 1% fall in revenue with costs unchanged, would not touch it.",
    formulaNote: "Three conventions move this number, and on Infosys all three move it a lot. (1) EBIT or EBITDA. Adding back depreciation and amortisation of Rs 4,902 crore lifts the numerator from Rs 37,378 crore to Rs 42,280 crore and the multiple from 89.9 to 101.6, which is the version most screens print. (2) Other income. Infosys earned Rs 4,322 crore of interest and treasury income on its cash; putting that in the numerator takes the multiple to 100.2 and describes a company whose interest is covered by its bank balance as much as by its software. (3) The denominator. Ind AS puts only Rs 416 crore of finance cost on the face of the statement; the interest inside lease payments and the unwinding of provisions sit in other expenses, so a stricter definition of 'interest' raises the denominator and lowers the multiple. The headline below is EBIT without other income over the reported finance cost, and every variant is named.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the top of the statement",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Total expenses, FY26 — every operating cost plus finance cost",
        value: "Rs 1,41,688 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, total expenses line"
      },
      {
        label: "Finance cost, FY26 — the denominator of the whole exercise",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, finance cost line"
      },
      {
        label: "Finance cost, FY25 — the same line in the prior-year column",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the finance cost line"
      },
      {
        label: "Depreciation and amortisation, FY26 — what separates EBIT from EBITDA",
        value: "Rs 4,902 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, depreciation and amortization expenses"
      },
      {
        label: "Other income, net, FY26 — treasury income that a stricter numerator would include",
        value: "Rs 4,322 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, other income line"
      },
      {
        label: "Profit before exceptional items and tax, FY26 — the figure the numerator has to reconcile to",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss"
      },
      {
        label: "Exceptional item, impact of Labour Codes, FY26 — the one-off below the operating line",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item"
      },
      {
        label: "Profit before tax, FY26 — after the exceptional item",
        value: "Rs 39,995 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit before tax"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year top line",
        value: "Rs 1,62,990 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the first line"
      },
      {
        label: "Total expenses, FY25 — the prior-year cost base",
        value: "Rs 1,28,982 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of total expenses"
      },
      {
        label: "Profit before exceptional items and tax, FY25 — the prior-year reconciliation point",
        value: "Rs 37,608 crore",
        page: "p. 318 (PDF p. 288) — prior-year column, profit before exceptional items and tax"
      }
    ],
    working: "Step 1 — Build EBIT from the two printed lines: revenue 1,78,650 minus total expenses 1,41,688 = 36,962 of operating profit before the finance charge, and adding the finance cost of 416 back gives EBIT of 37,378. Nothing else is needed: no other income, no exceptional item, no tax. Step 2 — Divide by the finance cost: 37,378 ÷ 416 = 89.85, so 89.9 times. Step 3 — Reconcile the numerator to the printed profit, which is the check that matters: 37,378 + other income 4,322 − finance cost 416 = 41,284, exactly the profit before exceptional items and tax on the page. Nothing has been double-counted. Step 4 — Do the EBITDA variant, which is what most screens print: 37,378 + depreciation 4,902 = 42,280, and 42,280 ÷ 416 = 101.6 times. Step 5 — Do the version that includes other income: (37,378 + 4,322) ÷ 416 = 41,700 ÷ 416 = 100.2 times. Step 6 — Do the harshest version, which counts the exceptional item as a cost: (37,378 − 1,289) ÷ 416 = 36,089 ÷ 416 = 86.8 times. The Rs 1,289 crore Labour Codes charge costs 3.1 multiples of cover. Step 7 — Do FY25 on exactly the same lines: 1,62,990 − 1,28,982 = 34,008, plus finance cost 416 = EBIT of 34,424, and 34,424 ÷ 416 = 82.8 times. Step 8 — Read the change: cover improved from 82.8 to 89.9 because EBIT rose 8.6% while the finance cost did not move at all — Rs 416 crore in both years, to the rupee. That is the whole story of a debt-free balance sheet: the ratio moves only with profit. Step 9 — Translate it into money, which is the part a multiple hides: Rs 416 crore of finance cost against Rs 37,378 crore of operating profit means the company could service its entire interest bill 89 times over, and the bill is 0.23% of revenue. For a company with a Rs 35,000-crore cash pile, the interest earned on the cash is ten times the interest paid on the debt. Step 10 — Test what would break it: cover falls below 10 times only if EBIT fell 89%, which for Infosys has never happened; the ratio is not a risk measure for this company, and the honest conclusion is that the number is there to be understood, not to be worried about.",
    result: "89.9 times for FY26 against 82.8 times for FY25 — Infosys' operating profit covered its Rs 416 crore finance cost 89.9 times over, up from 82.8 times a year earlier, on an unchanged interest bill. On the EBITDA basis the multiple is 101.6 times, including other income 100.2 times, and after the Rs 1,289 crore Labour Codes charge 86.8 times.",
    meaning: "An interest coverage ratio is the crudest and most useful solvency test there is: it asks how many years of operating profit it would take to pay one year of interest, and anything above three is comfortable for a manufacturer and anything above ten is comfortable for anyone. Infosys is at 89.9, and the number says something different from what it says for a leveraged company — it says the company has essentially no debt to cover. The Rs 416 crore of finance cost is lease interest under Ind AS 116, not borrowing: Infosys moved its offices onto the balance sheet in FY20 and what used to be rent is now depreciation plus interest. So the ratio is measuring the safety of a lease book, and the useful comparison is not with a steel company at 2.5 times but with the previous editions of this page: the same company's operating margin was 20.9%, its revenue grew 9.6%, and its cover improved because profit grew while the charge stood still. Where the ratio does real work is in the tail: if a company's cover is 1.5 times, a 200-basis-point rise in rates takes it to 1.0 and the lender owns the equity. Infosys would need a 99% fall in operating profit to reach 1.0, which is another way of saying the risk in this stock is not solvency at all — it is the rupee, the US demand cycle and the price the market pays for 20% margins. That is the discipline the ratio teaches: know which risk you are actually holding.",
    crossCheck: "The inputs tie to the rupee and the conventions explain every difference. EBIT of Rs 37,378 crore plus other income of Rs 4,322 crore minus finance cost of Rs 416 crore equals the printed Rs 41,284 crore of profit before exceptional items and tax, and deducting the Rs 1,289 crore exceptional item gives the printed Rs 39,995 crore of profit before tax — so the numerator and denominator come from the same page and reconcile to it. Screener.in's consolidated profit and loss prints FY26 sales of Rs 1,78,650 crore, expenses of Rs 1,36,370 crore, operating profit of Rs 42,280 crore and interest of Rs 416 crore, which is the EBITDA basis: 42,280 ÷ 416 = 101.6 times, and its expenses exclude both depreciation of Rs 4,902 crore and finance cost of Rs 416 crore (1,41,688 − 4,902 − 416 = 1,36,370 exactly). For FY25 Screener prints operating profit of Rs 39,236 crore and interest of Rs 416 crore, giving 94.3 times on the EBITDA basis against this page's 82.8 on EBIT. One genuine convention gap is worth naming: Screener shows FY26 other income as Rs 3,033 crore against the report's Rs 4,322 crore, and the difference is exactly the Rs 1,289 crore Labour Codes charge, which Screener folds into the other-income line rather than showing as an exceptional item. Trendlyne was not reachable for this edition, so its figure is not quoted here rather than estimated. The range across sources is therefore 82.8 to 101.6 times, and every point of it is a definition — EBIT or EBITDA, other income in or out, exceptional item in or out — not an error.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore (prior year Rs 1,62,990 crore), total expenses of Rs 1,41,688 crore (Rs 1,28,982 crore), finance cost of Rs 416 crore (Rs 416 crore), depreciation and amortization of Rs 4,902 crore, other income, net of Rs 4,322 crore, profit before exceptional items and tax of Rs 41,284 crore (Rs 37,608 crore), the exceptional item for the impact of the Labour Codes of Rs 1,289 crore, and profit before tax of Rs 39,995 crore. Screener.in's consolidated profit and loss for Infosys supplied the EBITDA-basis comparison — operating profit of Rs 42,280 crore and interest of Rs 416 crore for FY26, and operating profit of Rs 39,236 crore for FY25 — and the other-income figure of Rs 3,033 crore that reconciles to the report only after the exceptional item."
  }

};
