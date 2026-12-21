const dailyWrapData = {
  site: {
    name: "The Daily Wrap",
    edition: "Market Close — India",
    tagline: "The day on Dalal Street, in one scroll"
  },
  updatedLabel: "Updated: Monday, 21 December 2026, 5:30 PM IST — Market Close",
  asOfLabel: "Closing levels are as of the 21 December 2026 close (3:30 PM IST), the first session of the week. Every week change on this page is measured from the Friday 18 December 2026 close, the last close of the previous week, so on this the first session of the new week the week change and the day change are the same number, and the five spark values are the closes of 15, 16, 17, 18 and 21 December 2026. Stock moves in the movers block are the same one-session, close-to-close move, adjusted for splits and bonuses and excluding dividends",
  returnsBasis: "1Y returns are absolute; 3Y and 5Y are annualised (CAGR), point-to-point from the closes nearest 6 November 2025, 6 November 2023 and 5 November 2021, measured to the 6 November 2026 close and carried forward unchanged from the last Saturday edition — they are not recomputed for a single session's close. USD/INR returns are the dollar's return against the rupee — a positive number means the rupee weakened.",

  indices: [
    {
      name: "Nifty 50",
      close: 25562.55,
      dayChange: -166.0,
      dayChangePct: -0.65,
      weekChangePct: -0.65, // measured from the 18 December close of 25,728.55 — one session, Monday
      spark: [25900.6, 25666.7, 25660.25, 25728.55, 25562.55], // the five most recent closes: 15, 16, 17, 18 and 21 Dec
      returns:     { oneY: -1.88, threeY: 8.84, fiveY: 6.92 }, // 1Y absolute; 3Y and 5Y annualised, measured to the 6 Nov 2026 close
      note: "25,562.55, down 166.00 points or 0.65% from Friday's 25,728.55 — and the shape of the session is the story. The index opened at 25,730.15, made a high of 25,761.15 in the first half hour, and then slid to 25,532.85 before closing 30 points off the low. That is a 228-point band with the close in the bottom fifth of it, which is what a day of one-way selling into the close looks like. The fall was concentrated rather than broad: 15 of the 16 major sector indices ended lower, PSU banks fell 4.30% and pharma 1.47%, while defence rose 1.40% and IT 0.15%. Two heavyweights carried the Sensex — Titan up 1.70% and Infosys 1.47% — and that is why the 30-stock benchmark lost only 0.45% against the Nifty's 0.65%. Breadth on the NSE was 1,467 advances to 2,781 declines, and the broader market did worse still: the Nifty 500 fell 0.85% and the median Nifty 500 stock lost 0.99%. India VIX rose to 13.62, up about 1.7% from 13.39 — small, and the one number that says this was rotation and profit-taking rather than a risk event. (NSE's end-of-day index file for the level, the 25,728.55 previous close and the high and low; moneycontrol, India Today, Business Standard and The Hindu BusinessLine all print 25,562.55 and -0.65%; VIX level from downstox and jivanimarkets, against a higher 13.68 print in India Today — the 13.62 figure is the one consistent with a 13.39 previous close.)"
    },
    {
      name: "Nifty Next 50",
      close: 72284.4,
      dayChange: -761.05,
      dayChangePct: -1.04,
      weekChangePct: -1.04, // measured from the 18 December close of 73,045.45 — one session
      spark: [73355.0, 72738.85, 72793.85, 73045.45, 72284.4], // the five most recent closes: 15, 16, 17, 18 and 21 Dec
      returns:     { oneY: 3.4, threeY: 16.58, fiveY: 10.7 },
      note: "72,284.40, down 761.05 points or 1.04% from 73,045.45 — nearly twice the benchmark's fall, and the worst of the five cards after the mid-caps. It opened at 73,196.55, which was also close to its high of 73,277.10, and closed 173 points off its low of 72,111.40. The reason is composition: the next fifty is where the market keeps its PSU banks and its pharma names, and those were the two worst sectors of the day. It is now 3.6% below its 52-week high of 75,000.40 and 20.7% above its 52-week low. (NSE's end-of-day index file for the level, the 73,045.45 previous close, the open, the high and the low; researchandinvest and companystockprice print the same -761.05 and -1.04%.)"
    },
    {
      name: "Nifty Midcap 150",
      close: 22563.3,
      dayChange: -295.95,
      dayChangePct: -1.29,
      weekChangePct: -1.29, // measured from the 18 December close of 22,859.25 — one session
      spark: [22826.25, 22660.15, 22724.0, 22859.25, 22563.3], // the five most recent closes: 15, 16, 17, 18 and 21 Dec
      returns:     { oneY: 1.59, threeY: 14.2, fiveY: 13.62 },
      note: "22,563.30, down 295.95 points or 1.29% from 22,859.25 — the worst of the five cards, and the end of a three-week run of gains that had survived weeks when the benchmark fell. Friday's 0.60% gain was handed back twice over on Monday. The fall was broad inside the index rather than driven by one name: Bank of Maharashtra fell 6.55%, Bank of India 6.51%, Indian Bank 5.76% and Union Bank 5.52%, which is the PSU-bank trade landing directly on the mid-cap index. It closed 37 points off its low of 22,526.90. It is 4.6% below its 52-week high of 23,647.50. (NSE's end-of-day index file and researchandinvest for the level and -1.29%; NSE's index-performances page printed 28.38 as the index P/E earlier in the session; individual stock moves from flashfinance's Nifty 500 table.)"
    },
    {
      name: "Nifty Smallcap 250",
      close: 18001.8,
      dayChange: -162.35,
      dayChangePct: -0.89,
      weekChangePct: -0.89, // measured from the 18 December close of 18,164.15 — one session
      spark: [18037.55, 17937.05, 18045.75, 18164.15, 18001.8], // the five most recent closes: 15, 16, 17, 18 and 21 Dec
      returns:     { oneY: 1.9, threeY: 11.97, fiveY: 12.42 },
      note: "18,001.80, down 162.35 points or 0.89% from 18,164.15 — worse than the benchmark but better than the mid-caps, which reverses the size ladder of the past three weeks. The index opened at 18,160.55, made a high of 18,164.35 almost immediately, and spent the rest of the session between 17,972.60 and the open. It gave up the 18,100 level it had reclaimed on Friday and is 3.0% below its 52-week high of 18,551.00. Inside the Nifty 500, 374 of 497 stocks fell against 122 that rose, with a median fall of 0.99% — so the index's 0.89% understates the average stock. (NSE's end-of-day index file and researchandinvest for the level, the open, the high, the low and -0.89%; flashfinance's Nifty 500 table for the 122-374 breadth and the -0.99% median.)"
    },
    {
      name: "BSE SME Index",
      close: 114336.59,
      dayChange: -538.52,
      dayChangePct: -0.47,
      weekChangePct: -0.47, // measured from the 18 December close of 1,14,875.11 — one session
      spark: [112911.68, 113013.95, 113366.51, 114875.11, 114336.59], // the five most recent closes: 15, 16, 17, 18 and 21 Dec
      returns:     { oneY: 9.81, threeY: 40.48, fiveY: 70.41 },
      note: "1,14,336.59, down 538.52 points or 0.47% from 1,14,875.11 — the best of the five cards, and the only one that fell less than half a percent. That is the day's least obvious result: in a session when the mid-caps fell 1.29% and 374 of 497 Nifty 500 stocks lost ground, the smallest listed companies held up better than everything above them. It opened at 1,15,246.15, made a high of 1,15,457.54, sank to 1,14,078.38 and closed 258 points off the low. Breadth inside it was negative at 83 advances to 101 declines, so the index's relative strength came from the larger SME names rather than from the group as a whole. It is 7.3% below its 52-week high of 1,23,353.65 and 54.8% above its 52-week low of 73,866.86. (The Economic Times, 5paisa and Goodreturns all print the 1,14,336.59 close, the -538.52 change and -0.47%, with the same previous close of 1,14,875.11; livemint and upstox carry mid-session prints of 1,14,428.84 and 1,14,491.48 and are not used; the 83-101 breadth is from the ET index page.)"
    }
  ],

  dailyWrap: {
    label: "The Day That Was",
    kicker: "Daily Wrap",
    headline: "The Nifty fell 166 points to 25,562.55 and the Sensex 377 to 83,277.82 as PSU banks crashed 4.30% and pharma slid 1.47% — defence rose 1.40% and IT 0.15%, and 374 of the Nifty 500's 497 stocks ended lower",
    summary: "A one-way session that opened weak and closed near its low. The Nifty lost 166.00 points or 0.65% to 25,562.55 and the Sensex 376.58 points or 0.45% to 83,277.82, and the gap between the two is the day in one line: the Sensex's three biggest gainers — Titan up 1.70%, Bharat Electronics 1.66% and Infosys 1.47% — are not PSU banks, and the Nifty carries more of the sector that collapsed. Public sector banks were the epicentre, down 4.30% as an index with SBI off 2.34%, Bank of Maharashtra 6.55%, Bank of India 6.51%, Indian Bank 5.76%, Union Bank 5.52% and Punjab National Bank 5.38% — a broad de-rating rather than a single company's problem, and the market's stated reasons are a mix of cybersecurity concerns, rural asset-quality worries and potential pension liabilities. Pharma fell 1.47% and healthcare 1.37% for a company-specific reason: the US FDA issued a complete response letter for Dr Reddy's biologics licence application for an Abatacept biosimilar, and Dr Reddy's fell 4.24% while Cipla gave back 4.02% of the 6.25% it had added the week before. Cement lost 2.29% and metal 1.61%, and Adani Enterprises fell 5.03% to Rs 2,265.80 on reports of a large block deal, the biggest fall in the Nifty 50. The two sectors that rose tell the other half: defence added 1.40% with HAL up 3.61%, Mazagon Dock 2.92%, Bharat Dynamics 2.26% and Data Patterns 1.88%, and IT edged up 0.15% as Infosys, Wipro (+1.50%) and Oracle Financial Services (+1.57%) rebounded from the previous week's 4.38% sector slide. The macro backdrop did the rest: crude rose after fresh attacks in the Middle East, and Geojit's Vinod Nair put the fall down to rising crude, elevated bond yields and profit booking despite supportive global cues. The broader market was weaker than the benchmark throughout — the Nifty 500 fell 0.85% to 23,916.50, the Midcap 150 1.29% and the Smallcap 250 0.89%, while the BSE SME index lost only 0.47% — and breadth was decisively negative at 1,467 advances against 2,781 declines on the NSE, with 374 of the 497 Nifty 500 stocks down and the median stock losing 0.99%. India VIX rose about 1.7% to 13.62, which is a small move for a day this red: the options market is not pricing a risk event, it is pricing a four-session week that ends with a holiday on Friday.",
    stats: ["Nifty -0.65%", "Sensex -0.45%"],
    statsLabel: "Day"
  },

  weeklyWrap: null,

  dayByDay: [
    {
      date: "2026-12-15",
      label: "Tue 15 Dec",
      niftyClose: 25900.6,
      niftyChangePct: -0.12,
      sensexChangePct: -0.17,
      note: "A rally that lasted twenty minutes. The Nifty opened above the 26,000 mark at 26,017.20, printed its high of 26,050.20 at 09:21 — the high of the whole week — and then gave the whole of it back, closing at 25,900.60, down 30.90 points or 0.12%; the Sensex fell 142.64 points or 0.17% to 84,489.31. The reason was outside India: November US producer prices came in above forecast, the market moved to price a Fed hike rather than a cut for January, and the two Indian sectors most tied to US demand — IT and pharma — were sold. Nifty IT fell 2.4%, its second bad session in two days, and the rupee slipped past 92 to the dollar. The consolation was again breadth: 1,712 advances against 1,290 declines, with the mid-cap and small-cap indices closing higher while the benchmark fell. (NSE's end-of-day file, moneycontrol, Capital Market and Zee Business for the levels; ET Markets for the US producer-price print and its effect.)"
    },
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
    }
  ],

  sectors: [
    {
      name: "Nifty India Defence",
      changePct: 1.4,
      note: "9,946, up 1.40% — the only major sector index to gain more than a quarter of a percent, on a day when 15 of the 16 sectors NSE tracks ended lower. The move was broad inside the group rather than one large name: Hindustan Aeronautics rose 3.61% to Rs 5,762.50, Mazagon Dock 2.92%, Bharat Dynamics 2.26%, Garden Reach 1.93%, Data Patterns 1.88% and Zen Technologies 3.14%, with Bharat Electronics up 1.66% as one of the Nifty 50's top three gainers. Defence has become the market's default place to hide on days when banks and pharma are being sold, which is why it rose while everything else fell, and it is worth saying plainly that a 1.40% gain on a day the benchmark lost 0.65% is a rotation, not a new trend. (The Economic Times' all-indices page and flashfinance's sector table for the +1.40% and the 9,946 level; moneycontrol and HDFC Sky both name it as the day's best sector; individual stock moves from flashfinance's Nifty 500 table.)"
    },
    {
      name: "Nifty IT",
      changePct: 0.15,
      note: "32,741.80, up 49.10 points or 0.15% — a marginal gain, and the more interesting number is what it follows: a 4.38% fall last week that made IT the worst sector of that week. The rebound was led by the names that had fallen hardest. Infosys rose 1.47% to Rs 1,115.00 after losing 8.73% the week before, Wipro added 1.50%, Oracle Financial Services 1.57% and Black Box 1.63%, while TCS slipped. Two things supported it: a better tone in global technology stocks, and the simple arithmetic of a sector that had already de-rated on US rate expectations. It is a bounce inside a downtrend, not a turn — the index is still 14.19% below where it stood a year ago, the worst one-year return of any large sector. (The Economic Times' all-indices page and moneycontrol's biggest-gainer table for the 32,741.80 level, +49.10 and +0.15%; downstox and liquide print the same 0.15%; flashfinance's sector table for the -14.19% one-year return.)"
    },
    {
      name: "Nifty Realty",
      changePct: -0.07,
      note: "929.05, down 0.07% — effectively flat, and the second best of the sectors that fell, which on a day like this is a result. It fell 1.83% on Friday, the worst single-sector move of that session, so Monday's flat close stopped the slide rather than reversing it. Inside it the picture was split: Lodha rose 1.63% and Phoenix Mills 1.62% while the rest of the group drifted, which is why the index sits almost exactly where it started. Its one-month return is +1.20% and its one-year +6.47%, so this is a sector going sideways rather than one in trouble. (The Economic Times' all-indices page for the 929.05 level and -0.07%; flashfinance's sector table for the 9-up-10-down breadth, the +1.20% one-month and the +6.47% one-year return; individual stock moves from flashfinance's Nifty 500 table.)"
    },
    {
      name: "Nifty Auto",
      changePct: -0.54,
      note: "28,242.40, down 0.54% — a modest fall that hides a split inside the sector. The day's biggest gainer in the entire Nifty 500 was an auto-parts maker: Belrise Industries rose 13.54% to Rs 275.04 on Rs 4,323 crore of traded value, the heaviest turnover of any stock in the index. Behind it Force Motors added 2.63%, Cummins India 1.87% and Kirloskar Oil Engines 1.59%, while the vehicle makers that carry the index's weight drifted lower. The reason given for the softness in the large names is input-cost worry as crude rose, which is the same pressure that hit FMCG. (downstox's sector snapshot for the 28,242.40 level and -0.54%; flashfinance's Nifty 500 table for Belrise's +13.54% and the other stock moves; India Today for the input-cost explanation from Geojit's Vinod Nair.)"
    },
    {
      name: "Nifty Energy",
      changePct: -0.7,
      note: "36,309.10, down 0.70% — and this is the sector that should have risen, because crude went up on the day and energy is where the producers sit. It fell instead, which is the same puzzle as last week: the index is weighted towards the refiners and marketers who pay for the barrel, not towards the upstream companies that sell it. Chennai Petroleum was one of the few exceptions, up 4.18%, and Vedanta Oil and Gas fell 7.68% — the third biggest fall in the Nifty 500 — after a run that had taken it sharply higher since its listing. (downstox's sector snapshot for the 36,309.10 level and -0.70%; flashfinance's Nifty 500 gainers and losers tables for Chennai Petroleum's +4.18% and Vedanta Oil and Gas's -7.68%.)"
    },
    {
      name: "Nifty Private Bank",
      changePct: -0.75,
      note: "Down 0.75%, less than a third of the PSU bank index's 4.30% fall, and that gap is the whole point of the day. The selling was not about banking — it was about state ownership. City Union Bank, which is private, fell 7.66% to Rs 193.00, so the private names were not immune, but the four biggest bank falls in the Nifty 500 after it were all public sector: Bank of Maharashtra -6.55%, Bank of India -6.51%, Indian Bank -5.76% and Union Bank -5.52%. (moneycontrol and India Today for the -0.75% on the private bank index; flashfinance's Nifty 500 losers table for the individual stock moves; the CUB percentage is one of the two figures in this block where sources differ — flashfinance prints -7.66% at Rs 193.00 and strota -8.09% at Rs 192.10, both against a previous close near Rs 209, and this page uses the former.)"
    },
    {
      name: "Nifty Financial Services",
      changePct: -0.93,
      note: "28,439.70, down 0.93% — the widest financial index and therefore the most diluted version of the day's bank story, sitting between the private banks' 0.75% fall and the PSU banks' 4.30% crash. The non-bank lenders inside it were hit harder than the banks: IIFL Finance fell 11.34% to Rs 463.80 and Capri Global Capital 9.33% to Rs 233.69, the two biggest falls in the entire Nifty 500, on traded value of Rs 1,191 crore and Rs 430 crore respectively. That is where the day's real damage was, and it did not need a macro reason — a 497-stock universe falling 0.85% with a median stock down 0.99% takes its weakest balance sheets down first. (downstox for the 28,439.70 level and -0.93%; flashfinance's Nifty 500 losers table and strota's table, which agree exactly on IIFL -11.34%, Capri Global -9.33% and the Rs 463.80 and Rs 233.69 closes.)"
    },
    {
      name: "Nifty FMCG",
      changePct: -1.11,
      note: "48,556.65, down 1.11% — and a defensive sector falling more than the benchmark is a useful signal. In the previous week FMCG held its ground at -0.09% while the market fell 0.75%, which is what a staple index is for. On Monday it gave that back as crude rose and input-cost worry spread to packaging and palm oil. The one large gain was Zydus Wellness, up 6.05% to Rs 460.00, and Avanti Feeds added 2.69%. Its one-year return is still -10.36%, the worst of the large sectors, so this is a sector that has been cheap for a year and has not yet been rewarded for it. (downstox for the 48,556.65 level and -1.11%; flashfinance's Nifty 500 table for Zydus Wellness and Avanti Feeds; flashfinance's sector table for the -10.36% one-year return; India Today for Geojit's input-cost comment.)"
    },
    {
      name: "Nifty Consumer Durables",
      changePct: -1.2,
      note: "Down 1.20%, with the damage concentrated in the two newest and most expensive listings in the group. LG Electronics India fell 6.48% to Rs 1,670.00 and Kalyan Jewellers 5.71% to Rs 684.35, both on heavy turnover — Rs 539 crore and Rs 989 crore — while Titan, the sector's largest company, rose 1.70% to Rs 4,742.00 and was the Nifty 50's top gainer. That split is the day's cleanest illustration of a rotation inside a sector: money leaving the recent listings and going into the established large cap. (moneycontrol's sector table for the -1.20%; India Today for the -1.20% and Titan's +1.70%; flashfinance's Nifty 500 losers table for LG Electronics India, Kalyan Jewellers and the traded values.)"
    },
    {
      name: "Nifty Healthcare",
      changePct: -1.37,
      note: "Down 1.37%, a shade better than pharma and for the same reason — a single regulatory decision landing on one company. Narayana Hrudayalaya fell 6.52% to Rs 1,977.90, and Poly Medicure, the previous week's second biggest gainer at +18.42%, rose another 2.82% to Rs 1,886.00 — so the selling was in the hospitals rather than across the group. (moneycontrol and India Today for the -1.37%; flashfinance's Nifty 500 tables for Narayana Hrudayalaya and Poly Medicure; one figure in this block is contested — dsij.in reports Narayana Hrudayalaya down 10.48% to Rs 1,894.10, against -6.52% at Rs 1,977.90 in both flashfinance and strota, and this page uses the figure printed by two sources.)"
    },
    {
      name: "Nifty Pharma",
      changePct: -1.47,
      note: "31,227.50, down 1.47% — and this one has a dated, named cause. The US Food and Drug Administration issued a complete response letter for Dr Reddy's Laboratories' biologics licence application for an Abatacept biosimilar, which is a rejection at the last stage of a filing the market had been pricing as a growth driver. Dr Reddy's fell 4.24%, the Nifty 50's second biggest fall, and Cipla gave back 4.02% of the 6.25% it had added the previous week. Breadth inside the sector was 21 up to 98 down, which is a broad retreat rather than two stocks: the sector had risen 4.86% the week before and 12.39% in a month, so a 1.47% pullback is a small dent in a large gain. (moneycontrol, downstox and The Economic Times for the 31,227.50 level and -1.47%; HDFC Sky's sectoral snapshot for the complete response letter and its effect on Dr Reddy's; flashfinance's sector table for the 21-98 breadth and the +12.39% one-month return; upstox for the -4.24% and -4.02%.)"
    },
    {
      name: "Nifty Bank",
      changePct: -1.57,
      note: "62,906.95, down 1,002.65 points or 1.57% — a four-figure point fall, and it sits between the private banks' 0.75% and the PSU banks' 4.30% because the index holds both. The composition of the fall matters more than its size: it was not a rate story, since bond yields moved only modestly, and it was not an earnings story, since nothing was reported. It was a de-rating of state-owned lenders on a mix of cybersecurity concerns, rural asset-quality worry and potential pension liabilities, with SBI — the index's largest constituent — down 2.34%. (moneycontrol's index table for the 62,906.95 close, the -1,002.65 change and -1.57%; downstox and India Today for the same percentages; India Today and Geojit's Vinod Nair for the stated reasons; the SBI figure is from India Today.)"
    },
    {
      name: "Nifty Metal",
      changePct: -1.61,
      note: "11,450.30, down 1.61% — the third worst sector, and a reversal of last week, when metal was the best of the sectors that fell at -0.03%. Two things worked against it: a firmer dollar and the general risk-off tone that took 374 of the 497 Nifty 500 stocks lower. The split inside was wide — Graphite India fell 5.43%, while Usha Martin rose 2.62% and Welspun Corp 1.57% — and Tata Steel was among the Sensex losers. (moneycontrol's sector table and The Economic Times' all-indices page for the 11,450.30 level and -1.61%; liquide's post-market summary also prints -1.61%; flashfinance's Nifty 500 table for the individual stock moves; India Today for Tata Steel among the Sensex losers.)"
    },
    {
      name: "Nifty Cement",
      changePct: -2.29,
      note: "Down 2.29% — the second worst sector, and the continuation of last week's 3.07% fall rather than a new move. The reason is unchanged: a sector that is a pure play on construction volumes and freight costs, in a week when crude rose and the rate-cut case stayed closed. UltraTech Cement was among the Nifty 50's biggest losers, with sources printing anywhere from -2.23% to -2.71%, and this page does not publish either figure because they do not reconcile. (India Today and moneycontrol for the -2.29% on the cement index and UltraTech among the top losers; liquide's post-market summary for -2.29% as one of the worst three; the UltraTech percentage is the one figure in this block this page could not pin to two agreeing sources and is therefore left out.)"
    },
    {
      name: "Nifty PSU Bank",
      changePct: -4.3,
      note: "9,163.15, down 411.95 points or 4.30% — the worst sector by a distance, nearly twice the fall of the next worst, and the single reason the benchmark ended where it did. The fall was broad and not name-specific: Bank of Maharashtra -6.55%, Bank of India -6.51%, Indian Bank -5.76%, Union Bank -5.52%, Punjab National Bank -5.38% and SBI -2.34%. Three separate worries were cited together — cybersecurity concerns, rural asset-quality risk and potential pension liabilities — and the last of those is the one with a date on it, following last week's Supreme Court order on pension arrears. The brutal part is the reversal: this index rose 3.13% on Friday on reports of a higher FDI ceiling for state-owned lenders, and handed all of that back and three times more in one session. (moneycontrol's biggest-loser table and The Economic Times for the 9,163.15 level, the -411.95 change and -4.30%; downstox and India Today print the same 4.30% fall; India Today and Geojit's Vinod Nair for the three stated reasons; flashfinance's Nifty 500 losers table for the individual bank moves.)"
    }
  ],

  movers: {
    universe: "Nifty 500",
    scope: "day",
    gainers: [
      {
        name: "Belrise Industries",
        changePct: 13.54,
        cap: "Smallcap",
        note: "Rs 275.04, up 13.54% — the biggest gain in the Nifty 500 by more than four percentage points, on Rs 4,323 crore of traded value, the heaviest turnover of any stock in the index. It is an auto-parts maker, and it rose on a day when the auto index fell 0.54%, which is the useful thing about it: this was stock-specific, not sectoral. It carries a market capitalisation of about Rs 21,221 crore and no company announcement could be verified for the session, so the honest reading is that a large buyer arrived in a stock with a limited free float rather than that anything changed in the business. A 13.54% move on heavy volume is information about flows first and fundamentals second."
      },
      {
        name: "Engineers India",
        changePct: 9.26,
        cap: "Smallcap",
        note: "Rs 331.50, up 9.26% on Rs 322 crore of traded value, with a market capitalisation of about Rs 14,610 crore. This is the engineering consultancy arm of the oil and gas public sector, and it rose on a day when crude went up and the energy index fell 0.70% — the same split as Belrise, where the small consultancy is bought while the large refiners are sold. No company-specific trigger could be verified for the session. It is one of the more liquid names in the SME-adjacent part of the Nifty 500 and a 9% move in it is unusual enough to be worth flagging even without an explanation."
      },
      {
        name: "Affle 3i",
        changePct: 9.09,
        cap: "Smallcap",
        note: "Rs 1,576.20, up 9.09% on Rs 544 crore of traded value, with a market capitalisation of about Rs 20,022 crore. An advertising-technology company, and it rose on a day when the IT index managed only +0.15% — so this is a platform business being bought while IT services were merely steady. No company announcement could be verified for the day. It sits in the consumer-internet rather than the IT-services bucket, and the two have diverged all year: the services exporters have been sold on US rate and AI worries while the domestic ad-tech platforms have been bought on volume growth."
      },
      {
        name: "Zydus Wellness",
        changePct: 6.05,
        cap: "Smallcap",
        note: "Rs 460.00, up 6.05%, with a market capitalisation of about Rs 14,508 crore. It rose on a day when the FMCG index fell 1.11%, which makes it the clearest defensive rotation inside a defensive sector: money that wanted staples exposure took it in a mid-sized branded-foods company rather than in the large caps that carry the index. Traded value was only Rs 21 crore, so this is a thin tape — a 6% move on Rs 21 crore is a handful of orders, not a consensus, and it should be read that way."
      },
      {
        name: "Can Fin Homes",
        changePct: 5.62,
        cap: "Smallcap",
        note: "Rs 782.00, up 5.62%, with a market capitalisation of about Rs 9,790 crore. A housing-finance company, and it rose on the day the financial services index fell 0.93% and IIFL Finance and Capri Global Capital fell 11.34% and 9.33% — which is the whole story of the day in one stock. The market distinguished sharply between lenders it trusts and lenders it does not, and a mortgage book with a low-ticket, salaried customer base was bought while unsecured and microfinance-heavy books were sold. Traded value was Rs 32 crore."
      }
    ],
    losers: [
      {
        name: "IIFL Finance",
        changePct: -11.34,
        cap: "Smallcap",
        note: "Rs 463.80, down 11.34% — the biggest fall in the Nifty 500, on Rs 1,191 crore of traded value, the heaviest turnover of any loser. It is a non-bank lender, and the fall came without a company announcement that this page can verify. What the tape shows is a stock that was already the weakest part of the financial complex being sold hardest on a day when the sector fell 0.93%: a 497-stock market with a median fall of 0.99% takes its highest-leverage balance sheets down first, and an 11% single-session fall on Rs 1,191 crore is a re-rating, not a wobble."
      },
      {
        name: "Capri Global Capital",
        changePct: -9.33,
        cap: "Smallcap",
        note: "Rs 233.69, down 9.33% on Rs 430 crore of traded value, with a market capitalisation of about Rs 22,951 crore. The second biggest fall, and the second non-bank lender in the bottom two — which is the pattern of the day rather than a coincidence. Both IIFL and Capri Global sit in the same part of the market: lending to customers the banks do not serve, funded by wholesale borrowing, in a week when bond yields were described as elevated. That combination is exactly what gets sold when the cost of money is the worry."
      },
      {
        name: "Vedanta Oil and Gas",
        changePct: -7.68,
        cap: "Smallcap",
        note: "Rs 24.63, down 7.68% on Rs 112 crore of traded value, with a market capitalisation of about Rs 11,990 crore. The third biggest fall, and the odd one out in the list: it is an upstream oil and gas producer, and crude rose on the day, so the direction should have been the other way. The answer is almost certainly that it is a recent listing with a small float and a large run behind it, and that profit-taking in a stock like that does not need a reason. A 7.68% fall in a Rs 24 stock is 205 paise."
      },
      {
        name: "City Union Bank",
        changePct: -7.66,
        cap: "Smallcap",
        note: "Rs 193.00, down 7.66% on Rs 499 crore of traded value, with a market capitalisation of about Rs 22,772 crore. The only private bank in the bottom five, and it fell almost as hard as the worst PSU banks — which is the one piece of evidence that the day's bank selling was not purely about state ownership. It is a small-ticket, southern-India lender with a heavy small-business book, so the same rural and small-borrower asset-quality worry that was cited for the PSU banks applies to it directly. Sources differ on the exact close: flashfinance prints Rs 193.00 and -7.66%, strota Rs 192.10 and -8.09%, and this page uses the former."
      },
      {
        name: "Bank of Maharashtra",
        changePct: -6.55,
        cap: "Midcap",
        note: "Rs 87.84, down 6.55% on Rs 535 crore of traded value, with a market capitalisation of about Rs 57,364 crore. A second consecutive week of heavy falls for this stock — it lost 12.28% the week before on worries about stress in its microfinance book — and Monday's move is the same worry plus the pension-liability question that hit the whole PSU bank complex. It is the largest of the five losers by market capitalisation, which is why it belongs here even though its percentage fall is the smallest: the rupee damage in a Rs 57,000 crore bank falling 6.55% is larger than in any other name in this block."
      }
    ],
    source: "Nifty 500 constituents as NSE lists them — the full 497-stock universe, Nifty 50 plus Nifty Next 50 plus Nifty Midcap 150 plus Nifty Smallcap 250, so a name that sits outside those sub-indices is still ranked — ordered by the one-session change from the 18 December 2026 close to the 21 December 2026 close, adjusted for splits and bonuses and excluding dividends. Levels, percentage changes, traded values and market capitalisations are from flashfinance's Nifty 500 gainers and losers tables, built from NSE's daily bhavcopy and corporate-action file, and strota's top gainers and losers table at the 21 December close, which agree to the paisa on all five gainers and on IIFL, Capri Global, Vedanta Oil and Gas and Bank of Maharashtra. Two figures in this block are contested and are named where they occur: City Union Bank, where flashfinance prints -7.66% at Rs 193.00 and strota -8.09% at Rs 192.10, and Narayana Hrudayalaya, which dsij.in reports down 10.48% to Rs 1,894.10 against -6.52% at Rs 1,977.90 in both flashfinance and strota — this page uses the figure printed by two sources and Narayana Hrudayalaya therefore does not appear in the bottom five. Market-cap bands follow NSE's size classification, so Belrise Industries, Engineers India, Affle 3i, Zydus Wellness, Can Fin Homes, IIFL, Capri Global, Vedanta Oil and Gas and City Union Bank are small-caps and Bank of Maharashtra is a mid-cap. Two gainers — Zydus Wellness on Rs 21 crore and Can Fin Homes on Rs 32 crore — traded thin enough that their percentages should be read as a handful of orders rather than a consensus."
  },

  watch: [
    {
      title: "Friday 25 December is a market holiday, so this is a four-session week and Tuesday's weekly Nifty options expiry is the only scheduled event in it",
      detail: "NSE, BSE and MCX are all closed on Friday 25 December for Christmas, and the weekend follows, which makes Monday 28 December the next session after Thursday 24 December. That matters for how the next three days should be read: liquidity thins out, moves get larger on smaller volume, and fund flows are window-dressed into year-end. The one dated item on the calendar is Tuesday 22 December, when the weekly Nifty options contract expires, and Thursday 24 December for the weekly Sensex contract. There is no RBI policy, no CPI print, no US Fed meeting and no US CPI in the week — the exchange calendar has none of the four macro dates on it. A quiet week after a 0.65% fall is more likely to produce drift than direction, and a 4.30% one-day fall in PSU banks is the kind of move that usually gets a technical bounce before it gets an explanation."
    },
    {
      title: "PSU banks fell 4.30% in one session on three separate worries, and none of them has produced a number yet",
      detail: "The stated reasons — cybersecurity concerns, rural asset-quality risk and potential pension liabilities — are all real and all unquantified, which is why the sector fell as a group rather than name by name: SBI -2.34%, Bank of Maharashtra -6.55%, Bank of India -6.51%, Indian Bank -5.76%, Union Bank -5.52%, PNB -5.38%. The pension item follows last week's Supreme Court order on arrears and is the one with a legal timetable attached. What to watch is disclosure, not price: any exchange filing that puts a rupee figure on the pension liability or the rural slippage turns a 4.30% guess into a calculation. Until then the index has given back the 3.13% it gained on Friday and more, and it sits 4.30% below where it started the week with nothing resolved."
    },
    {
      title: "Dr Reddy's complete response letter is the first hard USFDA setback in months, and it lands on a sector that had just risen 4.86% in a week",
      detail: "The US FDA issued a complete response letter for Dr Reddy's Laboratories' biologics licence application for an Abatacept biosimilar — a rejection at the final stage of a filing that had been treated as a pipeline driver — and the stock fell 4.24%, with Cipla down 4.02% in sympathy. The context is what makes it worth watching: pharma rose 4.86% last week and 12.39% in a month, and its median P/E of 35.6 is the highest of any large sector. A sector priced for a pipeline cannot absorb many complete response letters. Watch whether other companies with pending biosimilar filings disclose their own status, and whether the index holds the 31,000 level it closed just above."
    },
    {
      title: "Crude rose again on fresh Middle East attacks, and the rupee, the bond yield and the February RBI meeting all read the same number",
      detail: "Crude was the backdrop Geojit's Vinod Nair put first in his explanation for Monday's fall, alongside elevated bond yields and profit booking. The transmission is arithmetic: every $1 on Brent is roughly $15 billion a year of additional import bill, which widens the current account, weakens the rupee and feeds imported inflation back into a CPI print that has already been above the RBI's 6% band for two months. India VIX at 13.62 — up only about 1.7% on a day the Nifty fell 0.65% — says the options market is not yet pricing this as a risk event. That is the gap to watch: if VIX breaks above 15 while crude holds, the market has changed its mind about the macro, and the four-session week gives it room to do that on thin volume."
    },
    {
      title: "Adani Enterprises fell 5.03% on block-deal reports, the biggest fall in the Nifty 50, and the quantum is the thing to establish",
      detail: "The stock closed at Rs 2,265.80, down 5.03%, on reports of a large block deal. A block deal is a transfer, not a verdict: it moves shares from one holder to another at a negotiated price, and the fall is the market marking the stock to that price. What matters is the size and the identity of the seller — a promoter stake sale and a private-equity exit mean very different things for the free float and for the overhang. Watch the bulk and block deal disclosures on the exchanges after the close, and whether the stock holds the Rs 2,265 level on Tuesday: a single-session fall that is not followed through is usually a transfer, and one that is followed through is usually a re-rating."
    }
  ],

  reads: [
    {
      title: "Taking Stock: Sensex tanks 377 pts, Nifty ends below 25,600, dragged by PSU banks; defence stocks rally",
      source: "moneycontrol",
      url: "https://www.moneycontrol.com/news/business/markets/taking-stock-sensex-tanks-377-pts-nifty-ends-below-25-600-dragged-by-psu-banks-defence-stocks-rally-14108360.html"
    },
    {
      title: "Sensex today | Stock Market Highlights: Sensex sheds 376.58 pts to 83,277.82, Nifty 50 declines 166 pts to 25,562.55",
      source: "The Hindu BusinessLine",
      url: "https://www.thehindubusinessline.com/markets/sensex-nifty50-today-stock-market-highlights-21st-december-2026/article71839937.ece"
    },
    {
      title: "Stock Market Close: Sensex drops 377 pts, Nifty settles at 25,563; PSU Bank index plunges 4%",
      source: "Business Standard",
      url: "https://www.business-standard.com/markets/news/stock-market-live-december-21-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-today-126122100053_1.html"
    },
    {
      title: "Top gainers and losers, Dec 21: AEL shares tumble 5%, Dr Reddy's, Cipla fall 4%, Titan rises 2%",
      source: "upstox",
      url: "https://upstox.com/news/market-news/stocks/top-gainers-and-losers-dec-21-ael-shares-tumble-5-dr-reddy-s-cipla-fall-4-titan-rises-2/article-205394/"
    },
    {
      title: "PSU Bank stocks crash 4.3%, Defence stocks gain 1.4%: sectoral snapshot for 21 December 2026",
      source: "HDFC Sky",
      url: "https://hdfcsky.com/news/sectoral-snapshot-today-december-21-2026-psu-bank-stocks-plunge-4-3percent-pharma-shares-slide-1-5percent-defence-stocks-buck-market-sell-off"
    }
  ],

  ratio: {
    name: "Operating Margin",
    category: "Profitability",
    company: "Infosys Ltd",
    companyNote: "India's second-largest IT services exporter, and the cleanest company in the index for learning what an operating margin is — because almost everything that normally muddies the number is absent. It carries no meaningful debt, so the finance cost of Rs 416 crore is a rounding error against Rs 1,78,650 crore of revenue. It has no inventory and no factories, so cost of goods is mostly salaries. And it has one clearly labelled exceptional item, so you can see exactly what the one-off did. That leaves a single question to answer honestly: what does the core business earn on every rupee it bills, before the treasury and the tax department get a turn? This edition answers that, and then shows why the answer is 20.92% and not 20.69% or 21.4%, depending on which convention you choose.",
    period: "Every figure is from Infosys' Integrated Annual Report 2025-26 (FY26), the audited consolidated financial statements prepared under Indian Accounting Standards (Ind AS), in rupees crore, for the year ended 31 March 2026, with the prior-year column from the same statement. The report's printed page numbers run 30 ahead of the PDF page number — printed p. 318 is PDF p. 288, printed p. 319 is PDF p. 289 — so in the PDF every page cited below is 30 lower than the printed page. Same company as every previous edition, a new ratio: this is the tenth in the series on Infosys, and it steps back from the last line to the operating line, which is where the previous edition's bridge said the real story was. The Consolidated Statement of Profit and Loss is on printed p. 318 (PDF p. 288) and its continuation on printed p. 319 (PDF p. 289), and every line item used below is on those two pages.",
    report: {
      label: "Download the Infosys Integrated Annual Report 2025-26 (PDF) and follow along",
      url: "https://www.infosys.com/investors/report-filings/annual-report/annual/documents/infosys-ar-26.pdf"
    },
    formula: "Operating margin = operating profit ÷ revenue from operations × 100, expressed as a percentage. Operating profit here is what the statement's own lines give you: revenue from operations, less total expenses, with the finance cost added back, because the finance cost sits inside total expenses and interest is a financing decision rather than an operating one. That is: (1,78,650 − 1,41,688 + 416) = Rs 37,378 crore, which is 20.92% of Rs 1,78,650 crore. Crucially, the numerator stops before other income and before the exceptional item, so the answer measures the business and not the treasury or a one-off. The result says how many paise of operating profit the company made on every rupee of sales — before it earned a rupee of interest on its cash, and before it paid any tax.",
    formulaNote: "Three conventions move this number, and all three are visible on the same page. (1) Whether the finance cost is added back. Total expenses of Rs 1,41,688 crore include the finance cost of Rs 416 crore, so revenue less total expenses is Rs 36,962 crore, or 20.69% — the margin after financing. Adding the Rs 416 crore back gives the Rs 37,378 crore and 20.92% used here, which is the standard definition of operating profit. The 23-basis-point gap is small at Infosys because it has almost no debt; at a capital-intensive company it can be several percentage points, and that is exactly when the choice matters. (2) Whether depreciation is added back. The statement does not break depreciation out on the face of the profit and loss account, so this page cannot compute an EBITDA margin from these two pages and does not try. (3) Whether other income is included. Adding the Rs 4,322 crore of other income to the numerator gives 23.34%, which is not an operating margin at all — it is the treasury being paid for holding the cash. The headline below is the first convention, and every variant is named.",
    inputsLabel: "The numbers we need, straight from the report",
    inputs: [
      {
        label: "Revenue from operations, FY26 — the denominator",
        value: "Rs 1,78,650 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, first line"
      },
      {
        label: "Total expenses, FY26 — everything the business spent, including the finance cost",
        value: "Rs 1,41,688 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, total expenses line, immediately below revenue from operations"
      },
      {
        label: "Finance cost, FY26 — inside total expenses, added back to reach operating profit",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, finance cost line, above other income"
      },
      {
        label: "Other income, net, FY26 — deliberately excluded from the numerator",
        value: "Rs 4,322 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, other income line"
      },
      {
        label: "Exceptional item, FY26 — the Labour Codes past-service cost, also excluded",
        value: "Rs 1,289 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, exceptional item line"
      },
      {
        label: "Profit before exceptional items and tax, FY26 — the report's own cross-check on the numerator",
        value: "Rs 41,284 crore",
        page: "p. 318 (PDF p. 288) — Consolidated Statement of Profit and Loss, profit before exceptional items and tax line"
      },
      {
        label: "Revenue from operations, FY25 — the prior-year denominator",
        value: "Rs 1,62,990 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the revenue line"
      },
      {
        label: "Total expenses, FY25 — the prior-year cost base",
        value: "Rs 1,28,982 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the total expenses line"
      },
      {
        label: "Finance cost, FY25 — the prior-year add-back",
        value: "Rs 416 crore",
        page: "p. 318 (PDF p. 288) — prior-year column of the finance cost line"
      },
      {
        label: "Profit attributable to owners of the Company, FY26 — carried here to show what the operating line does not include",
        value: "Rs 29,440 crore",
        page: "p. 319 (PDF p. 289) — Consolidated Statement of Profit and Loss (contd.), profit attributable to owners, with non-controlling interests of Rs 34 crore"
      }
    ],
    working: "Step 1 — Build the numerator. Revenue of 1,78,650 less total expenses of 1,41,688 gives 36,962. Add back the finance cost of 416, which total expenses already contains, and operating profit is 37,378. Step 2 — Divide. 37,378 ÷ 1,78,650 = 0.209225, so 20.92%. Step 3 — Do FY25 on exactly the same lines: 1,62,990 − 1,28,982 + 416 = 34,424, and 34,424 ÷ 1,62,990 = 0.211203, so 21.12%. Step 4 — Measure the change: 20.92% against 21.12% is 0.20 percentage points lower, which is 20 basis points. Step 5 — Cross-check the numerator against the report itself, because the statement prints a line that should contain it. Profit before exceptional items and tax is 41,284. Take away other income of 4,322 and you have 36,962 — which is exactly revenue less total expenses, confirming that the finance cost is inside total expenses and that 37,378 is the right operating figure with it added back. Add the 4,322 of other income back to 37,378 and you get 41,700; subtract the 416 of finance cost, which has to come off if you are going to compare with a line that already netted it, and you land on 41,284. The statement reconciles to the rupee. Step 6 — Translate the change into money, which is the step most readers skip. One percentage point of margin on revenue of 1,78,650 crore is 1,786.50 crore of operating profit. Twenty basis points is therefore about 357 crore of operating profit that Infosys did not earn this year that it earned last year, at the same revenue base. Step 7 — Ask whether the business grew or shrank. Revenue grew 9.61% (1,78,650 against 1,62,990) but operating profit grew only 8.58% (37,378 against 34,424). Operating profit growing slower than revenue is negative operating leverage, and the ratio that expresses it — 8.58 ÷ 9.61 = 0.89 — says that for every 1% of extra sales Infosys added 0.89% of operating profit this year. In a services business with fixed-ish salary costs, that is the signature of wage inflation or pricing pressure outrunning volume. Step 8 — Carry the result forward to the previous edition's ratio so the two connect: operating profit of 37,378, less the finance cost of 416, plus other income of 4,322, gives 41,284; less the exceptional item of 1,289 gives the printed profit before tax of 39,995; less tax of 10,521 gives profit for the year of 29,474, which is the 16.50% net margin worked out in the last edition. The 4.42 percentage points between 20.92% and 16.50% are entirely the treasury, the one-off and the tax line.",
    result: "20.92% for FY26 against 21.12% for FY25 — Infosys made about 20 rupees 92 paise of operating profit on every 100 rupees of revenue, twenty basis points less than a year earlier, which on revenue of Rs 1,78,650 crore is about Rs 357 crore of operating profit foregone. The margin after the finance cost, which is the stricter convention, is 20.69% against 20.87%. On the loose convention that counts other income as operating, it would be 23.34% — a number this page does not use, because it credits the treasury with a margin the business did not earn.",
    meaning: "An operating margin is the only margin that answers the question a business owner would ask first: forget the interest, forget the tax, forget the cash in the bank — what does the operation itself keep? At 20.92% Infosys keeps a fifth of every rupee it bills after paying its people, its subcontractors, its travel and its premises, and that is a high number for a services business anywhere in the world. The teaching point is not the level but the direction and the cause. Revenue grew 9.61% and operating profit grew 8.58%, so the margin fell 20 basis points, and an operating margin that falls while revenue rises is telling you that the incremental work was priced or delivered worse than the existing work. There are only two ways that happens: input costs rose faster than prices, or the mix shifted towards lower-margin work. Both are visible in an IT company's annual report, and both are things you can watch for in the next year rather than things you can fix by looking harder at this one. Compare it with the previous editions of this page — net profit margin 16.50%, revenue growth 9.61%, interest cover 89.9 times — and the picture is consistent: the operating engine is holding at about a fifth of revenue and slipping slightly, the treasury is adding about 2.4 points, a one-off took 0.7 of a point, and tax takes the rest. That is why this ratio belongs next to the net margin rather than instead of it: the net margin tells you what shareholders got, the operating margin tells you what the business did, and the gap between the two tells you how much of the year's result came from something other than selling software.",
    crossCheck: "The inputs tie to the rupee and the conventions explain every difference. The arithmetic reconciles to the statement itself: revenue of Rs 1,78,650 crore less total expenses of Rs 1,41,688 crore is Rs 36,962 crore; add the finance cost of Rs 416 crore that total expenses contains and the operating profit is Rs 37,378 crore; add other income of Rs 4,322 crore and subtract the finance cost of Rs 416 crore and you reach Rs 41,284 crore, which is the report's own printed profit before exceptional items and tax, to the rupee. Three independent checks on the same figure. First, the report prints the operating margin itself: the Performance Overview and the Board's Report show operating margin for FY26 at about 20.9% of revenue against about 21.1% for FY25, which is this division done for the reader. Second, Screener.in's consolidated profit and loss for Infosys carries the same audited revenue of Rs 1,78,650 crore and the same total expenses, so its operating-profit field rounds to the same 20.9%; Trendlyne's consolidated summary uses the same two line items and therefore the same figure. Third, Infosys' Three Year Overview (IFRS) data sheet, published separately and built on the same consolidated statements, prints operating margin of 20.9% for FY26 against 21.1% for FY25 and confirms revenue growth of 9.6% — identical to Step 7 above. The one genuine convention gap worth naming is definitional, not an error: a screen that computes operating profit as revenue less total expenses without adding the finance cost back will print 20.69% rather than 20.92%, and a company presentation that reports EBITDA margin will print a higher number still, because depreciation is added back. None of them is wrong; they are three different questions. What would be wrong is quoting 23.34%, which is what you get by counting other income as operating — and that is the single most common error this ratio is used to make.",
    source: "Infosys Integrated Annual Report 2025-26: Consolidated Statement of Profit and Loss, printed p. 318 (PDF p. 288), for revenue from operations of Rs 1,78,650 crore (prior year Rs 1,62,990 crore), total expenses of Rs 1,41,688 crore (Rs 1,28,982 crore), finance cost of Rs 416 crore (Rs 416 crore), other income, net of Rs 4,322 crore (Rs 3,600 crore), the exceptional item for the impact of the Labour Codes of Rs 1,289 crore, profit before exceptional items and tax of Rs 41,284 crore, profit before tax of Rs 39,995 crore (Rs 37,608 crore), tax expense of Rs 10,521 crore (Rs 10,858 crore) and profit for the year of Rs 29,474 crore (Rs 26,750 crore); and the Consolidated Statement of Profit and Loss (contd.), printed p. 319 (PDF p. 289), for profit attributable to owners of the Company of Rs 29,440 crore (Rs 26,713 crore) and non-controlling interests of Rs 34 crore (Rs 37 crore). The report's own printed operating margin — about 20.9% of revenue for FY26 against about 21.1% for FY25 — is in the Performance Overview and the Board's Report, and Infosys' Three Year Overview (IFRS) data sheet on the investor site prints the same operating margin and the same 9.6% revenue growth. In the PDF the two statement pages are PDF p. 288 and PDF p. 289, thirty pages below the printed numbers."
  }
};
