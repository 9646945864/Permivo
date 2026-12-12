# Weekly county update - 2026-12-12

**This run is partial.** The Firecrawl connector ran out of its daily credits after about 70 of the 238 distinct URLs. The credits reset around 2026-12-12 21:13 UTC. Mecklenburg, Catawba, Cabarrus, Union, Robeson, Wake, Guilford, Buncombe, Durham, Johnston and Pitt were checked. Gaston, Iredell, Lincoln and all 86 directory counties were not checked. The run did not switch to a different fetch tool, because the task names Firecrawl and live fetches (maxAge 0). One day's free allowance covers only about 70 URLs, so a full weekly check needs more credits, or the counties need to be checked in turns over several days.

## What changed

No value changed on any checked page, so no entry was edited and no checkedOn date was moved.

One edit is not from a source page:
- Robeson, fact on the county notice of November 20, 2026 (data/rules.ts): the staff member's name was removed, as the no-staff-names rule requires. The title and phone (Code Enforcement Officer, 910-272-6521) are kept.

## Sources disagree / needs review

Added to data/rules.ts as "Sources disagree" facts dated 2026-12-12:
- **Cabarrus, lien agent threshold.** The Plan Review page still says "$30,000 or more" (https://www.cabarruscounty.us/Government/Departments/Construction-Standards/Plan-Review). The county requirements sheet says "$40,000 or greater" (https://www.cabarruscounty.us/files/assets/public/v/7/construction-standards/documents/residential-upfit-or-accessory.pdf). The existing fact treats $30,000 as outdated, but a live county page still shows it.
- **Union, office suite.** The county page and portal give Suite 47 (https://www.unioncountync.gov/government/departments-a-e/building-code-enforcement). The Town of Indian Trail guide gives Suite 36 (https://www.indiantrail.org/DocumentCenter/View/261/Residential-Accessory-Structures-and-Additions). The town guide is probably out of date.
- **Catawba, county zoning phone.** The permit information page gives 828-465-8399 (https://catawbacountync.gov/county-services/utilities-and-engineering/building-services/permit-services/permit-information/). The older procedures handout gives 828-465-8380 (https://www.catawbacountync.gov/site/assets/files/5316/procedu_for_res_dwell.pdf). `confirmWith` uses 8380.
- **Catawba, town planning phones (T4).** The web page matches T4. The older handout gives different numbers for Claremont, Catawba, Newton, Maiden and Long View. The web page lists 828-466-7260 for both Claremont and the Town of Catawba, which may be a county typo.
- **Robeson, local permit contact line.** The county notice gives 910-272-6521 (https://www.robesoncountync.gov/single-post/changes-to-nc-building-code-administration). The Community Development page lists the same contact under a different title at 910-272-6543 (https://www.robesoncountync.gov/communitydev).

Needs a human look (left unedited):
- **Union U8.** The posted Development Ordinance now reads "With Amendments through 11/16/2026" (U8 says through July 1, 2021): https://www.unioncountync.gov/home/showpublisheddocument/1224/638700480350370000. Tables 5-2 and 5-3 (U9) still match. Sections 35.010 and 35.020 (U8) and Table 100-1 (U9's 4 ft projection limit, U10) were not re-read. The note was left alone so it does not suggest those values were checked against the new edition.
- **Catawba, new state fee.** A county notice (https://catawbacountync.gov/county-services/utilities-and-engineering/building-services/notice-of-state-regulatory-permit-fees/) says that from Jan 1, 2027 the state adds $25 to residential building permits and $10 to each trade permit. This affects fact 30 and rules T7, T9, T11 and T12.
- **Catawba, fee schedule link.** The Permit Services and Plan Review pages now link /site/assets/files/10636/fee_schedule.pdf instead of /11750/fy27_fee_schedule.pdf. The FY27 file still loads and matches. The 10636 file was not read.
- **Catawba, facts 37 and 38.** The values are unchanged but now appear on .../permit-services/, not on .../permit-information/ (their sourceUrl).
- **Mecklenburg R14.** The city FY2027 fee PDF also lists an Urban Forestry Tier 3 fee of $405, which the entry does not include.
- **Mecklenburg R7.** The city permitting page now lists "Garage with ADU" and "Detached Accessory Structure (greater than 12 feet in any dimension)", with no plain "Garage". The LDIRL Applicant Guide still lists Garage.
- **Cabarrus.** The Zoning Division page no longer shows the zoning fee schedule ($225/$275/$150, doubled fees; fact 31, C2, C12). The "100 MB max, no encrypted files" part of C8 is not on the Plan Review page.
- **Union.** Fact 1: the county page now lists only the Aug 1, 2026 fee schedule. Its "View Fees" tile links an older document version (11800/639183631661927852). U4: the $125 inspection fee, the site plan and the 12-month validity are not on the septic systems page.
- **Robeson.** The second set of hours in fact 2 ("elsewhere, 8:30 am to 5:00 pm") is no longer on the page. Only 8:15 am to 5:15 pm is given.
- **Guilford.** The hours fact (Mon-Fri 8 to 5) is no longer on the page. "Deck or porch greater than 36 sq ft requires a separate building permit" now appears only in the manufactured home inspection list.

Pages that moved (the old sourceUrl redirects; the content still matches):
- Mecklenburg: charlottenc.gov/planning/ZoningAdministration/Pages/Zoning%20Permitting.aspx -> https://www.charlottenc.gov/Growth-and-Development/Planning-and-Development/Zoning/Permitting
- Robeson: /departments/community-development/ -> https://www.robesoncountync.gov/communitydev
- Wake: fee schedule -> https://www.wake.gov/departments-government/permits-and-inspections/permits-inspections-fee-schedule
- Guilford: /our-county/inspections -> https://www.guilfordcountync.gov/government/departments-and-agencies/inspections, and demo-permits -> .../inspections/permit-guidance#DemoPermits-1960
- Durham: -> https://dconc.gov/PublicSite/Departments/CityCountyBuildingandSafety
- Cabarrus: Zoning-Permitting -> https://www.cabarruscounty.us/Government/Departments/Planning/Zoning-Division/Zoning-Permitting, and plan-review-instructions.pdf -> https://www.cabarruscounty.us/files/assets/public/v/3/construction-standards/documents/plan-review-instructions.pdf
- Union: department-resources -> https://www.unioncountync.gov/business/development-services
- Pitt: /371/Permitting-Center -> https://www.pittcountync.gov/371/Permitting-and-Inspections

## Could not be checked

Broken or missing pages:
- Buncombe office page https://www.buncombecounty.org/Governing/Depts/Permits/Permitting.aspx: it redirects to buncombenc.gov and returns 404. A possible replacement is https://www.buncombenc.gov/Directory.aspx?did=72 (not fetched). The hours, the 4 pm cutoff, the decks listing and the town coverage facts could not be checked.
- Cabarrus homeowners permit guide https://www.cabarruscounty.us/files/assets/public/v/1/construction-standards/documents/homeowners-permit-guide.pdf: 404. Facts 20 and 39 use it, and the text-to-schedule number is unverified.
- Cabarrus https://cabarruscounty.us/Government/Departments/Planning/Zoning-Division/ZoningEnforcement-FAQ (without www): redirects to the home page. The www version loads and confirms facts 32-34, C3, C4 and C9. Consider adding www to the sourceUrl.
- Union old fee schedule https://unioncountync.gov/home/showpublisheddocument/5292/637854590328200000: 404. This is the Jan 2020 schedule in fact 27, already treated as replaced.

Long PDFs, only partly read:
- Cabarrus development ordinance (385 pages): sections 6-14, 7-3, 12-3 and 12-4 (C10, C11, facts 28-30) were not read.
- Cabarrus 2025 commissioners agenda (1121 pages): the fee item text for fact 24 was not read.
- Catawba UDO: the adoption date in fact 22 is on a page past 200 and was not read.
- Mecklenburg deck brochure: the viewer page showed no text, so its download PDF was read instead.

Not fetched because the Firecrawl credits ran out:
- Pitt: DocumentCenter/View/1086 (permit process brochure; the first try also hit a proxy error), View/796 (building codes ordinance) and View/806 (zoning ordinance).
- Gaston, Iredell and Lincoln: all of their URLs.
- All 86 directory counties in data/countyDirectory.ts. Batches Alamance-Brunswick and Burke-Cleveland were tried and refused for lack of credits. Columbus through Yancey were not started.

## Open questions waiting on county replies

Gmail was searched for county mail from the last 30 days. Mecklenburg writes from mecklenburgcountync.gov, so that domain was searched as well as mecknc.gov.
- **Union: cost or size exemption for decks, garages and accessory buildings.** Still open. The only reply (Nov 24) said a stand-alone deck, garage or accessory structure needs a permit, and passed the exemption question to the code enforcement supervisor. Nothing new since.
- **Mecklenburg: deck and garage review times.** Still open. The county's last reply was on Nov 23, and the "about 3 weeks" county process figure is already recorded. Nothing new since.
- **Cabarrus: office location.** Still open. The county's last reply was on Nov 17. Nothing new since.

## Gmail drafts created

None.

## Counts

- Counties checked: 11 of 100 (Mecklenburg, Catawba, Cabarrus, Union, Robeson, Wake, Guilford, Buncombe, Durham, Johnston, Pitt)
- URLs fetched: about 73 of 238 distinct URLs
- Values confirmed unchanged: 240
- Changed values: 0. Conflicts recorded: 5. Pages that could not be reached: 4 broken, plus about 165 not fetched because the credits ran out
