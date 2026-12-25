# 03 Competitors and market

Who else does this in Cyprus and abroad, how big the market is, and why a driver would choose Dromos.

*DROMOS audit, 24 December 2026. Evidence basis: 312 web searches on competitors and a separate market study of the same day (chapter 2), the complete code (commit 4684151), own calculations. The product was tested in a local copy with invented data.*

## In short

**What to do first.** Send the first letter to the lawyer by 8 January 2027. Sign five companies and count their real arrivals by 2 February. From 3 February at the earliest, and only with the lawyer's written yes, fill ways home by phone with ten checked drivers. Repair the app before strangers join.

1. **Nobody in Cyprus does this yet, as far as we can see.** No service was found in which licensed taxi drivers pass jobs to each other or fill the way home. "Not found" is no proof: ask 15 drivers.
2. **The real rival is free and already on the phone:** a call to a friend, the group chat, or driving home empty. Today it beats Dromos on every point that matters to a driver. After the repairs Dromos can be better on 7 of 15 points, the group on 5 (chapter 7).
3. **The market is small:** 1,893 taxi licences ([MKT-F001](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)), no general new ones since 2002 ([MKT-F017](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)). We expect about 100 active drivers, 250 if it goes well, and the money plan goes up to 450 ([18](18-FINANCIAL-PROJECTIONS.md)). 1,000 is the outer limit.
4. **Your three routes carry about 343 taxi trips a day** (Calculation, between 139 and 694). With our assumptions that gives about 131 filled returns a month. Until the lawyer allows ways home from a hotel, it is about 65. The old plan needs 1,875.
5. **The state fixes the fares from and to both airports, and the app refuses them.** Between Paphos and Larnaca it allows at most 91.76 euros (**Verified**). The official day fare from Paphos Airport to Larnaca is 105 (**Reported**).
6. **The largest danger from outside is a rule, not a company.** Whether a taxi may take a booked passenger home from another district is disputed. **Needs legal advice.**
7. **Ten free cars and ten jobs a day give about three matches, not ten.** Twenty cars and twenty jobs give 9.5 in one direction, but only 4.6 spread over six. So start with one direction: home from Larnaca Airport.
8. **The biggest weakness: there are no jobs in Dromos.** Companies come first, drivers second.
9. **Abroad a driver pays between nothing and about 55 pounds or euros a month** for such a service. 9.99 euros fits. Bolt takes 15 percent ([CMP-F001](https://bolt.eu/en-cy/driver/guide/commissions/)), but Bolt also brings the passenger.
10. **Little in Dromos is hard to copy.** What lasts: signed companies, a record of kept jobs, the trust of drivers and their associations.

## 1. How to read this document

- **Reported** is the normal case here: read in the text of a web search on 24 December 2026. No web page could be opened. The number in brackets links to the source (CMP-F competitors, MKT-F market, LEG-F law). Open the page before you quote a price in public.
- **Verified:** run by us or read in the code. **Calculation**, **Assumption** and **Recommendation** are marked. **Not found:** we searched and found nothing.
- **Filled return:** a finished job on a way that the driver had to drive anyway. **Match:** a free car and a job find each other. **Exchange:** a service in which drivers or companies pass jobs to each other. **Airport driver:** four or more trips to Larnaca Airport in 14 days.
- **P0** blocks safe or reliable operation. **P1** comes before the commercial launch. **P2** is worth a lot but can wait. **P3** is useful, **P4** is for the future.
- The [list of sources](appendix/SOURCES-03-COMPETITORS-AND-MARKET.md) shows date and reliability. Some numbers were seen in one search only, for example the prices of Uber, GetTransfer, iCabbi, TIMOCOM, Zipo, Hola Taxi and Suntransfers. No conclusion rests on these alone.

## 2. The Cyprus taxi market

### 2.1 How many taxis, and where

Cyprus has **1,893 taxi licences** ([MKT-F001](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/), [CMP-F128](https://www.stockwatch.com.cy/storage/library/68e8c45de891d.pdf)). The minister named 1,556 urban and 246 rural taxis ([MKT-F003](https://fastforward.com.cy/node/44616)), 90 more are intercity taxis ([MKT-F013](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/7c161abe8f987e5ec225776f002caa41/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)). General new licences have not been issued since 2002 ([MKT-F017](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)). The 3,194 to 5,680 licences in the press are totals for 2030, not additional ones ([MKT-F019](https://www.stockwatch.com.cy/storage/library/68e8c45de891d.pdf)). These numbers are from Deloitte studies, made for Bolt and for the Licensing Authority ([MKT-F194](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)): read the forecasts with care.

| District | Urban | Rural | Together | Inhabitants per taxi | Tourists a year per taxi |
|---|---:|---:|---:|---:|---:|
| Nicosia ([MKT-F007](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) | 402 | 70 | 472 | 783 | not found |
| Limassol ([MKT-F008](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) | 412 | 75 | 487 | 576 | 1,145 |
| Larnaca ([MKT-F009](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) | 221 | 62 | 283 | 585 | 2,467 |
| Famagusta: Ayia Napa, Protaras ([MKT-F010](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) | 246 | 8 | 254 | 232 | 5,284 |
| Paphos ([MKT-F011](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) | 234 | 64 | 298 | 365 | 4,488 |
| **All** ([MKT-F012](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) | 1,515 | 279 | 1,794 | 548 | 2,527 |

*Manual of the Road Transport Department for drivers, 2024, without intercity taxis, seen in one search. Last two columns: Calculation.*

Paphos, Limassol and Larnaca together have 1,068 taxis, the pool for your three routes. Drivers at Paphos Airport speak of only 50 to 60 taxis ([MKT-F136](https://cyprus-mail.com/2026/01/20/taxi-drivers-on-strike)), probably those that work there (**Assumption**). So invite Limassol drivers from the first day.

Taxis made about 2.3 million trips in 2024, 18.85 percent more than in 2022 ([MKT-F041](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)). That is 3.3 a day for each taxi (Calculation).

### 2.2 Drivers and rented licences

- 856 people hold 1,027 urban licences, 137 companies hold 529 ([MKT-F004](https://fastforward.com.cy/node/44616)). 29 companies hold 55 rural ones ([MKT-F005](https://fastforward.com.cy/node/44616)).
- **Almost half of the licences, 48.6 percent, are rented out** ([MKT-F025](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)), for 3,000 to 18,000 euros a year ([MKT-F026](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)). 52 percent of the drivers do not own the car ([MKT-F028](https://www.politis.com.cy/politis-news/cyprus/987591/platforma-ghia-ola-ta-taksi-kai-auksisi-prostimon-erkhetai-i-metarrythmisi-ston-tomea-ipe-o-bafeadis)). A licence is sold for up to 100,000 euros ([MKT-F023](https://www.politis.com.cy/politis-news/cyprus/967176/mekhri-kai-100-khiliades-efrw-i-metapwlisi)).
- An official number of drivers was not found. Bolt claims that about 4,400 want to work and only 1,560 taxis are available ([CMP-F008](https://www.sigmalive.com/news/market-news/1311228/bolt-epanavevaiwnei-ti-desmefsi-tis-sti-stiriksi-ton-adeiodotimenon-odighwn-taksi)).
- 681 permits to drive a taxi were issued in 2025, about 40 percent of them to people from abroad, most from Greece, Georgia and Russia ([MKT-F029](https://dailytaxinews.gr/archives/15267), [MKT-F030](https://dailytaxinews.gr/archives/15267)). The written exam is held only in Greek and Turkish ([MKT-F031](https://www.tjirkallis.com/news/uploads/Exam-Taxi-27-06-26-20260523181603.pdf)).

**What this means.** The driver, the holder of the licence and the owner of the car are often three people. So Dromos must check four papers and their end dates: the driver's permit, the licence of the car, its insurance, the right to use it. The department publishes lists of licensed urban taxis with plate numbers, a free second check ([LEG-F019](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/7c161abe8f987e5ec225776f002caa41/11D09C799F174DFBC2258E050041C975/$file/27.5.2026%20-%20%CE%91%CF%83%CF%84%CE%B9%CE%BA%CE%AC%20%CE%94%CF%85%CF%84.%CE%9B%CE%B5%CE%BC%CE%B5%CF%83%CF%8C%CF%82.pdf)).

### 2.3 Which taxi may do what

| Kind | What the sources say | In the app today |
|---|---|---|
| Urban taxi | Base and parking place inside a town area, hired as a whole car ([MKT-F034](http://www.cylaw.org/nomoi/enop/non-ind/1982_1_9/full.html)) | Yes |
| Rural taxi | Hired only from and to its base. Exception: airports and ports, with a paper that names the customers. No meter ([MKT-F035](https://www.visitcyprus.com/useful-info/transportation/), [MKT-F036](https://www.visitcyprus.com/useful-info/transportation/)) | Yes, but its base area is not recorded (LEG-05) |
| Intercity taxi | Shared, sells single seats between towns ([MKT-F013](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/7c161abe8f987e5ec225776f002caa41/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) | Missing |
| Taxi for people with disabilities | 20 new licences were opened in late 2024 ([MKT-F033](https://www.alphanews.live/cyprus/archi-adeion-prokiryxi-neon-adeion-gia-20-taxi-metaforas-amea-vinteo/)) | Missing |
| Private car with driver | Paid trips are not allowed, says the industry ([MKT-F037](http://www.move-eu.eu/news/update-on-local-rules-in-the-ride-hailing-sector)). The law points the same way ([LEG-F016](http://www.cylaw.org/nomoi/enop/ind/1982_1_9/section-scca68b403-f289-4a0f-9b4f-ad43d65369b3.html)). **Needs legal advice** | Must stay out |

The form offers "tourist" and "minibus" instead (`src/lib/constants/locations.ts:55-56`), two kinds that were not found in the law (LEG-05).

### 2.4 Official fares, and what the app does with them

**Airport trips have fixed fares** since 1 March 2021 (order K.D.P. 79/2021, [MKT-F067](https://www.cylaw.org/KDP/data/2021_1_79.pdf)). VAT and luggage are inside ([MKT-F073](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)). The ministry, its manual for drivers and the list of the airport operator say the same: a driver may charge neither less nor more ([MKT-F075](https://cyprus-mail.com/2021/01/22/transport-ministry-issues-fixed-price-list-for-airport-taxi-fares), [LEG-F053](https://www.mcw.gov.cy/mcw/RTD/rtd.nsf/0/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf), [LEG-F057](https://www.hermesairports.com/media/cms/Larnaca_Airport__Final__square2_BCB4D020A7CF8.pdf)).

| Trip | Euros by day / by night | 5 or 6 passengers | The app allows by day at most |
|---|---|---|---|
| Paphos Airport to Larnaca ([MKT-F068](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | 105 / 125 | 135 / 160 | 91.76 |
| Larnaca Airport to Paphos, **only from two private guides** ([MKT-F078](https://rentalsincyprus.com/tools/cyprus-route-costs), [MKT-F196](https://realcy.app/guides/airport-transfers-guide/)) | 105 / 125 | not found | 91.76 |
| Larnaca Airport to Limassol ([MKT-F069](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | 55 / 65 | 70 / 85 | 49.05 |
| Paphos Airport to Limassol ([MKT-F070](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | 60 / 70 | 80 / 90 | 45.77 |
| Larnaca Airport to Nicosia ([MKT-F071](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | 50 / 55 | 60 / 70 | 35.91 |
| Larnaca Airport to Ayia Napa ([MKT-F072](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument), [MKT-F196](https://realcy.app/guides/airport-transfers-guide/)) | 50 / 60 | up to 80 | 29.34 |
| Larnaca Airport to Protaras ([MKT-F072](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument), [MKT-F196](https://realcy.app/guides/airport-transfers-guide/)) | 55 / 65 | up to 85 | 29.34 |
| Paphos Airport to Nicosia ([MKT-F197](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | 115 / not readable | up to 175 | 98.33 |
| Larnaca Airport to Larnaca town ([MKT-F198](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | 15 / 20 | 20 / 25 | no limit |

The highest amount in the app is 53 to 89 percent of the official day fare (Calculation from `src/lib/services/pricing.ts:21-23` and `supabase/migrations/009_pricing_regulation.sql:66-72`). So a real airport job cannot be entered at its fare (`src/app/api/empty-legs/route.ts:107-121`, LEG-02).

Transfer websites ask more than the fixed fare: Larnaca Airport to Limassol 70 to 90 euros ([MKT-F079](https://taxicyprus.cy/fares), [MKT-F080](https://taxipricescyprus.com/taxi-prices), [MKT-F081](https://cyprustaxi.services/larnaca-airport-to-limassol/)), Paphos Airport to Limassol 75 ([MKT-F087](https://firstclasstransfers.eu/routes)).

**Open:** no official source of 2026 confirms these fares, and a notice of 10 April 2023 could not be read ([MKT-F200](https://mcw.gov.cy/mcw/rtd/rtd.nsf/rtd00_arch_gr/rtd00_arch_gr?OpenDocument=)). Ask the authority: question B5 in [10, chapter 22](10-COMPLIANCE.md).

**All other trips of urban taxis run by the meter, in our reading** (question L4). Official tariff since 1 August 2022 (order K.D.P. 293/2022, [MKT-F189](https://www.cylaw.org/KDP/data/2022_1_293.pdf)):

| | Official, day / night | In the code |
|---|---|---|
| Start | 3.80 / 4.80 euros ([MKT-F060](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/rtd71d_gr/278D51D51C13EA09C225777B0020BD0B/$file/Komistra%20%2025.7.22.pdf)) | 3.40, at night 30 percent more |
| Kilometre | 0.95 / 1.10 euros ([MKT-F061](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/rtd71d_gr/278D51D51C13EA09C225777B0020BD0B/$file/Komistra%20%2025.7.22.pdf)) | 0.73, at night 30 percent more |
| Night | 20:30 to 06:00 ([MKT-F064](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/rtd71d_gr/278D51D51C13EA09C225777B0020BD0B/$file/Komistra%20%2025.7.22.pdf)) | 23:00 to 06:00 |
| Waiting for one hour | 17 / 19 euros ([MKT-F062](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/rtd71d_gr/278D51D51C13EA09C225777B0020BD0B/$file/Komistra%20%2025.7.22.pdf)) | missing |
| Extras | Luggage 1.40 a piece, 5 passengers 20 percent, 6 passengers 40 percent ([MKT-F063](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/rtd71d_gr/278D51D51C13EA09C225777B0020BD0B/$file/Komistra%20%2025.7.22.pdf)) | missing |

The code calls its own values "PLACEHOLDER-2024" (`009_pricing_regulation.sql:22, 86-99`, `pricing.ts:25-28`) and treats an airport like the town next to it (`src/lib/services/district-resolver.ts`, MKT-02). The fare and the amount between the drivers need two fields ([10, chapter 3](10-COMPLIANCE.md)).

### 2.5 Airports and season

In 2025 both airports had 13.75 million passengers, 12 percent more than in 2024 ([MKT-F093](https://www.routesonline.com/airports/8258/hermes-airports/news/299665741/cyprus-airports-reach-all-time-high-passenger-traffic-in-2025/), [MKT-F094](https://www.routesonline.com/airports/8258/hermes-airports/news/299665741/cyprus-airports-reach-all-time-high-passenger-traffic-in-2025/)): Larnaca Airport 9,914,092 ([MKT-F095](https://en.wikipedia.org/wiki/Larnaca_International_Airport)), Paphos Airport 3,837,155 ([MKT-F096](https://en.wikipedia.org/wiki/Paphos_International_Airport)). From January to October 2026 it was 11,797,387 ([MKT-F188](https://www.hermesairports.com/corporate/doing-business-with-us/statistics/passenger-traffic)), 2.9 percent less than a year before. Larnaca lost 5.6 percent, Paphos gained 4.2 (Calculation).

**The season decides how full the board looks.** Passengers in 2025 against an average month (= 1.00): January 0.48, February 0.47, March 0.62, April 1.01, May 1.12, June 1.25, July 1.44, August 1.57, September 1.34, October 1.30, November 0.75, December 0.65 ([MKT-F099](https://www.hermesairports.com/corporate/doing-business-with-us/statistics/passenger-traffic), Calculation). November to March bring 25 percent of the year. Five jobs a day on average are about eight in August and two in February. Judge each month against this line, or a test in winter looks like a failure (MKT-10).

4,534,073 tourists came in 2025 ([MKT-F107](https://library.cystat.gov.cy/NEW/Tourists_Arrivals&Residents_Returns-Dec25-EN-190126.pdf)), and 5.8 percent fewer from January to November 2026 ([MKT-F108](https://www.kiprinform.com/en/news/tourist-arrivals-in-cyprus-fall-8-6-in-november-to-214441/)). In 2025 they stayed in Ayia Napa and Protaras (29.6 percent), Paphos (29.5), Larnaca (15.4) and Limassol (12.3) ([MKT-F117](https://www.cyprusisland.net/cyprus-statistics/where-tourists-stay)). For 2027 the trade reports bookings 8 to 12 percent behind ([MKT-F115](https://www.kiprinform.com/en/news/cyprus-tourism-bookings-for-2027-trail-this-year-by-8-to-12-per-cent-as-costs-weigh-on-travellers/)), in Paphos 20 to 30 percent with the large British operators ([MKT-F114](https://cyprus-mail.com/2026/10/20/uk-bookings-for-2027-fall-by-up-to-30-per-cent-as-cyprus-hoteliers-sound-alarm)). The deputy minister is more hopeful ([MKT-F207](https://cyprus-mail.com/2026/11/11/cyprus-tourism-feels-the-squeeze-as-bookings-fall-and-flight-costs-climb)). Plan without growth.

### 2.6 How taxis work at the two airports

The ministry sets the fares. The Licensing Authority gives licences and airport access, makes the voucher rules and suspends. Hermes Airports runs the buildings. Who orders the queue, and how many taxis have airport access, was not found.

| Rule or event | What it means for a job in Dromos |
|---|---|
| Since 26 August 2024 taxis wait only in the marked taxi parking and stop at the terminal for one minute at most ([MKT-F130](https://larnakaonline.com.cy/2024/08/21/archi-adeion-se-kathorismenous-chorous-ta-taksi-sta-aerodromia/)) | Two drivers and a passenger need an exact meeting point |
| Since 7 August 2026 taxis may not use the arrivals road at Larnaca Airport. They collect west of the terminal near the bus stops ([MKT-F127](https://news.rik.cy/el/article/2026/8/7/ksana-sten-kuklophoria-o-dromos-pros-tis-aphixeis-sto-aerodromio-larnakas/), [MKT-F128](https://en.sigmalive.com/larnaca-airport-arrivals-road-reopens-to-traffic/)) | The app has no field for the meeting point (MKT-07) |
| Breaking the rules costs airport access: 7 days, up to 30 days, then for good ([MKT-F129](https://cyprus-mail.com/2024/07/12/taxi-licenses-suspended-for-larnaca-airport-rule-violations/)). For 52 taxis the last step was announced in August 2025, not confirmed ([MKT-F132](https://cyprus-mail.com/2025/08/01/permanent-airport-bans-for-52-taxis-over-repeated-violations)) | One mistake can cost a driver the airport work |
| Passengers collected by name: special parking and a **voucher**, the paper with the booking. Misuse: 15 days, one month, two months, for good ([MKT-F133](https://cla.com.cy/el/details-new/%CF%83%CE%B7%CE%BC%CE%B1%CE%BD%CF%84%CE%B9%CE%BA%CE%B7-%CE%B1%CE%BD%CE%B1%CE%BA%CE%BF%CE%B9%CE%BD%CF%89%CF%83%CE%B7-%CE%B1%CF%81%CF%87%CE%B7%CF%83-%CE%B1%CE%B4%CE%B5%CE%B9%CF%89%CE%BD)) | Whose name must stand on it when a job changes hands? Not known. The app uses the word for a discount: change that (UX-42) |
| The authority has set time limits and required details for these bookings ([LEG-F068](https://dialogos.com.cy/arnitikes-epiptoseis-vlepei-i-archi-adeion-apo-tis-kinitopoiiseis-ton-taxi/)). A notice covers pick-ups outside the own area ([LEG-F069](https://cla.com.cy/)). Neither text could be read | **The most important text to get:** question B1 in [10, chapter 22](10-COMPLIANCE.md) |
| A driver at the airport rank may not leave the taxi to look for customers ([LEG-F070](http://www.cylaw.org/KDP/data/1991_1_53.pdf)) | Dromos must never work at the queue |

**The dispute.** On 13 January 2026 Larnaca drivers stopped work: apps should not serve taxis from other districts at the airport ([MKT-F134](https://dialogos.com.cy/odigoi-taxi-apeiloyn-me-24ori-apergia-an-den-efarmostei-o-nomos-sto-aerodromio/)). A national strike followed on 20 January ([MKT-F135](https://cyprus-mail.com/2026/01/20/taxi-drivers-on-strike)), a longer one was put on hold ([MKT-F137](https://www.visahq.com/news/2026-01-26/cy/larnaca-taxi-drivers-call-off-airport-strike-after-government-opens-talks-on-ride-hailing-controls/)). The drivers say that the law already forbids such trips, the authority says that the law must first be changed ([MKT-F056](https://dialogos.com.cy/arnitikes-epiptoseis-vlepei-i-archi-adeion-apo-tis-kinitopoiiseis-ton-taxi/)). **Needs legal advice.** Drivers at Paphos Airport speak of waits of up to 24 hours in winter ([MKT-F136](https://cyprus-mail.com/2026/01/20/taxi-drivers-on-strike)) and of a rank cut by half ([MKT-F141](https://pafospress.com/aerodromio-pafoy-se-ep-aoriston/)).

### 2.7 How drivers find work, who speaks for them, which rules are planned

Work comes from the rank, the taxi company, own customers (**Assumption**), apps and transfer websites. Welcome Pickups and Transfer.com.cy look for drivers ([MKT-F156](https://partner.welcomepickups.com/driver-partners/), [MKT-F157](https://transfer.com.cy/)). How hotels choose their drivers was not found.

**Talk to these before the first job:** POAT, the federation of urban taxis, which has a committee in Larnaca and belongs to POVEK ([MKT-F145](https://news.rik.cy/el/article/2026/1/20/se-24ore-apergia-katerkhetai-e-pagkupria-omospondia-astikon-taxi/)). Then the drivers at Paphos Airport ([MKT-F203](https://www.pafosnet.com/provlimata-taxi-sto-aerodromio-pafou/)), the coordinating committee of urban drivers ([MKT-F131](https://en.sigmalive.com/taxi-drivers-strike-over-illegal-competition/)) and the Nicosia association ([MKT-F146](https://cyprustimes.com/koinonia/syndesmos-idioktiton-kai-odigon-astikon-taxi-lefkosias-gia-anakoinosi-povek/), old articles). "ΠΑΣΙΟΑ", the name in our own documents, was not found.

**Rules.** Since 2024 also somebody who arranges illegal rides can be punished, platforms included ([MKT-F052](https://www.mof.gov.cy/mof/gpo/gazette.nsf/096D2FB84213BC99C2258B04001D8A3C/$file/4993%2019%204%202024%20PARARTHMA%201o%20MEROS%20I.pdf)). In April 2026 the penalties for illegal taxis became harder ([MKT-F053](https://cyprus-mail.com/2026/04/16/parliament-approves-stricter-penalties-over-pirate-taxis)). Planned is a state platform for every licence holder ([MKT-F043](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)), where work outside the own district must be declared ([MKT-F044](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)). One source also reports a register for booking platforms ([MKT-F046](https://evropakipr.com/novosti/reforma-taksi-na-kipre-novaya-sistema-licenzirovaniya-i-borba-s-piratstvom-i-zavysheniem-cen)) with fines of up to 50,000 euros ([MKT-F047](https://evropakipr.com/novosti/reforma-taksi-na-kipre-novaya-sistema-licenzirovaniya-i-borba-s-piratstvom-i-zavysheniem-cen)). Bolt asks for a register too ([CMP-F018](https://www.boussiasnews.cy/el/news/1793789247/h-bolt-zita-austirotera-metra-kata-ton-paranomon-metaforwn-epivatwn-stin-kypro)). On 6 July 2026 the law was still being prepared, and no new licences were decided ([MKT-F193](https://www.sigmalive.com/news/local/1320690/arkhi-adeiwn-den-ekhei-lifthi-apofasi-ghia-nees-adeies-astikwn-taksi)). Work as if the register existed, and look at the news every month (LEG-26, [10, chapter 4](10-COMPLIANCE.md)).

### 2.8 Empty trips and what they cost

Taxis in Cyprus drive about 30 percent empty over all work, says the Deloitte study of 2025. How it was measured is not clear ([MKT-F042](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)). Elsewhere: Mallorca 30 to 40 percent ([MKT-F161](https://lavozdeibiza.com/actualidad/el-govern-pone-cifras-a-las-ventajas-del-taxi-unico-el-viejo-anhelo-de-ibiza-que-reactiva-en-mallorca/)), Malaga 40 to 50 ([MKT-F165](https://movilidad.malaga.eu/opencms/export/sites/movilidad/.content/galerias/Documentos-del-site/Estudio-del-Sector-del-Taxi-en-Malaga-2025.pdf)), two German districts 51 and 53 ([MKT-F163](https://www.kreis-kleve.de/system/files/C12570CB0037AC59/documents/taxigutachten_kleve_21_12_2017.pdf), [MKT-F162](https://www.ihk.de/blueprint/servlet/resource/blob/5866258/340737d1b2182baba4e7a3ed7dd0d61d/taxi-gut-achten-muelheim-an-der-ruhr-2023-data.pdf)), Las Palmas 63 ([MKT-F164](https://www.yotaxi.es/la-capital-gran-canaria-sobran-630-taxis/)). **For the way home after a long airport trip no number exists.**

| One empty way home (Calculation) | Kilometres | Diesel | With tyres, service, loss of value |
|---|---:|---:|---:|
| Larnaca Airport to Paphos | 135 | 15.46 euros | 26 to 35 euros |
| Larnaca Airport to Limassol | 70 | 8.02 euros | 14 to 19 euros |
| Paphos Airport to Limassol | 60 | 6.87 euros | 12 to 16 euros |

*Diesel 1.847 euros a litre ([MKT-F167](https://carbeuro.eu/kafsima/kypros/)), 6.2 litres for 100 kilometres (**Assumption**).*

**With one match two empty trips disappear.** A company has an arrival at Larnaca Airport for Paphos. If its own car drives, it is empty one way, and a colleague at the airport goes home empty too. If the colleague takes the job, 270 kilometres, about 31 euros of diesel and three hours of driving are saved together (Calculation).

**For the driver it is worth more than fuel.** Example: the passenger pays 105 euros, 20 go to the colleague who had the job, 85 stay. That is about 73 euros more than driving home empty. To Limassol it is 38, after 10 for the colleague ([13](13-MONETIZATION.md)). Whether drivers may freely agree the 20 euros is question L4 in [10, chapter 22](10-COMPLIANCE.md).

### 2.9 How big the three routes are

| Taxi trips a day, both directions (Calculation) | Low | Expected | High | August | February |
|---|---:|---:|---:|---:|---:|
| Larnaca Airport and Paphos | 27 | 93 | 243 | 146 | 43 |
| Larnaca Airport and Limassol | 75 | 167 | 301 | 262 | 78 |
| Paphos Airport and Limassol | 37 | 83 | 151 | 131 | 39 |
| **Your three routes** | **139** | **343** | **694** | **539** | **160** |

*August and February: expected case. Built from tourists by place of stay, residents who travel, taxi share and people per car. The weakest input is the taxi share: 12 percent of the tourists (6 to 20) and 4 percent of the residents (2 to 7), both **Assumptions**. A check against the real arrivals at Paphos Airport was 2 percent off.*

- They are worth about 9.1 million euros a year: money for drivers, not for Dromos (Calculation).
- About 130 taxis a day (51 to 272) bring customers from Paphos and Limassol to Larnaca Airport and must drive home.
- Larger than each of your routes: Larnaca Airport and Ayia Napa or Protaras, 386 trips a day (164 to 706), mostly in summer. Accept such jobs from the start. Push this route from June 2027 at the earliest, after gate 5 and only with five promised jobs a day (MKT-12). Larnaca Airport and Nicosia: 104 (52 to 183), residents only.

**What can be filled.** All shares are **Assumptions**:

| | Low | Expected | High |
|---|---:|---:|---:|
| Share of these trips that members drive | 5 percent | 12 percent | 20 percent |
| Share of them that is offered in Dromos | 20 percent | 30 percent | 40 percent |
| Share of the offers that find a driver | 25 percent | 35 percent | 45 percent |
| **Filled returns a month** | **11** | **131** | **760** |
| Active drivers | 50 | 100 | 250 |
| Filled returns a month for each of them | 0.2 | 1.3 | 3.0 |

The old plan (`docs/unit-economics.md`) needs 1,875 a month in its middle case and 7,500 in its best: 18 and 72 percent of all taxi trips on these routes (Calculation). Use 11, 131 and 760 until you have measured (MKT-09).

**Only about 65 of the 131 are allowed until the yes to L1 (b):** ways home from an airport, not from a hotel (**Assumption**: half).

**Active drivers as a share of all licences:** 100 are 5 percent, 250 are 13, 500 are 26, 1,000 are 53. For 2,500 and 5,000 Cyprus has not enough taxis (MKT-08). About four of ten active drivers pay in an average month ([18](18-FINANCIAL-PROJECTIONS.md)).

### 2.10 Who can give jobs

| Group | How many | Our view |
|---|---|---|
| Taxi companies with several cars | 137 with urban, 29 with rural licences (2.2). Go Taxis advertises 50+ vehicles ([MKT-F179](https://goairporttransfers.com/)), Karatzias in Larnaca runs taxis and coaches ([MKT-F180](https://karatzias.com/)) | **First.** More bookings than cars in the season (**Assumption**) |
| Travel agencies | 352 licensed ([MKT-F174](https://www.gov.cy/media/sites/26/2024/05/TRAVEL_AGENCIES_JUNE2025_EN.pdf)). The incoming ones count, which receive guests from abroad, for example Summertimes ([MKT-F181](https://summertimes.com.cy/about-us/)). The ministry has a list of agencies for groups, from 2022 ([MKT-F175](https://www.visitcyprus.com/wp-content/uploads/files/CCB/DMC_and_PCO_Agents_EN_1_3_22.pdf)) | **First.** Without own cars they need drivers in winter too (**Assumption**) |
| Transfer websites | No official list. They own taxis or buy trips from taxi drivers (**Assumption**) | Second. They sell exactly this trip |
| Hotels | 274 open ([MKT-F176](https://dom.com.cy/en/live/digest/there-are-37-5-star-hotels-in-cyprus-/), weak source), 37 with five stars, 13 of them in Paphos ([MKT-F177](https://www.cbn.com.cy/article/126335/the-37-five-star-hotels-in-cyprus-how-they-are-distributed-by-district-list)) | Later. Many contacts, few trips each |
| Short-term rentals | 3,900 units in Paphos ([MKT-F178](https://cyprus-mail.com/2025/01/13/paphos-tops-short-term-rental-charts-in-cyprus)) | Later. Many small hosts |

Some may use transfer software: Taxi OS ([MKT-F158](https://taxicyprus.online/)), BookingPlan ([MKT-F159](https://bookingplan.pro/cities/cyprus-transfer-software.html)), or TransferArc, which hands jobs to outside cars but is no exchange ([MKT-F160](https://www.transferarc.com/ground-transportation-software)).

The bus is the cheap rival: Larnaca Airport to Limassol 10 euros, to Paphos Airport 15 ([MKT-F182](https://limassolairportexpress.eu/timetables/)). A shared taxi starts at 11 euros a seat ([MKT-F183](https://infotaxicyprus.com/cyprus-intercity-routes-fares/)). To the town of Paphos a guide finds no useful direct bus ([MKT-F184](https://whatsincyprus.com/blog/larnaca-airport-to-paphos)): the strongest route for taxis.

### 2.11 What this means for Dromos

1. **Invite drivers by what they drive.** Those who often bring customers to Larnaca Airport matter, not every licence holder. An average taxi drives your three routes only every third day (Calculation).
2. **Begin the trial before April,** when the season starts.
3. **Measure before you build:** driver diaries, counting at the airport, ten talks with companies, one question about trust. Four tests, about 800 euros (**Assumption**, [14, tests](14-GROWTH-STRATEGY.md), MKT-11).

## 3. Who competes for the empty way home

**High:** used this week for the same purpose. **Medium:** can take the same job within a year. **Low:** serves another need.

| Rival | What the driver gets, and for what | Does it fill the way home? | Threat | What Dromos does |
|---|---|---|---|---|
| Phone and friends | A job in one call, free | Sometimes, by luck | High | Helps where the driver knows nobody |
| WhatsApp and Viber groups | Many colleagues at once, free | Sometimes, by speed | High | Puts links into them (chapter 7) |
| Doing nothing | No effort. Fuel and hours are lost | No | High | Makes the first filled return easy |
| Bolt | Rides in town and booked airport rides for 15 percent ([CMP-F001](https://bolt.eu/en-cy/driver/guide/commissions/)) | Not outside the licensed district, by its own rule ([CMP-F007](https://www.sigmalive.com/news/market-news/1311228/bolt-epanavevaiwnei-ti-desmefsi-tis-sti-stiriksi-ton-adeiodotimenon-odighwn-taksi)) | Medium | Watches it: in Latvia it has a "towards home" filter ([CMP-F014](https://bolt.eu/en-lv/driver/guide/faq/)) |
| Local apps | Some rides. CABCY takes 10 percent plus VAT ([CMP-F088](https://cab.com.cy/terms-conditions)) | Not found | Medium | Takes the rides they cannot serve |
| Transfer websites | Booked airport trips, less a share | By chance | Medium | Wins them as job givers |
| Taxi companies, incoming agencies | Regular trips for drivers they know (**Assumption**) | By chance | Medium | Signs them first. They hold the jobs |
| Unlicensed cars | They take the same passengers. Drivers went on strike over this ([CMP-F116](https://cyprus-mail.com/2026/03/10/taxi-drivers-stage-strike-in-nicosia-over-pirate-taxis-and-rising-costs)) | No | Medium | Never lets them in |
| Planned state platform | Would record trips, not take orders ([MKT-F190](https://evropakipr.com/novosti/reforma-taksi-na-kipre-novaya-sistema-licenzirovaniya-i-borba-s-piratstvom-i-zavysheniem-cen)). Another report: the authority favours one platform for all ([CMP-F253](https://www.tothemaonline.com/Article/453716/riziko-liftingk-sta-taxi-to-2026-ethnikh-platforma-pshfiaka-taximetra-kai-polemos-sthn-peirateia)) | No | Medium | Talks to the authority early |
| Dispatch software (programs for taxi offices) | A tool for the office, price per car | Not found | Low | Small makers advertise here ([CMP-F252](https://taxicyprus.online/)) |
| Exchanges abroad | The same idea for 0 to about 55 pounds or euros a month (chapter 6) | Yes | Low today | None found in Cyprus. One can come at any time |

That Cyprus drivers use phone and groups for this is an **Assumption**: there is no public source. Abroad it is normal. More than 400 chauffeurs around London ([CMP-F146](https://www.chauffeurconnectiongroup.co.uk/chauffeurs/)) and about 160 taxi drivers in Israel ([CMP-F184](https://www.arimnews.co.il/news/35649)) share jobs in one group.

**The free place in the market:** booked jobs, between licensed colleagues, on the road home. About 135 searches about Cyprus, eight only about this question, found nobody there.

## 4. Apps and brands in Cyprus today

| Name | Active? | Where | What the driver pays |
|---|---|---|---|
| Bolt | Yes | Six places ([CMP-F019](https://bolt.eu/en/cities/)), own pages for both airports ([CMP-F020](https://bolt.eu/en-cy/airports/lca/)) | 15 percent ([CMP-F001](https://bolt.eu/en-cy/driver/guide/commissions/)) |
| CABCY | Yes | Nicosia, Limassol, Larnaca ([CMP-F089](https://play.google.com/store/apps/details?id=cy.com.cabcy.cyprus.passenger&hl=en)). No order from Paphos Airport ([CMP-F090](https://cab.com.cy/taxi-from-larnaca-and-paphos-airports)) | 10 percent plus VAT, page about four years old ([CMP-F088](https://cab.com.cy/terms-conditions)) |
| Hop | Yes, updated November 2026 ([CMP-F093](https://play.google.com/store/apps/details?id=taxi.hop.driver)) | Whole country, by its own text ([CMP-F096](https://play.google.com/store/apps/details?id=taxi.hop.customer)) | Shown for each ride, rate not published ([CMP-F094](https://play.google.com/store/apps/details?id=taxi.hop.driver)) |
| Alfa Taxi, iMove | Yes, by their own pages | Alfa from Paphos to Protaras ([CMP-F097](https://play.google.com/store/apps/details?id=com.alfataxi.client)), iMove in six places ([CMP-F098](https://imove.app/blog/what-it-is-how-it-works)) | Not published |
| Welcome Pickups | Yes | Both airports ([CMP-F049](https://www.welcomepickups.com/cyprus/larnaca-accessible-airport-transfer/)) | A percentage, rate not published ([CMP-F050](https://partner.welcomepickups.com/driver-partners/)) |
| Kiwitaxi, MAX7taxi, Taxi Cyprus 24 | Yes | Sell Larnaca Airport to Paphos at fixed prices (chapter 5) | Kiwitaxi says 0 percent ([CMP-F106](https://kiwitaxi.com/agent.php/signup/)) |
| GetTransfer | Company listed in Larnaca ([CMP-F039](https://www.crunchbase.com/organization/get-transfer)) | Towns not checked | No fixed rate ([CMP-F041](https://gettransfer.com/en/carrier/new)) |
| inDrive | Started in 2023 ([CMP-F232](https://www.cbn.com.cy/article/2023/4/12/707520/indrive-launches-in-limassol-cyprus/)), today not clear ([CMP-F233](https://indrive.com/en-cy/city-rides)) | Limassol at the start | Not found |
| nTaxi, eTaxi, Taxi.com.cy, VIPS, iTaxi, Hannk, Yango | Not confirmed or hardly used ([CMP-F099](https://www.ntaxi.net/), [CMP-F100](https://play.google.com/store/apps/details?id=gr.talent.etaxi.customer&hl=en&gl=US), [CMP-F101](https://taxi.com.cy/), [CMP-F234](https://apps.apple.com/cy/app/vips-taxi-cyprus/id1542779927), [CMP-F235](https://itaxicyprus.com/), [CMP-F236](https://www.hannk.com/cyprus-Paphos_taxi_service), [CMP-F102](https://nomada.tools/directory/ride-hailing/cyprus)) | Different | Not found |
| Uber | No. It left in 2016, says a guide ([CMP-F026](https://onlycyprusintercity.com/help/is-uber-available-in-cyprus)) | None | Does not apply |
| **An exchange between drivers** | **None found** | None | Does not apply |

FREENOW, Blacklane, Talixo and Mozio have no Cyprus page that we could find, TaxiCaller, Autocab and iCabbi no Cyprus customer. Drivers say that only three or four apps are legally registered ([CMP-F220](https://dialogos.com.cy/oloklirothike-i-pagkypria-kinitopoiisi-odigon-taxi-me-epidosi-ypomnimaton-se-voyli-kai-proedriko/)).

## 5. Competitor profiles

**No rival in Cyprus was found** that lets a driver pass on a job, choose who sees it, or find jobs towards home. App ratings come from other countries if nothing else is said.

| Company | Business and customers | What it takes | What drivers say | How it wins drivers or partners |
|---|---|---|---|---|
| **Bolt** | Passenger app: rides in town, booked airport rides, with flight tracking since 2025 ([CMP-F012](https://www.cbn.com.cy/article/108519/bolt-launches-minibus-category-and-integrated-flight-tracking-for-scheduled-airport-routes)). Licensed taxis only ([CMP-F006](https://nomisma.com.cy/business-category/%CE%B7-bolt-%CE%B6%CE%B7%CF%84%CE%AC-%CE%B1%CF%85%CF%83%CF%84%CE%B7%CF%81%CF%8C%CF%84%CE%B5%CF%81%CE%B1-%CE%BC%CE%AD%CF%84%CF%81%CE%B1-%CE%BA%CE%B1%CF%84%CE%AC-%CF%84%CF%89%CE%BD-%CF%80%CE%B1%CF%81/)) | 15 percent ([CMP-F001](https://bolt.eu/en-cy/driver/guide/commissions/)), also on cash trips ([CMP-F002](https://bolt.eu/el-cy/driver/guide/commissions/)) | 4.8 in the Cyprus App Store, about 300 ratings ([CMP-F239](https://apps.apple.com/cy/app/bolt-driver-drive-earn/id897442736?see-all=reviews&platform=iphone)). 4.2 to 4.3 on Google Play ([CMP-F022](https://play.google.com/store/apps/details?id=ee.mtakso.driver&hl=en_US)). Most complaints: support ([CMP-F110](https://play.google.com/store/apps/details?id=ee.mtakso.driver&hl=en_US)) | Pays for new drivers ([CMP-F011](https://bolt.eu/en-cy/driver/earn/cyprus/paphos/)). Shows a middle income of 1,630 euros a week, "not guaranteed" ([CMP-F010](https://bolt.eu/en-cy/driver/)) |
| **Uber** | Passenger app. Not in Cyprus ([CMP-F026](https://onlycyprusintercity.com/help/is-uber-available-in-cyprus)) | Changes with each trip: 3 to 49 percent in the UK outside London ([CMP-F027](https://www.taxi-point.co.uk/post/devastating-impact-adcu-condemns-uber-over-new-driver-terms-allowing-service-fees-of-up-to-49)), 20 in Romania ([CMP-F029](https://dmnews.co.uk/uber-commission-cut-to-20-in-romania-as-uk-drivers-face-rates-of-up-to-49/)) | 4.58 ([CMP-F032](https://quashbugs.com/release-health/uber-driver)). Unions attack the changing fee ([CMP-F028](https://www.etuc.org/en/pressrelease/uber-drivers-losing-45-fares-under-dynamic-pay)) | Not researched, not active here |
| **FREENOW** | Taxi app of Lyft in nine countries ([CMP-F035](https://www.lyft.com/blog/posts/one-year-in-freenow-growth-since-joining-lyft)) | 20 percent in London ([CMP-F033](https://www.free-now.com/uk/driver-fee-policy/)), 15 in Greece ([CMP-F034](https://www.free-now.com/gr-en/charge-policy/)), VAT inside | About 3.2: commission, cancellations, support ([CMP-F036](https://play.google.com/store/apps/details?id=taxi.android.driver&hl=en&gl=US)) | In July 2026 Lyft bought two telephone taxi offices in Ireland for it ([CMP-F037](https://www.rte.ie/news/business/2026/0731/1585948-lyft-buys-dublins-lynk-and-limericks-swift-taxi-services/)) |
| **GetTransfer** | Passengers post a transfer, carriers offer a price ([CMP-F040](https://cyprus-mail.com/2025/09/26/gettransfer-com-turns-focus-to-marketplace-model-at-inspire-2025)) | No fixed rate, own example 12 percent ([CMP-F041](https://gettransfer.com/en/carrier/new)). Reviewers say 15 to 35 ([CMP-F043](https://www.complaintsboard.com/gettransfer-b135058)) | 2.3. Main complaint: late payment ([CMP-F047](https://play.google.com/store/apps/details?id=com.kg.gettransferdriver&hl=en_IN)) | Not found. Checks licence and car papers ([CMP-F256](https://cyprus-mail.com/2026/03/30/technology-must-modernise-transport-rather-than-bypass-rules-says-mobility-expert)) |
| **Welcome Pickups** | Sells booked airport transfers, also through hotels for a commission ([CMP-F057](https://hoteltechreport.com/revenue-management/upselling-software/welcome-pickups)) | A percentage ([CMP-F050](https://partner.welcomepickups.com/driver-partners/)). Its own example: 77.84 of 100 euros for the driver ([CMP-F051](https://support.welcomepickups.com/en/articles/9546568-customer-asks-me-for-a-receipt-or-an-invoice)) | Strict: score of at least 4.80 ([CMP-F053](https://support.welcomepickups.com/en/articles/9174923-important-metrics)), paid about two weeks later ([CMP-F052](https://support.welcomepickups.com/en/collections/2674162-i-am-a-driver)) | Licence, English and a short interview ([CMP-F054](https://support.welcomepickups.com/en/articles/9175106-adding-a-driver-to-your-fleet-company)) |
| **Talixo** | Sells transfers in 1,000+ cities, own count. Cyprus not confirmed ([CMP-F059](https://play.google.com/store/apps/details?id=com.talixo_driver)) | Not published. It collects the money ([CMP-F062](https://talixo.com/conditions-of-transport/)) | 4.0 to 4.3. Some cannot log in ([CMP-F060](https://play.google.com/store/apps/details?id=com.talixo_driver)) | Checks licence and experience first ([CMP-F061](https://talixo.com/talixo-partner/)) |
| **Blacklane** | Booked rides with chauffeur companies in 500+ cities ([CMP-F065](https://qz.com/uber-buys-blacklane-chauffeur-app-luxury-travel)). Bought by Uber in 2026, says its own help page ([CMP-F063](https://www.sec.gov/Archives/edgar/data/0001543151/000154315126000032/uber-20260630.htm), [CMP-F064](https://partner-help.blacklane.com/en/articles/14324796-uber-to-acquire-global-chauffeur-service-blacklane)) | "No commission" ([CMP-F067](https://partner-help.blacklane.com/en/articles/8420677-what-does-it-mean-to-become-a-blacklane-partner)). It earns on the difference, usually by auction ([CMP-F066](https://www.blacklane.com/en/about/)) | 2.2 from 129 ratings: the way rides are offered ([CMP-F069](https://apps.apple.com/us/app/blacklane-for-chauffeurs/id6477878216)) | Only insured, registered companies ([CMP-F068](https://partner-help.blacklane.com/en/articles/8420689-can-anyone-become-a-blacklane-partner)) |
| **Mozio** | Connects 3,000+ transport companies with travel websites ([CMP-F071](https://www.mozio.com/about)) | A small fee for each successful booking, rate not published ([CMP-F072](https://www.mozio.com/about)) | None found | Licence, insurance, its tracking. No single drivers ([CMP-F073](https://www.mozio.com/providers)) |
| **TaxiCaller** | Dispatch software: a taxi office manages bookings and cars in it | From 28 US dollars a car and month ([CMP-F074](https://www.taxicaller.com/us/en/features/dispatch)) | None found | 14 days free, no contract ([CMP-F074](https://www.taxicaller.com/us/en/features/dispatch)) |
| **Autocab** | Dispatch software of Uber ([CMP-F081](https://www.engadget.com/uber-buys-autocab-uk-operations-taxi-085054177.html)). Its iGo network passes jobs between companies ([CMP-F077](https://www.autocab.com/solution/igo)) | Not published. 2017: a very small commission for the company that passes a customer on ([CMP-F080](https://www.engadget.com/2017-07-19-uber-taxi-autocab-ghost-igo-everywhere-network.html)) | None found | The network comes with software that companies already use |
| **iCabbi** | Dispatch software. In The Exchange companies pass jobs to partners they have chosen ([CMP-F082](https://icabbi.com/the-exchange/)) | About 12 pounds a car and month, says a rival ([CMP-F086](https://taxidex.com/compare-icabbi)). The Exchange was free until July 2025 ([CMP-F083](https://icabbi.com/blog/the-exchange/)) | None found | Its own customers |
| **Local apps** | Passenger apps with licensed taxis: CABCY, Hop, Alfa, iMove | Chapter 4 | None found | CABCY meets each driver and sees the car ([CMP-F091](https://archive.cyprus-mail.com/2020/11/04/cabcy-app-the-cyprus-app-for-booking-a-taxi/)). Hop gives each driver an own booking page ([CMP-F095](https://play.google.com/store/apps/details?id=taxi.hop.driver)) |

| Company | Main functions | Strong | Weak | Opening for Dromos | Worth adapting |
|---|---|---|---|---|---|
| **Bolt** | Rides nearby, booked rides in advance ([CMP-F237](https://bolt.eu/el-cy/driver/earn/cyprus/limassol/)), flight tracking and minibus ([CMP-F012](https://www.cbn.com.cy/article/108519/bolt-launches-minibus-category-and-integrated-flight-tracking-for-scheduled-airport-routes)), fleet accounts ([CMP-F238](https://bolt.eu/en/support/articles/4406431587858/)), fuel partner ([CMP-F017](https://cyprus-mail.com/2025/08/08/coral-cyprus-partners-with-bolt-to-offer-drivers-upgraded-service-via-shell-petrol-stations)) | Real passengers, booked rides plus 37 percent in a year, by its own count ([MKT-F150](https://ink.com/articles/692734/bolt-mobility-radar-ayxisi-37-stis-programmatismenes-diadromes-me-taxi-stin-kypro-treis-stis)) | Only in the licensed district ([CMP-F007](https://www.sigmalive.com/news/market-news/1311228/bolt-epanavevaiwnei-ti-desmefsi-tis-sti-stiriksi-ton-adeiodotimenon-odighwn-taksi)). Patchy at the airports, says a guide ([CMP-F021](https://realcy.app/guides/airport-transfers-guide/)) | The way home stays empty. The same rule may bind Dromos: **needs legal advice** | "Towards home" filter. A reward for new drivers, but only after their first finished job |
| **Uber** | Driver sets a destination, twice a day ([CMP-F030](https://www.uber.com/gb/en/drive/basics/driver-destinations/)), not at airports ([CMP-F031](https://www.uber.com/us/en/blog/destination-mode/)) | Size, money, Autocab and Blacklane | Changing fee, not here | The airport is exactly where a driver needs a way home | The direction filter, without a limit |
| **FREENOW** | Taxi orders by app and by phone | Size, phone offices | Unhappy drivers | More than half of Irish taxi bookings are still made without an app ([CMP-F038](https://www.lyft.com/blog/posts/freenow-by-lyft-acquires-lynk-swift-in-ireland)). Starting by phone is not old-fashioned | The price with VAT |
| **GetTransfer** | Offers from several carriers | The driver names the price | Its own blog describes how it repays money owed to drivers ([CMP-F044](https://blog.gettransfer.com/about-gettransfer-com/repayment-solutions-and-stronger-future-for-drivers/)) | "Your money never passes through us." | An answer with another amount |
| **Welcome Pickups** | Booked trips, driver app, score | 46,766 passenger reviews ([CMP-F056](https://au.trustpilot.com/review/welcomepickups.com)) | Slow payment, strict score | Its drivers probably come home empty too (**Assumption**). Later a job giver | The interview. Facts such as kept jobs instead of a score |
| **Talixo** | Open list of jobs that drivers take themselves ([CMP-F058](https://play.google.com/store/apps/details?id=com.talixo_driver)) | Closest to a job board among the big names | Its share is not visible | Perhaps a source of jobs. One e-mail answers it | A list to look through, beside the alerts |
| **Blacklane** | Auction of booked rides | Work in 60+ countries ([CMP-F065](https://qz.com/uber-buys-blacklane-chauffeur-app-luxury-travel)) | Its share is not visible | None directly | A warning: show the full amount, no auction between colleagues |
| **Mozio** | Connects booking systems | One connection reaches many travel websites | Closed to single drivers | Later a source of jobs through a Cyprus company (**Future opportunity**) | Companies pay only for success |
| **TaxiCaller** | Bookings and cars of one office | Public price, easy trial | No way to pass a job on, says a rival ([CMP-F076](https://codico.io/codico-vs-taxicaller-airport-transfer-dispatch-software/)) | Small fleets can give away what they cannot drive | The price on the page. Do not build dispatch software now |
| **Autocab iGo** | A job goes to another office and is paid when done ([CMP-F079](https://autocab.com/igo-fleets)) | 80,000+ vehicles in 2019 ([CMP-F078](https://www.taxi-point.co.uk/post/2019/07/15/taxi-and-private-hire-tech-firm-autocab-passes-3-billion-bookings)) | No way in for a single driver found | Proof: companies pass jobs on when it is easy | Payer, amount and day are fixed before the yes |
| **iCabbi** | Sharing with chosen partners, rule for the passenger's consent ([CMP-F084](https://icabbi.com/wp-content/uploads/2025/04/Networking-Services-Terms-Conditions-rev.-28-April-2025.pdf)) | Jobs are already inside: 5 percent more for one customer, it says ([CMP-F085](https://icabbi.com/customer-case-studies/)) | A large customer is leaving ([CMP-F087](https://icabbi.com/blog/icabbi-statement-veezu-announcement/)) | None in Cyprus today | List of chosen partners, consent rule |
| **Local apps** | Rides by app, Hop's booking page | Local, licensed | Probably few cars and rides (**Assumption**: eTaxi shows 10+ installs, [CMP-F100](https://play.google.com/store/apps/details?id=gr.talent.etaxi.customer&hl=en&gl=US)) | A ride they cannot serve can become a job | The check in person, one link for each driver |

**Prices of transfer websites, Larnaca Airport to Paphos, one car**

| Source | Euros |
|---|---|
| Fixed taxi fare, from two private guides ([CMP-F258](https://realcy.app/guides/airport-transfers-guide/)) | 105 by day, 125 by night |
| MAX7taxi ([CMP-F108](https://www.max7taxi.com/?mod=promotions&show=5)) | 129 |
| Local operators ([MKT-F083](https://www.cyprusweb-taxi.com/taxi-prices-larnaca-and-paphos-airports/), [MKT-F085](https://cyprus-airport-transfer.co/routes/larnaca-airport-to-paphos/), [MKT-F201](https://taxicyprus.cy/fares)) | 130 to 160 by day, 150 to 180 by night |
| Taxi Cyprus 24 ([CMP-F107](https://taxicyprus24.com/larnaca-airport-to-paphos)) | 140 |
| Welcome Pickups, to Paphos Airport ([CMP-F049](https://www.welcomepickups.com/cyprus/larnaca-accessible-airport-transfer/)) | 140 by day, 161 by night |
| Kiwitaxi ([CMP-F105](https://kiwitaxi.com/en/cyprus/larnaca-airport-paphos)) | 172, 155 or about 125, by language of the page |
| Suntransfers ([CMP-F241](https://www.suntransfers.com/larnaca-airport-to-paphos-town)) | from 204 |
| Guides ([CMP-F103](https://infotaxicyprus.com/cyprus-intercity-routes-fares/), [CMP-F240](https://cyprus-mail.com/2026/09/04/larnaca-airport-lca-the-complete-guide-for-arrivals-transfers-and-parking)) | 120 to 160 |

Whether the fixed fare also binds trips that are booked in advance is an open question (L4, **Needs legal advice**). So a higher price here is no proof that somebody breaks a rule. Kiwitaxi tells carriers that it takes 0 percent and offers agencies 6 to 15 percent ([CMP-F106](https://kiwitaxi.com/agent.php/signup/)), so somebody pays a margin. **These companies are possible job givers, not the enemy.**

**How they win passengers:** one page for each route with a price, and hotels and agencies that earn a share. 10 percent off when the way back is booked too ([CMP-F242](https://www.alexcyprustaxi.com/)). Bookings by WhatsApp and Viber ([CMP-F109](https://www.cyprusweb-taxi.com/?lang=el)). The lesson: bookings already arrive as chat messages, so let people paste them into Dromos.

## 6. Exchanges abroad: the closest examples

### 6.1 Drivers and passenger transport

| Exchange | The member pays | Cut for each job | Size, own count | What to learn |
|---|---|---|---|---|
| **London Chauffeurs Hub** (UK) | 8 pounds a month, 10 once ([CMP-F141](https://londonchauffeurshub.com/registration-form/)) | None ([CMP-F142](https://londonchauffeurshub.com/terms-and-conditions/)) | 1,100+ ([CMP-F143](https://londonchauffeurshub.com/job-opportunities/)) | Members pay for a checked door to WhatsApp groups, not for an app ([CMP-F144](https://londonchauffeurshub.com/registration-form/), [CMP-F145](https://londonchauffeurshub.com/registration-form/)) |
| **Chauffeur Connection Group** (UK) | Nothing ([CMP-F146](https://www.chauffeurconnectiongroup.co.uk/chauffeurs/)) | None | 400+ ([CMP-F146](https://www.chauffeurconnectiongroup.co.uk/chauffeurs/)) | Fixed fields and payment within 7 days are enough to start ([CMP-F147](https://www.chauffeurconnectiongroup.co.uk/operators/)) |
| **ChauffeurMap** (UK) | 15 pounds a month after two free months, companies 50 ([CMP-F148](https://chauffeurmap.com/)) | None | Not published | Price and payment are agreed on WhatsApp |
| **Crossfleet** (UK, companies) | No monthly fee | 4 percent, 1 to 6 pounds, half from each side ([CMP-F149](https://crossfleet.co.uk/)), 1.5 between partners ([CMP-F150](https://crossfleet.co.uk/)) | Not published | First to accept wins, within 30 minutes ([CMP-F151](https://crossfleet.co.uk/)). Papers checked, disputes decided ([CMP-F152](https://crossfleet.co.uk/)) |
| **Coach Hire Exchange** (UK, coaches) | Nothing. No brokers ([CMP-F153](http://www.coachhireexchange.com/)) | None | From nobody ([CMP-F154](https://www.distinctive-systems.com/us/news/coach-hire-exchange-goes-live/?page=2)) to 1,000+ ([CMP-F155](https://www.distinctive-systems.com/news/chx-major-enhancements-released/)) | It grew inside software that companies already used |
| **Don't Travel Empty** (UK, coaches) | 30 to 1,000 pounds a month ([CMP-F156](https://join.donttravelempty.com/)) | Not published | About 1,100 some 13 years ago ([CMP-F157](https://www.busandcoachbuyer.com/dont-travel-empty/)) | It stayed small. New in 2026: an alert when two empty trips match ([CMP-F158](https://eurobusxpo.com/blog/meet-the-brand-ecoachmanager-dont-travel-empty/)), the core of Dromos |
| **TappAXI** (UK) | Nothing | 15 to 25 percent ([CMP-F255](https://tappaxi.com/faqs/)) | Not published | Way-home jobs only for drivers with four stars ([CMP-F162](https://tappaxi.com/drivers/)) |
| **Netivv** (France) | 0, 15 or 30 euros a month, the exchange only in the paid plans ([CMP-F167](https://www.netivv.com/)) | None named | Not published | The giver chooses: one colleague, a circle or all. The driver may answer with another amount ([CMP-F168](https://www.netivv.com/)) |
| **VTC Planner** (France) | 29.99 euros a month in the first year, then 49.99 ([CMP-F169](https://vtc-planner.fr/tarifs)) | None named | Not published | A whole office program. Written order for each job ([CMP-F230](https://vtc-planner.fr/fonctionnalites/dispatch-vtc)) |
| **WAY-Partner** (France) | 39 to 55 euros a month, says a rival ([CMP-F250](https://vtc-planner.fr/blog/way-partner-avis-prix-chauffeur-independant)) | Not published | Jobs of nearly 500 companies ([CMP-F249](https://way-partner.com/en/comparison-between-way-d-and-way-partner-for-self-employed-drivers/)) | The jobs were there first |
| **ABVTC** (Paris) | Subscription, two months free ([CMP-F166](https://www.abvtc.fr/)) | None | 200+ ([CMP-F165](https://www.abvtc.fr/)) | Members must also give jobs ([CMP-F165](https://www.abvtc.fr/)). Who hands out an own business card is removed ([CMP-F251](https://www.abvtc.fr/reseau-pour-vtc)) |
| **CTI** (Paris, taxis) | 40 euros a month, free in a month with 1,000 euros of exchanged jobs ([CMP-F174](https://app-clic-taxi.com/en/cgv-club-taxis-independants)) | None found | Not published | It rewards those who give and take |
| **ALLAMEO** (France) | No monthly fee found | 7 percent, at least 1.50 euros. It holds the money ([CMP-F172](https://allameo.com/fonctionnement/)) | Opens 1 January 2027 ([CMP-F173](https://allameo.fr/preinscription.html)) | Watch it: paid safety against free groups |
| **ScambiaCorse** (Italy) | Not published | Not published | 15,705 jobs in two years, about 21 a day ([CMP-F176](https://adhocweb.it/case-study-scambiacorse/)) | Fixed rules replaced the chat ([CMP-F177](https://adhocweb.it/case-study-scambiacorse/), [CMP-F226](http://www.scambiacorse.it/)). One euro is blocked for each bid ([CMP-F178](https://adhocweb.it/case-study-scambiacorse/)) |

Fifteen more stand in [part 2 of the appendix](appendix/SOURCES-03-COMPETITORS-AND-MARKET.md), several of them free. **Not found:** an exchange for taxi drivers in Ireland, Germany or Greece.

### 6.2 Freight, where this is older

- **Courier Exchange** (UK): 169.99 pounds a month for one driver ([CMP-F190](https://courierexchange.co.uk/couriers-pricing/)), companies from 259.99 ([CMP-F191](https://courierexchange.co.uk/companies-pricing/)). By its own count 10,000+ members and 15,000 to 19,000 loads a day ([CMP-F192](https://courierexchange.co.uk/)): 1.5 to 1.9 loads for each member (Calculation) justify the price. It stays out of payments ([CMP-F197](https://uk.trustpilot.com/review/courierexchange.co.uk)) and sells cover against non-payment ([CMP-F198](https://courierexchange.co.uk/smartbook-for-couriers/)). Its sister for trucks takes no commission either ([CMP-F201](https://haulageexchange.co.uk/faqs/)).
- **Trans.eu** (Europe): 125 euros a month ([CMP-F202](https://trans.eu/wp-content/uploads/2026/04/EN-TFC-PRICE-LIST.pdf?202608051157=)), 125,000+ companies by its own count ([CMP-F221](https://www.trans.eu/en/home-2026/)). It guarantees 90 percent of the payment on marked loads ([CMP-F203](https://tfc.trans.eu/en/blog/for-carrier/trans-guarantees-payment-with-safepay/)).
- **TIMOCOM** (Europe): estimates of 150 to 250 euros a month ([CMP-F205](https://www.spedity.com/en/blog/freight-exchange-cost/)). It helps to collect unpaid bills after 30 days ([CMP-F204](https://www.timocom.co.uk/services/international-debt-collection)). Such help is cheaper than holding money.
- **Returnloads.net** (UK): 80 to 90 pounds a month ([CMP-F206](https://www.returnloads.net/pricing/)), only for loads on the way home, in a dense market.

**Apps with a flat fee that also bring the passenger ask for more.** Tap a Taxi in Ireland, owned by its drivers: 120 euros a month and 300 once ([CMP-F243](https://tapataxi.ie/terms-conditions/)), about 1,500 drivers ([CMP-F244](https://extra.ie/2026/04/15/news/irish-driver-owned-taxi-app)). FairTaxi in Ireland: 60 euros. Its first drivers pay nothing until it has brought them 1,000 euros of fares, for 90 days at most ([CMP-F245](https://fairtaxi.ie/for-drivers)). Zipo in London: 79.99 pounds ([CMP-F247](https://www.taxi-point.co.uk/post/zipo-launches-london-ride-hailing-app-with-flat-monthly-driver-fee-and-no-commission-in-bid-to-take)). Hola Taxi in Dublin takes 1 euro a fare ([CMP-F246](https://www.irishtimes.com/business/work/2026/05/11/driver-run-irish-taxi-apps-aim-to-challenge-the-dominance-of-the-markets-big-players/)). Taxiapp in London gave up its 20 pounds a month and now takes a commission ([CMP-F248](https://www.taxi-point.co.uk/post/app-shake-up-taxiapp-bins-monthly-subscription-fees-for-10-commission-fees)). So a fee that is too small can break the promise "no commission" later.

### 6.3 What this means for the price

A filled return from Larnaca Airport to Paphos leaves the driver 85 euros (2.8). This share of it goes to a monthly fee:

| Filled returns a month | 9.99 euros | 19.99 euros | 29.99 euros |
|---:|---:|---:|---:|
| 1 | 12 percent | 24 percent | 35 percent |
| 2 | 6 percent | 12 percent | 18 percent |
| 4 | 3 percent | 6 percent | 9 percent |

Never say "cheaper than Bolt": Bolt brings the passenger, and 20 of 105 euros for the colleague are already 19 percent.

**Decision:** one pass, 9.99 euros including VAT for 30 days. It starts with a job, after two free jobs, and nothing renews by itself. A higher price fits only when the average member has more filled returns a month: two for 14.99, three for 19.99, five for 29.99. Then a pass takes at most a tenth of the driver's gain: 51 euros on average for each filled return ([13](13-MONETIZATION.md)).

**Openly:** at 9.99 euros the passes pay back the development on no path. On the expected path they do not even cover the running costs before 2030 ([18](18-FINANCIAL-PROJECTIONS.md)). So the numbers support the phone trial, not yet the whole app.

### 6.4 What made them work, and what failed

1. **The jobs were there first.** Coach Hire Exchange, iGo, The Exchange and WAY-Partner grew inside software that companies already used. Dromos has no such base. It must sign job givers.
2. **Somebody from the trade built it.** The founder of Courier Exchange came from the courier business ([CMP-F195](http://www.ideasintransit.org/wiki/Courier_exchange)).
3. **It took years.** Courier Exchange had 2,500 businesses after eight to nine years ([CMP-F194](http://www.ideasintransit.org/wiki/Courier_exchange), one source).
4. **Clear rules.** Members give and take ([CMP-F165](https://www.abvtc.fr/), [CMP-F186](https://www.taximaster.ru/capabilities/rukovoditelju/tmmarket-mezhgorod/)). Required fields and one winner replace the chat ([CMP-F177](https://adhocweb.it/case-study-scambiacorse/), [CMP-F147](https://www.chauffeurconnectiongroup.co.uk/operators/), [CMP-F151](https://crossfleet.co.uk/)). Papers are checked, brokers stay out ([CMP-F145](https://londonchauffeurshub.com/registration-form/), [CMP-F152](https://crossfleet.co.uk/), [CMP-F153](http://www.coachhireexchange.com/)).
5. **Somebody answers "Will I be paid?"** Late payment is a frequent complaint at Courier Exchange ([CMP-F197](https://uk.trustpilot.com/review/courierexchange.co.uk)).

**What failed**

- **Karhoo** (UK) compared taxi offers for 10 percent a ride ([CMP-F210](https://girisimcikafasi.com/en/startup-graveyard/karhoo/)). It closed in 2016 when it found no more money ([CMP-F208](https://www.mobilityintell.com/karhoo-crashes-after-takeover-talks-collapse/)), a later owner gave up in 2024 ([CMP-F209](https://www.prodrivermags.com/news/renault-calls-in-administrators-for-not-financially-viable-karhoo/)). A marketplace without steady jobs of its own burns money (our reading).
- **Hailo** (UK) wanted to serve private hire cars too ([CMP-F211](https://techcrunch.com/?p=1007464)), and the taxi drivers left, says a blog ([CMP-F212](https://afit.co/london-taxi-wars)). It left North America in 2014 ([CMP-F213](https://fortune.com/2014/10/14/hailo-taxi-app-funding-failure)). Never let another group in behind the drivers' backs.
- **GetTransfer** described in its own blog how it repays money owed to drivers ([CMP-F044](https://blog.gettransfer.com/about-gettransfer-com/repayment-solutions-and-stronger-future-for-drivers/)). Never hold money.
- **Courier Exchange** hears that there are too many drivers and not enough work ([CMP-F200](https://uk.trustpilot.com/review/courierexchange.co.uk)), 14 percent of its reviews give one star ([CMP-F199](https://uk.trustpilot.com/review/courierexchange.co.uk)). Do not invite faster than jobs grow.
- **Cabeleon** (France) wanted to replace WhatsApp groups. Drivers missed the chat ([CMP-F175](https://uberzone.fr/threads/cabeleon-une-alternative-aux-groupes-whatsapp-de-partage-de-courses.15043/)). Leave the talk in the group.
- **YourDriverApp** (Netherlands), once "the WhatsApp for taxi drivers", became software that companies pay for ([CMP-F163](https://www.yourdriverapp.com/5448/), [CMP-F164](https://www.yourdriverapp.com/5448/)).

No exchange was found that grew with a tool for one driver alone.

## 7. WhatsApp and Viber groups: an honest comparison

### 7.1 What we know

95.8 percent of internet users in Cyprus use messaging apps ([CMP-F138](https://cyprus-mail.com/2026/12/15/cyprus-is-hooked-on-the-internet-but-what-are-people-actually-using-it-for)). A WhatsApp group holds up to 1,500 people by press reports, 1,024 on WhatsApp's own help page ([CMP-F214](https://www.macrumors.com/2026/11/20/whatsapp-raises-group-chat-limit-to-1500-members/)), a Viber group 250 ([CMP-F215](https://help.viber.com/hc/en-us/articles/9412733574173)).

**Software cannot join an existing group.** By several guides, WhatsApp's official connection allows only new groups of at most 8 members ([CMP-F216](https://kapso.com/blog/whatsapp-groups-api-state-2026), [CMP-F217](https://growsocialco.com/blog/whatsapp-groups-api-participant-limit)). So the group robot of the older plan cannot work inside the drivers' groups (CMP-10). A link can.

### 7.2 Comparison table

| Point | Group chat | Dromos today (**Verified**) | Dromos after the repairs (target) | Better then |
|---|---|---|---|---|
| Posting a job | Seconds, text or voice | 11 taps, typed place names, opens on the wrong tab | A usual job again in 15 seconds | Group for a new job, equal for a repeat |
| Getting an answer | Minutes, if the right person looks | None. No alerts on the phone | Alert only when the job fits the way home | Depends on the number of drivers |
| Reach | Up to 1,500 people | Nobody | The drivers of one road | **Group** |
| Habit | Open all day | One more app | A link in the group opens the job | **Group** |
| Cost | None | Price lists that contradict each other | Two free jobs, then 9.99 euros for 30 days | **Group** |
| Trust | Friends are known, strangers are not | The papers check must be completed first (details private) | Papers checked with a date, kept jobs counted | Group for friends, Dromos for strangers |
| Passenger's data | All see the post and each other's numbers | No privacy notice | Name and phone only for the driver of the job | **Dromos** |
| Two drivers, one job | Both can believe they have it | Nobody can take a job (BE-01) | Exactly one winner. The others see "taken" | **Dromos** |
| Search | Scroll and read | The list does not load (BE-02) | By direction and time | **Dromos** |
| Old jobs | Stay in the chat | Three offers of April and May 2026 are still open | Gone at departure | **Dromos** |
| Noise | Jokes, adverts, other towns. A London group needs a rule against it ([CMP-F225](https://londonchauffeurshub.com/terms-and-conditions/)) | None, it is empty | Only the own road, with quiet hours | **Dromos** |
| Proof | Somewhere in the chat | No list of own trips (UX-02) | List with amount, payer and time | **Dromos** |
| Payment | A promise: "debts kept in the head", says a French provider ([CMP-F227](https://allameo.com/)) | Nothing is written down | Payer, amount and day before the yes | **Dromos** |
| Talk and help | Voice, photos, help on the road | Messages cannot be read (BE-03) | A call button. The talk stays in the group | **Group** |
| Weak signal | The message goes out later by itself | The page can break and must be loaded again | Saved draft, clear status | **Group** |

**Result:** today the group wins. After the repairs seven points go to Dromos, five to the group, three depend. The seven count only when there are jobs: an empty board loses to a noisy group every time.

**When a driver will still use the group:** the job starts in ten minutes. A friend is free. The job needs talk, for example a child seat or a late flight. The right colleague is not in Dromos, or Dromos was empty twice. Or the driver wants no written record (**Assumption**). So say openly what is stored, and never advertise Dromos as a way to hide something.

### 7.3 What must be clearly better

**Recommendation:**

- A usual job again in 15 seconds, a first free taxi in 45, a new job in 90. Test: five drivers, own phones, stopwatch, 8 of 10 repeats.
- A second driver sees a new job within 10 seconds (20 jobs, two phones).
- Exactly one winner, always (100 tests, several drivers at the same moment).
- No alert outside the driver's road and hours. At least one in three is opened (**Assumption**).
- No job visible after its departure, and the passenger's data only for the driver who has the job (automatic tests).

### 7.4 Feed the groups, do not fight them

Every job gets a button "Share to group". Example text: *"Job from Larnaca Airport to Paphos, today 18:30. Open the link to see if it is still free. For licensed taxi drivers."*

The page behind the link shows direction, day, hour, "still free" or "taken", and the words "for licensed taxi drivers". It never shows an amount, a name, a phone number, a hotel or a flight number. To take the job, a driver must be registered and checked.

Three limits. The small preview under a link probably does not change later, so the text must not say "free". Ask the admin of the group first, and offer them a place in the trial. Alerts by WhatsApp to single drivers, as ABVTC sends them ([CMP-F228](https://www.abvtc.fr/)), cost money for each message: later, and only with consent.

## 8. What convinces a driver, and our strongest selling point

The order is our judgement (**Assumption**). Test it in talks with 15 drivers, the questions are ready in [02, test plan](02-BUSINESS-MODEL.md).

| | What convinces | Why we think so | What to do |
|---:|---|---|---|
| 1 | **One paid job on the way home in the first week** | The trip is driven anyway | Invite drivers only for a direction that has jobs |
| 2 | **It costs nothing until it has worked** | Two free months at ABVTC ([CMP-F166](https://www.abvtc.fr/)) and ChauffeurMap ([CMP-F148](https://chauffeurmap.com/)), FairTaxi waits for 1,000 euros of fares ([CMP-F245](https://fairtaxi.ie/for-drivers)) | Two free jobs, no card at the start |
| 3 | **"My customer stays my customer"** | The biggest fear of the one who gives a job (**Assumption**). ABVTC removes members who break this rule ([CMP-F251](https://www.abvtc.fr/reseau-pour-vtc)) | A short written rule, a record of who brought the customer |
| 4 | **"I know who pays me, how much and when"** | In reviews on Google Play late payment is the main complaint about GetTransfer ([CMP-F047](https://play.google.com/store/apps/details?id=com.kg.gettransferdriver&hl=en_IN)) | Three required fields before the yes |
| 5 | **A respected colleague is already in** | Groups grow through people (**Assumption**) | Begin with five known drivers each from Paphos and Limassol |
| 6 | **A person helps** | Support is the first complaint about Bolt's driver app ([CMP-F110](https://play.google.com/store/apps/details?id=ee.mtakso.driver&hl=en_US)) | One phone number, answered during the trial |
| 7 | **No unlicensed driver gets in** | Strike of March 2026 ([CMP-F116](https://cyprus-mail.com/2026/03/10/taxi-drivers-stage-strike-in-nicosia-over-pirate-taxis-and-rising-costs)), harder penalties since April ([CMP-F126](https://cyprus-mail.com/2026/04/16/parliament-approves-stricter-penalties-over-pirate-taxis)) | Check the papers before the first job is visible |
| 8 | **"I can keep my groups"** | Habit | The link |

**What will not convince:** demand maps, badges, promises of income.

**The strongest selling point in one sentence:** "A paid job for your empty drive home, from a checked, licensed colleague, with no commission." Greek draft, for a native speaker to check: «Πληρωμένη δουλειά όταν γυρίζεις άδειος, από ελεγμένο, αδειούχο συνάδελφο, χωρίς προμήθεια.»

Bolt leaves the empty drive home open. A group cannot promise a checked colleague. Bolt and CABCY cannot say "no commission". Use the sentence only when it is true. The licence check must be complete before real drivers join (details private). Every text about commission must be gone (BE-18). Never add a number of euros.

**Rejected as the main message:** "Cheap trips for passengers" (fixed fares, and it fights the job givers). "Cheaper than Bolt" (6.3). "WhatsApp, but better" (attacks a habit). "No commission" or "checked drivers" alone (groups or Bolt have that too). "Smart matching" (drivers want a job, not a method). "Live flight tracking" (Bolt has it, [CMP-F012](https://www.cbn.com.cy/article/108519/bolt-launches-minibus-category-and-integrated-flight-tracking-for-scheduled-airport-routes), CMP-13). "We manage the airport queue" (no permission). "Your data stays here" (database in Ireland, web server in the United States, **Verified**).

## 9. The biggest commercial weakness, and the barriers

**There are no jobs in Dromos, and the owner of a job has no reason yet to put one in.** A driver with an empty car loses nothing by joining. The person with a booked passenger risks a customer, a late pick-up and a quarrel about money. In your priority table this side comes last, as P2 (CMP-16).

Dromos does not use its best argument: with one match two empty trips disappear (2.8), and no own car is blocked for hours.

1. **Sign five to ten companies before you invite drivers.** Ask each one for the arrivals of last week, times and places without names.
2. **Use your own agency as the first source, with open rules.** The same conditions for everybody. At most half of all jobs from 17 February, one third from 3 April, one quarter after six months. The quarter counts for every company. No job before the lawyer's written yes. Until question L4 is answered, the agency pays the driver the full official fare and keeps nothing ([02, own agency](02-BUSINESS-MODEL.md)).
3. **The job giver chooses who sees a job:** one colleague, an own circle or all checked drivers.
4. **Job givers pay nothing at the start.** They are the scarce side.

| Barrier | How sure? | What to do | Sign that it works |
|---|---|---|---|
| Phone and groups are enough | Assumption, very likely | Links into the groups, a message for each driver | Half of the trial jobs are opened from a link |
| Fear of losing the customer | Assumption | Written rule. Passenger's data only after the agreement | Companies post in a second week |
| "Another app that takes a cut", and money is tight (2.2) | Reported: drivers wanted the apps switched off at Larnaca Airport ([CMP-F112](https://cyprus-mail.com/2026/01/13/larnaca-taxi-drivers-strike-over-uncontrolled-transport-applications)) | One price page, no word of commission, two free jobs | Drivers repeat the price correctly |
| Pick-up outside the own area | Reported: drivers want the base rule in every app ([CMP-F113](https://en.sigmalive.com/larnaca-taxis-strike-over-airport-apps/)). A rural taxi needs a paper with the customers' names ([CMP-F229](https://www.visitcyprus.com/useful-info/transportation/)) | Answers to L1 and B2 first. Only booked passengers with a name, never street or queue | A written answer is on file |
| Fear of records and of the state | Assumption | Say what is stored, how long, and who sees it | Few questions after the first talk |
| Payment between strangers | Reported from abroad (6.4) | Payer, amount and day before the yes | No payment open for more than 7 days |
| Typing, three languages | Observation | Usual routes, paste a message, Greek first | Drivers over 55 post without help |
| The product is not ready | Verified | Repair first, invite later | The targets of 7.3 are reached |

## 10. Enough jobs and cars at the same time

The brief calls this liquidity: the chance that a free car and a job find each other in time. In our model cars and jobs come at random over 16 hours at Larnaca Airport, half for Paphos, half for Limassol. A driver waits up to 90 minutes. We ran 20,000 days. **All inputs are Assumptions.**

| Free cars and jobs a day | Matches a day, strict rule | Jobs that find a driver | Matches if L1 (c) is answered with yes |
|---|---:|---:|---:|
| 5 and 5 | 0.9 | 19 percent | 1.3 |
| 10 and 10 | 3.1 | 31 percent | 4.0 |
| 15 and 10 | 4.4 | 44 percent | 5.3 |
| 20 and 10 | 5.4 | 54 percent | 6.4 |
| 20 and 20 | 9.5 | 47 percent | 11.1 |
| 40 and 40 | 25.5 | 64 percent | 27.9 |

**Strict rule, until question L1 is answered.** A driver takes only trips that start in the base area of the own taxi, or start at an airport and end in this area. So a Paphos taxi takes Larnaca Airport to Paphos, but not Larnaca Airport to Limassol. The last column allows this second trip.

- **Do not spread.** The same 20 cars and 20 jobs over six directions give 4.6 matches instead of 9.5 (CMP-08).
- **Busy hours help only when both sides use them.** With 5 cars and 5 jobs in the six busiest hours 35 instead of 19 percent find each other. If only the jobs are bundled, it falls to 17.
- **What a driver sees.** Chance of at least one new job within two hours: 28 percent with three jobs a day, 43 with five, 67 with ten, 89 with 20 (Calculation, day of 18 hours). Count only the jobs that this driver may take.
- **How many jobs.** The aim is one filled return a week for each driver. When 40 percent of the jobs are filled, 25 drivers need 9 jobs a day, 100 need 36, 250 need 89 and 500 need 179. Our model gives an airport driver 0.4 a week in March, 1.0 in May, 1.6 in August. All others get 0.2 to 0.8 a month ([14](14-GROWTH-STRATEGY.md)).
- **Do not aim at 100 percent.** At Courier Exchange up to 5,000 loads a day find nobody ([CMP-F193](https://courierexchange.co.uk/faqs/)).

**Chicken and egg:** drivers come only for jobs, companies give jobs only when drivers are there. Begin with the companies, they lose nothing while they wait. Accept every route from the first day, but promise, invite and measure in one direction only ([14](14-GROWTH-STRATEGY.md)). Count two weeks of real arrivals before any code, then let a person match by phone. Take booked jobs first. In the evening send one message for each base area: "Tomorrow's jobs on your road". Never invent jobs.

| Gate in 2027 | Jobs and companies | Filled returns and drivers |
|---|---|---|
| 1 (2 February) | Lawyer's written yes, the paper for booked airport pick-ups, 5 companies signed, 5 jobs a day counted | 10 airport drivers checked |
| 2 (17 February) | 3 jobs a day from 3 companies | 3 filled returns |
| 3 (4 March) | 5 active companies | 6 filled returns, 25 checked drivers, 15 of them airport drivers |
| **4 (3 April), stop rule** | 6 jobs a day, own agency at most one third | 25 percent filled, 10 filled returns a week, 10 drivers with two or more in 30 days |
| 5 (31 May) | 11 jobs a day | 40 percent filled for four weeks, 15 drivers with two or more |

Gates 1, 4 and 5 need about twice as many jobs as our market study expects ([14](14-GROWTH-STRATEGY.md)).

**If three of the five numbers of gate 4 are less than half reached, stop building.** A second direction needs a written yes to L1 (b). What to do when a gate stays closed: [17, chapter 12](17-DEVELOPMENT-ROADMAP.md).

## 11. Winning and keeping drivers, and what can be defended

The plan for the first 20 to 1,000 drivers, the channels, the first 90 days and ready words for the taxi rank in Greek: [14](14-GROWTH-STRATEGY.md). All talks and messages: [appendix/14-SCRIPTS-AND-MESSAGES.md](appendix/14-SCRIPTS-AND-MESSAGES.md).

| Problem in winning drivers | Practical solution |
|---|---|
| Drivers distrust apps | Start through people: respected drivers, talks at the rank, one ambassador in each district |
| Larnaca drivers may see Dromos as an attack | Talk first. Offer them to give jobs. With a yes to L1 (a) they can take jobs from Paphos Airport to Larnaca. Ways home from hotels in Paphos and Limassol only after a yes to L1 (b) |
| Rewards bring names, not active drivers | A reward only after the new driver's first finished job |
| Checking papers takes time | One checking day a week, in person, as CABCY does it ([CMP-F091](https://archive.cyprus-mail.com/2020/11/04/cabcy-app-the-cyprus-app-for-booking-a-taxi/)) |

| Risk of losing drivers | First sign | Practical solution |
|---|---|---|
| Two empty visits, and the driver is gone | Alerts are not opened for two weeks | Do not make drivers look. Write only when a job fits |
| Partners call each other directly | The same pair stops after three jobs | That is normal. A flat fee survives it, a commission does not. Offer "my colleague first" |
| Something goes wrong and nobody helps | A complaint is open after 24 hours | One contact person, a short rule for cancelling and not coming |
| A payment is late | The agreed day has passed | A reminder to both, then no new jobs for the payer |
| Too many drivers for each job | Fewer than half of the drivers get a job | Stop inviting in this direction, keep a waiting list |
| Winter | Jobs fall after October | The pass starts only with a job, so nobody pays for an empty month |
| The fee comes too early | Drivers leave with the first bill | First payment after two free jobs |

**Network effects** (each new member makes the board better for the others) are local here. A driver in Nicosia does nothing for a driver at Larnaca Airport, so count members for each direction. The strongest effect comes from companies: ten arrivals a day help every driver on this road. The effect can turn: more drivers without more jobs makes it worse for everybody ([CMP-F200](https://uk.trustpilot.com/review/courierexchange.co.uk)).

**What can be defended (CMP-12).** In the first year very little.

| What we have | Can others copy it? | What to do now |
|---|---|---|
| The code | Yes. The repository is public, and its MIT licence allows copying | Make the repository private, our advice ([17, chapter 11](17-DEVELOPMENT-ROADMAP.md)) |
| Matching, flight tracking, maps | Yes, in months | Build only what the trial needs |
| A list of checked drivers | Partly. A state platform could give this to all | Check more than the licence: insurance, car, kept jobs |
| Written agreements with job givers | Slowly | First priority. Two simple pages |
| A record of kept jobs for each driver | Slowly. It cannot be taken to a rival | Record done, cancelled late and did not come, from the first job |
| Trust of associations and authority | Slowly | Early talks, a small group of drivers as advisers |
| Contracts, privacy, records | It keeps amateurs out | [10-COMPLIANCE.md](10-COMPLIANCE.md) |

If work outside the own district must one day be declared ([CMP-F121](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)), Dromos can prepare this paper for every job (**Future opportunity**). The realistic lead is a steady flow of jobs on one road and trust on both sides. That takes 12 to 24 months (**Assumption**).

## 12. What to adapt, and what not

| Function | Seen at | Priority |
|---|---|---|
| One winner, first to accept | Crossfleet | P0. A time limit for the answer: P1 |
| Papers checked before the first job | CABCY, Crossfleet, London Chauffeurs Hub | P0 |
| Amount, payer and day of payment are required | Chauffeur Connection Group | P0 |
| "The passenger stays your customer", as a written rule | ABVTC | P0 |
| "Towards home" alert: only my road, only my time | Bolt, Uber, in limited form | P1, first by phone |
| Own colleagues: the giver chooses who sees the job | Netivv, iCabbi, Pulpit ([CMP-F185](https://play.google.com/store/apps/details?id=com.pulpit.travel_driver_pulpit&hl=en_US)), VTCnet ([CMP-F182](http://www.vtcnet.com/mgestion.html)) | P1 |
| Link that opens a job, with "free" or "taken" | YourDriverApp ([CMP-F164](https://www.yourdriverapp.com/5448/)), IYC ([CMP-F183](https://iyc.com.tr/)). Drivalty reads Telegram groups ([CMP-F171](https://www.drivalty.io/)) | P1 |
| Pay nothing until it has brought money | FairTaxi | P1 |
| Tomorrow's booked jobs, one evening before | Bolt ([CMP-F237](https://bolt.eu/el-cy/driver/earn/cyprus/limassol/)) | By phone in the trial |
| Jobs that lie on the way, not only at the end: 4.0 instead of 3.1 matches | Own model (chapter 10) | After a yes to L1 (c) |
| Answer with another amount, only for the part between the drivers | Netivv, GetTransfer | P4 |
| Balance of jobs given and taken, fuel partner, deposit against not coming | ABVTC, Bolt ([CMP-F017](https://cyprus-mail.com/2025/08/08/coral-cyprus-partners-with-bolt-to-offer-drivers-upgraded-service-via-shell-petrol-stations)), ScambiaCorse | Not now |

**Do not copy:** job auctions (Blacklane), holding money (GetTransfer), income promises (Bolt), star averages that decide about work (Welcome Pickups), changing fees (Uber).

**Trusted colleagues first** is good as a choice, not as the standard: with 25 drivers a circle splits a thin market. Show jobs that start within three hours to everybody at once.

**Your priority table** is answered line by line in [19, chapter 2](19-FEATURE-BACKLOG.md). The competitors support your four P0 wishes. Voice is P4 now: "paste the message" helps more. Flight tracking is P2: Bolt already has it. A simple account for job givers is P1, the hotel portal waits. "Fuel saved" is wrong: a filled return burns the same fuel.

## 13. Corrections to our own documents

The sources contradict or do not support 32 statements in four older documents, and texts in the app (MKT-13). Correct them before anybody shows these papers to an association, a ministry or an investor. The complete list is in [part 3 of the appendix](appendix/SOURCES-03-COMPETITORS-AND-MARKET.md). The most important ones:

| Where | What it says | What the sources say |
|---|---|---|
| `docs/cyprus-taxi-empty-leg-strategy.md:66` | Bolt came in 2022 | April 2018, then under the name Taxify ([CMP-F005](https://archive.cyprus-mail.com/2018/04/23/taxi-app-launching-wednesday-expected-revolutionise-cab-service-cyprus/)) |
| Same file, `:76, 190` | Protests about Bolt's commission | The protest of October 2023 was about bus lanes and unlicensed taxis ([CMP-F119](https://cyprus-mail.com/2023/10/02/taxi-drivers-protest-in-nicosia/)). The strikes of 2026 were about unlicensed cars and app cars from other districts ([CMP-F112](https://cyprus-mail.com/2026/01/13/larnaca-taxi-drivers-strike-over-uncontrolled-transport-applications), [CMP-F114](https://cyprus-mail.com/2026/01/20/taxi-drivers-on-strike), [CMP-F116](https://cyprus-mail.com/2026/03/10/taxi-drivers-stage-strike-in-nicosia-over-pirate-taxis-and-rising-costs)) |
| Same file, `:72` | 40 to 60 percent of airport trips come back empty | No source. About 30 percent over all taxi work ([MKT-F042](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)) |
| Same file, `:175`, and `docs/regulatory-legal-brief.md:73` | "2006 Motor Transport Law" | Not found. Law 9/1982 ([MKT-F034](http://www.cylaw.org/nomoi/enop/non-ind/1982_1_9/full.html)) and the fare order K.D.P. 79/2021 ([MKT-F067](https://www.cylaw.org/KDP/data/2021_1_79.pdf)) |
| `src/app/pricing/page.tsx:14, 27, 43`, `src/app/app/upgrade/page.tsx:19, 30, 44`, `src/app/app/earnings/EarningsClient.tsx:104` | Commission of 15, 8 and 3 percent beside "no commission games" (`page.tsx:70`) | 15 percent is exactly Bolt's rate. One leftover number destroys the main promise (BE-18) |

## 14. Findings

Evidence, solution and proof of each finding: [FINDINGS-REGISTER.md](FINDINGS-REGISTER.md). IDs in brackets were merged into the first one. "Decision": no developer needed. LCA is Larnaca Airport.

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| LEG-01 (CMP-05, MKT-04) | P0 | The core trip of the product, a paid ride home from another district, has no confirmed legal basis | 3 to 6 (you), and a lawyer | 2.6 |
| LEG-02 (CMP-15, MKT-01, MKT-03) | P0 | The product cites a law that was not found and calls its own price band "legal" | 6 to 10 | 2.4, 13 |
| LEG-05 (MKT-06) | P0 | Taxi class, base area, vehicle licence, insurance and expiry dates are not recorded, and two classes in the form do not exist in the law | 16 to 28 | 2.2, 2.3 |
| BE-05 (CMP-11) | P0 | The licence check and the suspension of a driver must be complete before real drivers join (details private) | 10 to 18 | 8 |
| CMP-02 | P0 | Today Dromos cannot beat a group chat on any point that matters to a driver | Sum of the P0 repairs | 7 |
| CMP-03 | P1 | 9.99 euros fits what drivers pay abroad. With one filled return a month, 19.99 and 29.99 cost more than Bolt's 15% | Decision | 6.3 |
| CMP-08 | P1 | The same volume spread over six directions gives about half of the matches | Decision | 10 |
| CMP-10 | P1 | Software cannot enter an existing WhatsApp group | 4 to 8 | 7.1, 7.4 |
| CMP-16 | P1 | The demand side comes last in the plan (P2) | 8 to 16 | 9 |
| MKT-02 | P1 | The meter tariff in the code is out of date. Night starts at 23:00 instead of 20:30, extras are missing, and an airport is treated like the town next to it | 4 to 8 | 2.4 |
| MKT-07 | P1 | Pick-up places at LCA changed on 7 August 2026, and booked passengers need a voucher. The app has no field for either | 2 to 4 | 2.6 |
| MKT-09 | P1 | The base and the optimistic case need 18% and 72% of all taxi trips on the three routes | 1 to 2 | 2.9 |
| MKT-10 | P1 | November to March has 25% of the passengers. In February the same members offer less than half of the yearly average | Decision | 2.5 |
| MKT-11 (CMP-01) | P1 | The most important inputs are not measured: empty returns, the usual share between drivers, taxi share at the airports | 6 days (you), about 800 euros | 2.8, 2.9 |
| BE-11 (CMP-09) | P1 | One table mixes "I have an empty car" with "I have a passenger", and three of the five business situations cannot be expressed | 40 to 70 | 9 |
| BE-18 (CMP-07) | P1 | Prices shown, prices charged and features sold do not match, and the beta switch has no effect | 4 to 8 | 13 |
| UX-42 (MKT-14) | P1 | The words of the app are not the words of Cyprus drivers: leg, claim, handoff (with two meanings), seller, buyer, tenant | 4 to 8 | 2.6 |
| CMP-12 | P2 | Little in Dromos is hard to copy | 1 day (you) | 11 |
| CMP-13 | P2 | Flight tracking is no longer special | Decision | 8 |
| MKT-08 (CMP-06) | P2 | The number of taxis limits the number of paying drivers | Decision | 2.9 |
| LEG-26 (CMP-04, MKT-05) | P2 | Rules for platforms are planned and nobody watches them | 4 to 8 (you) | 2.7 |
| OPS-14 (CMP-14, MKT-13) | P2 | README, runbook, security policy and settings example contain wrong statements | 5 to 10 | 13 |
| MKT-12 | P3 | The largest airport stream, LCA to Ayia Napa and Protaras, is not among the three routes | Decision | 2.9 |

## 15. What could not be checked, and what is missing for it

| Open point | What settles it |
|---|---|
| Driver groups in Cyprus: number, size, jobs a day | Talks with 15 drivers ([02, test plan](02-BUSINESS-MODEL.md)) |
| Share of passengers in taxis, empty ways home, the usual amount between two drivers | Driver diaries, a count at the airport, talks with companies ([14, tests](14-GROWTH-STRATEGY.md)) |
| Booked pick-up by a taxi from another district, name and hours on the voucher | The first letter to the lawyer, B1 and B2 in [10, chapter 22](10-COMPLIANCE.md) |
| Are the fares of 2021 still valid, also for booked transfers? One search answer hints at other amounts for Paphos | B5, and the price list of the airport operator ([MKT-F186](https://www.hermesairports.com/media/cms/Larnaca_Airport__Final__square2_BCB4D020A7CF8.pdf)). Open it before you load a fare |
| The new taxi law after 6 July 2026, the register of platforms | L5 and B6 |
| Number of working drivers, list of registered apps | Road Transport Department |
| Commission of Hop, Alfa, iMove, Talixo, Mozio and iGo, the Cyprus rate of Welcome Pickups, whether inDrive still works here | One call by a licensed driver who asks to join |
| Bolt's "towards home" filter in Cyprus, its number of drivers, VAT on the 15 percent | A driver who uses Bolt |
| WhatsApp's own rules for software in groups | The message provider, in writing |
| Whether companies pay outside drivers the full official fare, and when | Ten talks with companies ([questions](appendix/02-TEST-PLAN.md)) |
| What drivers in Cyprus will pay | Payment test in June 2027 ([13](13-MONETIZATION.md)) |
| The strike announced at Paphos Airport for 25 September 2026 ([MKT-F141](https://pafospress.com/aerodromio-pafoy-se-ep-aoriston/)) | The drivers' representatives |
