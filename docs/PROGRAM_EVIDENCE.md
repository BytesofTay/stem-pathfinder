# Program evidence seed

The first 11 records were checked on October 21, 2026; 21 more were added on December 19, 2026. This file documents the manually reviewed program records in `lausd_magnet_app/web/program_evidence.js`.

This is a collection of 32 program records (32 of the 180 magnet campuses), not a complete LAUSD magnet program catalog. Campus records from CDE and program facts answer different questions. CDE supplies a campus identifier, name, address, and grade span; an official school or LAUSD program page supplies the program focus. A campus can host several programs, each with different application choices. The campus directory’s grade span is not a guarantee that every program accepts every grade.

## Data contract

`PROGRAM_EVIDENCE` is an array, so multiple program records may reference the same school. Each record has:

- `schoolId`: the campus’s 14-digit CDE CDS code, stored as a string.
- `schoolName`: the exact school name in the refreshed CDE campus directory, retained for readable reconciliation.
- `programName`: the program identity supported by the official source.
- `interests`: a conservative subset of `science`, `tech`, `medical`, `engineer`, and `arts` supported by program content.
- `description`: a short paraphrase of the reviewed source.
- `descriptionEs`: a plain-Spanish translation of the same facts. Official English program and institution names are retained.
- `sourceUrl`: the official school or LAUSD page supporting that paraphrase.
- `checkedAt`: the date the source was reviewed; it does not imply that an undated page was updated that day.
- `eligibilityNote` and `eligibilitySourceUrl` (optional): material application caveats, with a separate source when necessary.
- `eligibilityNoteEs` (present whenever `eligibilityNote` exists): the same application caveat in Spanish.
- `offCampus`, `locationNote`, and `locationNoteEs` (optional): a documented exception where the program operates away from its directory campus. An `offCampus: true` record must show this caveat and must not use the directory campus as its program Directions destination.

Read the source before adding or changing a tag. A word in a campus name, ordinary required science classes, devices issued to students, or a general extracurricular list alone must not be used to label every program at that campus. `tech` refers to technology learning, such as programming or digital citizenship; a medical-technology device alone does not make a computing program. This seed does not assign ratings, admission chances, commute times, transportation eligibility, or guarantees of seats, courses, certificates, internships, or college credit.

## Reviewed records

All sources below are operated by the school or LAUSD. Records checked on December 19, 2026 are in the second table. Descriptions are paraphrases. Tags describe the particular documented program and do not rank schools.

| CDE CDS code / campus | Program and supported interests | Evidence reviewed and limits |
| --- | --- | --- |
| `19647330133736` / Science Academy STEM Magnet | Science Academy; science, technology, engineering | The [2026–27 school profile page](https://scienceacademy.lausd.org/apps/pages/TSASchoolProfile) links the [current profile PDF](https://4.files.edl.io/eb22/10/01/26/202758-cfb14674-a810-4781-9ae4-9e7a4507756c.pdf). Page 1 explicitly describes integrating science, technology, engineering, and mathematics; page 2 lists programming/game design and robotics. The same profile states that academic prerequisites and a mandatory assessment precede the lottery. The [admissions FAQ](https://scienceacademy.lausd.org/apps/pages/index.jsp?uREC_ID=4366641&type=d&pREC_ID=2567965) confirms that gifted identification alone does not qualify an applicant. |
| `19647330128710` / Dr. Sammy Lee Medical and Health Science Magnet Elementary | Dr. Sammy Lee; science, medical | [Our Magnet Program](https://leemedes.lausd.org/apps/pages/index.jsp?uREC_ID=3794958&type=d&pREC_ID=2525857) describes human body systems, anatomy, physiology, inquiry, student projects, and classroom visits from CHLA doctors. No claim about gifted admission or a guaranteed medical career is inferred. |
| `19647330130997` / Sylmar Biotech Health and Engineering Magnet | Sylmar Biotech; science, medical, engineering | The [principal’s message](https://sbhem.lausd.org/apps/pages/index.jsp?uREC_ID=4388281&type=d&pREC_ID=2597472) describes biotechnology, health and engineering coursework; project-based learning; labs; and Mission College classes. Reported past internships and certificates are not promised to every student. |
| `19647330137083` / University Pathways Medical Magnet Academy | UMED; science, medical | The official [school home page’s About Us section](https://umedmag.lausd.org/) describes medical coursework, patient care, research, a virtual anatomy table, and simulation manikins. The [LAUSD CTE program page](https://ctelinkedlearning.lausd.org/apps/pages/index.jsp?uREC_ID=3803889&type=d&pREC_ID=2578780) independently lists health science/medical technologies and patient care. A medical device does not by itself justify a computing/technology-interest tag. |
| `19647336058382` / Orville Wright Engineering and Design Magnet | Wright Engineering and Design (STEAM); technology, engineering | The [CTE pathway page](https://wrightms.lausd.org/apps/pages/index.jsp?uREC_ID=4422382&type=d&pREC_ID=2657037) describes engineering design, robotics, building products, and programming. This is an elective pathway, not a guarantee of a particular elective placement. [Applying to Wright](https://wrightms.lausd.org/apps/pages/index.jsp?uREC_ID=4184457&type=d&pREC_ID=2504113) distinguishes Wright Eng/Des (STEAM) from Wright Gifted, which requires gifted identification or school verification. |
| `19647331939040` / Venice Senior High | STEMM Magnet; science, technology, medical, engineering | [About the STEMM Magnet](https://venicehs.lausd.org/apps/pages/STEMM) says admitted students choose Engineering or Biomedical Science and describes programming, 3-D modeling, human-body systems, and medical interventions. These are pathways within the STEMM magnet, not two independent magnet applications. Other Venice programs are not labeled STEMM. |
| `19647331995448` / Francisco Bravo Medical Magnet High | Bravo Medical Magnet; medical | [Magnet Office](https://bravomedhs.lausd.org/apps/pages/index.jsp?uREC_ID=3800696&type=d&pREC_ID=2460573) describes the medical magnet and health-institution partnerships. It explicitly says there are no screening procedures except LAUSD residency and that applicants go through Choices selection. No acceptance guarantee is inferred. Science is not separately tagged solely because this is a medical magnet. |
| `19647331936350` / North Hollywood Senior High | Biological Sciences/Zoo Magnet; science | The school’s [Biological Sciences/Zoo Magnet page](https://northhollywoodhs.lausd.org/apps/pages/index.jsp?uREC_ID=4192124&type=d&pREC_ID=2505670) specifies biological/animal studies and research near the Los Angeles Zoo. It states this program is away from the main campus and linked by shuttle. The general campus map marker must not be presented as this program’s instructional site or a reliable commute destination. Other North Hollywood magnets are not included in this record. |
| `19647331939305` / George Washington Preparatory High | STEAM Magnet; science, technology, engineering, arts | The [STEAM Magnet program description](https://washingtonprephs.lausd.org/apps/pages/index.jsp?uREC_ID=3755455&type=d&pREC_ID=2437110) explicitly names all four interests and says the magnet center shares the comprehensive high school’s campus and extracurricular activities. Community-college study is described as an opportunity, not guaranteed enrollment or credit. |
| `19647336017933` / Lomita Math/Science/Technology Magnet | Lomita STEAM Magnet; technology | [Magnet Information](https://lomitaes.lausd.org/apps/pages/index.jsp?uREC_ID=4239209&type=d&pREC_ID=2514817) specifically describes digital citizenship, project-based learning, and a one-to-one device program. Only technology is tagged. The campus/program name alone is insufficient to add science, engineering, or arts without more specific current evidence. |
| `19647330106997` / Orthopaedic Hospital | Orthopaedic Hospital Medical Magnet; science, medical | [Ortho High — About](https://sites.google.com/lausd.net/orthoprojects/about) describes biotechnology/public-health pathways, medical-themed projects, volunteer and internship opportunities, and Trade-Tech courses. This LAUSD Google Site is reached through the official [school home page](https://www.orthovipers.org/) → Linked Learning, CTE, and Project Based Learning. Availability is not guaranteed for each student. |

### Added December 19, 2026

These records were drafted from pages read on December 19, 2026. Where a school's own site is not on `lausd.org`, the record cites the district's [School Explorer](https://explore.lausd.org/) profile instead, so every source stays on an official LAUSD domain. Several records rest on a mission or overview statement rather than a course list; the limits column says so.

| CDE CDS code / campus | Program and supported interests | Evidence reviewed and limits |
| --- | --- | --- |
| `19647336017503` / Haskell Elementary STEAM Magnet | Haskell STEAM Magnet; science, technology, engineering, arts | [About us](https://haskelles.lausd.org/apps/pages/index.jsp?uREC_ID=3797827&type=d&pREC_ID=2725860) describes a self-contained K–5 STEAM magnet with regular music, art, engineering, and computer science classes. |
| `19647336016083` / Brentwood Science | Brentwood Science Magnet; science, technology | [Special Programs](https://brentwoodsm.lausd.org/apps/pages/index.jsp?uREC_ID=3773904&type=d&pREC_ID=2445073) describes two full-time science teachers and hands-on labs in earth, physical, life, and computer science (robotics) for every K–5 student. The GATE and orchestra programs on the same page are not tagged. |
| `19647336016372` / Carthay Elementary Of Environmental Studies Magnet | Carthay Environmental Studies Magnet; science | [About](https://carthayes.lausd.org/apps/pages/index.jsp?uREC_ID=3801497&type=d&pREC_ID=2460919) describes environmental studies combining the sciences and humanities, and a Garden Science program. The school site moved from carthaycenteres.lausd.org to carthayes.lausd.org. |
| `19647336016513` / Clifford Street Elementary Math & Technology Magnet | Clifford Street Math & Technology Magnet; technology, engineering | The [computer science / makerspace page](https://cliffordstes.lausd.org/apps/pages/index.jsp?uREC_ID=3815920&type=d) describes design thinking, prototypes, Minecraft Education, and cardboard engineering with 3-D printed parts. |
| `19647331932128` / Crenshaw STEMM Magnet | Crenshaw High School Magnet; science, technology, medical, arts | The district [School Explorer profile](https://explore.lausd.org/school/1859601/Crenshaw-Magnets:-Science-Tech-Engineer-Math-&-Medicine) describes a full magnet whose pathways include science and technology, sports medicine, visual and performing arts, and business. The school's own site (crenshawhs.org) is not on an LAUSD domain and is not cited. Engineering is not tagged because the district profile does not describe it. |
| `19647336017230` / Garvanza Technology and Leadership Magnet | Garvanza Technology and Leadership Magnet; technology | [Technology and Leadership Magnet](https://garvanzaes.lausd.org/apps/pages/index.jsp?uREC_ID=3801738&type=d&pREC_ID=2461507) describes an Instructional Technology Initiative practitioner school with technology integration and an Innovation Lab. Devices alone would not earn the tag; the Innovation Lab and ITI status do. |
| `19647336017271` / Glassell Park STEAM Magnet | Glassell Park STEAM Magnet; science, technology, engineering, arts | [Mission](https://glassellparkes.lausd.org/apps/pages/index.jsp?uREC_ID=4371328&type=d&pREC_ID=2573537) names all five STEAM areas and an environmental-literacy vision. Mission statement only; no course list was found. |
| `19647331933001` / King/Drew Medical Magnet High | King/Drew Medicine and Science Careers Program; science, medical | The district [School Explorer profile](https://explore.lausd.org/school/1872701/King-Drew-Senior-High-Medicine-and-Science-Magnet) describes the Medicine and Science Careers Program and experience-based learning in hospitals, clinics, research labs, and university facilities. The school's own site (kingdrew.net) is not cited. |
| `19647336017974` / Los Feliz STEMM Magnet | Los Feliz STEMM Magnet; science | [Science lab page](https://losfelizes.lausd.org/apps/pages/index.jsp?uREC_ID=3798220&type=d&pREC_ID=2457760) describes two full-size science labs and hands-on experiments. A coding page exists but describes a 2021 Hour of Code, so technology is not tagged. No medicine evidence was found despite the campus name. |
| `19647336057897` / Luther Burbank Middle School STEAM Magnet | Luther Burbank Arts/Tech/Community Magnet; arts | [Arts/Tech/Community Magnet](https://burbankms.lausd.org/apps/pages/index.jsp?uREC_ID=4480438&type=d&pREC_ID=2711578) is the school's current name for the program. Electives are mostly arts; one makerspace elective does not earn a technology tag. The campus's separate Police Academy magnet is not covered. |
| `19647330122333` / Math, Science, & Technology Magnet Academy at Roosevelt High | MSTMA; science, technology, engineering | [Mission & Vision](https://mstma-roosevelths.lausd.org/apps/pages/index.jsp?uREC_ID=4366453&type=d&pREC_ID=2566682) describes an interdisciplinary STEM magnet with humanities courses and technology use across core subjects. Mission statement only. |
| `19647331931070` / Mid-City's Prescott School of Enriched Sciences | Mid-City's Prescott; science | The district [School Explorer profile](https://explore.lausd.org/school/1350001/Mid-city-PSES-Mag) describes problem-based learning in life, earth, and physical science for grades 1–5. The school's own site (mcpmagnetschool.org) is not cited. |
| `19647336019046` / San Pascual STEAM Magnet | San Pascual STEAM Magnet; science, technology, engineering, arts | [STEAM Magnet Program](https://sanpascuales.lausd.org/apps/pages/index.jsp?uREC_ID=3812700&type=d&pREC_ID=2512460) describes integrated STEAM projects, a Design Lab for engineering and design, and a Robotics Room for computer science. |
| `19647330124412` / Sotomayor Arts and Sciences Magnet | Sotomayor Arts and Sciences Magnet; science, arts | [Our School](https://sotomayor.lausd.org/apps/pages/index.jsp?uREC_ID=4373692&type=d&pREC_ID=2576153) lists art, agriscience, technical theater, theatre, and music electives and AP math and science. The [CTE Agriscience page](https://sotomayor.lausd.org/apps/pages/index.jsp?uREC_ID=4373727&type=d&pREC_ID=2576189) describes a student-run 1.75-acre farm. |
| `19647336019343` / Stonehurst STEAM Magnet | Stonehurst STEAM Magnet; science, technology, engineering, arts | [About Us](https://stonehurstes.lausd.org/apps/spotlightmessages/18804) describes integrated, hands-on STEAM learning. General statement only. [Stonehurst Elementary](https://stonehurstes.lausd.org/apps/pages/index.jsp?uREC_ID=3813251&type=d&pREC_ID=2466564) says the magnet serves grades 1–5, which the record states as an eligibility note. |
| `19647336019798` / Vintage Math/Science/Technology Magnet | Vintage Math/Science/Technology Magnet; science, technology, engineering | [STEM Focus](https://vintagees.lausd.org/apps/pages/index.jsp?uREC_ID=4359013&type=d&pREC_ID=2557400) describes a K–5 program integrating all four STEM areas through inquiry and project-based learning. |
| `19647336058077` / Washington Irving Middle School Math, Music and Engineering Magnet | Irving STEAM Magnet; science, technology, engineering, arts | [Vision and Mission](https://irvingmag.lausd.org/apps/pages/index.jsp?uREC_ID=3816895&type=d&pREC_ID=2468918) describes a STEAM curriculum with design thinking, technology integration, and project-based learning. Mission statement only. |
| `19647331939479` / WESM Health/Sports Medicine | WESM Health & Sports Medicine Magnet; science, medical | [Health & Sports Medicine Magnet](https://westchesterhs.lausd.org/apps/pages/index.jsp?uREC_ID=4287062&type=d&pREC_ID=2525284) describes a curriculum connecting athletics to biology and health-career events. The other two Westchester magnets are not covered. |
| `19647336019905` / Western Avenue Technology Magnet | Western Avenue T.E.C.H. Magnet; technology | The [school home page](https://westerntechmagnet.lausd.org/) lists a K–5 coding curriculum, a makerspace and STEM lab, and digital literacy. The directory's old site (westernavees.lausd.org) shows "Not Available." Homepage list only. |
| `19647336058374` / Wilmington Middle School STEAM Magnet | Wilmington Middle School STEAM Magnet; science, technology, arts | [STEAM Electives](https://wilmingtonms.lausd.org/apps/pages/index.jsp?uREC_ID=4179695&type=d) lists robotics, digital arts, science explorations, marine science, forensics, and arts electives "recently offered or currently being offered." Electives can change. |
| `19647336019996` / Windsor Hills Math Science | Windsor Hills Math/Science/Aerospace Magnet; science, engineering | [Our School Upon the Hill](https://windsormagnet.lausd.org/apps/pages/index.jsp?uREC_ID=3813927&type=d&pREC_ID=2467849) describes a STEM maker space for designing and testing builds, and a Black Wings Museum with flight simulators and a wind tunnel. Robotics appears only in an activities list, so technology is not tagged. |

### Checked December 19, 2026 and not added

- `19647330125096` / Academy for Enriched Sciences: only a generic mission statement was found; no program page.
- `19647331932896` / Arroyo Seco Museum Science: the program is museum studies (museum roles, California history, Autry partnership), not laboratory science, so no interest tag fits.
- `19647331932987` / John H. Francis Polytechnic: the Math, Science and Technology Magnet is described only on polyhigh.org, which is not an LAUSD domain, and the district School Explorer profile lists no magnet program for the campus.

## Known scope gaps

- CDE’s campus-level `Magnet = Y` filter is not a complete directory of magnet centers. For example, the official [Roy Romer STEM Magnet](https://royromerms.lausd.org/apps/pages/index.jsp?uREC_ID=4151408&type=d&pREC_ID=2500520) and [Webster STEAM Magnet Center](https://websterms.lausd.org/apps/pages/index.jsp?uREC_ID=4373403&type=d&pREC_ID=2575525) have live program pages, while their campus rows are not in the current filtered seed. This file does not invent campus records to fill that gap.
- An unreviewed campus/program is **not** evidence that it lacks STEM opportunities. The product should say that program details have not been reviewed, and continue to offer the official school link.
- Program pages can retain old application dates. Annual Choices deadlines belong in separately verified district application guidance, not in these persistent program descriptions.
- Refresh the official program sources before each application season. Recheck any material eligibility, location, or curriculum claim when a source changes; remove unsupported claims rather than guessing.

## Reproducible validation

Run from the repository root after either the campus snapshot or program records change. This checks every record against the refreshed campus snapshot, validates source/date and bilingual field consistency, and rejects markup, control characters, non-official program URLs, and scoring fields. All program data is plain text; render it with `textContent` or escape it at the HTML boundary. These checks do not replace reading the linked sources or confirming future course and seat availability.

```sh
node --check lausd_magnet_app/web/program_evidence.js
node <<'NODE'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = vm.createContext({});
const web = 'lausd_magnet_app/web/';
vm.runInContext(fs.readFileSync(web + 'schools_data.js', 'utf8'), context, { timeout: 1000 });
vm.runInContext(fs.readFileSync(web + 'program_evidence.js', 'utf8'), context, { timeout: 1000 });
const { schools, programs, metadata } = vm.runInContext(
  '({schools: SCHOOLS_DATA, programs: PROGRAM_EVIDENCE, metadata: SCHOOL_DATA_SOURCE})',
  context
);
assert.equal(metadata.checkedAt, '2026-10-21');
assert.equal(new URL(metadata.sourceUrl).hostname, 'data.ca.gov');
const byId = new Map(schools.map(school => [school.id, school]));
const tags = new Set(['science', 'tech', 'medical', 'engineer', 'arts']);
const seen = new Set();
const officialProgramUrl = value => {
  const url = new URL(value);
  assert.equal(url.protocol, 'https:');
  assert.equal(url.username + url.password, '');
  assert(
    url.hostname === 'lausd.org' || url.hostname.endsWith('.lausd.org') ||
    (url.hostname === 'sites.google.com' && url.pathname.startsWith('/lausd.net/')),
    `Non-official program source: ${value}`
  );
  assert(!/[<>\u0000-\u001f\u007f]/u.test(decodeURIComponent(value)));
};
for (const program of programs) {
  const campus = byId.get(program.schoolId);
  assert(campus, `Unmatched program campus: ${program.schoolId}`);
  assert.equal(campus.name, program.schoolName);
  assert.equal(campus.cds_code, program.schoolId);
  assert.equal(campus.magnet, true);
  assert(/^\d{14}$/u.test(program.schoolId));
  const key = program.schoolId + ':' + program.programName;
  assert(!seen.has(key), `Duplicate program: ${key}`);
  seen.add(key);
  assert(program.interests.length > 0);
  assert.equal(new Set(program.interests).size, program.interests.length);
  program.interests.forEach(tag => assert(tags.has(tag)));
  for (const field of ['programName', 'description', 'descriptionEs']) {
    assert.equal(typeof program[field], 'string');
    assert(program[field].trim().length > 0);
  }
  assert(['2026-10-21', '2026-12-19'].includes(program.checkedAt), program.checkedAt);
  officialProgramUrl(program.sourceUrl);
  if (program.eligibilitySourceUrl) officialProgramUrl(program.eligibilitySourceUrl);
  assert.equal(Boolean(program.eligibilityNote), Boolean(program.eligibilityNoteEs));
  if (program.offCampus) {
    assert(program.locationNote && program.locationNoteEs);
  }
  for (const [field, value] of Object.entries(program)) {
    assert(!['quality', 'access', 'equity', 'score', 'rating'].includes(field));
    if (typeof value === 'string') {
      assert(!/[<>\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(value), field);
      assert(value.length < 1000, field);
    }
  }
}
assert.equal(programs.length, 32);
const zoo = programs.find(program => program.schoolId === '19647331936350');
assert.equal(zoo.offCampus, true);
console.log(`${programs.length} program records: campus IDs, bilingual text, official URLs, dates, and location caveats passed.`);
NODE
```
