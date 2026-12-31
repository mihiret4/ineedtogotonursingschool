// Exact entry requirements, shown as lists. Keys are "state|type|school|city" as the profile shows them.
// eligibility: what you must have · classes: the school's own course names and numbers · classNote: grade and lab rules
// rules: school rules that can rule someone in or out, such as past failures, lotteries and waitlists
// license: when an LVN or LPN license is needed, for bridge programs
// Write a dash between a class number and its name, as in BIOL 124 – Anatomy
// submit: what to send · after: what comes after acceptance
const requirementLists={}
;(()=>{
const need=(keys,lists)=>{for(const k of [].concat(keys))requirementLists[k]=lists}
// California
need('CA|Bridge|Allan Hancock College|Santa Maria',{
 eligibility:['U.S. high school diploma or GED','A finished LVN program','Entrance exam score that matches your GPA. Use the box in the Entrance exam section to see your number.','No more than four repeats in total across anatomy, physiology and microbiology'],
 classNote:'C or better in each class, or an approved equivalent. Anatomy, physiology and microbiology must include labs. All must be finished before you apply.',
 classes:['ENGL C1000 – Academic Reading and Writing (was ENGL 101 – Freshman Composition)','Any 100-level math class. STAT C1000 – Introduction to Statistics (was MATH 123) is highly recommended, and statistics is the lowest math accepted if you plan to earn a bachelor’s.','PSYC C1000 – Introduction to Psychology (was PSY 101 – General Psychology)','BIOL 124 – Anatomy','BIOL 125 – Physiology','BIOL 128 – Microbiology'],
 also:['One communication class: COMM C1000 – Introduction to Public Speaking (was COMM 101), or COMM 102 – Small Group Communication','One social science class: SOCI C1000 – Introduction to Sociology (was SOC 101), or ANTH C1001 – Introduction to Biological Anthropology (was ANTH 101)'],
 alsoNote:'The state RN board requires these for a license. Finish them before the RN program starts. A bachelor’s degree does not replace them.',
 submit:['The 3-page application. Allan Hancock LVN students have their own form.','Printout of your current LVN license showing the issue and expiration dates. Allan Hancock LVN students without a license yet send it later.','Official transcripts from every other college, in unopened envelopes','Your Allan Hancock unofficial transcript showing the prerequisites','Official high school transcript, GED or CHSPE, if this is your first application','Mail or drop off everything as one packet. Incomplete applications are not accepted.'],
 after:['Background check with no pending cases or probation. Misdemeanors from the past 7 years are reviewed. A felony conviction means automatic denial.','Drug screening, with a negative result. You get one screen a year and two in total.','Physical exam','Yearly TB test and flu vaccine','DPT, MMR, hepatitis B series and varicella vaccines, or blood tests showing immunity','Healthcare provider CPR (BLS) card']})
need('CA|LVN|Allan Hancock College|Santa Maria',{
 eligibility:['High school diploma or equivalent','Current, valid California CNA certificate or psychiatric technician license. Expired or renewing certificates are not accepted.','Age 18 or older'],
 classNote:'C or better in each class. Anatomy and physiology must include labs. All must be finished before you apply.',
 classes:['ENGL C1000 – Academic Reading and Writing (was ENGL 101 – Freshman Composition)','Any 100-level math class. STAT C1000 – Introduction to Statistics (was MATH 123) is highly recommended.','PSYC C1000 – Introduction to Psychology (was PSY 101 – General Psychology)','BIOL 124 – Anatomy','BIOL 125 – Physiology'],
 also:['NURS 310 – Pharmacology, 3 units'],
 alsoNote:'You take this in the fall after you are accepted, before the program starts in January.',
 submit:['The 3-page application','Copy of your current CNA or psychiatric technician credential showing the expiration date','Official transcripts from every other college, in unopened envelopes','Your Allan Hancock unofficial transcript showing the prerequisites','Official high school transcript, GED or CHSPE, unless you hold an associate degree or higher'],
 after:['Background check with no pending cases or probation. Misdemeanors from the past 7 years are reviewed. A felony conviction means automatic denial.','Drug screening, with a negative result. You get one screen a year and two in total.','Physical exam','Yearly TB test and flu vaccine','DPT, MMR, hepatitis B series and varicella vaccines, or blood tests showing immunity','CPR (BLS) card from the American Heart Association or Red Cross','When you finish, you can apply to the RN program here before you have your LVN license. You must have it by the end of your first RN semester.']})
need('CA|ADN|American River College|Sacramento',{
 eligibility:['High school graduation, GED or CHSPE, or a posted associate degree or higher from a U.S. college','ATI TEAS 7 with a 62% composite or higher','At least 70 prescreening points. Eligible applicants are then picked at random.'],
 classNote:'C or better in each, with final grades posted. Science classes need a 3.0 GPA together and the others a 2.5. Plus and minus grades are not counted.',
 classes:['BIOL 430 – Anatomy and Physiology','BIOL 431 – Anatomy and Physiology','BIOL 440 or BIOL 442 – Microbiology','ENGL C1000 (was ENGWR 300)','NUTRI 300 – Nutrition','PSYC C1000 (was PSYC 300) Psychology'],
 submit:['Online application and its cover page','Signed prescreening form and application checklist','Unofficial transcripts from every college, with the prerequisites highlighted','Official transcripts sent to the college for classes taken outside Los Rios','High school transcript showing the graduation date, or GED or CHSPE proof','TEAS score report','Optional proof for points, such as a healthcare license, DD-214 or language form']})
need('CA|ADN|Chaffey College|Rancho Cucamonga',{
 classNote:'Science classes need a 2.80 GPA together and general education classes a 3.00. BIOL 22 and BIOL 23 must be from the last 10 years. You may repeat only one science class in the last 5 years.',
 classes:['BIOL 20 – Human Anatomy','BIOL 22 – Human Physiology, which first needs CHEM 9, CHEM 10 or a year of high school chemistry','BIOL 23 – Microbiology and BIOL 23L – Microbiology Lab','ENGL C1000 – Academic Reading and Writing','MATH 401 – Math for Health Sciences','PSYCH 25 – Developmental Psychology','One of SOC 10 – Introduction to Sociology, ANTHRO 3 – Cultural Anthropology or COMSTD 74 – Intercultural Communication','One of COMM C1000, COMSTD 4, COMSTD 6 or COMSTD 8','One math class from the Area 6 list. STAT C1000 or SCSCI 10 is recommended.','One arts or humanities class from the Chaffey list','One ethnic studies class from the Chaffey list. This may be waived with a U.S. bachelor’s degree.']})
need('CA|ADN|College of the Desert|Palm Desert',{
 classNote:'Science classes need a C or better and must be from the last 10 years. No more than two science repeats in the last 7 years. Pass or no pass grades are not accepted.',
 classes:['BI 013 – Human Anatomy and Physiology I','BI 014 – Human Anatomy and Physiology II','BI 015 – General Microbiology','English composition from Area A1.A, 4 or more units','One of COMM C1000, COMM C1004, COMM 013 or COMM 017','SOC 003 – Fundamentals of Statistics or STAT C1000 – Introduction to Statistics','PSYC C1000 – Introduction to Psychology or PSY 003 – Developmental Psychology','One arts, humanities and culture class from Area A3, 3 units','One ethnic studies class from Area A6, 3 units','Personal growth and wellness from Area A7, 2 units'],
 submit:['College application with Health Sciences as your major','Nursing application, finished in one sitting of about an hour','Official transcripts with posted grades, on file by the deadline','Multi-criteria worksheet for points'],
 after:['TEAS score of 62% or higher','Social Security card and government ID','Clear background check and drug screen','Physical exam, vaccinations and titers','American Heart Association CPR card','Malpractice insurance','iPad with pencil and keyboard']})
need('CA|ADN|Riverside City College|Riverside',{
 eligibility:['ATI TEAS 7 with a score of 62 or higher. One retake is allowed every 365 days.','2.0 GPA or higher in Riverside classes and in all college work','2.5 GPA or higher in general education classes'],
 classNote:'The three biology classes need a 2.5 GPA together. Psychology needs a C or better.',
 classes:['BIO 50A – Anatomy and Physiology, 4 units','BIO 50B – Anatomy and Physiology, 4 units','BIO 55 – Microbiology, 4 units','PSYC 9, birth to death development, 3 units','BIO 1 and CHE 2A first, if you take BIO 50A or BIO 55 in the Riverside district'],
 also:['ENGL C1000 (was ENG 1A)','COMM C1000 or COMM 9','STAT C1000, or PSYC 48 or SOC 48','SOC 1 – Sociology or ANT 2 – Anthropology','ETS 1 – Ethnic Studies or POLS 23 – Political Science','One arts and humanities class, 3 units'],
 alsoNote:'Needed for the degree, with a C or better in each. Some are waived with a U.S. bachelor’s degree.',
 submit:['Riverside City College application, then the online nursing application','Unofficial TEAS transcript attached, and the official one sent from ATI','Official transcripts sent by each school within 90 days of issue','Proof of any life experiences you claim for points'],
 after:['Background check and drug screen','Health exam and immunizations','American Heart Association BLS card','An iPad, a testing package of about $1,600 and uniforms of about $250']})
need('CA|ADN|Grossmont College|El Cajon',{
 eligibility:['ATI TEAS 7 with a 62% or higher, taken in person','Good standing if you were in another nursing program'],
 classNote:'C or better in each. Science classes and general education classes each need a 2.5 GPA. Science labs must be in person. Anatomy counts for 10 years, physiology and microbiology for 7. No more than one science repeat in the last 5 years.',
 classes:['BIO 140, BIO 141 and BIO 141L, or BIO 144 and BIO 145, for anatomy and physiology','BIO 152 – Microbiology, 5 units','One of ENGL C1000 (was ENG 120), ENGL C1001 (was ENG 124) or ESL 122','MATH 120 or higher. STAT C1000 is recommended if you plan to earn a BSN.','PSYC C1000 (was PSY 120) or PSY 150','SOC 114 or SOC 120 – Sociology. Anthropology is not accepted.','COMM 120 or COMM C1000 (was COMM 122)'],
 submit:['Online application with each prerequisite and grade','TEAS Individual Profile showing every attempt','Optional proof for points, such as a healthcare license, 100 hours of work or volunteering, language skills, military service or low income'],
 after:['Official transcripts from every school','MMR, hepatitis B, varicella, Tdap, COVID-19, flu and TB records','Background check and urine drug screen','Social Security or taxpayer ID number']})
need('CA|ADN|Antelope Valley College|Lancaster',{
 eligibility:['High school diploma or GED, unless you hold an associate degree or higher','2.5 GPA or higher in all college classes','TEAS score of 62% or higher'],
 classNote:'The three science classes need a 2.5 GPA together, and math and English need a 2.5 together. No more than one science repeat. In-progress classes disqualify the application.',
 classes:['BIOL 201 – General Human Anatomy, 4 units','BIOL 202 – General Human Physiology, 4 units','BIOL 204 – Microbiology, 5 units','MATH 115 or STAT C1000 – Statistics, 4 units','ENGL 101 – Academic Composition, 3 units'],
 submit:['One online application, using your college email','Educational plan from an Antelope Valley counselor','Official electronic transcripts from high school and every college, sent during the application window','AP score transcripts, if you use AP credit','Language and experience forms, if you claim those points'],
 after:['Full physical exam','MMR, varicella and hepatitis B doses or titers','TB test, Tdap, flu and COVID-19 vaccines','Urine drug screen and background check']})
need('CA|ADN|Butte Community College|Oroville',{
 eligibility:['Age 17 or older','12th grade education or equivalent','ATI TEAS composite of 62% or higher on your first or second attempt','No more than one failed nursing program'],
 classNote:'C or better in each. The three sciences need a 2.5 GPA together, and so do all prerequisites together.',
 classes:['BIOL 20 – Human Anatomy','BIOL 21 – Human Physiology','BIOL 15 – Introduction to Microbiology','FN 2 – Nutrition','One of ENGL C1000, ENGL C1000E, ENGL 2, ENGL 2H or ENGL 3','PSY 1 or PSYC C1000 – Psychology','One of COMM C1000, CMST 2, CMST 2H or CMST 4 – Speech'],
 also:['Math from Area 2','Humanities and arts from Area 3','Ethnic studies from Area 6'],
 alsoNote:'These may be in progress when you apply, but must be done before the program starts. A bachelor’s degree waives them, though you then need sociology or cultural anthropology.',
 submit:['Completed nursing application','Official TEAS transcript sent directly by ATI','Unofficial transcripts from every college attached to the application','Course descriptions for classes taken elsewhere','Official transcripts sent separately to Admissions and Records']})
need('CA|ADN|Cerritos College|Norwalk',{
 eligibility:['Age 18 or older','High school diploma or GED','2.5 GPA or higher in the prerequisites and in all college classes','TEAS above 62%, or HESI above 70% with a science section'],
 classNote:'These need a 2.5 GPA or higher. Only one of the four core classes may be repeated. Two or more repeats after a D or F disqualify you. Science from the last 5 years is recommended, not required.',
 classes:['A&P 150 – Anatomy and Physiology','A&P 151 – Anatomy and Physiology','MICR 200 – Microbiology','English composition','A math class. MATH 112S is recommended.'],
 also:['PSYC 251 – Developmental Psychology','SOC 101 – Introductory Sociology Principles','Oral communication, 3 units','Art or humanities, 3 units','American institutions, 3 units','Ethnic studies, 3 units'],
 alsoNote:'General education for the degree. The page gives numbers for only two of these.'})
need('CA|ADN|Saddleback College|Mission Viejo',{
 eligibility:['Age 18 or older at admission','ATI TEAS 7 with a 62% or higher','Social Security or taxpayer ID number'],
 classNote:'The three sciences need a 2.8 GPA together, and physiology must be from the last 7 years. Labs must be in person, except for classes taken from 2020 to 2022. English needs a C or better. The page does not give numbers for the science classes.',
 classes:['Human anatomy','Human physiology','Microbiology','ENGL C1000 (was ENG 1A)'],
 also:['N 160 – Pharmacology, 5 points','N 165 – Lifecycle 1, Fundamentals of Aging, 3 points','N 161 – Lifecycle 2, Growth and Development, 3 points','Introduction to Psychology, 3 points','COMM C1000, COMM 5 or another Cal-GETC Area 1C class, 3 points','The math class your associate degree needs, 3 points'],
 alsoNote:'Not required to apply, but each finished with a C or better adds points.',
 submit:['Saddleback application, then the online nursing application','Unofficial transcripts, plus official ones from other colleges','TEAS 7 score report showing your name, with official scores sent by ATI','Employment letter and license, if you claim work points','Language proof, if you claim those points']})
need('CA|ADN|Bakersfield College|Bakersfield',{
 eligibility:['ATI TEAS 7 with a 62% or higher on the first attempt. You take it after conditional acceptance.','Able to meet the program’s technical standards, with or without accommodations'],
 classNote:'C or better in each and a 2.5 GPA across them, all finished when you apply. Three or more repeats make you ineligible.',
 classes:['ENGL C1000 – Academic Reading and Writing (was ENGL B1A), 3 units','BIOL B32 – Anatomy and Physiology I, 4 units','BIOL B33 – Anatomy and Physiology II, 4 units','BIOL B16 – General Microbiology, 5 units'],
 also:['MATH B27 – College Algebra or another transfer-level math. It also earns application points.','PSYC C1000 – Psychology','ANTH B2 or SOCI B1','One communication class','One Area 3 class and one Area 8 class','One kinesiology movement class, 1 unit'],
 alsoNote:'General education for the degree. The college strongly suggests finishing it before you start.',
 submit:['Printed application with your points added up','Signed demographics and release form','Transcripts from every college showing the prerequisites','Proof for any points, such as licenses, signed letters or a DD-214','Request for Evaluation form, if you studied elsewhere'],
 after:['Physical exam and immunizations','Drug and alcohol screen and background check','American Heart Association BLS card']})
need('CA|ADN|Chabot College|Hayward',{
 eligibility:['ATI TEAS with an adjusted score of 62% or higher. Only the first valid score counts.','A required nursing information meeting','Social Security number and Chabot student ID'],
 classNote:'The three sciences need a 2.5 GPA together with only one C. Each must have an in-person lab and be from the last 7 years. For Fall 2027 that means after August 1, 2020. The other classes need a C or better.',
 classes:['BIOS 42 – Human Anatomy, which first needs BIOS 41','BIOS 43 – Human Physiology, which first needs anatomy and CHEM 30A','BIOS 44 – Microbiology, which first needs BIOS 41 and CHEM 30A','ENGL C1000 – Composition (was English 1 or 1A)','SOCI 1 – Introduction to Sociology','PSYC C1000 – Introduction to Psychology (was Psychology 1)','COMM C1000 – Public Speaking or COMM 10 – Interpersonal Communication'],
 submit:['Chabot application and the nursing application','Official transcripts from every college, November 1 to January 31','TEAS score report','Proof you attended the information meeting','Criteria worksheet and application checklist'],
 after:['Background check covering 7 years','Clear urine drug screen','MMR, varicella and hepatitis B titers','TB test, Tdap, flu and COVID-19 vaccines','N95 mask fit test']})
need('CA|ADN|City College of San Francisco|San Francisco',{
 eligibility:['ATI TEAS 7 with a 62% composite or higher','City College student ID','Social Security or taxpayer ID number'],
 classNote:'C or better in each. The three sciences and English need a 2.5 GPA together. Sciences must be from the 7 years before you enroll, with only one repeat allowed. In-progress classes do not count.',
 classes:['BIO 108 – General Human Anatomy (was ANAT 25), 4 units','BIO 111 or BIO 112 – Introduction to Human Physiology (was PHYS 1 or 12), 4 units','BIO 120 – Introduction to Microbiology (was MICR 12), 4 units','ENGL C1000 – Academic Reading and Writing (was ENGL 1A), 4 units','MATH 60 or higher, or statistics, 5 units'],
 also:['SOC 1, ANTH 3 or ANTH 3AC, 3 units','PSYC C1000 – Introduction to Psychology (was PSYC 1), 3 units','COMM C1000 – Introduction to Public Speaking, 4 units'],
 alsoNote:'Recommended before you start and required to graduate.',
 submit:['Online program application','Multi-criteria worksheet with its supporting documents','Official transcripts','Official TEAS results','Proof you cleared English and math placement'],
 after:['Criminal background check','Urine drug and alcohol screen','Health exam','Orientation']})
need('CA|ADN|College of the Canyons|Santa Clarita',{
 eligibility:['Nursing assessment test with a 62% composite or higher','Eligibility score of 70 or higher on the state formula, which uses your biology, English and overall GPA and your biology repeats','No earlier entry into this RN program'],
 classNote:'These need a 2.5 GPA or higher. There is no time limit on the classes. The page does not give numbers for the science classes.',
 classes:['ENGL 101, 3 semester units','Human anatomy, 4 semester units','Human physiology, 4 semester units','Microbiology, 4 semester units','Communication 105 or 120','Psychology 101','Placement at Intermediate Algebra or higher'],
 submit:['College application and student ID number','Official transcripts from every other college, with no in-progress grades','Math placement results, if needed','Official AP, CLEP or military transcripts, if you use them','Online nursing application'],
 after:['Physical exam and immunizations','Drug screen and background check','CPR card and Fire Card','Malpractice insurance']})
need('CA|ADN|College of the Redwoods|Eureka',{
 eligibility:['ATI TEAS 7, taken before you apply'],
 classNote:'The page does not give units or minimum grades here, so confirm them with the program.',
 classes:['CHEM 1A or CHEM 2','BIOL 2 – Microbiology with lab','BIOL 6 – Human Anatomy with lab','BIOL 7 – Human Physiology with lab','ENGL C1000 – College Composition (was ENG 1A)','HO 15 – Nutrition'],
 submit:['College application and the online nursing application','Official sealed transcripts or e-transcripts','ATI TEAS transcript and a copy of the scores'],
 after:['Background check','10-panel urine drug screen','CPR card for healthcare providers','Physical exam and immunizations','Uniforms and ATI materials, about $1,000 a semester']})
need('CA|ADN|College of the Sequoias|Visalia',{
 eligibility:['High school diploma or GED','2.5 GPA or higher in college classes','ATI TEAS of 62% or higher within your first two attempts, at least 45 days apart'],
 classNote:'C or better in each. The biology classes need a 2.5 GPA together. One repeat is allowed per class, and a withdrawal counts as a repeat.',
 classes:['BIOL 30 – Human Anatomy with lab, 4 units','BIOL 31 – Human Physiology with lab, 4 units','BIOL 40 – Microbiology with lab, 4 units','English 1, 3 or 4 units'],
 also:['Psychology 1','Communication 1, 4 or 8','Nursing 106, Sociology 1 or Anthropology 10','One humanities class from Area C','History 17, History 18 or Political Science 5','Math 230 or equivalent'],
 alsoNote:'Required to graduate with a C or better. The college recommends finishing them before you start.',
 after:['Required orientation','American Heart Association Health Care Provider CPR card','California driver’s license and auto insurance','Immunizations and physical exam','Background check and urine drug screen']})
need('CA|ADN|Compton College|Compton',{
 eligibility:['High school diploma or GED, or an associate degree or higher','2.5 GPA or higher in all college classes','An information session within a year of applying','A meeting with the nursing counselor for your Verification of Eligibility','ATI TEAS, taken after you apply. Two attempts are allowed.'],
 classNote:'The sciences need a 2.5 GPA and must be from the 7 years before you apply. The others need a C or better. The page lists medical terminology and psychology under two different numbers, so confirm those with the nursing counselor.',
 classes:['Anatomy 132 and Physiology 131, or Anatomy and Physiology 134 and 135','Microbiology 133','English 101 or 101H','Mathematics 150 or 150H','Medical Terminology 101 (also shown as 1)','Psychology 116 (also shown as 16)','NURS 143 – Introduction to Nursing (was N145)','NURS 144 – Dosage Calculations (was N48)'],
 also:['COMS 100 – Public Speaking, or COMS 120, 130 or 140','ENG 103 – Critical Thinking and Composition','PSYC 101 – General Psychology','SOC 101 – Introduction to Sociology or ANTH 102 – Cultural Anthropology','One humanities class, 3 units'],
 alsoNote:'General education for the degree.',
 submit:['Verification of Eligibility package and completed application, handed in together','High school transcript, GED or degree','Official transcripts from every college and trade school','Original Social Security or taxpayer ID card, shown at your counseling visit']})
need('CA|ADN|Copper Mountain College|Joshua Tree',{
 eligibility:['High school diploma or equivalent','TEAS 7 composite of 62% or higher, taken within a year of the deadline','At least 75 on the state prerequisite formula, which uses your overall, biology and English GPA and your science repeats','No more than one dismissal from a health program'],
 classNote:'The college’s November 2026 policy asks for a B or better in each. The first six must be from the last 7 years.',
 classes:['BIOL 022 – Human Anatomy (was BI 022), 4 units','BIOL 023 – Human Physiology with lab (was BI 023), 4 units','BIOL 015 – Microbiology with lab (was BI 015), 4 or 5 units','ENGL C1000 – Academic Reading and Writing (was ENG 003A), 3 units','PSYC 003 – Developmental Psychology, Lifespan (was PSY 003), 3 units','MATH 010 – College Algebra or STAT C1000 – Statistical Methods (was MATH 014), 4 units','PSYC C1000 – General Psychology (was PSY 001), 3 units','SOCI 001 – Introduction to Sociology or ANTH 002 – Cultural Anthropology, 3 units','One of COMM C1004, COMM C1000, COMM 007 or COMM 015, 3 units','One humanities class. PHIL 013 is recommended.','One ethnic studies class, 3 units, from Fall 2027'],
 submit:['Application form (Appendix B) with your grade table, listing every attempt','Proof of high school graduation or equivalent','Official unopened transcripts from every college','Unofficial TEAS score','Personal statement','Optional proof for points, such as work letters or language skills'],
 after:['Official TEAS score within two weeks','Health standards confirmed by a provider','Clear background check and drug screen','Orientation and program kickoff']})
need('CA|ADN|Cuesta College|San Luis Obispo',{
 eligibility:['ATI TEAS 7 with a 62% or higher on your first test in the cycle’s testing window'],
 classNote:'C or better in each. The three sciences need a 2.50 GPA together and must be from the last 7 years. Online labs are not accepted, except from Spring 2020 to Spring 2022. Three or more repeats after a low grade make you ineligible.',
 classes:['BIO 204 – Microbiology with lab, 5 units','BIO 205 – Human Anatomy with lab, 4 units','BIO 206 – Human Physiology with lab, 5 units','ENGL C1000 – Academic Reading and Writing, 4 units'],
 also:['Introduction to Sociology or Cultural Anthropology','Speech or communication','General Psychology','One full general education pattern, or a bachelor’s degree'],
 alsoNote:'Finish these with a C or better by July 31 before the program starts. The state board classes cannot be waived.',
 submit:['Online application with supporting PDFs','Official transcripts from other colleges','Official ATI TEAS transcript','Work or volunteer forms showing 200 or more hours, if you claim those points','Proof for any other points']})
need('CA|ADN|Cypress College|Cypress',{
 eligibility:['High school diploma, GED or college degree','Age 17 to apply and 18 when clinicals start','2.5 GPA or higher in all college classes','TEAS score of 62 or higher from the last two years','Good physical and mental health, shown by a medical exam'],
 classNote:'C or better in each. The three sciences must be from the last 5 years.',
 classes:['ENGL C1000, ENGL C1000E or ESL 110C – English Composition, 4 units','BIOL 231C – General Human Anatomy, 4 units','BIOL 241C – General Human Physiology, 4 units','BIOL 220C – Medical Microbiology, 4 units','CHEM 101C is strongly recommended, not required'],
 also:['PSY C1000 – Introduction to Psychology, 3 units','SOC 101C – Introduction to Sociology, 3 units','COMM C1000 or another oral communication class, 3 units','One arts class and one humanities class, 3 units each','A math class. MATH 120C is recommended.','One ethnic studies class, 3 units','Physical activity and health, 1 unit'],
 alsoNote:'Needed before you graduate. Finishing them early adds points and opens the lottery seats.',
 submit:['College application for your student ID','Online Health Science application with transcripts from every college','AP, IB or CLEP score reports, if you use them'],
 after:['Reply by the date in your letter, usually 3 to 5 business days','Orientation and medical exam','Full COVID-19 vaccination with booster','Background check where the clinical site asks for one']})
need('CA|ADN|East Los Angeles College|Monterey Park',{
 eligibility:['Age 18 or older','U.S. high school diploma, GED or a college degree','2.5 GPA or higher overall','ATI TEAS 7 with 62% or higher in all four sections','Social Security or taxpayer ID number','California driver’s license'],
 classNote:'Science classes need a 2.5 GPA. The others need a C or better.',
 classes:['ENG 101 – College Reading and Composition I, 3 units','PSY 001 – Introduction to Psychology, 3 units','PSY 041 – Life-Span Psychology, 3 units','MATH 227 or 227S Statistics, MATH 245 – College Algebra or higher, 3 units','ANATOMY 001 and PHYSIOL 001 with labs, 8 units, or BIOLOGY 020. PHYSIOL 001 first needs CHEM 051 or CHEM 065.','MICRO 020 – General Microbiology with lab, 4 units']})
need('CA|ADN|Palomar College|San Marcos',{
 eligibility:['High school diploma, equivalent or a higher degree','ATI TEAS 7 with a 62% or higher. The best of your first two passing attempts counts, at least 30 days apart.','In-person TEAS scores only, starting with Fall 2027 applications'],
 classNote:'C or better in each. The sciences and the general education classes each need a 2.5 GPA. Science lecture and lab must be taken together in person, for at least 4 units. Anatomy counts for 10 years, physiology and microbiology for 7.',
 classes:['BIOL 210 – Anatomy','BIOL 211 – Physiology','BIOL 212 – Microbiology','One of ENGL C1000 (was ENG 100), ENGL C1001, ENGL C1003 or ESL 110','One of COMM C1000 (was SPCH 100), SPCH 115 or SPCH 120','Math at MATH 56, MATH 60 or a listed transfer level, such as STAT C1000 (was MATH 120)','One of PSYC C1000 (was PSYC 100), PSYC 110 or PSYC 115','One of SOCI C1000 (was SOC 100), SOC 130, SOC 145 or ANTH 105','One arts and humanities class from Area 3'],
 submit:['Diploma, GED, CHSPE or highest U.S. degree','Unofficial transcripts from every college, including Palomar','Unofficial TEAS 7 results for every attempt, even failed ones','AP score report, if you use AP credit','Proof of 100 or more work or volunteer hours, if you claim those points'],
 after:['Official transcripts','Background check','Proof of immunizations']})
need('CA|ADN|Cabrillo College|Aptos',{
 eligibility:['HESI A2 with 75% or ATI TEAS with 62%, from the past two years. You take it in the second phase of selection.'],
 classNote:'BIO 4, 5 and 6 need a 2.5 GPA together and must be from the last six years. English needs a C or better. In-progress classes do not count.',
 classes:['BIO 4 – Anatomy','BIO 5 – Physiology','BIO 6 – Microbiology','ENGL C1000 (was ENGL 1A). An AP English score of 3 or higher can replace it.'],
 submit:['Online application with supporting documents','Official transcripts from every other college, before the cycle closes','Official AP scores, if you use them for English','Language Verification Form, if you claim those points']})
need('CA|ADN|El Camino College|Torrance',{
 eligibility:['An information session within a year of applying','High school diploma, GED or a college degree','ATI TEAS. The page does not list a minimum score.','Social Security or taxpayer ID number'],
 classNote:'C or better in each. The two nursing classes must be taken at El Camino or Compton College. This page does not list the science classes, so ask the nursing counselor for the full list.',
 classes:['NURS 143 – Introduction to Nursing (was N145)','NURS 144 – Dosage Calculations (was N48)','Medical Terminology 1 or equivalent','Psychology 116 or equivalent'],
 submit:['High school transcript, GED or degree, given to the nursing counselor','Official transcripts from every college and trade school','Social Security or taxpayer ID card, shown at your counseling visit']})
need('CA|ADN|Evergreen Valley College|San Jose',{
 eligibility:['TEAS 7 with a 62% or higher'],
 classNote:'These need a 2.5 GPA together. Each science needs an in-person lab, except for classes taken online from Spring 2020 to Summer 2022. There is no time limit. International classes are not accepted.',
 classes:['BIOL 071 – Human Anatomy, 4 units','BIOL 072 – Human Physiology, 4 units','BIOL 074 – General Microbiology, 4 units','ENGL C1000 – English Composition, or ENGL 001A if taken before Fall 2025, 3 units. A bachelor’s degree also meets this.'],
 also:['Pharmacology, 5 points','Pathophysiology, 5 points','PSYC C1000 – General Psychology, 3 points. You also need it to graduate.','Developmental psychology, 3 points','Oral communication, 3 points','A math class for the associate degree, 3 points'],
 alsoNote:'Not required to apply, but each finished class adds points.',
 submit:['Unofficial transcripts and TEAS report, uploaded while the application is open','Official transcripts sent to the Nursing Department','Approved course petitions, if a class is not on the equivalency chart','Proof for points, such as work verification, a DD-214 or language skills'],
 after:['Official TEAS transcript','Physical exam and immunizations','Background check and drug screen','CPR card and mask fit test']})
need('CA|ADN|Fresno City College|Fresno',{
 eligibility:['High school diploma or GED','ATI TEAS 6 or 7 with a 62% or higher, in no more than two attempts 90 days apart','All general education for the local associate degree, or a finished transfer or bachelor’s degree','At least 50 points on the screening to enter the lottery'],
 classNote:'C or better in each. The prerequisites and the degree’s general education need a 2.5 GPA together. In-progress classes do not count. These come from the 2026 application, so check the newest one.',
 classes:['BIOL 31 – Microbiology','CHEM 3A – Introduction to General Chemistry','BIOL 20 – Human Anatomy and BIOL 22 – Human Physiology, or BIOL 21A and BIOL 21B – Human Anatomy and Physiology I and II','ENGL C1000','STAT C1000 – Introduction to Statistics or another transfer-level math','PSYC C1000 – General Psychology','One of SOC 1A – Introduction to Sociology, SOC 1B – Critical Thinking About Social Problems or ANTH 2 – Cultural Anthropology'],
 submit:['ATI TEAS Individual Performance Profile with every attempt','High school transcript, diploma or GED','Official transcripts from colleges outside the district','Approved course substitutions, if you need them. Allow 2 to 3 months.','Proof for any optional points']})
need('CA|ADN|Golden West College|Huntington Beach',{
 eligibility:['Age 18 or older at admission','ATI TEAS 7 with a 62% or higher','Coast District student ID and email'],
 classNote:'The prerequisites need a 2.75 GPA together. The sciences also need a 2.75 and must be from the last 7 years, with labs.',
 classes:['ENGL C1000 – Academic Reading and Writing. An AP English score of 3 or higher also counts.','PSYC G118 – Life Span Developmental Psychology','COMM C1000 – Public Speaking','BIO G220 – Human Anatomy with lab','BIO G225 – Human Physiology with lab','BIO G210 – General Microbiology with lab'],
 submit:['Online application with your TEAS report','Unofficial transcripts from every college, even for unrelated classes','Official transcripts and AP scores by the last day of the filing period'],
 after:['Background check covering 7 years','Urine drug screen','Titers and immunizations','Social Security or taxpayer ID number']})
need('CA|ADN|Imperial Valley College|Imperial',{
 eligibility:['Age 18 or older','ATI TEAS with a 62% or higher','Good health and able to lift over 35 pounds'],
 classNote:'The sciences need a 2.5 GPA together, and the other classes need a 2.5 together. The biology classes have their own prerequisites, so check each course description.',
 classes:['BIOL 220 – General Microbiology','BIOL 200 or BIOL 204 – Human Anatomy','BIOL 202 or BIOL 206 – Human Physiology','PSY 204 – Developmental Psychology','ENGL C1000 (was ENG 105) or ESL 108 – Composition and Reading','SOC 101 – Introductory Sociology or ANTH 102 – Cultural Anthropology','COMM C1000 – Introduction to Public Speaking','NURS 100 – Medication Mathematics'],
 also:['STAT C1000 – Introduction to Statistics'],
 alsoNote:'Needed for the associate degree, not for getting into the program.',
 submit:['Unofficial transcripts from every college and technical school','TEAS results showing 62% or higher','Proof of language skills, a degree, a certificate or healthcare experience, if you claim those points']})
need('CA|ADN|Lassen Community College|Susanville',{
 eligibility:['12th grade education or equivalent','2.5 GPA or higher in all college classes','TEAS composite of 62% or higher from the past three years'],
 classNote:'C or better in each.',
 classes:['BIOL 20 – Microbiology, 5 units','BIOL 21 – Human Anatomy with lab, 4 units','BIOL 22 – Human Physiology with lab, 4 units','ENGL C1000 – Academic Reading and Writing, 3 units','STAT C1000 – Introduction to Statistics, 3 units'],
 also:['COMM C1000 – Introduction to Public Speaking (also shown as SPCH 1), 3 units','ES 1 – Introduction to Ethnic Studies, 3 units','PSY 18 – Life Span Development, 3 units','SOC 1 – Introduction to Sociology, 3 units','ASL 1 – American Sign Language I, 4 units'],
 alsoNote:'Listed with the degree. The page’s unit totals do not add up, so confirm these with a counselor.',
 submit:['RN checklist, finished with a counselor before you apply','Program application','TEAS scores sent electronically by ATI']})
need('CA|ADN|Long Beach City College|Long Beach',{
 eligibility:['ATI TEAS with a 62% or higher','2.5 GPA or higher in all college classes','An in-person information session','High school diploma or equivalent, unless you hold a college degree'],
 classNote:'C or better in each. The sciences need a 2.5 GPA together and must be from the 5 years before the deadline. Online science labs are not accepted.',
 classes:['ANATOMY 1 – Human Anatomy','PHYSIOLOGY 1 – Human Physiology','BIOLOGY 2 – General Microbiology','ENGL C1000 – English Composition or another Area 1A class','A math class from Area 2. STAT C1000 is recommended.'],
 submit:['Application on the Allied Health site','Unofficial Long Beach transcript and official sealed transcripts from other colleges','Proof of high school or equivalent, if you have no degree','Course review request for classes taken elsewhere'],
 after:['Background check and drug test','Immunizations','Basic Life Support card','Malpractice insurance']})
need('CA|ADN|Los Angeles City College|Los Angeles',{
 eligibility:['A required information session and its assessment','ATI TEAS composite of 62% or higher before the filing period ends','High school diploma or college degree','A passing academic evaluation, then a random lottery. The page gives no score for the evaluation.'],
 classNote:'C or better in each, finished and on your transcript before the filing period.',
 classes:['Anatomy 1, 4 units','Physiology 1, 4 units','Microbiology 1 or Microbiology 20, 4 units','Chemistry 60 or 68, or one year of high school chemistry','Psychology 1, 3 units','Psychology 41, 3 units','English 101, 3 units','Math 125 or higher'],
 also:['Communication Studies 101 or 121, 3 units','Sociology 1 or Anthropology 102, 3 units','American institutions, 3 units','Humanities, 3 units','Ethnic studies, 3 units'],
 alsoNote:'Needed to graduate. The college strongly encourages finishing them first.',
 submit:['Nursing application with every required document uploaded','Official ATI TEAS transcripts for all attempts','Official college transcripts','Proof of high school diploma or college degree','Course substitution petition, if a class is not in the equivalency database']})
need('CA|ADN|Los Angeles Pierce College|Woodland Hills',{
 eligibility:['2.5 GPA or higher in all college classes','TEAS 7 with 62% or higher. Only the first attempt counts for admission.'],
 classNote:'C or better in each. The three sciences need a 2.5 GPA together with in-person labs and no more than one repeat. A withdrawal counts as an attempt. There is no time limit.',
 classes:['Anatomy 1 and Physiology 1, 4 units each, or a combined 8-unit class with lab','Microbiology 1 or Microbiology 20, 4 units','Psychology 1 – General Psychology, 3 units','Psychology 41 – Life-Span Psychology, 3 units','English 101 – College Reading and Composition, 3 units','Math 125 or higher, 3 units. Math 227 is highly recommended.'],
 also:['Communications 101, 102, 104 or 121','Anthropology 102, Sociology 1 or Sociology 2','Ethnic studies, for students starting in Fall 2023 or later'],
 alsoNote:'Needed to graduate.'})
need('CA|ADN|Los Angeles Southwest College|Los Angeles',{
 eligibility:['High school diploma, GED or a college degree','2.5 GPA or higher in the general education classes for the degree'],
 classNote:'C or better in each, posted and not in progress. Anatomy, physiology and microbiology need a 2.5 GPA together with no more than one repeat. A withdrawal counts as a repeat.',
 classes:['Anatomy 1 and Physiology 1, 4 units each, or Biology 20 – Human Anatomy and Physiology, 8 units. Biology 3 or 5 comes first.','Microbiology 1, 5 units, or Microbiology 20, 4 units. Chemistry 51 comes first.','Communication 101 – Public Speaking, 3 units','English 101 – College Reading and Composition, 3 units','Psychology 1 – Introductory Psychology, 3 units','Psychology 41 – Lifespan Psychology, 3 units','Math 227 – Statistics or another transfer-level math, 3 units','Sociology 1 – Introduction to Sociology, 3 units'],
 submit:['Proof of high school diploma, GED or college degree','Official transcripts showing the prerequisites','Health records through a CastleBranch account'],
 after:['New student orientation','Physical exam','Titers for hepatitis B, mumps, measles, rubella and varicella, and a Tdap shot','American Heart Association BLS card','Criminal background check','Liability insurance']})
need('CA|ADN|Los Angeles Valley College|Valley Glen',{
 eligibility:['Los Angeles district student ID number','A prerequisite evaluation signed by a nursing counselor'],
 classNote:'C or better in each, with labs in the sciences and chemistry. There is no time limit, but repeats and withdrawals lower your score. The form does not give class numbers.',
 classes:['Anatomy with lab, 4 semester units','Physiology with lab, 4 semester units','Microbiology with lab, 4 semester units','General psychology, 3 semester units','Life span psychology, 3 semester units','One college chemistry class with lab, or one year of high school chemistry with lab','English composition, 3 semester units','Public speaking, 3 semester units'],
 also:['Math from Area 2, before the second semester. STAT C1000 is recommended.','Ethnic studies from Area 6, before the second semester','Arts and humanities from Area 3, before the fourth semester'],
 alsoNote:'Not needed to apply.',
 submit:['Signed Nursing Prerequisite Evaluation','Nursing application','Official transcripts from colleges outside the district, on file before the evaluation']})
need('CA|ADN|Los Medanos College|Pittsburg',{
 eligibility:['ATI TEAS 7 with a 62% or higher, in no more than two attempts. You take it after you pass the first phase.'],
 classNote:'Sciences need a B or better in each and a 3.0 GPA. A B- is not accepted. General education needs a C or better in each and a 2.5 GPA. A C- is not accepted. Finish everything by the fall before you apply. There is no time limit.',
 classes:['BIOSC 040 – Human Anatomy with lab, 5 units','BIOSC 045 – Human Physiology with lab, 5 units','BIOSC 050 – Microbiology with lab, 4 units, which first needs chemistry','ENGL C1000 – Academic Reading and Writing, 3 units','PSYC C1000 – Introduction to Psychology, or PSYCH 010, 3 units','STAT C1000 – Introduction to Statistics or higher, 4 units'],
 also:['COMM C1000 – Introduction to Public Speaking, 3 units','One class from Area 1B or Area 3, 3 units','Ethnic studies from Area 6, 3 units','Diverse perspectives from Area 7, 3 units'],
 alsoNote:'Needed to graduate, not to apply.',
 submit:['Online RN application','Official transcripts for all lower-division classes','Proof for first-phase points, uploaded by the deadline'],
 after:['10-panel urine drug screen','Background check','Physical exam, TB screening, titers, Tdap and COVID-19 vaccine','American Heart Association CPR card','Personal health insurance']})
need('CA|ADN|Mendocino College|Ukiah',{
 eligibility:['ATI TEAS 7 composite of 62% or higher','80% or higher on the state selection formula, after a lottery','2.5 GPA or higher in all college classes','A pre-application workshop within two years of applying','High school diploma, GED or a college degree','Social Security or taxpayer ID number'],
 classNote:'C or better in each, all finished before you apply. Anatomy, physiology and microbiology count for 10 years with an A or B and 5 years with a C. Foreign classes cannot be used.',
 classes:['BIO 230 – Anatomy, 4 to 5 units','BIO 231 – Physiology, 4 to 5 units','BIO 259 – Microbiology, 4 to 5 units','ENGL C1000 – Academic Reading and Writing (was ENG 200), 3 units','COMM C1000 – Introduction to Public Speaking (was COM 203) or COMM 210, 3 units','PSYC 290 – Introduction to Psychology (was PSY 205), 3 units','SOC 200, SOC 201 or ANT 201, 3 units','ETH 202 – Racial and Ethnic Relations or ETH 235, 3 units','HLH 214 – Foods and Nutrition or HLH 215 – Therapeutic Nutrition, 3 units','Math competency, 3 units','Arts and humanities, 3 units','American institutions, 3 units','Studies in culture. ANT 201 or SOC 201 also counts.','Wellness. CDV 200, HLH 214, PSY 205 or PSY 210 also counts.'],
 submit:['Signed application, demographic form and confirmation statement','Workshop attendance form','High school diploma or transcript, GED or a posted college degree','Sealed official transcripts from every other college','Copy of your TEAS results','Copy of your California driver’s license or other approved ID','By hand or regular mail only'],
 after:['Background check and drug screens','Physical exam, including lifting 50 pounds','Immunizations, titers and TB test','American Heart Association BLS card','Malpractice insurance']})
need('CA|ADN|Merced College|Merced',{
 eligibility:['High school diploma, GED or a college degree','ATI TEAS. The page does not list the passing score.'],
 classNote:'C or better in each and a 2.5 GPA together. Pass grades and in-progress classes are not accepted. Classes from the last five years are recommended.',
 classes:['BIOL 16 – General Human Anatomy','BIOL 18 – Principles of Physiology','BIOL 20 – Microbiology','One of ENGL C1000 (was ENGL 1A), ENGL C1001 or ENGL 13','One of STAT C1000, MATH 10 or PSYC 5 – Statistics'],
 submit:['Merced College application, for your student ID','GPA and Prerequisite Course Form','ATI TEAS Individual Performance Profile','Unofficial Merced transcript and official ones from other colleges','Signed Equivalency Verification Form, if a class is not on the college’s grid'],
 after:['Orientation','Background check, drug screen and vaccinations']})
need('CA|ADN|Merritt College|Oakland',{
 eligibility:['TEAS 7 with a 62% or higher, in up to 3 attempts','3.0 GPA or higher overall','3.0 GPA or higher in the core biology classes and in all college English classes'],
 classNote:'Biology and English need a B or better, and the others a C or better. Sciences need labs and must be from the last seven years. Pass or no pass and in-progress classes do not count.',
 classes:['BIOL 2 – Human Anatomy and BIOL 4 – Human Physiology, or BIOL 20A and BIOL 20B – Anatomy and Physiology','BIOL 3 – Microbiology','ENGL C1000 – Composition and Reading, or its version with support','COMM C1000 – Public Speaking or COMM C1004 – Interpersonal Communication','ENGL C1001 – Critical Thinking and Writing or ENGL C1002 – Introduction to Literature. With C1001 you also need an extra arts or humanities class.','PSYC C1000 – Introduction to Psychology','SOC 1 – Introduction to Sociology','STAT C1000 – Introduction to Statistics','One ethnic studies class, 3 units']})
need('CA|ADN|MiraCosta College|Oceanside',{
 eligibility:['ATI TEAS 7 with a 62% or higher. A second attempt is allowed 6 months later.','At least 75 points on the multi-criteria system, after a lottery','Social Security or taxpayer ID number','No conviction in the last 7 years'],
 classNote:'C or better in each and a 2.5 GPA together. No more than one repeat, not counting a retake after a W. Sciences must be 4 or more units with a lab. Prerequisites do not expire.',
 classes:['BIO 210 – Human Anatomy','BIO 220 – Human Physiology','BIO 230 – Microbiology','ENGL C1000 – Academic Reading and Writing, 4 units','PSYC C1000 – Psychology','COMM C1000 or COMM C1004 – Communication','An ethnic studies class, starting with the Fall 2027 application'],
 submit:['Online RN application, checklist and language form','Official transcripts and AP scores, two weeks before the deadline','Official TEAS reports sent by ATI, plus unofficial reports of every attempt'],
 after:['Physical exam and immunizations, with flu and COVID-19 vaccines','Background check and urine drug screen','Required in-person orientation and welcome event']})
need('CA|ADN|Citrus College|Glendora',{
 eligibility:['High school diploma, GED or a college degree','2.5 GPA or higher in all college classes','ATI TEAS of 62% or higher after you are admitted. You do not need it to apply.'],
 classNote:'C or better in each, not in progress. The three sciences need a 2.5 GPA together, must be from the last 5 years and must have a lab. Only one repeat is allowed among them.',
 classes:['BIOL 200 – Human Anatomy, 4 units, which first needs BIOL 105 or 124','BIOL 201 – Human Physiology, 4 units, which first needs BIOL 200 and a chemistry class','BIOL 220 – Microbiology, 5 units, which first needs BIOL 105 or 124 and a chemistry class','ENGL C1000 – Academic Reading and Writing, 4 to 5 units'],
 also:['PSY 205 – Developmental Psychology, 3 units','COMM C1000 – Introduction to Public Speaking or COMM C1004 – Interpersonal Communication, 3 units','ANTH 210 – Cultural Anthropology or SOC 201 – Introduction to Sociology, 3 units','One math class, 4 units. STAT C1000 is recommended.','One arts and humanities class, 3 units','Personal health and wellness, 3 units','One ethnic studies class, 3 units'],
 alsoNote:'Required to graduate. The college strongly recommends the first three before you are admitted. The last four are waived with a U.S. associate or bachelor’s degree.'})
need('CA|ADN|Contra Costa College|San Pablo',{
 eligibility:['ATI TEAS composite of 62 or higher, with one retake','Social Security or taxpayer ID number'],
 classNote:'The first five need a 3.0 or higher in each. The rest need a C or better in each and a 3.0 GPA together.',
 classes:['BIOSC 132 – Human Anatomy, 4 units','BIOSC 134 – Human Physiology, 4 units','BIOSC 119 – Microbiology, 4 units','NURS 205 – Drug Dosage Calculations, 2 units','NURS 212 – Pharmacology for Nurses, 2 units','One of ENGL C1000, ENGL C1001 or ENGL 002B, 3 to 5 units','SOCIO 220 or ANTHR 130, 3 units','One of PSYC C1000, PSYCH 130 or PSYCH 220, 3 units','One of COMM C1000, SPCH 121 or SPCH 128, 3 units','PSYCH 126 or PSYCH 128 – Developmental Psychology, 3 units'],
 submit:['Nursing application packet','Contra Costa College application, if you are not enrolled','Official transcripts from other colleges'],
 after:['Clear background check and drug screen','Yearly physical and current immunizations','American Heart Association BLS card, taught in person','A passing drug dosage exam each semester. The bulletin gives no score.']})
need('CA|ADN|Glendale Community College|Glendale',{
 eligibility:['TEAS 7 overall score of 62% or higher','75% or higher on the state eligibility formula, then a random selection','2.5 GPA or higher overall','High school completion, if you have no college degree'],
 classNote:'C or better in each. The three sciences need a 2.0 GPA and must total 14 semester units. A chemistry class with lab can make up missing units. No more than one repeat among them.',
 classes:['BIOL 120 – Human Anatomy','BIOL 121 – Introduction to Physiology','BIOL 112 – Microbiology','PSYC C1000 – Introduction to Psychology','ENGL C1000 – Academic Reading and Writing','COMM C1000 – Introduction to Public Speaking','STAT C1000 – Statistics'],
 submit:['Government photo ID','Social Security or taxpayer ID','Official transcripts from every college, sent to the nursing department','First-attempt TEAS 7 score sent through ATI','Course syllabus, if you took a prerequisite at a private, out-of-state or foreign school']})
need('CA|ADN|Hartnell College|Salinas',{
 eligibility:['ATI TEAS adjusted score of 62% or higher, from the last year','At least 73 of 100 points, then a random selection'],
 classNote:'C or better in each with final grades posted. The sciences need a 2.50 GPA together. This comes from the 2025 worksheet, so check for a newer one.',
 classes:['BIO 5 – Human Anatomy','BIO 6 – Introduction to Physiology and BIO 6L – Physiology Lab','BIO 27 – Principles of Microbiology','CHM 22 – Science of Chemistry','ENG 1B or ENGL C1001 (was ENG 2)'],
 submit:['Hartnell College application','Screening worksheet and Student Support Program form','Official transcripts from each other college where you took a prerequisite','ATI TEAS score copy','Proof for points, such as healthcare work, address, language skills or military service'],
 after:['Required new student orientation']})
need(['CA|ADN|Modesto Junior College|Modesto','CA|ADN|Modesto Junior College|Columbia'],{
 eligibility:['TEAS total score of 64% or higher within your first two attempts','At least 60 points on the multi-criteria screen'],
 classNote:'C or better in each and a 2.5 GPA together. The catalog page names these subjects without class numbers.',
 classes:['Anatomy','Physiology','Microbiology','Psychology','Sociology','Communication','A transfer-level math class from Cal-GETC Area 2. STAT C1000 (was MATH 134) is recommended. A bachelor’s degree, or listed AP or IB scores, also meets this.'],
 also:['Humanities','Ethnic studies','The Empowered Individual in Society'],
 alsoNote:'Finish these for the degree by the end of the fourth semester.',
 submit:['Online application with supporting documents','Official transcripts from colleges other than Modesto and Columbia'],
 after:['Physical exam dated within six months of the start','Immunizations, TB test and COVID-19 vaccine','Background check and drug screen','American Heart Association BLS card']})
need('CA|ADN|Moorpark College|Moorpark',{
 eligibility:['Age 18 or older when you apply','High school diploma, GED or CHSPE','2.5 GPA or higher in all college classes','ATI TEAS from the last 12 months. 62% or higher is recommended, and lower scores need remediation.','Success Score of 55% or higher, based on your overall, biology and English GPA and your biology repeats','Social Security or taxpayer ID number'],
 classNote:'C or better in each. The three sciences must be from the seven years before you apply.',
 classes:['ANAT M01 – Human Anatomy, 4 units','PHSO M01 – Human Physiology, 4 units, which first needs anatomy and chemistry','MICRO M01 – General Microbiology, 5 units, which first needs chemistry and either BIO M02A or PHSO M01','ENGL C1000 – English Composition (was ENGL M01A), 4 units','MATH M03 – Intermediate Algebra or higher. Two years of high school algebra with a B or better counts until Fall 2028.'],
 submit:['Signed nursing application','Supporting Documentation Form, if it applies','Official transcripts from high school and other colleges','Printed catalog pages for prerequisites taken outside the Ventura district','ATI TEAS results sent electronically by ATI'],
 after:['Required New Student Tea and orientation','Health exam, titers, immunizations and TB clearance','Seven-year background check and drug screen','Health and liability insurance','American Heart Association BLS card and a Fire and Life Safety card']})
need('CA|ADN|Napa Valley College|Napa',{
 eligibility:['Current California CNA, LVN or psychiatric technician certification','TEAS 7 with a 62% or higher','70% or better on the state formula, which uses your overall, English and biology GPA and your biology repeats','High school diploma, GED or a college degree','Blood tests showing immunity to hepatitis B, MMR and varicella, plus proof of the first COVID-19 vaccine series'],
 classNote:'C or better in each. In-progress classes are not accepted.',
 classes:['BIOL 218 – Human Anatomy, 5 units','BIOL 219 – Human Physiology, 5 units','BIOL 220 – General Microbiology, 5 units','PSYC 125 – Human Growth and Development, 3 units','ENGL C1000 – Academic Reading and Writing (was ENGL 120), 3 units','One of COMM 120, COMM C1000 (was COMM 122), COMM 124, COMM 126 or COMM 128'],
 submit:['Completed application, by mail','Official transcripts from every other college','High school transcript, diploma or GED, or a degree transcript','TEAS scores through ATI','Titer results','Your CNA, LVN or psychiatric technician certification']})
need('CA|ADN|Southwestern College|San Diego',{
 eligibility:['ATI TEAS composite of 62% or higher','2.5 GPA or higher in the science classes together','Proof of current COVID-19 vaccination when you apply'],
 classNote:'The page does not list a minimum grade for each class. Anatomy must be from the last 10 years, physiology and microbiology from the last 7. Labs must be in person, except classes taken online from January 2020 to December 2022. You may repeat one class once.',
 classes:['BIOL 260 – Human Anatomy, 4 units','BIOL 261 – Physiology, 4 units','BIOL 265 – Microbiology, 4 units','ENGL C1000 – Academic Reading and Writing (was ENGL 115) or ENGL C1001 – Critical Thinking and Writing (was ENGL 116), 4 units','STAT C1000 – Introduction to Statistics (was MATH 119), 4 units, or PSYC 270 or SOC 270, 3 units','COMM 103 – Oral Communication, COMM 174 – Interpersonal Communication or COMM 176 – Intercultural Communication, 3 units','CD 170 – Principles of Child Development or PSYC 230 – Developmental Psychology, 3 units','PSYC C1000 – Introduction to Psychology (was PSYC 101), 3 units'],
 submit:['ADN Program Checklist and Application','Points system grid','Physical exam and immunization forms','Prerequisite evaluation form for classes from other colleges. It takes 3 to 5 business days.','Language proficiency form, if you claim those points','Foreign transcripts evaluated by a NACES agency'],
 after:['Official transcripts sent straight from your other colleges','Signed technical standards form','You cannot save your seat for later. If you decline, you must reapply.']})
need('CA|ADN|College of Marin|Kentfield',{
 eligibility:['ATI TEAS version 7 score of 62% or higher, from the last 365 days','If you score below 62%, you must follow the remediation plan to apply within 365 days'],
 classNote:'C or better in each before you apply. A C-minus, Pass or Credit does not count.',
 classes:['BIOL 120 – Human Anatomy with lab, 4 to 5 units','BIOL 224 – Human Physiology with lab, 4 to 5 units','BIOL 240 – Microbiology with lab, 4 to 5 units','ENGL C1000 – Academic Reading and Writing (was ENGL 150)','CHEM 110, 114 or 115, 4 to 5 units'],
 also:['One of COMM 100, 101, 102, C1000 (was COMM 103), 104 or 105','PSYC C1000 – Introduction to Psychology (was PSY 110) and PSY 112, or PSY 114 alone','One of ANTH 102, 103 or 208, or SOC 110 or 140, 3 units','Arts and humanities, 3 units','Ethnic studies, 3 units','Math or quantitative reasoning, 3 units','Health and personal growth, 1 unit'],
 alsoNote:'You do not need these to apply. The first three are required for an RN license and need a C or better. The last four are waived with a bachelor’s degree.',
 submit:['The online application, finished in one sitting','Petition for course substitution, with official transcripts and course descriptions, for classes from other colleges','TEAS scores sent through ATI']})
need('CA|ADN|College of San Mateo|San Mateo',{
 eligibility:['ATI TEAS composite of 62% or higher','2.5 GPA in the biology classes together, from the college’s flyer'],
 classNote:'The catalog does not list a minimum grade for each class. Biology and chemistry must be from the 5 years before you are accepted.',
 classes:['BIOL 240 – General Microbiology, 4 units','BIOL 250 – Human Anatomy, 4 units','BIOL 260 – Human Physiology, 5 units','CHEM 210 – General Chemistry I or CHEM 410 – Health Science Chemistry I, 4 units','ENGL C1000 – Academic Reading and Writing, 3 units, or ENGL C1000E, 5 units','PSYC C1000 – Introduction to Psychology, 3 units','PSYC 200 – Developmental Psychology, 3 units','SOCI C1000 – Introduction to Sociology or ANTH 110 – Cultural Anthropology, 3 units','COMM C1000 – Public Speaking, COMM C1004 – Interpersonal Communication, COMM 140 – Small Group Communication or COMM 150 – Intercultural Communication, 3 units','STAT C1000 – Introduction to Statistics, 4 units'],
 also:['General education for the associate degree'],
 alsoNote:'Waived if you have a U.S. bachelor’s degree.'})
need(['Glendale','San Diego','Bakersfield','Riverside','West Covina'].map(city=>'CA|ADN|Marsha Fuerst School of Nursing|'+city),{
 eligibility:['High school diploma or equivalent','2.7 GPA or higher in the classes below','ATI TEAS at the proficient level, which the school describes as the 60th percentile or higher. You take it on campus and get three attempts.','Passing score on the school’s basic skills test. The page gives no number.','TOEFL of 450 or higher, or the school’s own English test, if English is not your first language'],
 classNote:'The school publishes class names and credits, but no class numbers and no minimum grade for each class.',
 classes:['Human Anatomy, 3 credits, and lab, 1 credit','Human Physiology, 3 credits, and lab, 1 credit','Microbiology, 4 credits, and lab, 2 credits','Psychology, 3 credits','English Composition, 3 credits','Oral Communication, 3 credits','Sociology, 3 credits'],
 submit:['Online nursing application','$100 application fee','Information session, admissions interview and campus tour','Online learning readiness questionnaire','Interview with a financial aid advisor','Signed enrollment agreement'],
 after:['Background check and drug screen']})
need('CA|ADN|Rio Hondo College|Whittier',{
 eligibility:['High school diploma, GED or a college degree','2.5 GPA or higher in all college classes','2.5 GPA or higher in the three sciences','ATI TEAS version 7 score of 62% or higher on your first try. Below that, wait 365 days or finish an approved remediation plan.','Current American Heart Association healthcare provider CPR card'],
 classNote:'C or better in each, not in progress. The three sciences must be from the last 7 years, taken in person, and at least 4 units each with a lab. You may repeat each science once.',
 classes:['BIOL 125 – Human Anatomy with lab, 4 units','BIOL 226 – Human Physiology with lab, 4 units','BIOL 222 – Microbiology with lab, 5 units','ENGL C1000 – Academic Reading and Writing (was ENGL 101), 3.5 units','One math class. STAT C1000, 4 units, is recommended. Ask a counselor which one fits you.'],
 also:['CHEM 110 – Chemistry for Allied Health Majors, 5 units. You need it before BIOL 222 and BIOL 226.','SOCI C1000 – Introduction to Sociology, 3 units','COMM C1000 – Introduction to Public Speaking, 3 units','PSYC C1000 – Introduction to Psychology, 3 units','The rest of the Rio Hondo or Cal-GETC general education pattern'],
 alsoNote:'C or better in each. The college strongly encourages finishing these before the program starts.',
 submit:['Multi-criteria screening form','Official transcripts from every college, sent straight to Rio Hondo','High school transcript, diploma or GED','TEAS transcript sent by ATI','Copy of your LVN or psychiatric technician license, if you have one'],
 after:['Orientation meeting','Background check and drug screen','Physical exam and immunizations','Social Security or taxpayer ID number']})
need('CA|ADN|San Bernardino Valley College|San Bernardino',{
 eligibility:['High school diploma or GED','2.8 GPA or higher in the science classes','3.0 GPA or higher in the general education classes','ATI TEAS, only if you are invited after the first review. The pages we read do not give the passing score, so ask the department.'],
 classNote:'C or better in the three sciences, with final grades posted before you apply. Online labs do not count, except from spring 2020 to fall 2021.',
 classes:['BIOL 250 and 251 – Anatomy and Physiology I and II, or BIOL 260 – Human Anatomy and BIOL 261 – Human Physiology','BIOL 270 – Microbiology','CHEM 101 or 105, which you need before BIOL 261 and BIOL 270','ENGL C1000 – Academic Reading and Writing','STAT C1000 – Introduction to Statistics or PSYC 105 – Statistics for the Behavioral Sciences','COMM C1000 – Introduction to Public Speaking','PSYC C1000 – Introduction to Psychology','SOCI C1000 – Introduction to Sociology or ANTH 102 – Cultural Anthropology','One arts or humanities class from GE Area 3A','One ethnic studies class from GE Area 6'],
 also:['CIT 144 – Medical Terminology','PHT 064 – Pharmacy Calculations','PHT 062 – Pharmacology'],
 alsoNote:'Not required. These earn extra points.',
 submit:['The online application, using your college Office 365 login','High school transcript or GED','Prior credit evaluation, required for everyone. Ask between November 1 and February 28 for fall, or May 1 and August 30 for spring.'],
 after:['Background check and 10-panel drug screen','Physical exam and TB screening','COVID-19, Tdap, MMR, hepatitis B, varicella, polio and flu vaccines','American Heart Association CPR card','Health insurance, auto insurance and student nurse malpractice insurance']})
need('CA|ADN|San Diego City College|San Diego',{
 eligibility:['At least 75 points on the college’s 100-point scale, which puts you in the lottery','2.5 GPA or higher in the three sciences','2.5 GPA or higher in the general education classes','ATI TEAS version 7 score of 62% or higher. After a miss, wait 30 days and finish remediation.','Current American Heart Association CPR card'],
 classNote:'C or better in each. The sciences need labs. There is no time limit on science classes, and the highest grade counts if you repeat one.',
 classes:['BIOL 230 – Human Anatomy, 4 units','BIOL 235 – Human Physiology, 4 units','BIOL 205 – General Microbiology, 5 units','ENGL C1000 – Academic Reading and Writing (was ENGL 101)','PSYC C1000 – Introduction to Psychology (was PSYC 101)','STAT C1000 – Introduction to Statistics (was MATH 119) or PSYC 258','One of SOCO 101, 110 or 145, or ANTH 103. The college recommends SOCO 145.'],
 also:['BIOL 107 before all three sciences, and CHEM 100L before BIOL 205, if you take them at City College','COMM 103 – Oral Communication','Humanities, 3 units','Ethnic studies, 3 units'],
 alsoNote:'The last three are not needed to apply. You need them to finish the degree.',
 submit:['One PDF with everything in it','Government photo ID','Unofficial transcripts from every college, including City, Mesa and Miramar','ATI payment receipt, with TEAS results sent straight from ATI','Healthcare license or certificate, if you have one','Work or volunteer form showing 100 healthcare hours in the past 3 years, if you claim those points'],
 after:['Official transcripts from every college','Physical exam, immunizations and QuantiFERON TB test','Background check and urine drug screen']})
need('CA|ADN|Santa Ana College|Santa Ana',{
 eligibility:['Age 18 or older when you are admitted','High school diploma, GED or a college degree','2.5 GPA or higher in the three sciences together','ATI TEAS version 7 score of 62% or higher on your first try, after documented remediation, or one year after your last try'],
 classNote:'C or better in each. Science classes must be from the last 7 years. English must be from a U.S. school.',
 classes:['BIOL 239 – General Human Anatomy','BIOL 249 – Human Physiology','BIOL 139 – Health Microbiology or BIOL 229 – General Microbiology','ENGL 101 or 101H – Freshman Composition'],
 submit:['The online application, signed by email through Adobe Sign','High school transcript or GED, unless you have a college degree','Official transcripts from every U.S. college, including Santa Ana and Santiago Canyon','TEAS results page showing your name. Do not have ATI send the scores.','Proof for any points you claim, such as a letter from your employer'],
 after:['Confirm your spot by the date in your offer','Two required orientations']})
need('CA|ADN|Santa Barbara City College|Santa Barbara',{
 eligibility:['High school diploma or equivalent','ATI TEAS version 7 score of 62% or higher. Your first try counts, unless you scored under 62%, finished a remediation plan and retested.','No minimum GPA is listed'],
 classNote:'C or better in each, or Pass, which counts as a C. Not in progress. There is no time limit on classes. Science classes from other schools need at least 4 semester or 5 quarter units.',
 classes:['ENG C1000 – Composition and Reading (was ENG 110)','BMS 107 – Human Anatomy with lab','BMS 108 – Human Physiology with lab','BMS 127 – Medical Microbiology with lab'],
 also:['General education for the nursing degree, listed in the college catalog'],
 alsoNote:'Not needed to apply. The college strongly recommends finishing these before the program starts.',
 submit:['Santa Barbara City College application, which gives you a K number','The online ADN application','High school and all college transcripts','TEAS results sent straight from ATI','English evaluation form, if you took English at another school','Course descriptions for classes from outside the California community colleges'],
 after:['Required orientation meeting']})
need('CA|ADN|Shasta College|Redding',{
 eligibility:['2.5 GPA or higher in the science classes','ATI TEAS version 7 score of 62% or higher. You get three attempts, at least 90 days apart.','Shasta College graduation requirements finished before you apply'],
 classNote:'C or better in each. Anatomy and physiology must be from the last 7 years. General classes need at least 3 semester or 4 quarter units.',
 classes:['Anatomy with lab. The page does not give a class number.','Physiology with lab. The page does not give a class number.','Microbiology with lab. It first needs CHEM 1A, 2A or 2B, an AP Chemistry score of 3 or higher, or a year of high school chemistry with a B or better.','ENGL C1000 – Academic Reading and Writing (was ENGL 1A)','ANTH 2 or SOC 1','PSYC C1000 – Introduction to Psychology (was PSYC 1A)','COMM 54 – Small Group Communication or COMM C1000 – Introduction to Public Speaking (was CMST 60)'],
 submit:['Paper application, single-sided, in a sealed 9 by 12 envelope']})
need('CA|ADN|Sierra College|Rocklin',{
 eligibility:['ATI TEAS score of 62% or higher','84% or higher on the state’s Predictor of Success formula, from the catalog','70 points or higher on the college’s scale, which puts you in the random draw'],
 classNote:'C or better in each before you apply. Microbiology, anatomy, physiology and nutrition must be from the last 7 years.',
 classes:['BIOL 0004 – Microbiology 1, 5 units','BIOL 0005 – Human Anatomy 1, 5 units','BIOL 0006 – Human Physiology 1, 5 units','ENGL C1000 – Academic Reading and Writing, 4 units','HDEV 0001 – Human Development Through the Lifespan or PSYC 0104 – Developmental Psychology, 3 units','NUTF 0010 – Principles of Nutrition 1, 3 units','PSYC C1000 – Introduction to Psychology, 3 units','One math class, such as Introduction to Statistics or College Algebra'],
 also:['COMM C1000 – Introduction to Public Speaking, 3 units','One of ETHN 0011, 0014, 0020, 0030, 0045, 0050 or 0053, 3 units','SOC 0001 – Introduction to Sociology or ANTH 0002 – Cultural Anthropology, 3 units'],
 alsoNote:'Finish the first two with a C or better before your last semester. The third is part of the degree.',
 submit:['Signed application','Official transcripts from every college, including Sierra','High school transcript, if you use high school math','Official course descriptions for classes from other schools','TEAS score','DD Form 214, if you are a veteran'],
 after:['Clear background check and drug screen','Physical exam and immunizations before the first day','American Heart Association BLS card','Your own transportation to clinical sites']})
need('CA|ADN|Solano Community College|Fairfield',{
 eligibility:['High school diploma, GED, CHSPE or a U.S. associate degree or higher','ATI TEAS score of 62% or higher','Composite score of 73% or higher, worked out from your college GPA, biology GPA, English GPA and biology repeats','All general education finished, or a U.S. associate or bachelor’s degree','U.S. Social Security number'],
 classNote:'C or better in each before you apply. The three biology classes need at least 3.33 units and an in-person lab. The rest need at least 3 units.',
 classes:['BIO 004 – Human Anatomy with lab','BIO 005 – Human Physiology with lab','BIO 014 – Microbiology with lab','ENGL C1000 – College Composition (was ENGL 001)','NUTR 010 – Nutrition','PSYC C1000 – General Psychology (was PSYC 001)','CDFS 070 – Lifespan Human Development or PSYC 006 – Developmental Psychology','One critical thinking class: COMM 001, 002 or 006, or ENGL 002 or ENGL C1001 (was ENGL 004)','MATH 011, STAT C1000 – Elementary Statistics or another CSU transfer math class','CHEM 001, 010 or 012'],
 after:['Physical exam, blood tests and vaccines','Background check and drug screen','American Heart Association BLS card','Required meetings in late April and the week before classes start']})
need('CA|ADN|Ventura College|Ventura',{
 eligibility:['2.5 GPA or higher in all college classes','2.5 GPA or higher in anatomy, physiology and microbiology','No more than one withdrawal, D or F, and no more than one repeat, in those three classes','ATI TEAS version 7 score of 62% or higher. The first try counts, and you may take it twice at most.','Current California CNA certificate, or psychiatric technician or LVN license'],
 classNote:'C or better in each, not in progress. Anatomy, physiology and microbiology must be from the last 7 years.',
 classes:['ANAT V01 – General Human Anatomy, 4 units','PHSO V01 – Introduction to Human Physiology, 4 units','MICR V01 – General Microbiology, 4 units','CHEM V20 and V20L, or CHEM V30 and V30L, or higher with a lab, 5 units. High school chemistry does not count.','Intermediate algebra or higher, such as MATH V03, MATH V43, STAT C1000 or PSY V04'],
 also:['ENGL C1000 – Academic Reading and Writing, 4 units','PSYC C1000 – Introduction to Psychology, 3 units','One of ANTH V02, SOC V01, SOC V02 or SOC V03, 3 units','CD V03 or PSY V05 – Human Development, 3 units. Finish it before the second nursing course.','COMM C1000 or COMM V10, 3 units','Arts and humanities, 3 units','Ethnic studies, 3 units'],
 alsoNote:'Required for the degree, not to apply.',
 submit:['The online nursing application','Official transcripts from every college','TEAS results sent by the testing company','Forms for any points you claim, such as language or life experience'],
 after:['Social Security or taxpayer ID number for the background check','Background check covering 7 years, about $75','Drug and alcohol screen, about $50. A positive result disqualifies you.','Physical exam and proof of immunity to rubella, rubeola, mumps, varicella and hepatitis','Tdap, COVID-19 and flu vaccines, and TB clearance','BLS CPR card from an in-person class']})
need('CA|ADN|Mt. San Antonio College|Walnut',{
 eligibility:['2.5 GPA or higher in all college classes','2.5 GPA or higher in the science classes','ATI TEAS score of 70% or higher, taken only after the college picks you from the first screening'],
 classNote:'C or better in each. A C-minus does not count, and classes cannot be in progress. Science classes must be from the last 7 years, or the last 5 years starting June 2027. Online labs do not count. You may repeat each science once.',
 classes:['ANAT 35 – Human Anatomy, 5 units, or ANAT 10A – Introductory Human Anatomy, 4 units','ANAT 36 – Human Physiology, 5 units, or ANAT 10B – Introductory Human Physiology, 4 units','MICR 1 – Principles of Microbiology, 5 units, or MICR 22 – Microbiology, 4 units','ENGL C1000 – College Composition (was ENGL 1A), 4 units'],
 also:['PSYC 14 – Developmental Psychology, or CHLD 10, 3 units. Finish it before NURS 115.','PSYC C1000 – Introduction to Psychology (was PSYC 1A), 3 units. Finish it before NURS 207.','COMM C1000 – Public Speaking (was SPCH 1A), COMM 2 or COMM 8, 4 units','STAT C1000 (was MATH 110) or another transfer math class','One class each in history or political science, arts, humanities and ethnic studies, 3 units each','One physical activity class, 0.5 or 1 unit'],
 alsoNote:'The college encourages finishing these before you are admitted. The last three are waived with a U.S. bachelor’s degree.',
 after:['Background check and drug screen','Physical exam and immunizations','Current healthcare provider CPR card']})
need('CA|ADN|Palo Verde College|Blythe',{
 eligibility:['High school transcript','ATI TEAS score of 62.5% or higher, from the last 2 years','2.5 GPA or higher in the prerequisite classes','American Heart Association BLS CPR card. No other brand counts.'],
 classNote:'Finish all of these with a 2.5 GPA before you apply. The college does not list a minimum grade for each class or a time limit.',
 classes:['CHE 101 – Introduction to General Chemistry or CHE 109 – Chemistry for Healthcare Providers','BIO 111 – Basic Microbiology','BIO 210 – Human Anatomy','BIO 211 – Human Physiology','NSC 128 – Medical Terminology'],
 also:['ENGL C1000 – Academic Reading and Writing','ENGL C1001 – Critical Thinking and Writing','COMM C1000 – Introduction to Public Speaking','One math class: STAT C1000, MAT 108, MAT 110, MAT 130 or PSY 155','One arts class and one humanities class, 6 units','Two social science classes from different subjects, 6 units. PSYC C1000 and SOCI C1000 both count.','ETH 101 or ETH 210, 3 units'],
 alsoNote:'General education for the degree. Ask the nursing advisor which list applies to you, because it changed recently.',
 submit:['ADN program application','Palo Verde College application, before the nursing one','TEAS results, printed and attached','Sealed official high school transcript','Copy of your CPR card','Official college transcripts sent through Parchment, unofficial copies and an evaluation form, if you went to another college']})
need('CA|ADN|Pasadena City College|Pasadena',{
 eligibility:['2.5 GPA or higher in the five classes below','ATI TEAS version 7 score of 62 or higher','Social Security number'],
 classNote:'C or better in each, not in progress. The college prefers science classes from the last 5 years, each 4 units or more with a lab.',
 classes:['ENGL C1000 – Reading and Composition (was ENGL 1A)','CHEM 002A – General, Organic and Biochemistry, 4 units. CHEM 22 and CHEM 1A also count.','MICRO 002 – Microbiology, 4 units','ANAT 025 – Human Anatomy, 4 units','PHYSO 001 – Human Physiology, 4 units'],
 also:['PSYC C1000 (was PSYC 001) or PSYC 024','COMM C1000 (was SPCH 001) or SPCH 010','NUTR 011 – Human Nutrition','SOC 001 – Introduction to Sociology','One critical thinking class, such as ENGL C1001 or PHIL 025','STAT C1000 (was STAT 050) or STAT 018'],
 alsoNote:'Required for the degree. The college strongly recommends finishing these before you apply.',
 submit:['The online RN application','PDF transcripts from every college. They must be official, except Pasadena’s own.','TEAS transcript as a PDF, with ATI also sending results to the college','PDF proof for any points you claim'],
 after:['Physical exam, immunizations and blood tests','Clear drug screen each semester','Background check each year','Official transcripts sent to the college']})
need('CA|ADN|Yuba College|Marysville',{
 eligibility:['ATI TEAS score of 70 or higher','2.0 GPA or higher in the three biology classes','2.0 GPA or higher in the other classes together','Social Security number or active taxpayer ID number'],
 classNote:'Finish all of these before you apply. There is no time limit on classes. The page does not list a minimum grade for each class.',
 classes:['BIOL 4 – Human Anatomy, 4 units','BIOL 5 – Human Physiology, 4 units','BIOL 6 – Introductory Microbiology, 4 units','ENGL C1000 – Academic Reading and Writing (was ENGL 1A), 4 units','STAT C1000 – Introduction to Statistics (was STAT 1), 4 units, or PSYCH 6','CHEM 2A – Introductory Chemistry, 5 units','HLTH 10 – Principles of Nutrition, 3 units','PSYC C1000 – Introduction to Psychology (was PSYCH 1A), 3 units','SOCIL 1 – Introduction to Sociology or ANTHR 2 – Cultural Anthropology, 3 units','COMM C1000 – Introduction to Public Speaking (was SPECH 1) or SPECH 6 – Group Communications, 3 units','One arts and humanities class from GE Area 3, 3 units','One ethnic studies class from GE Area 6, 3 units'],
 submit:['The online application, through your Yuba College login','Unofficial TEAS results','Transcripts from other colleges, received by the third Monday in January for fall or in August for spring','Life experience, work or language forms, if you claim those points']})
need('CA|ADN|Los Angeles Trade-Tech College|Los Angeles',{
 eligibility:['ATI TEAS version 7 score of 62% or higher. You may take it twice, and the second try needs 62% or higher in every section.','2.5 GPA or higher in anatomy, physiology and microbiology together','2.5 GPA or higher in all college classes','No more than one repeat for a D, F, incomplete or no pass across the three sciences'],
 classNote:'Grades must be posted before you apply. There is no time limit on classes. Online labs do not count, except from spring 2020 to summer 2023. The college’s 2024 question sheet does not list science class numbers.',
 classes:['Human Anatomy with lab','Human Physiology with lab','Microbiology with lab','ENGLISH 101','PSYCH 1 – Introductory Psychology','PSYCH 41 – Life-Span Psychology'],
 submit:['Proof of a required information session','Proof of a required verification workshop, after your grades and TEAS score are in','The application, after a counselor checks your classes and score']})
need('CA|ADN|Santa Rosa Junior College|Santa Rosa',{
 eligibility:['80% or higher on the state’s Chancellor’s Formula, which uses your college GPA, English grade, science GPA and science repeats from the last five years','ATI TEAS version 7 score of 62% or higher. Below that, wait at least six months to retest.','Not on academic or progress probation'],
 classNote:'C or better in each, not in progress. Online science classes taken after summer 2022 do not count. The page does not list science class numbers.',
 classes:['Anatomy','Physiology','Microbiology','ENGL 1A or an equal class'],
 submit:['Paper ADN application packet, plus a separate Santa Rosa Junior College application','Sealed official transcripts from other colleges','Unofficial copy of your first TEAS score','COVID-19 vaccination status'],
 after:['Clear background check and drug test','Physical exam and required vaccines','CPR card','A medication math and safety exam every semester']})
need('CA|ADN|Pacific College|Costa Mesa',{
 eligibility:['2.5 GPA or higher in the science classes','ATI TEAS composite of 65% or higher','Interview with the program director'],
 classNote:'The college asks for a satisfactory grade in each class, but does not say which grade.',
 classes:['BIOL 225 – General Human Anatomy with Laboratory, 4 credits','BIOL 226 – Human Physiology with Laboratory, 4 credits','BIOL 227 – Medical Microbiology with Laboratory, 4 credits','COM 100 – Human Communication, 3 credits','ENG 100 – College Writing, 3 credits','MATH 125 – Intermediate Algebra, or College Statistics, 3 credits'],
 submit:['Online application','Current resume'],
 after:['Background check and drug screen']})
need('CA|ADN|United Nursing College|Murrieta',{
 eligibility:['High school diploma or equivalent','Age 18 or older','U.S. legal resident','2.5 GPA or higher in the science classes','2.0 GPA or higher in the general education classes','ATI TEAS composite of 60% or higher'],
 classNote:'C-minus or better in each. Anatomy and physiology must be from the last 7 years, or refreshed with the college’s own course. The college lists subjects, not class numbers.',
 classes:['Anatomy with lab, or Anatomy and Physiology I with lab','Physiology with lab, or Anatomy and Physiology II with lab','Microbiology with lab','English Composition','Intermediate Algebra or equivalent','Oral Communications','Psychology','Sociology','Humanities'],
 submit:['Online application and $75 fee, which is not refunded','Unofficial transcripts from every college','Scores from every TEAS attempt','High school diploma or GED']})
need('CA|ADN|Smith Chason School of Nursing|Los Angeles',{
 eligibility:['High school diploma or equivalent','Age 18 or older','ATI TEAS score of 65 or higher, before you start the application','Interview with the program director'],
 classNote:'The school says no prerequisites are required. These general education classes can transfer in with a C or better if they are from the last 5 years.',
 classes:['None before you apply'],
 submit:['Application','500-word letter of intent','Proof of high school graduation','Government photo ID'],
 after:['Physical exam and two-step TB test','Tdap, MMR, varicella and hepatitis B records','Yearly flu vaccine','American Heart Association BLS card','Background check, fingerprints and urine drug screen','Your own transportation, sometimes more than 75 miles']})
need('CA|ADN|Gurnick Academy of Medical Arts|Fresno',{
 eligibility:['ATI TEAS version 7 score of 64% or higher','2.5 GPA or higher in the math and science classes','2.5 GPA or higher in the other general classes','Information session, live or recorded','Interview with the nursing program director'],
 classNote:'These are the school’s own class numbers. It does not list a minimum grade for each class or a time limit.',
 classes:['GE 020A – Human Body in Health and Disease I with Lab, 4 credits','GE 020B – Human Body in Health and Disease II with Lab, 4 credits','GE 041 – General Microbiology with Lab, 4 credits','GE 112 – Algebra I, 3 credits. The points table asks for intermediate algebra, so check with admissions.','GE 222 – English Reading and Composition, 3 credits','GE 202 – General Psychology, 3 credits','GE 031 – Nutrition in Health and Disease, 3 credits','GE 110 – Critical Thinking, 3 credits','GE 201 – Introduction to Sociology, 3 credits','GE 240 – Public Speaking, 3 credits'],
 submit:['Application','Official transcripts','2 to 3 page essay in APA format','Three recommendation letters on official letterhead','Letter proving health or community work, if you claim those points'],
 after:['Background check','Immunizations and health screening','CPR card']})
need('CA|ADN|Monterey Peninsula College|Monterey',{
 eligibility:['High school diploma, unless you have an associate degree or higher','ATI TEAS version 7 score of 62 or higher, only if you are picked for the second step. The college pays for the test.','No minimum GPA is listed'],
 classNote:'C or better in each before you apply. NURS 100 may be in progress that fall. The program page does not list the other class numbers.',
 classes:['Anatomy','Physiology','Microbiology','Developmental psychology','ENGL 1A','NURS 100 – Pharmacology for Nursing','Intermediate algebra or higher. Statistics is recommended.'],
 submit:['The online application','Proof of high school graduation','Official transcripts from other colleges, sent straight to the Nursing Department','Forms for any points you claim'],
 after:['Required orientation in May','Health screening and immunizations','BLS healthcare provider card','Background check and drug screen','Respirator mask fit test']})
need('CA|ADN|Santa Monica College|Santa Monica',{
 eligibility:['GPA in anatomy, physiology and microbiology together: 2.5 or higher on the college’s criteria sheet, but 2.3 or higher on its admission page. Aim for 2.5 and ask the college which one it uses.','Pass the NLN NEX entrance exam, by invitation. The college does not publish the passing score.','No more than one repeat across the three sciences in the last 5 years. A W does not count.','Not on probation at Santa Monica College','Social Security number or ITIN'],
 classNote:'C or better in each class. The three sciences must be from the last 5 years, with in-person labs. Pass/no pass grades do not count.',
 classes:['ANATMY 1 – Human Anatomy, 4 units','PHYS 3 – Human Physiology, 4 units','MCRBIO 1 – Microbiology, 5 units','ENGL C1000 – Academic Reading and Writing (was ENGL 1), 3 units'],
 also:['NURSNG 17 – 3 units, after PHYS 3','NURSNG 36 – 1 unit','COM ST 35 or COMM C1000 – 3 units','PSYCH 19 – 3 units'],
 alsoNote:'Not needed to apply, but you can finish these early. The criteria sheet lists only the class numbers.',
 submit:['The online nursing application, with every section filled in','Unofficial Santa Monica College transcript','Official transcript from every other college','Course description or syllabus for science classes from other colleges','Letter verifying work or volunteer hours, if you claim those points','Copy of any license or certificate','Proof of a life experience, if you claim those points'],
 after:['Background check and drug screening','CPR card','Malpractice insurance and health insurance','TB test, vaccine records and a physical exam']})
need('CA|ADN|Mt. San Jacinto College, MVC|Menifee',{
 eligibility:['ATI TEAS score of 62% or higher','2.5 cumulative GPA or higher','High school diploma, GED, California Proficiency Exam, or a college degree','Meet with a Health and Wellness Pathway counselor'],
 classNote:'C or better in each class. There is no time limit on classes. Online science labs count only from spring 2020 through fall 2022.',
 classes:['ANAT 101 – Anatomy & Physiology I, 4 units','ANAT 102 – Anatomy & Physiology II, 4 units','BIOL 125 – Microbiology, 4 units','STAT C1000 – Introduction to Statistics, or any MATH class numbered 100 or higher, 3 to 4 units','ENGL C1000 – Academic Reading and Writing, or ENGL C1001 – Critical Thinking and Writing, 3 units'],
 submit:['Nursing Evaluation Request Form: August 1 to December 1 for fall, April 1 to July 1 for spring','ADN application form, as a PDF or JPEG by email, or in a sealed envelope','Official electronic transcripts from every college, sent by the college','In Class Verification Statement, for science labs taken at another college','TEAS score','Copies of a degree, license, DD214, language transcript or work letter, if you claim those points'],
 after:['Background check, drug screen and Live Scan fingerprints','American Heart Association BLS CPR card','Health exam form','Student nursing insurance, about $35 a year']})
need('CA|ADN|De Anza College|Cupertino',{
 eligibility:['Pass the HESI Admission Assessment by the last day of the application period. The pages we read do not give the passing score.','The college also checks your grades with the Chancellor’s Formula. Its worksheet is on the nursing page.'],
 classNote:'C or better in each class. Biology classes must be from the last 7 years, counted from the application deadline.',
 classes:['BIOL 40A, BIOL 40B and BIOL 40C – Human Anatomy and Physiology','BIOL 26 – Introductory Microbiology','BIOL 45 – Introduction to Human Nutrition','NURS 50 – Career Opportunities in Nursing. Take it at De Anza.','MATH 114 – Intermediate Algebra, a higher math class, or a placement test at that level','ENGL C1000 – Academic Reading and Writing, ENGL C1000H, or ESL 5','COMM C1000 – Introduction to Public Speaking, COMM C1000H, COMM 10 or COMM 10H','PSYC C1000 – Introduction to Psychology'],
 also:['SOC 1 – Introduction to Sociology, or ANTH 2 – Cultural Anthropology'],
 alsoNote:'Not needed to apply. Finish it before the second quarter of the RN program.',
 submit:['The nursing program application','Official transcripts from other colleges','HESI score']})
need('CA|ADN|San Joaquin Delta College|Stockton',{
 eligibility:['2.5 prerequisite GPA or higher','ATI TEAS version 7, taken in person with a proctor. The pages we read do not give a minimum score.','An active Delta College application on file before the nursing application opens'],
 classNote:'Finish all of these before you apply. The college’s class list does not give a minimum grade.',
 classes:['BIOL 31 – Human Anatomy, 4 units','BIOL 32 – Human Physiology, 5 units','BIOL 22 – Introduction to Medical Microbiology, 4 units, or BIOL 23 – General Microbiology, 5 units','ENGL C1000 – Academic Reading and Writing, ENGL C1001 – Critical Thinking and Writing, or ENGL C1002 – Introduction to Literature, 3 units','HS 19 or FCS 19 – Human Development, 3 units','MATH 37 – College Algebra, 4 units, or a higher class. STATS 12 or PSYCH 2 also count, and the college recommends them if you plan to earn a bachelor’s.'],
 submit:['The online nursing application','Backup documents by mail, only if the college invites you. It gives you a checklist.'],
 after:['Accept or decline your seat by the college’s deadline','Social Security card or ITIN','Physical and immunization forms','Background check']})
need('CA|ADN|Los Angeles Harbor College|Wilmington',{
 eligibility:['ATI TEAS score of 62% or higher','2.5 cumulative GPA or higher','2.5 GPA or higher in anatomy, physiology and microbiology together','No more than one repeat for a D or F across the three sciences','U.S. high school diploma, GED, or a U.S. college degree','A nursing information session, with proof of attendance','Social Security number or ITIN'],
 classNote:'C or better in each class. C− does not count. Finish them all before you apply. There is no time limit on classes.',
 classes:['ANATOMY 1 – Introduction to Human Anatomy, with lab','PHYSIOL 1 – Introduction to Human Physiology, with lab','MICRO 20 – General Microbiology, with lab','ENGL C1000 – Academic Reading and Writing (was ENGLISH 101)','PSYC C1000 – Introduction to Psychology (was PSYCH 1)','PSYCH 41 – Life-Span Psychology','One math class from LACCD Area 2. STAT C1000 – Introduction to Statistics is recommended.'],
 also:['COMM C1000 – Introduction to Public Speaking (was COMM 101)','SOC 1 – Introduction to Sociology, or ANTHRO 102 – Cultural Anthropology','One American institutions class, 3 units','One arts and humanities class, 3 units','One ethnic studies class, 3 units'],
 alsoNote:'Not needed to apply. Finishing all of them earns 5 points. A U.S. bachelor’s degree may replace the last three.',
 submit:['Nursing application form','Proof you attended the information session','Official transcripts','TEAS score, if you tested on your own','ADN Supporting Documentation form, if you claim life experience points']})
need('CA|ADN|Los Angeles County College of Nursing & Allied Health|Los Angeles',{
 eligibility:['ATI TEAS total score of 64.7% or higher. You may repeat it once.','2.5 overall college GPA or higher','3.0 GPA or higher in the science classes','Live in Los Angeles County for one year before you start. Veterans and their dependents are exempt.','U.S. high school diploma or equivalent'],
 classNote:'C or better in each class. Sciences must be from the 7 years before admission. This college does not teach these classes, so it lists names instead of numbers. Each is 3 semester units unless noted.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology with lab, 4 units','College English Composition','Life Span Psychology','Sociology','Humanities','U.S. Political Science or U.S. History','Speech 101 – Public Speaking','Physical Education or Kinesiology, 1 unit'],
 submit:['The official online application','Official high school transcript, unless you have a U.S. college degree','Official transcript from every college, sent by the college','TEAS score, sent by ATI','Letters for bonus points, if you claim them'],
 after:['Health clearance from a doctor','Background check','American Heart Association BLS CPR card']})
need('CA|ADN|Sacramento City College|Sacramento',{
 eligibility:['ATI TEAS version 7 score of 62 or higher','3.0 GPA or higher in the science classes','2.5 GPA or higher in the other classes','70 points or higher on the college’s Criterion Form'],
 classNote:'C or better in each class. Classes in progress do not count.',
 classes:['BIOL 430 – Anatomy and Physiology, 5 units','BIOL 431 – Anatomy and Physiology, 5 units','BIOL 440 – General Microbiology, 4 units','One communication class: COMM C1000 – Introduction to Public Speaking, COMM 331 – Group Discussion, or COMM 481 – Introduction to Public Speaking, Honors','One English class: ENGL C1000 – Academic Reading and Writing, ENGWR 488 – Honors College Composition and Research, or ESLW 340 – Advanced Composition','PSYC C1000 – Introduction to Psychology, 3 units','One of these: ETHNS 300 – Introduction to Ethnic Studies, SOC 321 – Race, Ethnicity and Inequality in the United States, SOC 300 – Introductory Sociology, or ANTH 310 – Cultural Anthropology'],
 submit:['The online RN application','Criterion Form, with proof for the points you claim','ATI TEAS version 7 Individual Performance Profile','Unofficial transcripts for your highest education and any classes from outside Los Rios colleges','Approved Course Substitution Petition, for outside classes not on the equivalency lists','RN Program Enrollment Acknowledgement form'],
 after:['Background check and drug screen','Healthcare provider CPR card','Health screening','Social Security number for the licensing exam']})
need('CA|ADN|Victor Valley College|Victorville',{
 eligibility:['ATI TEAS score of 70% or higher','2.75 overall GPA or higher','2.75 science GPA or higher','No more than two withdrawals or incompletes across the sciences'],
 classNote:'C or better in each class. C− does not count. Sciences must be from the last 5 years when you apply. All grades must be posted.',
 classes:['BIOL 211 – Human Anatomy, 5 units','BIOL 221 – General Microbiology, 5 units','BIOL 231 – Human Physiology, 5 units','ENGL C1000 – Academic Reading and Writing','PSYC C1000 – Introduction to Psychology','PSYC 110 – listed by number only','SOCI C1000 – Introduction to Sociology','COMM C1000 – Introduction to Public Speaking, or another communication class from the college’s list','One math class from Area 2, 3 units','One humanities class from Area 3, 3 units','One ethnic studies class from Area 6, 3 units','One kinesiology class, 1 unit'],
 also:['CHEM 100 – Introductory Chemistry','BIOL 100 – General Biology, BIOL 107 – Introduction to Human Biology, or BIOL 201 – Biology of Cells'],
 alsoNote:'You may need these first, because the anatomy, physiology and microbiology classes require them.'})
need('CA|ADN|Pacific Union College|Angwin',{
 eligibility:['ATI TEAS score of 60% or higher. 80% or higher is preferred.','3.0 GPA or higher across the nursing prerequisites and general education classes. Above 3.30 is preferred.','You may take the TEAS up to three times, at least 60 days apart'],
 classNote:'C or better in each class.',
 classes:['BIOL 101 – Human Anatomy, with lab','BIOL 102 – Human Physiology, with lab','CHEM 101 – Introductory Chemistry, with lab','ENGL 101 – College English I','MATH 096 – Basic Algebra II','NURS 110 – Introduction to Nursing. Take it at Pacific Union College.'],
 submit:['Nursing application form, Part A and Part B','One-page typed essay','Two professional recommendations, sent by the people who wrote them','$50 application fee','Official high school and college transcripts'],
 after:['Background check and drug screen','American Heart Association BLS CPR card','Health clearance','HealthStream online training']})
need('CA|ADN|Pacific Union College|Napa',{
 eligibility:['Current LVN or paramedic license, or military medic training with the required ATI PN exam','One year of full-time direct patient care in the last 5 years','ATI TEAS score of 60% or higher. 80% or higher is preferred.','3.0 GPA or higher. Above 3.30 is preferred.'],
 classNote:'C or better in each class, with at least 16 hours of college classes in all. Classes do not expire. The application lists names instead of numbers.',
 classes:['Introductory Chemistry','Human Anatomy','Human Physiology','General Microbiology'],
 submit:['Nursing application','Copy of your LVN or paramedic license','Personal essay','Two professional recommendations','Plan for finishing your other general education classes','Official high school and college transcripts','$50 application fee'],
 after:['Background check and drug screen','American Heart Association BLS CPR card','Health clearance','HealthStream online training']})
for(const city of ['Los Angeles','Ontario'])need('CA|ADN|American Career College|'+city,{
 eligibility:['Entrance exam: HESI score of 75% or higher. The catalog also lists a TEAS option of 58.7 or higher, so ask which one to take.','2.5 GPA or higher, from college if you have at least 12 semester credits, otherwise from high school','High school diploma or GED','An interview with nursing faculty or the program director'],
 classNote:'These are part of the program. The program page does not ask you to finish them before you apply.',
 classes:['ANAT111 – Human Anatomy','PHYS111 – Human Physiology','MICR112 – General Microbiology','ENGL100 – Written Communications I','MATH100 – College Mathematics I','SPCH117 – Oral Communication','PSYC100 – Introduction to Psychology','SOCY116 – Introduction to Sociology','HUM118 – Cultural Pluralism']})
need('CA|ADN|California Career College|Canoga Park',{
 eligibility:['HESI Admission Assessment score of 75% or higher overall','High school diploma or GED'],
 classNote:'You take your science classes in the program.',
 classes:['No prerequisite classes needed'],
 submit:['The California Career College application']})
need('CA|ADN|Weimar University|Weimar',{
 eligibility:['Kaplan Admission Assessment score of 65% or higher','3.0 GPA or higher','High school math and chemistry','Acceptance to Weimar University first'],
 classNote:'C (76%) or better in each class. Sciences must be from the last 5 years, and humanities from the last 10. The nursing page lists names instead of numbers.',
 classes:['Anatomy and Physiology I with lab, 4 units','Anatomy and Physiology II with lab, 4 units','Introductory Microbiology with lab, 4 units','Survey of Chemistry with lab, 4 units, or pass the exam','Survey of Applied Mathematics, 3 units, or pass the exam','English Composition I, 3 units','Speech and Rhetoric, 3 units','Human Nutrition, 3 units','General Psychology, 3 units','Introduction to Sociology, 3 units','Life and Teachings of Jesus, 3 units'],
 submit:['Weimar University application and $50 fee','Transcripts from every college','Cover letter','Professional references','Background check and Live Scan fingerprints','Physical exam from the past 12 months, vaccine records and two-step TB test','CPR certification','Proof of health insurance']})
need('CA|ADN|High Desert Medical College|Lancaster',{
 eligibility:['ATI TEAS score of 60% or higher. You get two tries, with a two-week wait between them.','High school diploma or GED','Orientation, screening and approval by the program director','Health clearance'],
 classNote:'These are part of the program, so you do not need them before you apply. The page lists names instead of numbers.',
 classes:['English Composition','Public Speaking','Psychology','Sociology','Nutrition','College Algebra','Statistics']})
need('CA|ADN|College of the Redwoods|Del Norte',{
 eligibility:['Ask first if the RN program runs at Del Norte. The college’s page says only its LVN program does.','ATI TEAS version 7 score of 62% or higher, from the last 3 years','2.5 overall GPA or higher','2.5 GPA or higher in the science classes'],
 classNote:'C or better in each class. Classes in progress do not count.',
 classes:['CHEM 1A or CHEM 2','BIOL 2 – Microbiology with lab','BIOL 6 – Human Anatomy with lab','BIOL 7 – Human Physiology with lab','ENGL C1000 – College Composition (was ENG 1A)','HO 15 – Nutrition'],
 submit:['College application and the online nursing application','Official sealed transcripts or e-transcripts','ATI TEAS transcript and a copy of the scores']})
for(const city of ['Ontario','Rancho Mirage'])need('CA|ADN|Carrington College (formerly San Joaquin Valley College)|'+city,{
 eligibility:['ATI TEAS combined score of 58% or higher','An associate degree nursing information session'],
 classNote:'Confirm with an advisor before you enroll.',
 classes:['No prerequisite classes listed']})
// LVN to RN programs. rn() reuses the classes from the same college's RN list when both programs ask for them.
const rn=name=>requirementLists['CA|ADN|'+name].classes,sciences=(name,...at)=>at.map(j=>rn(name)[j])
need('CA|Bridge|MiraCosta College|Oceanside',{
 eligibility:['Active California LVN license in good standing','ATI TEAS score of 62% or higher','2.5 GPA or higher in anatomy, physiology and microbiology together'],
 classNote:'C or better in each class. Sciences must be at least 4 units each with a lab. Classes do not expire. Finish all three sciences before you apply.',
 classes:[...sciences('MiraCosta College|Oceanside',0,1,2,3),'NURS 201 – nursing pharmacology, or an equivalent'],
 submit:['Official transcripts, two weeks before the deadline']})
need('CA|Bridge|College of the Siskiyous|Yreka',{
 eligibility:['Active LVN license that stays current through the program','ATI TEAS version 7 score of 62% or higher. You may retake it twice, with 30 days of study between tries.','2.5 GPA or higher in all college classes','2.5 GPA or higher in the science classes'],
 classNote:'C or better in each science class. You may repeat one science class once.',
 classes:['BIO 2700 – Human Anatomy with lab, 4 units','BIO 2800 – Human Physiology with lab, 5 units','BIO 2600 – Microbiology with lab, 4.5 units','ENGL C1000 – Academic Reading and Writing, 4 units'],
 also:['SOC 1001 or SOC 1002 – Sociology, 3 units','PSYC C1000 – Introduction to Psychology, 3 units','COMM C1000, COMS 1200 or COMS 1300 – Oral Communication, 3 units','One math class from GE Area 2, 3 units','ETHN 1001, ETHN 1004 or PSY 1004 – Ethnic Studies, 3 units','One arts and humanities class from GE Area 3, 3 units'],
 alsoNote:'General education for the degree.',
 submit:['LVN to RN application packet','Official transcripts','Self-evaluation form','Personal data form','Clinical practice application','Signed drug screen policy'],
 after:['Role Transition class','Vaccine records','Background check']})
need('CA|Bridge|Gavilan College|Gilroy',{
 eligibility:['High school diploma or equivalent, or a college degree','2.5 GPA or higher in all college classes','A meeting with a nursing counselor: 408-852-2895. Ask about the LVN steps, because the page covers only the regular RN program.'],
 classNote:'C or better in each class. C− does not count. Online science labs count only from spring 2020 through fall 2022.',
 classes:['BIO 7 – Human Anatomy, 4 units','BIO 8 – Microbiology, 5 units','BIO 9 – Human Physiology, 5 units','AH 11 – Nutrition, 3 units','AH 3 – Personal Life Cycle, 3 units','ENGL C1000 – Composition, 4 units','COMM C1000 – Introduction to Public Speaking, 3 units','SOC 1A – Introduction to Sociology, 3 units','PSYC C1000 – Introduction to Psychology, 3 units','STAT C1000 – Introduction to Statistics, 4 units']})
need('CA|Bridge|Mission College|Santa Clara',{
 eligibility:['Current California LVN license in good standing','ATI TEAS version 7 score of 62% or higher on your first attempt','2.5 GPA or higher in all college classes, including vocational nursing','2.5 GPA or higher in the science classes','70% or higher on the state Chancellor’s formula, which the college works out from your grades'],
 classNote:'C or better in each class. Classes in progress do not count.',
 classes:['BIO 047 – Human Anatomy, 5 units','BIO 048 – Human Physiology, 5 units','BIO 004 – Microbiology, 5 units','ENG 001A – English Composition, 3 units','COM 001 – Public Speaking','STAT C1000 – Introduction to Statistics','PSY 001 – General Psychology, or PSY 012 – Human Growth and Development'],
 after:['Background check and Live Scan fingerprints','Health clearance, vaccine records and drug screen','Driver’s license, car insurance and registration']})
need('CA|Bridge|Antelope Valley College|Lancaster',{
 eligibility:['LVN license','ATI TEAS, taken before you apply. The page does not give a minimum score.','An educational plan from a counselor'],
 classNote:'C or better in each class, with grades posted before you apply.',
 classes:['BIOL 201 – General Human Anatomy, 4 units','BIOL 202 – General Human Physiology, 4 units','BIOL 204 – General Microbiology, 5 units','ENGL C1000 – Academic Reading and Writing, 4 units','STAT C1000 – Introduction to Statistics, 4 units'],
 also:['NS 200A – Nursing Transition, 3 units'],
 alsoNote:'You take this in the summer, once you are accepted.',
 submit:['The online application','Official electronic transcripts from every college, sent to healthsciences@avc.edu','Your vocational nursing transcript and course descriptions, showing maternity and pediatric content']})
need('CA|Bridge|Cerritos College|Norwalk',{
 eligibility:['Active California LVN license','One year of recent direct patient care as an LVN in acute care or skilled nursing','ATI TEAS version 7 score of 62% or higher, or HESI score of 70% or higher with the science section','2.5 GPA or higher in the prerequisite classes','2.5 GPA or higher overall'],
 classNote:'You may repeat only one of these because of a failing grade. Science classes from the last six years are recommended.',
 classes:['A&P 150 – Anatomy and Physiology','A&P 151 – Anatomy and Physiology','MICR 200 – Microbiology','ENGL 100 – English composition'],
 also:['Nursing 26, Nursing 215 and Nursing 251'],
 alsoNote:'These are the bridge classes. Take them at Cerritos.',
 submit:['Option C/D application','LVN Work Verification Form','Proof of your LVN license']})
need('CA|Bridge|Chaffey College|Rancho Cucamonga',{
 eligibility:['Current California LVN license, valid through the whole program','ATI TEAS score of 62% or higher','2.80 GPA or higher in the science classes','3.00 GPA or higher in the general education classes','An ADN information session and an application workshop','An educational plan from a Chaffey counselor'],
 classNote:'These are the same classes as the regular RN program. The LVN page says there is no time limit or repeat limit.',
 classes:rn('Chaffey College|Rancho Cucamonga'),
 also:['NURADN 3 and 3L – Transition in Nursing'],
 alsoNote:'The bridge class for LVNs.',
 submit:['Multi-Criteria Evaluation Request Form']})
need('CA|Bridge|Citrus College|Glendora',{
 eligibility:['Current California LVN license, from a state-approved program','Direct patient care in the last 5 years','2.5 GPA or higher in anatomy, physiology and microbiology together','2.5 GPA or higher in all college classes','ATI TEAS total score of 62% or higher. You do not need it to apply, only before you enroll.'],
 classNote:'C or better in each class. Sciences must be from the last 5 years. You may repeat one science class.',
 classes:['BIOL 200 – Human Anatomy','BIOL 201 – Human Physiology','BIOL 220 – Microbiology','ENGL C1000 – Academic Reading and Writing, or ENGL C1000H or C1000E','Vocational nursing classes that covered pediatrics, maternity and medical-surgical nursing'],
 submit:['Official transcripts from every college','Copy of your LVN license','LVN program transcript showing maternity and pediatric classes','Employer letter on letterhead with your job title, dates, duties and total hours. A resume does not count.']})
need('CA|Bridge|College of Marin|Kentfield',{
 eligibility:['California LVN license','ATI TEAS version 7 score of 62% or higher','HESI Nursing Fundamentals exam: 75% or higher, or proficiency level 2','Drug dosage calculation exam: 75% or higher','A meeting with the program director'],
 classNote:'These are the RN program’s classes. C or better in each before you apply.',
 classes:rn('College of Marin|Kentfield'),
 submit:['The online nursing application','Eligibility documents, sent to Admissions and Records']})
need('CA|Bridge|College of the Canyons|Santa Clarita',{
 eligibility:['ATI TEAS version 7. Only your first attempt counts.','The LVN page keeps its other rules in a checklist (PDF). Read it before you apply.'],
 classNote:'These are the regular RN program’s classes. The LVN page does not list its own, so confirm them.',
 classes:rn('College of the Canyons|Santa Clarita'),
 also:['Nursing 109'],
 alsoNote:'The LVN transition class, taken your first term.'})
need('CA|Bridge|College of the Redwoods|Eureka',{
 eligibility:['Valid California LVN license','ATI TEAS version 7 score of 62% or higher','2.5 GPA or higher in the science classes','2.5 GPA or higher overall','One year of work as an LVN is strongly recommended'],
 classNote:'C or better in each class. C− does not count. Classes in progress do not count. GPAs are not rounded.',
 classes:['BIOL 2 – Microbiology with lab','BIOL 6 – Human Anatomy with lab','BIOL 7 – Human Physiology with lab','ENGL C1000 – College Composition (was ENG 1A)','HO 15 – Nutrition'],
 submit:['The online application, which goes live each September']})
need('CA|Bridge|College of the Sequoias|Visalia',{
 eligibility:['Current California LVN license','ATI TEAS score of 62% or higher within your first two attempts, at least 45 days apart','2.5 GPA or higher in college classes','2.5 GPA or higher in the biology classes together'],
 classNote:'C or better in each class. You may repeat each biology class once, and a withdrawal counts as a repeat.',
 classes:rn('College of the Sequoias|Visalia'),
 submit:['LVN to RN application, with your choice of option I, II or III','Two sealed official transcripts from every college or program','Unofficial College of the Sequoias transcript','TEAS Individual Performance Profile','TEAS Transfer Receipt, if you tested somewhere else'],
 after:['LVN Transition class or the college’s transition study module','American Heart Association Healthcare Provider CPR card','Vaccine records, TB test and physical exam','California driver’s license, car insurance and a car','Background check and drug screen']})
need('CA|Bridge|Contra Costa College|San Pablo',{
 eligibility:['Current LVN or LPN license','3.0 GPA or higher in each science and nursing class','3.0 GPA or higher across the other classes','Drug Dosage Calculation exam'],
 classNote:'B or better in each of the first five classes. C or better in the rest.',
 classes:rn('Contra Costa College|San Pablo'),
 submit:['Nursing application','Contra Costa College application, if you are not a student there yet','Official transcripts from other colleges','Copy of your LVN or LPN license','Letter to the admissions committee about your work, licenses and certifications']})
need('CA|Bridge|Copper Mountain College|Joshua Tree',{
 eligibility:['Current, unrestricted California LVN license and a passing NCLEX-PN result','HESI Admission Assessment score of 75% or higher in each scored section: reading, vocabulary, grammar, math, and anatomy and physiology','2.5 GPA or higher in all college classes. Every attempt counts.','70 or higher on the state Chancellor’s formula'],
 classNote:'B or better in each class, from the last 9 years. This is from the 2024 LVN policy, so confirm it is current.',
 classes:['BI 022 – Human Anatomy with lab, 4 units','BI 023 – Human Physiology with lab, 4 units','BI 015 – Microbiology with lab, 4 or 5 units','ENG 003A – College Composition, 3 units','PSY 003 – Developmental Psychology, Lifespan, 3 units','MATH 040 – Intermediate Algebra, 4 units'],
 also:['PSY 001 – General Psychology, 3 units','SOC 001 – Introduction to Sociology, or ANTH 002 – Cultural Anthropology, 3 units','One approved speech class, 3 units','One social science class, 3 units','One humanities class, 3 units','RDG 051, 3 units'],
 alsoNote:'C or better. Finish these by the end of the term when you apply.',
 submit:['Advanced placement application form','Sealed official transcripts from every college and program','Proof of high school graduation','Reason-for-exit form, if you left another program']})
need('CA|Bridge|De Anza College|Cupertino',{
 eligibility:['Current California LVN license','IV certification','HESI Admission Assessment, taken by the last day of the application period. The pages we read do not give the passing score.'],
 classNote:'C or better in each class. Biology classes must be from the last 7 years. You do not need NURS 50.',
 classes:[...sciences('De Anza College|Cupertino',0,1,2,4,5,6,7),'SOC 1 – Introduction to Sociology, or ANTH 2 – Cultural Anthropology'],
 submit:['The nursing program application','Official transcripts from other colleges','HESI score']})
need('CA|Bridge|East Los Angeles College|Monterey Park',{
 eligibility:['Current California LVN license','Only the 30-unit option is offered right now. It leads to an RN license but not a degree, and other states may not accept it.'],
 classNote:'C or better in each class. These are for the 30-unit option.',
 classes:['PHYSIOL 001 – Introduction to Human Physiology with lab, 4 units. It first needs CHEMISTRY 051, 065 or 101.','MICRO 020 – Microbiology with lab, 4 units'],
 submit:['Application packet, emailed to nursingadmission@elac.edu'],
 after:['Physical exam and vaccine records','A meeting with the program director']})
need('CA|Bridge|Evergreen Valley College|San Jose',{
 eligibility:['Active California LVN license when you apply','2.5 GPA or higher in the prerequisite classes','Nursing Challenge Exam on nursing fundamentals, by invitation. It is usually in early April.','ATI TEAS version 7 score of 62% or higher. You can take it after you apply.'],
 classNote:'C or better in English. The 30-unit option needs only BIOL 072 and BIOL 074.',
 classes:rn('Evergreen Valley College|San Jose'),
 submit:['The online application','Unofficial transcripts','Unofficial TEAS report, if you have taken it','Official transcripts sent to evcnursing@evc.edu, for classes from other colleges','Approved course substitution petitions, if you have any']})
need('CA|Bridge|Glendale Community College|Glendale',{
 eligibility:['Active California LVN license in good standing','2.5 overall GPA or higher','2.0 GPA or higher in the science classes','No more than one W, C−, D or F across the three sciences in the last 7 years'],
 classNote:'C or better in each class. The three sciences need labs and must total 14 semester units. The LVN page lists names. The numbers come from the college’s RN list.',
 classes:[...rn('Glendale Community College|Glendale'),'Eligibility for Intermediate Algebra'],
 submit:['Social Security card or ITIN with a photo ID','Proof of high school completion, unless you have a college degree']})
need('CA|Bridge|Golden West College|Huntington Beach',{
 eligibility:['Current, unrestricted LVN license','At least one year of direct patient care as an LVN','2.75 GPA or higher in the three sciences together','2.75 GPA or higher in English, psychology and communication together','ATI TEAS. The LVN page does not give a minimum score.'],
 classNote:'Letter grades only for English, psychology and communication. Sciences must be from the last 7 years, with labs.',
 classes:rn('Golden West College|Huntington Beach'),
 submit:['Signed LVN to RN application','Unofficial transcripts from every college','Proof of high school graduation, unless you have a college degree','Copy of your LVN license','Employer letter verifying your LVN work','Unofficial TEAS report','Official transcripts, sent to Admissions and Records']})
need('CA|Bridge|Gurnick Academy of Medical Arts|Fresno',{
 eligibility:['Current LVN license','One year of full-time LVN work in the last three years, or graduation from an LVN program or refresher program in the last year','ATI TEAS version 7 score of 64% or higher','2.5 GPA or higher in math and science classes','2.5 GPA or higher in the other classes'],
 classNote:'33 semester credits in all.',
 classes:['GE 020A – Human Body in Health and Disease I with lab, 4 credits','GE 020B – Human Body in Health and Disease II with lab, 4 credits','GE 041 – General Microbiology with lab, 4 credits','GE 112 – Algebra I, 3 credits','GE 222 – English Reading and Composition, 3 credits','GE 202 – General Psychology, 3 credits','GE 031 – Nutrition in Health and Disease, 3 credits','GE 110 – Critical Thinking, 3 credits','GE 201 – Introduction to Sociology, 3 credits','GE 240 – Public Speaking, 3 credits'],
 also:['RN 180 – Nursing Transition, 5 credits'],
 alsoNote:'The bridge class, taken before the main program starts.',
 submit:['Completed application','Official transcripts','Resume','Essay of 2 to 3 pages on why you chose nursing'],
 after:['Vaccine records and health screening','Background check','CPR card']})
need('CA|Bridge|Hartnell College|Salinas',{
 eligibility:['2.50 GPA or higher in the science classes','No work or exam rule is listed on the worksheet'],
 classNote:'C or better in each class. This is from the 2025 LVN worksheet.',
 classes:rn('Hartnell College|Salinas'),
 submit:['Official transcripts','Course-to-Course Equivalency Form, for classes from other colleges','Proof for any points you claim']})
need('CA|Bridge|Imperial Valley College|Imperial',{
 eligibility:['Current California LVN license','IV therapy certification','ATI TEAS score of 62% or higher. The page still names version 6, so ask which version it takes now.','2.5 GPA or higher in the science classes','2.5 GPA or higher in the general education classes'],
 classNote:'The page does not list a minimum grade for each class.',
 classes:['BIOL 220 – General Microbiology, 5 units','BIOL 200 or BIOL 204 – Human Anatomy','BIOL 202 or BIOL 206 – Human Physiology, 4 units','PSY 204 – Developmental Psychology','ENG 110 – English composition','MATH 091 or MATH 098, or a higher class','SOC 101 – Introductory Sociology, or ANTH 102 – Cultural Anthropology','COMM 100 – Oral Communication','NURS 100 – Medication Mathematics'],
 also:['NURS 204 – Transition to A.S. Nursing'],
 alsoNote:'The bridge class. It needs a 92% on the dose calculation exam.',
 submit:['LVN to RN application','Transcripts from every college','LVN school transcript','TEAS results','Copy of your LVN license','BLS card','IV therapy certificate','Employer letter, if you have more than 6 months of LVN work']})
need('CA|Bridge|Lassen Community College|Susanville',{
 eligibility:['Valid, unencumbered California vocational nurse license','California IV therapy certification','The sheet gives no GPA or exam score. Ask a counselor.'],
 classNote:'22 units in all.',
 classes:['BIOL 20 – Microbiology, 5 units','BIOL 21 – Human Anatomy with lab, 4 units','BIOL 22 – Human Physiology with lab, 4 units','ENGL C1000 – Academic Reading and Writing, 3 units','STAT C1000 – Introduction to Statistics, 3 units','NURS 50 – Nurse Role Transition, 3 units. It is offered in even-numbered years.']})
need('CA|Bridge|Long Beach City College|Long Beach',{
 eligibility:['Current LVN license','2.5 GPA or higher in all college classes','2.5 GPA or higher in the life science classes','An in-person information session before you apply','No TEAS needed'],
 classNote:'C or better in the sciences, psychology and sociology. Sciences must be from the last 7 years. Online science labs do not count.',
 classes:['ENGLISH 1 – English composition, or an equivalent','ANATOMY 1 – Human Anatomy','PHYSIOLOGY 1 – Human Physiology','BIOLOGY 2 – General Microbiology','PSYCHOLOGY 1','SOCIOLOGY 1','Communications 10, 20 or 30. Needed to graduate.'],
 submit:['The online application, with your college ID','Copy of your LVN license','High school transcript, diploma or GED, unless you have a college degree','Unofficial transcripts from every college','Life Science Equivalency Form, for classes from other colleges']})
need('CA|Bridge|Los Angeles County College of Nursing & Allied Health|Los Angeles',{
 eligibility:['Current California LVN license','2.5 overall college GPA or higher','3.0 GPA or higher in the science classes','Live in Los Angeles County for one year before you start. Veterans and their dependents are exempt.','For LVN Option II, the TEAS is used only for advice'],
 classNote:'C or better in each class. These are for LVN Option II. The college lists names instead of numbers.',
 classes:['Human Physiology with lab, 4 units','Microbiology with lab, 4 units'],
 submit:['The official online application','Official high school transcript, unless you have a U.S. college degree','Official transcripts from every college and your vocational nursing program','TEAS score, sent by ATI'],
 after:['Health clearance from a doctor','Background check','American Heart Association BLS CPR card']})
need('CA|Bridge|Los Angeles Southwest College|Los Angeles',{
 eligibility:['Current California LVN license','At least one year of LVN work that can be verified','ATI TEAS version 7 score of 62% or higher on your first attempt','Challenge exam and skills check, after you are admitted'],
 classNote:'C or better in each class. These are the regular RN program’s classes. The 30-unit option needs only physiology and microbiology.',
 classes:rn('Los Angeles Southwest College|Los Angeles'),
 submit:['Verification of your LVN license','Proof of high school graduation, GED or California Proficiency Exam','Official college transcripts','TEAS score']})
need('CA|Bridge|Mendocino College|Ukiah',{
 eligibility:['Current California LVN license','One year of recent medical-surgical work as an LVN','ATI TEAS version 7 score of 62% or higher','High school diploma or equivalent','A pre-application workshop on campus','Social Security number or ITIN'],
 classNote:'C or better in each class. Sciences count for 10 years with an A or B, and 5 years with a C. Each needs a lab and at least 4 units.',
 classes:['BIO 230 – Anatomy','BIO 231 – Physiology','BIO 259 – Microbiology','ENGL C1000 – English Composition','COMM C1000 – Introduction to Public Speaking, or COMM 210','PSYC C1000 – Introduction to Psychology, PSYC 210 or CDV 200','SOC 200, SOC 201, ANT 201 or ETH 202','HLH 214 – Foods and Nutrition, or HLH 215 – Therapeutic Nutrition'],
 also:['NUR 50 – LVN-RN Transition 1'],
 alsoNote:'A short bridge class, one day a week.',
 after:['Background check and drug screen','Physical exam, lab tests and vaccine records']})
need('CA|Bridge|Modesto Junior College|Modesto',{
 eligibility:['Active LVN or psychiatric technician license, with no probation or restriction','Current IV certification, for LVNs','ATI TEAS score of 62% or higher. You get two attempts, and the higher score counts.'],
 classNote:'C or better in each class. The page is from an earlier year, so confirm it is current.',
 classes:['NURSE 259 – Transition in the RN Role, or HS 043 – Nursing Synthesis at San Joaquin Delta College','MATH 89, MATH 989, or another class from the transfer math area'],
 submit:['The online application','Proof you finished an LVN or psychiatric technician program','Proof of your license','Transcripts','TEAS scores'],
 after:['Health clearance and vaccine records','Background check and drug screen','American Heart Association BLS card']})
need('CA|Bridge|Monterey Peninsula College|Monterey',{
 eligibility:['Active California LVN license','One year of work as an LVN','NACE I exam, to start in the third semester: 75% or higher in foundations, 62% or higher in childbearing and 66% or higher in care of the child'],
 classNote:'C or better in each class before you apply, except PSYC 25 and NURS 100. These are the regular RN program’s classes. The LVN page does not list them all.',
 classes:rn('Monterey Peninsula College|Monterey'),
 also:['NURS 65 and NURS 65L – Role Transition'],
 alsoNote:'The bridge classes. C or better before you enroll.',
 submit:['The regular nursing application, marked for advanced placement','Copy of your LVN license']})
need('CA|Bridge|Mt. San Antonio College|Walnut',{
 eligibility:['Current vocational nurse license, before NURS 70 starts','Pass the Admission Assessment Test. The catalog does not give a score.','2.5 GPA or higher in the science classes','2.5 GPA or higher in all college classes','Eligibility for MATH 110 or MATH 130','High school diploma, GED or a U.S. college degree'],
 classNote:'C or better in each class, not in progress. Sciences must be from the last 7 years. You may repeat each class once.',
 classes:['ANAT 10A – Introductory Human Anatomy, or ANAT 35, 4 to 5 units','ANAT 10B – Introductory Human Physiology, or ANAT 36, 4 to 5 units','MICR 1 – Principles of Microbiology, or MICR 22, 4 to 5 units','ENGL C1000 – College Composition (was ENGL 1A), 4 units'],
 also:['NURS 70 – Role Transition'],
 alsoNote:'The bridge class. Get approval from the Nursing Office first.',
 submit:['Official transcripts from every college','Course description and syllabus, for prerequisites from other colleges'],
 after:['Physical exam','CPR card','Background check and drug test']})
need('CA|Bridge|Mt. San Jacinto College, MVC|Menifee',{
 eligibility:['Active, unencumbered California LVN license','2.5 GPA or higher in the prerequisite classes','High school diploma, GED, California Proficiency Exam, or a college degree','ATI TEAS score of 62% or higher, listed in the college’s RN brochure'],
 classNote:'C or better in each class.',
 classes:rn('Mt. San Jacinto College, MVC|Menifee'),
 also:['NURS 510 – Role Transition, 3 units','NURS 572 – Skills Lab, 0.5 unit','NURS 505 – Mental Health Nursing, 3.5 units'],
 alsoNote:'You take these after you are admitted.',
 submit:['Evaluation request form','Applicant checklist','Copy of your LVN license from BreEZe','Official transcripts']})
need('CA|Bridge|Pacific Union College|Napa',requirementLists['CA|ADN|Pacific Union College|Napa'])
need('CA|Bridge|Palomar College|San Marcos',{
 eligibility:['Current, active California LVN license in good standing','At least 6 months of work as an LVN','ATI TEAS version 7 score of 62% or higher. From fall 2027, only in-person tests count.','High school diploma or equivalent, or a college degree'],
 classNote:'C or better in each class, with grades posted. These are the regular RN program’s classes. The LVN page links to a separate list, so confirm them.',
 classes:rn('Palomar College|San Marcos'),
 submit:['Proof of high school graduation or your highest U.S. degree','Unofficial transcripts from every college, including Palomar','Every TEAS attempt, including scores that did not pass','Copy of your LVN license','Proof for any points you claim']})
need('CA|Bridge|Palo Verde College|Blythe',{
 eligibility:['The LVN page does not list license, GPA or exam rules. The regular RN program asks for a TEAS score of 62.5% or higher and a 2.5 GPA or higher.'],
 classNote:'These are the regular RN program’s classes. You can finish them during the same term as the bridge class.',
 classes:rn('Palo Verde College|Blythe'),
 also:['The LVN to ADN bridge class'],
 alsoNote:'You take it in the fall before you join the second year.',
 submit:['ADN application','Transcript evaluation form']})
need('CA|Bridge|Pasadena City College|Pasadena',{
 eligibility:['Valid California LVN license','ATI TEAS version 7 score of 62 or higher','2.5 GPA or higher in the prerequisite classes'],
 classNote:'C or better in each class, finished before you apply. Sciences from the last five years are preferred.',
 classes:rn('Pasadena City College|Pasadena'),
 also:['Introduction to Sociology','Human Nutrition','Lifespan Developmental Psychology','Elementary Statistics','Public Speaking or Interpersonal Communication','Critical Thinking'],
 alsoNote:'Not required, but they earn points.',
 submit:['The online application','Transcripts from every college, as PDFs','One official transcript from your LVN school','Printed license verification from the state board, showing the expiration date','TEAS transcript','Proof for any points you claim']})
need('CA|Bridge|Riverside City College|Riverside',{
 eligibility:['Active, unrestricted LVN license','RCC HESI Advanced Placement Exam score of 75% or higher. You get two attempts.','2.3 GPA or higher in the three biology classes','2.0 GPA or higher in all college classes'],
 classNote:'C or better in Psychology 9. The 30-unit option does not need Nursing 18 or 18B.',
 classes:['BIO 50A – Anatomy and Physiology, 4 units','BIO 50B – Anatomy and Physiology, 4 units','BIO 55 – Microbiology, 4 units','PSYC 9 – birth to death development, 3 units','Nursing 18 and Nursing 18B – the advanced placement nursing classes, 4.5 units together'],
 submit:['The online application','Copy of your LVN license','Official transcripts, dated within 90 days, if you are a transfer student']})
need('CA|Bridge|Sacramento City College|Sacramento',{...requirementLists['CA|ADN|Sacramento City College|Sacramento'],
 eligibility:['Current California LVN license',...requirementLists['CA|ADN|Sacramento City College|Sacramento'].eligibility],
 submit:['The online LVN to RN application','Copy of your California license',...requirementLists['CA|ADN|Sacramento City College|Sacramento'].submit.slice(1)]})
need('CA|Bridge|San Bernardino Valley College|San Bernardino',{
 eligibility:['Active LVN license with no disciplinary actions','At least one year (2,080 hours) of direct patient care in the last five years','ATI TEAS score of 62% or higher','2.8 GPA or higher in the science classes','3.0 GPA or higher in the general education classes','Social Security or tax ID number'],
 classNote:'C or better in the sciences, with grades posted. These are the regular RN program’s classes.',
 classes:rn('San Bernardino Valley College|San Bernardino'),
 also:['NURS 140 – Vocational to Professional Nurse, 2 units'],
 alsoNote:'The bridge class.',
 submit:['The nursing application','Resume covering five years of work, with dates and full-time or part-time status','Employer verification letter on letterhead, signed']})
need('CA|Bridge|San Diego City College|San Diego',{
 eligibility:['Current, unencumbered LVN license','ATI TEAS version 7 score of 62% or higher','2.5 GPA or higher in the science classes','2.5 GPA or higher in the general education classes','No more than one repeat across the sciences in five years'],
 classNote:'C or better in each class. Sciences do not expire.',
 classes:['BIOL 205 – General Microbiology, 5 units','BIOL 230 – Human Anatomy, 4 units','BIOL 235 – Human Physiology, 4 units'],
 also:['NRSE 235 – LVN to RN Transition, 2 units, in the spring before you start','ENGL C1000 – Academic Reading and Writing (was ENGL 101), 3 units','PSYC C1000 – Introduction to Psychology (was PSYC 101), 3 units','COMS 103 or COMS 135 – Communication, 3 units','ANTH 103, SOCO 101 or SOCO 110 – Social science, 3 units'],
 alsoNote:'Required for the degree. The college recommends finishing general education before you are admitted.'})
need('CA|Bridge|Santa Ana College|Santa Ana',{
 eligibility:['Current California LVN license','A meeting with the Director of Nursing','The page does not list a GPA or an exam. Ask before you apply.'],
 classNote:'These are the regular RN program’s class numbers. The LVN page lists only the names.',
 classes:rn('Santa Ana College|Santa Ana'),
 submit:['Official transcripts, including your LVN program, sent to Admissions and Records','Copy of your LVN license','Signed Prerequisite Verification Form']})
need('CA|Bridge|Santa Barbara City College|Santa Barbara',{
 eligibility:['ATI TEAS total score of 62% or higher. Only your first attempt counts.','LVN work in the last three years earns points, starting at 432 hours'],
 classNote:'C or better in each class, with final grades posted. The LVN sheet lists names. The numbers come from the college’s RN list.',
 classes:rn('Santa Barbara City College|Santa Barbara'),
 submit:['Official transcripts for every completed class','TEAS score, by the last day of the application period','Proof for any points you claim']})
need('CA|Bridge|Santa Monica College|Santa Monica',{
 eligibility:['Valid California LVN license','One year of direct patient care in the last two years','2.5 GPA or higher in anatomy, physiology and microbiology together','2.5 GPA or higher in all college classes','Pass the college’s admission assessment. The page does not give the score.'],
 classNote:'C or better in each class, with no more than one repeat across the sciences.',
 classes:['ANATMY 1 – Human Anatomy, 4 units','PHYS 3 – Human Physiology, 4 units','MCRBIO 1 – Microbiology, 5 units','ENGL C1000 – Academic Reading and Writing (was ENGL 1), 3 units','NURSNG 19 – 2 units, or pass the challenge exams'],
 submit:['Interest form with unofficial transcripts from every college, for a first review','Official transcripts from every college','High school transcript or GED']})
need('CA|Bridge|Shasta College|Redding',{
 eligibility:['Current, unencumbered LVN or LPN license','Graduated in the last two years, or two years of full-time work (4,000 hours) in the last five years','ATI TEAS score of 62% or higher','2.5 GPA or higher in the science classes','2.0 GPA or higher in English and math'],
 classNote:'C or better in each class, not in progress. These are the regular RN program’s classes. The page does not give science class numbers.',
 classes:rn('Shasta College|Redding'),
 also:['A 3-unit transition class'],
 alsoNote:'Only if you start in the third semester.',
 submit:['Multicriteria application','Transcripts','Course descriptions and objectives, for earlier nursing classes']})
need('CA|Bridge|Southwestern College|San Diego',{
 eligibility:['Current California LVN license, from a state-approved program','ATI TEAS composite score of 62% or higher','2.5 GPA or higher in the science classes together','One year of recent LVN work is preferred, not required'],
 classNote:'Science labs must be in person.',
 classes:rn('Southwestern College|San Diego'),
 submit:['Checklist and application form','Official transcripts, sent by each college','Program Enrollment Prerequisite Evaluation form, for classes from other colleges','Physical exam and vaccine forms','Language verification form, if you claim those points']})
need('CA|Bridge|Ventura College|Ventura',{
 eligibility:['Current California LVN license','ATI TEAS version 7 score of 62% or higher. Your first attempt counts.','2.5 overall GPA or higher','2.5 GPA or higher in anatomy, physiology and microbiology','No more than one W, D or F in those three classes'],
 classNote:'C or better in each class. These are the regular RN program’s classes, plus human development.',
 classes:[...rn('Ventura College|Ventura'),'CD V03 or PSY V05 – Human Development'],
 submit:['The online application','Copy of your LVN license','TEAS score','Challenge exam results, only for Option I']})
need('CA|Bridge|Moorpark College|Moorpark',{
 eligibility:['Current LVN license','2.5 GPA or higher in all college classes'],
 classNote:'C or better in the sciences, from the last 7 years. These are the regular RN program’s classes. The LVN checklist is from 2018, so confirm everything first.',
 classes:rn('Moorpark College|Moorpark'),
 submit:['Copy of your LVN license','Transcripts']})
need('CA|Bridge|Butte Community College|Oroville',{
 eligibility:['Current, unencumbered California LVN license','16 units of college-level nursing classes, including maternity and pediatrics','IV therapy certification','2.5 GPA or higher in the two classes together'],
 classNote:'C or better in each class, with no more than one repeat of each.',
 classes:['BIOL 15 – Introduction to Microbiology','BIOL 21 – Human Physiology']})
// LVN programs at colleges
const lvn=(name,lists)=>need([].concat(name).map(n=>'CA|LVN|'+n),lists)
const hs='High school diploma or GED',cnaCard='Current California CNA certificate'
lvn('City College of San Francisco|San Francisco',{
 eligibility:['Age 18 or older',hs+', or a college degree','2.5 GPA or higher in the science classes','One LVN program orientation','BLS card from the American Heart Association or Red Cross'],
 classNote:'C or better in each class. Anatomy and physiology, nutrition and child development must be from the 5 years before you start.',
 classes:['BIOL 106 – Anatomy and Physiology, or both BIOL 108 and BIOL 112, 4 to 8 units','BIOL 134 – Nutrition','CDEV 53, CDEV 67 or PSYC 21 – Child Growth and Development','ENGL C1000 – Academic Reading and Writing (was ENGL 1A)','One college math class, MATH 70 to 95 or higher'],
 after:['Physical exam','Proof of immunity']})
lvn('Pasadena City College|Pasadena',{
 eligibility:['High school transcript, GED or equivalent','Current, unrestricted California CNA license','2.0 GPA or higher in the prerequisite classes. 3.0 is preferred.','No TEAS needed'],
 classNote:'C or better in each class. Classes in progress may be considered.',
 classes:['NURS 103 – Certified Nursing Assistant','NUTR 011 – Human Nutrition','PSYC 024 – Lifespan Psychology','ANAT 025 – Human Anatomy','PHYSO 001 – Human Physiology'],
 submit:['The online application','High school transcript or GED, as a PDF','Official transcripts from every college, one PDF for each','Proof you finished a CNA course','Copy of your CNA license'],
 after:['Physical exam and vaccine records','Background check','American Heart Association CPR card','Malpractice insurance','Social Security number']})
lvn('Long Beach City College|Long Beach',{
 eligibility:[hs,cnaCard,'2.0 GPA or higher in the life science classes together','2.0 GPA or higher overall'],
 classNote:'C or better in each class. Life sciences must be from the 7 years before the deadline.',
 classes:['BIO 60 – Human Biology 1, or both ANAT 1 – Human Anatomy and PHYS 1 – Human Physiology','VN 225 or ADN 225 – Pharmacology'],
 submit:['The online application','High school diploma or transcript','Copy of your CNA license','Unofficial college transcripts','DD-214, if you claim veteran status'],
 after:['Background check, through CastleBranch']})
lvn('Antelope Valley College|Lancaster',{
 eligibility:['ATI TEAS version 7 score of 62% or higher. You get two attempts.','High school graduation or GED','An educational plan from a college counselor'],
 classNote:'Classes in progress disqualify the application. The page does not list a minimum grade.',
 classes:['BIOL 100 – Elementary Anatomy and Physiology','PSY 101 – General Psychology','NF 100 – Nutrition'],
 submit:['Enrollment form','Official electronic high school or GED transcript','Official transcripts for the prerequisite classes','TEAS score'],
 after:['Orientation','Background check and drug screen','Physical exam and vaccine records']})
lvn('Bakersfield College|Bakersfield',{
 eligibility:['High school graduation, GED or CHSPE, or a U.S. college degree','Current, active nurse assistant certificate'],
 classNote:'C or better in each class before the program starts.',
 classes:['BIOL B18, or both BIOL B32 and BIOL B33','PSYC B1A – General Psychology','MATH B27, TECM B40 or higher math placement','ENGL B1A – Expository Composition'],
 submit:['Application form','Transcripts showing the prerequisite classes','Request for Evaluation form, for classes from other colleges. It takes 12 to 24 weeks.']})
lvn('Butte College|Oroville',{
 eligibility:['Age 17 or older','12th grade education or equivalent','No GPA minimum and no entrance exam'],
 classNote:'C or better in each class. There is no time limit on classes.',
 classes:['ENGL 2 or ENGL 3 – Reading and Composition','BIOL 20 – Human Anatomy','BIOL 21 – Human Physiology','FN 2 – Basic Nutrition'],
 submit:['Butte College application, if you are new or returning','LVN application, turned in to the Nursing Office']})
lvn(['Cerro Coso Community College|Ridgecrest','Cerro Coso Community College|Bishop'],{
 eligibility:[hs],
 classNote:'C or better in each class before the program starts.',
 classes:['BIOL C125 – Survey of Anatomy and Physiology, 4 units, or both BIOL C251 – Human Anatomy and BIOL C255 – Human Physiology, 4 units each','HCRS C132 – Electronic Health Records, 1.5 units','HCRS C150 – Medical Terminology, 3 units','PSYC C1000 – Introduction to Psychology, 3 units']})
lvn('Chaffey College|Rancho Cucamonga',{
 eligibility:['High school transcript, GED or equivalent',cnaCard+', or NURADN 6 or higher','American Heart Association BLS card for healthcare providers'],
 classNote:'C or better. Biology classes must be from the last 5 years.',
 classes:['BIOL 424 – Human Anatomy and Physiology, or both BIOL 20 – Human Anatomy and BIOL 22 – Human Physiology'],
 submit:['Application with every document, by the last business day of the period','Copy of your CNA certificate','High school transcript, sent to Admissions and Records']})
lvn('Citrus College|Glendora',{
 eligibility:['U.S. high school diploma or equivalent','Social Security card or ITIN','One of the highest scores in NRS 100'],
 classNote:'Graded pass or no pass. Your score counts only for the next semester.',
 classes:['NRS 100 – Introduction to Vocational Nursing']})
lvn(['College of the Redwoods|Eureka','College of the Redwoods|Del Norte'],{
 eligibility:['CNA certification, or HO 110 – Basic Patient Care','2.0 GPA or higher overall and in science. These come from the 2025 instructions, so confirm them.'],
 classNote:'C or better in each class before the spring semester.',
 classes:['BIO 8 – Human Biology','HO 15 – Nutrition'],
 submit:['The online college application','Application packet, turned in to the Nursing and Healthcare Pathways office','Official transcripts from other colleges'],
 after:['10-panel urine drug screen, 30 days before clinicals']})
lvn('College of the Siskiyous|Yreka',{
 eligibility:['Official high school diploma, transcript or GED','2.5 GPA or higher','Age 17 or older by the time you are licensed','Current CNA license, or 200 hours of direct patient care in the last 3 years with an employer letter'],
 classNote:'C or better in each class, with final grades posted. This is from the 2025 packet.',
 classes:['BIO 2700 – Human Anatomy','KINE 1011 – Nutrition','NURS 1045 – Medical Terminology','MATH 1050 – Statistics, a higher math class, or placement','ENGL 1001 – English, or placement'],
 submit:['Checklist and Data Form','Drug screening form','Application for Clinical Practice','Official transcripts from every college','Proof of high school graduation or GED','Mail the packet. The college does not take it by hand.'],
 after:['Background check and drug screen','CPR card','Physical exam and vaccine records']})
lvn('Copper Mountain College|Joshua Tree',{
 eligibility:['Age 17 or older','High school graduation, CHSPE, HiSET or GED'],
 classNote:'B or better in each class, from the last 5 years.',
 classes:['BIOL 022 – Human Anatomy (was BI 022), 4 units','BIOL 023 – Human Physiology with lab (was BI 023), 4 units','PSYC 003 – Developmental Psychology (was PSY 003), 3 units','HS 065 – Basic Pharmacology, 3 units'],
 also:['PSY 001 – General Psychology, 3 units','ENG 003A – Academic Reading and Writing, 3 units','MATH 010 – College Algebra, or MATH 014 – Statistical Methods, 4 units','SOCI C1000 – Introduction to Sociology, or ANTH 002 – Cultural Anthropology, 3 units','One speech class, 3 units','One humanities class, 3 units','EGSJ 020 or EGSJ 030 – Ethnic studies, 3 units'],
 alsoNote:'Only for the associate degree. C or better, with no time limit.',
 submit:['Completed application','Proof of high school graduation','Official college transcripts'],
 after:['Orientation','Health form from your doctor','Background check and drug screen']})
lvn('Cuesta College|San Luis Obispo',{
 eligibility:['Proof you finished 12th grade, or a college degree',cnaCard],
 classNote:'C or better in each class by December 31 before the January application. Higher-level classes also count.',
 classes:['BIO 212 – Human Biology, 3 units','BIO 212L – Human Biology Lab, 1 unit','ENGL 156 – College Reading and Writing, or ENGL 180, 4 units','MATH 127 – Intermediate Algebra, 5 units, or MATH 128, 6 units','NRAD 222 – Medical Terminology']})
lvn('Feather River College|Quincy',{
 eligibility:['Current CNA license, or proof you finished NURS 100'],
 classNote:'B (80%) or better in each class, from the last 5 years. Applicants who have finished everything go first.',
 classes:['BIOL 110 – Human Anatomy','BIOL 112 – Human Physiology','HES 170 – Introduction to Nutrition','NURS 100 – Nurse’s Aide','NURS 111 – Dosage Calculations for Healthcare Providers','NURS 118 – Medical Terminology'],
 submit:['The online application','Resume','List of your prerequisites with dates and schools','Official high school and college transcripts','Essay of 1 to 2 pages']})
lvn('Gavilan College|Gilroy',{
 eligibility:['The page lists only the classes. See the LVN application page for the other rules.'],
 classNote:'C or better in each class. C− does not count.',
 classes:['AH 3 – The Person in the Life Cycle, 3 units','BIO 15 – Human Anatomy and Physiology, 5 units, or both BIO 7 – Human Anatomy and BIO 9 – Human Physiology, 9 units','AH 11 – Nutrition, 3 units','PSYC C1000 – Introduction to Psychology, 3 units','ENGL C1000 – Composition, 4 units','STAT C1000 – Introduction to Statistics (was MATH 5), 4 units']})
lvn('Imperial Valley College|Imperial',{
 eligibility:['Age 18 or older','U.S. high school diploma or GED','2.5 GPA or higher in the prerequisite classes','Good health and able to lift 35 pounds'],
 classNote:'The page does not list a minimum grade for each class.',
 classes:['BIOL 220 – General Microbiology','BIOL 200 or BIOL 204 – Human Anatomy','BIOL 202 or BIOL 206 – Human Physiology','PSY 204 – Developmental Psychology','ENGL C1000 (was ENG 105), ENG 110, ENG 101 or ESL 108','PSYC C1000 – General Psychology (was PSY 101)','AHP 100 – Medical Terminology'],
 submit:['Application form','Multi-Criteria Grid']})
lvn('Lassen Community College|Susanville',{
 eligibility:['High school graduation, GED or California Proficiency Exam','CPR card','C or better in ENGL 1 and MATH 60, or placement at that level'],
 classNote:'C or better in each class. 20 units in all.',
 classes:['BIOL 25 and BIOL 26, or BIOL 21 and BIOL 22 – anatomy and physiology, 4 units each','HLTH 25 – Understanding Nutrition, 3 units','HO 3 – Medical Terminology, 3 units','PSY 1 – Introduction to Psychology, 3 units','PSY 18 – Life Span Development, 3 units'],
 submit:['Application materials from the vocational nursing director: 530-257-6181, ext. 8994']})
lvn('Los Medanos College|Pittsburg',{
 eligibility:['U.S. high school diploma or GED','2.5 GPA or higher in the prerequisite classes','No CNA needed'],
 classNote:'C or better in each class. This is from the 2027 handbook, so check the new one for 2028.',
 classes:['BIOSC 30 – Introduction to Anatomy and Physiology, 4 units, or both BIOSC 40 – Human Anatomy and BIOSC 45 – Human Physiology, 10 units','MATH 30 – Intermediate Algebra or higher, 4 units','VONUR 20 – Drug Dosage Calculations, 2 units','ENGL C1000 – College Composition, 3 units','NUTRI 55 – Introduction to Nutrition, 3 units','VONUR 8 or EMS 013 – Medical Terminology, 1 or 3 units'],
 submit:['The online LVN application','Proof of high school diploma or GED','Official college transcripts, sent to Admissions and Records'],
 after:['Conditional Acceptance form','Background check and drug test','Physical exam, TB test and vaccine records','CPR card','Health insurance']})
lvn('Merced College|Merced',{
 eligibility:[hs+', or a college degree','2.0 GPA or higher in the prerequisite classes together'],
 classNote:'C or better in each class, from the last 5 years.',
 classes:['ALLH 67 – Medical Terminology','BIOL 50 – Survey of Anatomy and Physiology, or BIOL 16 – General Human Anatomy','NUTR 10 – Nutrition','VOCN 46A – Applied Mathematics for Pharmacology'],
 submit:['The LVN application','Unofficial Merced College transcript','Official transcripts from other colleges','Equivalency Verification Form, if you need one'],
 after:['Orientation']})
lvn('MiraCosta College|Oceanside',{
 eligibility:['High school diploma, GED or HiSET','Active California CNA certificate','From February 2028: 600 hours of CNA work in the two years before you apply'],
 classNote:'C or better in each class.',
 classes:['NURS 151 – Body Systems Survey for Health Professionals, BIO 210 – Human Anatomy, or BIO 220 – Human Physiology','NURS 100 – Basic Pharmacology. From February 2028, NURS 201 instead.'],
 submit:['The online application, in SURF under Student Forms','Transcripts, sent two weeks before the deadline'],
 after:['Orientation','Physical exam, lab tests and vaccine records, including COVID','Background check and drug screen','Social Security number or ITIN']})
lvn('Mission College|Santa Clara',{
 eligibility:[hs,cnaCard+', or proof you passed both state CNA exams','American Heart Association BLS Provider card'],
 classNote:'C or better.',
 classes:['BIO 22, or separate anatomy and physiology classes'],
 submit:['The online application'],
 after:['Health clearance, vaccine records and drug screen','Background check and Live Scan fingerprints','Driver’s license, car insurance and registration','Health insurance']})
lvn('Palo Verde College|Blythe',{
 eligibility:['ATI TEAS score of 50% or higher, from the last two years'],
 classNote:'The page links to a separate class list (FTVN Course Requirements). Read it before you apply.',
 classes:['No class numbers on the program page'],
 submit:['VN application','TEAS score']})
lvn('Rio Hondo College|Whittier',{
 eligibility:[hs+', or a college degree','2.5 GPA or higher in all college classes','2.0 GPA or higher in the prerequisite classes'],
 classNote:'C or better in each class. Anatomy and psychology must be from the last 5 years. Anatomy must be in person.',
 classes:['BIOL 125 – Human Anatomy, 4 units','PSYC C1000 – Introduction to Psychology, 3 units','HS 045 or a higher math class, 1 unit'],
 submit:['The application','Official transcripts from every college','Syllabus for your anatomy class','California driver’s license or ID that matches your application'],
 after:['Background check and drug screen','Physical exam and vaccine records','American Heart Association Healthcare Provider CPR card','Social Security number or ITIN']})
lvn('Riverside City College|Riverside',{
 eligibility:['Age 17 or older','High school diploma or equivalent, or a college degree','2.0 GPA or higher in all college classes','Active, unrestricted California CNA certificate, through the whole program'],
 classNote:'C or better in each class. 11 units.',
 classes:['BIO 45, or both BIO 50A and BIO 50B – anatomy and physiology','NVN 55A and NVN 55B','PSYC 9 – birth to death development'],
 submit:['The online application','Official transcripts dated within 90 days'],
 after:['American Heart Association BLS card','Health exam','Background check and drug screen','Social Security number or ITIN']})
lvn('Santa Barbara City College|Santa Barbara',{
 eligibility:['ATI TEAS version 7: 62% or higher overall, 62% or higher in math and 66% or higher in reading','Active California CNA license','High school graduation or equivalent'],
 classNote:'C or better. There is no time limit.',
 classes:['BMS 100 – The Human Body, or both BMS 107 – Human Anatomy and BMS 108 – Human Physiology'],
 submit:['The online application','Official high school and college transcripts','TEAS results, sent by ATI to “SBCC PN”']})
lvn('Shasta College|Redding',{
 eligibility:['High school diploma or equivalent','One of these: a current CNA certificate, a Shasta medical assisting certificate from the last 3 years, or more than 200 hours of direct patient care in the last 3 years'],
 classNote:'C or better in each class, not in progress.',
 classes:['NUTR 25 – Nutrition, 3 units','PSYC C1000 – Introduction to Psychology (was PSYC 1A), or PSYC 14 – Psychology of Personal and Social Adjustment, 3 units','BIOL 5 – Human Biology and BIOL 6 – Human Biology Lab. Anatomy and physiology can replace both.'],
 submit:['Shasta College application','VN waitlist forms','Official sealed transcripts from other colleges','Proof of high school graduation, GED or CHSPE','Vaccine records','Work Experience Verification Form and letter, if you use work hours']})
lvn('Southwestern College|Otay Mesa',{
 eligibility:['ATI TEAS composite score of 58% or higher. You may retake it once.','Active CNA certification, or another California certificate the college accepts'],
 classNote:'Anatomy, physiology and nutrition must be from the last 5 years, with in-person science labs. The sheet does not list a minimum grade.',
 classes:['BIOL 260 – Human Anatomy, 4 units','BIOL 261 – Physiology, 4 units','HLTH 204 – Fundamentals of Nutrition, 3 units','STAT C1000 – Introduction to Statistics, 4 units, or PSYC 270 or SOC 270, 3 units','ENGL C1000 – Academic Reading and Writing, or ENGL C1001 – Critical Thinking and Writing, 4 units']})
lvn('Sacramento City College|Sacramento',{
 eligibility:['ATI TEAS version 7 score of 62 or higher','3.0 GPA or higher in the science classes','2.5 GPA or higher in the other classes','60 points or higher on the Criterion Form. The April 2026 instructions say 65, so ask which one applies.','High school graduation, GED or CHSPE'],
 classNote:'C or better in each class. Classes in progress do not count.',
 classes:['One of these: AH 311 – Medical Language for Health-Care Providers, BIOL 302 – Concepts of Human Anatomy and Physiology, BIOL 304 – Introduction to Human Anatomy and Physiology, or both BIOL 430 and BIOL 431 – Anatomy and Physiology. The two college documents differ, so ask if you need both medical terminology and anatomy.','EDUC 300 or PSYC 370 – Human Development: A Life Span, 3 units','ENGL C1000 – Academic Reading and Writing, ESLW 340 – Advanced Composition, or ENGWR 488 – Honors College Composition and Research','NUTRI 300 or NUTRI 480 – Nutrition, 3 units','PSYC C1000 – Introduction to Psychology, 3 units'],
 submit:['The online VN application','VN Program Worksheet','Official transcripts for high school and the prerequisites','ATI TEAS version 7 Individual Performance Profile','Criterion Form, with proof for the points you claim','Current California healthcare license or certificate, if you claim it','VN Program Enrollment Acknowledgement form']})
lvn('Mt. San Antonio College|Walnut',{
 eligibility:['ATI TEAS version 7 score of 60% or higher, from the last 3 years','Age 17 or older','Current, unrestricted CNA certification','U.S. high school transcript, GED or HiSET'],
 classNote:'The page asks for a CNA certificate instead of college classes.',
 classes:['No college classes listed'],
 submit:['The application','Sealed transcripts','Employer letter on letterhead, if you claim work points','Personal statement of 350 to 500 words'],
 after:['Physical exam','Background check and drug screen']})
lvn('Mendocino College|Ukiah',{
 eligibility:['ATI TEAS version 7 score of 54% or higher','12th grade education or equivalent','A pre-application workshop in the two years before you apply'],
 classNote:'Human anatomy and human physiology are optional. Passing both with a C or better in the last 5 years earns an extra lottery number.',
 classes:['No college classes needed'],
 submit:['Sealed official transcripts','Copy of your TEAS score','Proof for any extra lottery numbers'],
 after:['Background check and drug screen','Physical exam and vaccine records','Healthcare provider CPR card','Liability insurance']})
lvn('Modesto Junior College|Modesto',{
 eligibility:['HESI A2 score of 75% or higher','Age 18 or older',hs,'A CNA program certificate, or 1,000 hours of CNA work in the last 5 years','A score of 15 or higher on the college’s screening form'],
 classNote:'C (75%) or better in each class.',
 classes:['ANAT 125 – Human Anatomy','FDNTR 219 – Food and Nutrition','MED ASST 321 – Medical Terminology','VOCNR 300 – Introduction to Vocational Nursing'],
 submit:['The application','Transcripts, or an employer letter for CNA hours'],
 after:['Physical exam, TB test and vaccine records','Background check and drug screen','BLS card']})
lvn('Crafton Hills College|Yucaipa',{
 eligibility:['Age 17 or older',hs,'Active CNA certificate'],
 classNote:'Pass ACNA, and earn a C or better in pharmacology. The page does not give the class numbers.',
 classes:['ACNA at Crafton Hills College','Pharmacology for Nurses at Crafton Hills College'],
 submit:['Crafton Hills College application','The separate VN application','Copy of your CNA certificate from the state website'],
 after:['Social Security card or ITIN and a photo ID','Background check and drug screen','American Heart Association BLS card','Physical exam and lab tests','Malpractice insurance']})
lvn('Madera Community College|Madera',{
 eligibility:['High school diploma, transcript or GED','No entrance exam'],
 classNote:'C or better in each class, from the last 5 years, not in progress.',
 classes:['BIO 20 and BIO 22 – anatomy and physiology','FN 35 or FN 40 – nutrition','OT 10 – medical terminology'],
 submit:['The current application packet, in person','Signed checklist','Transcripts, sent to Admissions and Records']})
// LVN programs at adult schools
lvn('Bakersfield Adult School|Bakersfield',{
 eligibility:['Age 18 or older',hs,'Active CNA license','American Heart Association CPR card'],
 classNote:'C or better in each class, from the 5 years before you start. Take them at the adult school or a college.',
 classes:['Medical Math','Medical Terminology','Psychology','Anatomy and Physiology, with lab'],
 submit:['The online application','Proof of COVID-19 vaccination','Background check'],
 after:['Physical exam, TB test and vaccine records']})
lvn('Charles A. Jones Career and Education Center|Sacramento',{
 eligibility:['TEAS score of 65% or higher','CASAS scores of 248 or higher in reading and 236 or higher in math','High school diploma or equivalent','Active CNA, HHA, CMA, PCA or PCT certification','CPR card'],
 classNote:'The page lists names, with no class numbers.',
 classes:['Math for Medications','Medical Terminology','Anatomy and Physiology'],
 after:['Interview with the director','Health clearance','Drug test and background check']})
lvn('Clovis Adult Education|Clovis',{
 eligibility:['Age 18 or older','High school diploma or equivalent','Active CNA certificate','Proof of employment'],
 classNote:'The page does not give a class number.',
 classes:['Anatomy and Physiology, 60 hours'],
 submit:['The application','Sealed transcripts from other schools, before you apply']})
lvn('Tulare Adult School|Tulare',{
 eligibility:['TEAS, taken in the 12 months before the deadline. Higher scores go first.','Active CNA certificate'],
 classNote:'C or better in each class, from the last 5 years.',
 classes:['Nutrition','Anatomy and Physiology','Medical Terminology, or the district’s Essentials of Nursing'],
 submit:['Three professional letters','Physical exam','TEAS score']})
lvn('Fresno Adult School|Fresno',{
 eligibility:['A workshop, then the PNAT test. You need to score in the school’s top group.'],
 classNote:'C or better in each class, from the 5 years before you start. This is from the 2025–26 sheet.',
 classes:['Medical Math','Medical Terminology','Anatomy and Physiology','BT 377 – workplace computers, at Fresno City College','Medical Study Skills']})
lvn('Inland Career Education Center|San Bernardino',{
 eligibility:['TEAS score of 60 or higher, taken at the school in the last year. You get two attempts a year.','Current direct care work as a CNA or medical assistant'],
 classNote:'From the last 5 years. Online classes from fall 2026 need an in-person final.',
 classes:['Medical Math','Medical Terminology'],
 submit:['Three professional references']})
lvn('North Orange County Regional Occupational Program|Anaheim',{
 eligibility:['HESI A2. The page does not give a passing score.','Age 18 or older','Government photo ID'],
 classNote:'C or better in each class.',
 classes:['Medical Terminology','Anatomy and Physiology']})
lvn('Grossmont Health Occupations Center|Santee',{
 eligibility:['Current ATI TEAS. The page does not give a passing score.','High school graduation or equivalent','Active California CNA certificate'],
 classNote:'Finish it before you apply.',
 classes:['Anatomy and Physiology'],
 submit:['The application','Official proof of your anatomy and physiology class','TEAS report']})
// LVN programs at private and adult schools that ask for no college classes, or name none
const noClasses=(names,eligibility,after,lists)=>lvn(names,{eligibility,classNote:'We found no college classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed'],...(after?{after}:{}),...lists})
const checks=['Physical exam and vaccine records','Background check and drug screen']
noClasses('Aberdeen Institute|Check campus',['TEAS score of 41.7% or higher, from the last two years'])
noClasses('Allied Medical & Health Services|Glendale',['Wonderlic scores of 303 or higher in verbal and 294 or higher in math','Age 18 or older',hs,'Current CNA certificate, or a nursing assistant diploma from the last 5 years'],['Health clearance','Background check'],{submit:['Two recommendation letters']})
noClasses(['American Career College|Anaheim (Orange County)','American Career College|Los Angeles','American Career College|Ontario'],['Wonderlic SLE-Q score of 21 or higher. A HESI score of 70% or higher from the last 3 years, or a Wonderlic SLE of 21 or higher from the last 5 years, also counts.',hs],['Background check','Health screening and vaccine records'])
noClasses('Angeles Institute|Artesia',['School entrance exam and essay. The passing score is not published.','Age 17 or older',hs,'An interview'],['Background check'],{submit:['Transcripts','Identification']})
noClasses(['Annenberg School of Nursing|Reseda','Annenberg School of Nursing|Los Angeles'],['TEAS score of 58.7% or higher. One retake is allowed.','Age 18 or older',hs,'Written English assessment','An interview'],checks)
noClasses('Blake Austin College|Vacaville',['Math test score of 80% or higher','HESI reading and vocabulary scores of 60% or higher each','Up to three attempts in four weeks',hs,'An interview, after you pass the tests'],checks)
noClasses(['California Career Institute|Anaheim','California Career Institute|Centinela'],['Wonderlic SLE-Q score of 18 or higher','Age 17 or older',hs,'An interview'],['Background check and drug screen'],{submit:['Valid identification']})
noClasses(['Career Care Institute|Lancaster','Career Care Institute|Moreno Valley','Career Care Institute|Oxnard'],['School entrance exam, by appointment. The passing score is not published.',hs,'An interview with the program director','Orientation'],checks,{submit:['Identification','One recommendation letter']})
noClasses('Career Development Institute|Los Angeles',['Free 105-question test in grammar, reading and basic math',hs+', or a college degree','An interview with a director'],null,{submit:['California driver’s license','Social Security card','School records','Registration fee']})
noClasses(['Bakersfield','Rancho Mirage','Sacramento','San Jose','Santa Maria','Visalia'].map(c=>'Carrington College|'+c),['TEAS combined score of 50% or higher'],['Medical exam','American Heart Association BLS card, before you start','Background check and drug screen, no more than 90 days before you start'])
noClasses('Central Coast College|Salinas',['TEAS score of 55 or higher'])
noClasses('Clement Career College|Los Angeles',['TEAS-based exam: 65% or higher in math, reading and English. You get two attempts.','Age 17 or older',hs,'Nurse assistant training'],null,{submit:['Letter to the director','Two recommendation letters']})
noClasses('CNI College|Santa Ana',['One of these: Wonderlic SLE 18 or higher, TEAS version 7 at 50% or higher, or HESI. The page lists HESI as both 70% and 75%, so ask.','ATI SmartPrep course, before you start'],checks)
noClasses(['Garden Grove','North Hollywood','San Bernardino','San Diego'].map(c=>'Concorde Career College|'+c),['Wonderlic SLE score of 17 or higher. You get three attempts.','HESI A2 score of 70 or higher. You get two attempts.'])
noClasses('Contra Costa Medical Career College|Antioch',['TEAS score of 55% or higher',hs,'An interview'])
noClasses('Dalrada Career Institute|San Diego',['HESI scores of 70% or higher in reading and 70% or higher in math. You get three tries a year.',hs,'An interview with the director'],['Medical clearance','BLS card','Drug test and background check'],{submit:['Identification']})
noClasses('First Lady Permanente|Turlock',['TEAS. The passing score is not published.',hs],[...checks,'BLS card'])
noClasses('Homestead Schools|Costa Mesa',['Preadmission test score of 76% or higher','Age 17 and a half or older',hs,'An interview'],['Background check'],{submit:['Proof of legal residence']})
noClasses('Homestead Schools|Torrance',['Preadmission test score of 76% or higher','Age 17 and a half or older',hs,'An interview'],['Background check'],{submit:['Proof of legal residence']})
noClasses(['Institute of Technology|Clovis','Institute of Technology|Modesto'],['Wonderlic SLE score of 20 or higher','HESI A2 score in the 70th percentile or higher','Critical thinking exam score of 750 or higher',hs+', or an associate degree'],['Physical exam, TB test and vaccine records','Drug screen'])
noClasses('Institute of Technology|Redding',['Wonderlic SLE score of 20 or higher','Flexi Quiz score of 62 or higher',hs+', or an associate degree'],['Physical exam, TB test and vaccine records','Drug screen'])
noClasses('Integrity College of Health|Pasadena',['SLE score of 19 or higher','TEAS score of 60 or higher, from the last year','An interview'],['Physical exam, TB test and vaccine records','Background check and drug screen'])
noClasses('LAUSD-Maxine Waters Employment Preparation Center|Los Angeles',['ATI TEAS score of 55 or higher','Age 17 or older to start, and 18 by graduation'])
noClasses('LAUSD-North Valley Occupational Center|Los Angeles',['ATI TEAS score of 55 or higher','CASAS at grade 12 or higher in reading and grade 11 or higher in math','High school completion or equivalent'])
noClasses(['Marian College|Los Angeles','Marian College|Van Nuys'],['Wonderlic SLE score of 20 or higher','Math questionnaire score of 5 or higher','Essay score of 10 or higher','Age 17 or older','High school diploma, GED, HiSET or TASC','An interview'])
noClasses('Medical Allied Career Center|Check campus',['TEAS score of 60% or higher, taken at the school','High school diploma or equivalent'],['Physical exam and vaccine records','TB test from the last six months','Background check and drug screen'],{submit:['Identification','Essay on why you want to be a nurse']})
noClasses('Medical Career College|Fremont',['Wonderlic score of 17 or higher out of 50. The 2026 catalog lists a different exam, so ask.','Age 17 or older','High school completion'],['Background check','Physical exam and TB test','BLS card'],{submit:['California ID','Social Security number']})
noClasses('Meta Polytechnic|Check campus',['ATI TEAS score of 60% or higher','2.5 high school GPA or higher'],['American Heart Association CPR card','Background check','Physical exam and vaccine records'],{submit:['High school records','California ID','Social Security number','Resume']})
noClasses('National Career College|Los Angeles',['SLE score of 21 or higher','TEAS score of 45% or higher','High school diploma or equivalent','California residency','An interview and campus tour'],null,{submit:['$75 registration fee']})
noClasses(['Anaheim','Bakersfield','Long Beach','Pomona','Riverside','San Diego','Van Nuys','West Covina','South Gate'].map(c=>'North-West College|'+c),['Wonderlic SLE-Q score of 18 or higher','NLN NEX score of 32% or higher','These scores come from a July 2024 sheet for all campuses, so confirm them with yours'])
noClasses('Northern California Nursing Academy|Daly City',['Age 18 or older when you start','High school completion or equivalent'],['Background check','Proof of good health'],{submit:['Identification']})
lvn('Nurses’ Development Center|Cypress'.replace('’',"'"),{
 eligibility:['HESI Admission Assessment. The catalog gives no minimum score.','Age 17 or older',hs+', or a college degree'],
 classNote:'From the last five years. You can pass the school’s exam instead.',
 classes:['Medical Terminology'],
 submit:['Written essay','Photo ID'],
 after:['Background check and Live Scan fingerprints','Medical clearance']})
lvn(['Pacific College|Costa Mesa','Pacific College|Lakewood','Pacific College|Ontario'],{
 eligibility:['Wonderlic SLE-Q score of 17 or higher','Age 17 or older','An interview with the program director'],
 classNote:'Finish the required general education classes before nursing classes start. The page does not name them.',
 classes:['No class names or numbers listed'],
 after:['Background check and drug screen','Health screening']})
noClasses('Quest Nursing Education Center|Oakland',['Wonderlic Scholastic Exam score of 15 or higher','High school diploma or equivalent','Age 17 or older by the end of the program','An interview'],['Background check and drug screen','BLS card'],{submit:['Social Security number or ITIN']})
noClasses(['Stanbridge University|Irvine','Stanbridge University|Los Angeles','Stanbridge University|Riverside','Stanbridge University|San Marcos (San Diego campus)'],['Next Generation ACCUPLACER scores of 232 or higher in reading and 212 or higher in arithmetic',hs+', or a college degree','Program readiness survey'],['Background check'])
noClasses('The Nurse Academy|National City',['ATI TEAS score of 60% or higher','Age 18 or older',hs],['Physical exam and TB test','Background check'],{submit:['Identification']})
lvn(['Bakersfield','Concord','Fremont','Hayward','Sacramento','San Jose','South San Francisco','Ontario'].map(c=>'Unitek College|'+c),{
 eligibility:['SLE-Q score of 17 or higher','High school completion'],
 classNote:'Finish it within the 12 months before you start.',
 classes:['The school’s own VN prerequisite course']})
noClasses('Xavier College|Stockton',['TEAS cumulative score of 60% or higher. You get two attempts.','Age 17 or older','Diploma, or official high school or GED transcript'],null,{submit:['Photo ID','$100 application fee']})
lvn(['Concord','Fresno','Modesto','Sacramento','San Jose'].map(c=>'Gurnick Academy of Medical Arts|'+c),{
 eligibility:['CCAT exam. Scores of 16 or higher earn points.','Age 17 or older for the first course, and 18 when the main classes start'],
 classNote:'Recent classes with a C or better may replace it.',
 classes:['Essential Medical Bioscience, taken at the school']})
lvn(['High Desert Medical College|Lancaster','High Desert Medical College|Temecula','High Desert Medical College|Bakersfield'],{
 eligibility:['TEAS score of 55% or higher',hs],
 classNote:'75% or higher.',
 classes:['The school’s own vocational nursing prerequisite course'],
 after:checks})
noClasses('Prestige Career College|Huntington Park',['TEAS. There is no passing score, but 75% or higher earns points.','Age 18 or older',hs,'California residence','An interview'],['Medical clearance'])
noClasses('Regan Career Institute|El Monte',['ATI TEAS score of 52% or higher','3.0 GPA or higher','Age 18 or older',hs,'An interview'])
noClasses('St. Raphael Nursing School|Sylmar',['TABE score of 75% or higher. One retake is allowed.',hs,'High school level English'])
noClasses('Genesis Medical College|Tustin',['HESI scores of 65% or higher in math and science and 65% or higher in reading, from the last two years','2.0 high school GPA or higher','An interview'],['Background check and drug screen'],{submit:['Proof of education','CPR card','500-word essay','Resume']})
noClasses('All Healthcare Institute|Stanton',['The school’s own exam, or a TEAS or HESI A2 score of 70% or higher from the last six months','Age 18 or older',hs,'An interview'],['Physical exam and vaccine records','Background check'])
noClasses('Comfort Paradise Training Institute|Alhambra',['School entrance exam. The passing score is not published.','Age 17 or older',hs],['Physical exam, TB test and vaccine records','Fingerprints'])
noClasses('Project Heartbeat College|Oakland',['TEAS score of 60% or higher. You get three attempts.','Age 18 or older when you start',hs],['BLS card','Background check','Vaccine records'])
noClasses('Ventura Training Institute|Camarillo',['ATI TEAS. The highest scores get in.','100% on the school’s Basic Math for Nursing test','Age 18 or older',hs,'An interview'],['CPR card','Background check and drug screen'],{submit:['Transcripts']})
noClasses('Hacienda La Puente Adult Education|Willow Campus',['CASAS test. The passing scores are not published.','Age 18 or older','High school diploma or equivalent','Current CNA certificate, before the CASAS','An information session','Transitions to Nursing module'])
// Bachelor's programs
const bsn=(name,lists)=>need([].concat(name).map(n=>'CA|BSN|'+n),lists)
const clinical=['Physical exam and vaccine records','Background check and drug screen']
bsn('California State University, Sacramento|Sacramento',{
 eligibility:['3.0 science GPA and 3.3 nursing GPA or higher. The catalog says 3.3 for science, so confirm it.','TEAS score of 75% or higher','60 points or higher on the selection scale','California residency, with a few exceptions','Admission to Sacramento State'],
 classNote:'C− or better in each class. Sciences count as 4 units and the others as 3.',
 classes:['BIO 25 and BIO 26 – Human Anatomy and Physiology I and II, or both BIO 22 – Introductory Human Anatomy and BIO 131 – Systemic Physiology','BIO 39 – Microbiology for Allied Health Sciences, or BIO 139 – General Microbiology','CHEM 6A – Introduction to General Chemistry, CHEM 1A – General Chemistry I, or another college chemistry class','STAT 1 – Introduction to Statistics, STAT 10A and 10B, or STAT 50','ENGL 5, ENGL 11, ENGL 1A or ENGL 2 – Written Communication','COMS 4 – Introduction to Public Speaking, or COMS 5 – The Communication Experience','PHIL 4 – Critical Thinking, COMS 2 – Argumentation, or another GE Area 1B class'],
 also:['CHAD 30 – Life span human development','NUFD 10 – Nutrition','PSYC 1, PSYC 2 or PSYC 5 – Introductory psychology','A societal-cultural patterns class, such as SOC 1, ANTH 2 or ETHN 11'],
 alsoNote:'Not needed to apply, but strongly recommended.',
 submit:['Cal State Apply application, with Health Science as the major','The nursing application on the school’s own page. It does not use NursingCAS.','$35 evaluation fee','Transcripts from other colleges, sent to the university','TEAS transcript, if you tested somewhere else','Proof for any optional points'],
 after:[...clinical,'Health and car insurance','A personal computer','Orientation']})
bsn('California State University, Long Beach|Long Beach',{
 eligibility:['3.25 GPA or higher in all college classes','3.0 GPA or higher in the prerequisite classes','Casper test, before the deadline'],
 classNote:'C or better in each class. All eight must be finished.',
 classes:['BIO 208 – Human Anatomy with lab, 4 units','BIO 207 – Human Physiology with lab, 4 units','BIO 201 – Microbiology with lab, 4 units','CHEM 111A, 111B, 112A, 112B, 140, 220A or 220B – Chemistry with lab, 4 to 5 units. Introductory chemistry does not count.','STAT 108, STAT 118, HDEV 190, PSY 110 or SOC 170 – Statistics','Any GE oral communication class','Any GE written communication class','Any GE critical thinking class'],
 submit:['Cal State Apply application','The School of Nursing BSN application','The supplemental application, for transfer students'],
 after:[...clinical,'American Heart Association BLS card','Health insurance','Orientation']})
bsn(['California State University, East Bay|Hayward','California State University, East Bay|Concord'],{
 eligibility:['3.0 GPA or higher in the four sciences','3.0 GPA or higher in all eight prerequisites','TEAS score of 70% or higher overall, with 65% or higher in English and 65% or higher in reading. Only your first three attempts count.'],
 classNote:'C or better in each class. C− does not count. Sciences must be from the last 7 years.',
 classes:['BIOL 270 – Human Anatomy and Physiology I, 4 units','BIOL 271 – Human Anatomy and Physiology II, 4 units','BIOL 230 – Introduction to Clinical Microbiology, 4 units','CHEM 161 – Chemistry for Health Sciences, 4 units. CHEM 111 with 111L, CHEM 230 or CHEM 331 also count.','ENGL 102 – Accelerated College Writing, 3 units','COMM 100 – Public Speaking, or COMM 104 – Interpersonal Communication, 3 units','STAT 100 – Elements of Statistics and Probability, 3 units','GE Critical Thinking (Area A3 or Cal-GETC Area 1B), 3 units'],
 submit:['Cal State Apply application, for transfer and second-degree students','NursingCAS application','Official TEAS scores from ATI','Official transcripts, sent to NursingCAS','Personal statement']})
bsn('California State University, Bakersfield|Bakersfield',{
 eligibility:['3.0 GPA or higher in the eight prerequisites','3.0 GPA or higher in the sciences and statistics','TEAS score of 72% or higher. You get two attempts.'],
 classNote:'Sciences and statistics must be from the last 10 years. Credit/no-credit grades do not count.',
 classes:['BIOL 2210 – Human Anatomy with lab, 4 units','BIOL 2220 – Human Physiology with lab, 4 units','BIOL 2230 – Microbiology with lab, 4 units','CHEM 1000 or CHEM 1003 – Chemistry, 3 or 4 units','MATH 1209, PSYC 2018 or SOC 2208 – Statistics, 3 units','COMM 1008 or THTR 1009 – Public Speaking, 3 units','ENGL 1109 – Writing and Research, 3 units','PHIL 1019, PHIL 2019 or SOC 1018 – Critical Thinking, 3 units'],
 submit:['NursingCAS application','Evaluation fee']})
bsn('California State University, Fresno|Fresno',{
 eligibility:['3.0 GPA or higher in all college classes','3.0 GPA or higher in the eight prerequisites','TEAS score of 75% or higher. You get two attempts.'],
 classNote:'C or better in each class. Your first passing grade is the one that counts.',
 classes:['BIOL 67A – Introductory Human Anatomy','BIOL 67B – Introductory Human Physiology','BIOL 20 or 20N – Microbiology','CHEM 3A – Chemistry','MATH 11 (preferred) or PH 92 – Statistics','COMM 3, COMM 7 or COMM 8 – Oral Communication','ENGL 10 or ENGL 5B – Written Communication','Any GE Area 1B critical thinking class'],
 also:['PHIL 20 or PHIL 120','PSYCH 10','NUTR 53','ANTH 116W'],
 alsoNote:'Finish these before you graduate.',
 submit:['Cal State Apply application, unless you already attend Fresno State','NursingCAS application','Transcripts from every college, uploaded to NursingCAS as PDFs','TEAS Individual Performance Profile']})
bsn('San Francisco State University|San Francisco',{
 eligibility:['3.0 GPA or higher in the four sciences and statistics','TEAS score of 78% or higher, within three attempts'],
 classNote:'C or better in each class. Sciences must be from the last 7 years. The nursing page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab','Human Physiology with lab','General Microbiology with lab','Survey of Chemistry with lab','Statistics','Written Communication','Oral Communication','Critical Thinking'],
 submit:['Cal State Apply application','NursingCAS application, with the supplemental questions','Official transcripts','Final, official TEAS report. Preliminary scores do not count.','Proof of citizenship or California residency']})
bsn('San José State University|San Jose',{
 eligibility:['3.3 GPA or higher in the prerequisite classes','TEAS score of 84% or higher'],
 classNote:'C or better in each class, with a letter grade. All eight must be finished when you apply.',
 classes:['BIOL 65 – Human Anatomy','BIOL 66 – Human Physiology','MICR 20 – General Bacteriology','CHEM 30A – Introduction to Chemistry','ENGL 1A – Composition','STAT 95 – Elementary Statistics','COMM 20 or COMM 96PS – Public Speaking','A GE Area A3 critical thinking class'],
 also:['PSYC 1 – Introduction to Psychology','CHAD 70 – Lifespan Development in the 21st Century','NUFS 8 – Nutrition for Health Professionals'],
 alsoNote:'C or better. These can be in progress when you apply.',
 submit:['NursingCAS application','Official transcripts, sent to NursingCAS','Final, official TEAS report. Preliminary scores do not count.','Proof of citizenship or California residency']})
bsn('California State University, Stanislaus|Turlock',{
 eligibility:['3.0 GPA or higher overall','3.2 GPA or higher in the sciences','TEAS score of 73% or higher'],
 classNote:'C or better in each class. Finish two sciences and two others before you apply. The nursing page gives subjects, not class numbers.',
 classes:['Anatomy with lab, 4 units','Physiology with lab, 4 units','Microbiology with lab, 4 units','Chemistry, 3 units: organic, inorganic, general or biochemistry','English Composition','Communication','Critical Thinking','Statistics'],
 submit:['NursingCAS application','The supplemental application form','Official TEAS transcript from ATI','Healthcare Experience Form, if you claim those points','Language Proficiency Form, if you claim those points'],
 after:['School uniform and black leather work shoes','Watch with a second hand','Stethoscope','Physical exam and vaccine records']})
bsn('California State University, Stanislaus|Stockton',{
 eligibility:['A bachelor’s degree in another field from a regionally accredited school','3.0 GPA or higher overall','3.2 GPA or higher in the sciences','TEAS score of 73 or higher'],
 classNote:'C or better in each class. You may repeat only one science and one other class.',
 classes:['ZOOL 2250/32 – Human Anatomy with lab, 4 units','ZOOL 2230/32 – Human Physiology with lab, 4 units','MBIO 2010/12 – Microbiology with lab, 4 units','CHEM 2100 – Chemistry and Biochemistry for Nurses, 3 or 4 units','COMM 2000 – Public Speaking, or COMM 2110 – Group Discussion, 3 units','ENGL 1001, 1002, 1005 or 1007 – First Year Composition, 3 units','ENGL 2000, PHIL 2000, PHIL 2005, PHIL 2100, COMM 2300 or COMM 3000 – critical thinking, 3 units','MATH 1600/10 – Statistics, 4 units, or both MATH 1601 and MATH 1602'],
 also:['ETHS 2050 or ETHS 2400 – Ethnic Studies, 3 units','PSYC 2010 – Introduction to Psychology, 3 units'],
 alsoNote:'These can be in progress when you apply.',
 submit:['Cal State Apply application and $70 fee','Unofficial transcripts from every college, with AP scores','TEAS version 7 results, sent by ATI to Continuing and Professional Education','Healthcare Experience and Language Proficiency forms, if you claim them'],
 after:[...clinical,'Official transcripts from every college']})
bsn('California State University, Channel Islands|Camarillo',{
 eligibility:['TEAS version 6 or 7 score of 58.7% or higher','The page asks for your prerequisite GPA and overall GPA but gives no minimum'],
 classNote:'C or better in each class. 28 units.',
 classes:['BIOL 210 – Human Anatomy and Physiology I, 4 units','BIOL 211 – Human Anatomy and Physiology II, 4 units','BIOL 217 – Medical Microbiology, 4 units','CHEM 110 – Chemistry of Life, 4 units, CHEM 121 – General Chemistry I, 4 units, or both CHEM 311 and CHEM 312 – Organic Chemistry I with lab','COMM 101 – Public Speaking, 3 units','ENGL 105 or ENGL 206 – Composition and Rhetoric, 3 units','BIOL 203, MATH 201 or MATH 202 – Statistics, 3 units','GE Area A3 – Critical Thinking, 3 units'],
 submit:['Cal State Apply application','NursingCAS application','Official transcripts from every college','TEAS scores from every attempt','Proof for the supplemental criteria'],
 after:['Background check','Urine drug screen, including cannabis']})
bsn('California State University, Fullerton|Fullerton',{
 eligibility:['California residency','You are a first-year student coming from high school','Grades from 9th through 11th grade that stay steady or go up. No minimum GPA is listed.','An interview, if you are a top applicant'],
 classNote:'This is the first-year path. The nursing page does not list high school classes.',
 classes:['No class list on the nursing page'],
 submit:['Cal State Apply application, with the correct nursing major','Two recommendation letters through Cal State Apply, from a teacher, counselor, supervisor or mentor. Family does not count.','Statement of purpose essay, if you are invited to interview']})
bsn('California State University, Los Angeles|Los Angeles',{
 eligibility:['This is for current Cal State LA pre-nursing students','3.25 GPA or higher overall. 3.60 or higher is encouraged.','3.25 GPA or higher in the prerequisites','TEAS score of 70 or higher in each of the four sections, from the last two years'],
 classNote:'B or better in each class on the first try. B− does not count.',
 classes:['BIOL 2030 – Human Anatomy with lab','BIOL 2040 – Physiology with lab','MICR 2010 and MICR 2020 – Microbiology for Health Related Sciences with lab','CHEM 1010 – Fundamentals of Chemistry with lab','ENGL 1010 – Accelerated College Writing','COMM 1100 – Public Speaking, or Oral Communication','Any statistics class','A Cal State LA critical thinking class'],
 also:['Sociology 2010','Nutrition 2500','Psychology 1500'],
 alsoNote:'Required for the degree, not to apply.',
 submit:['NursingCAS application','TEAS Individual Performance Profile, as a PDF','Unofficial transcript from GET','AP scores and community college transcripts, if you have them'],
 after:['Orientation in mid June','Background check','Drug screen, including marijuana']})
bsn('California State University, Northridge|Northridge',{
 eligibility:['A bachelor’s degree with a 3.21 GPA or higher, or a master’s degree with a 3.0 GPA or higher','No TEAS needed'],
 classNote:'C or better in each class. Sciences must be from the last 7 years, with each lecture and lab taken together.',
 classes:['BIOL 211 and BIOL 212 – Human Anatomy and lab, 3 units','BIOL 281 and BIOL 282 – Human Physiology and lab, 4 units','BIOL 215 and lab – Introductory Microbiology, 4 units','CHEM 103 and lab – Introductory Chemistry I, 4 units','MATH 140 – Introductory Statistics, 4 units'],
 submit:['The online application','Statement of purpose','Resume','Scheduling agreement','Official transcripts from every college','Volunteer proof and licenses, if you have them']})
bsn(['California State University, San Bernardino|San Bernardino','California State University, San Bernardino|Palm Desert'],{
 eligibility:['3.5 GPA or higher in all college classes','3.0 GPA or higher in the prerequisites, using your first letter grades','TEAS score of 70% or higher. Only your first two attempts in the window count.','One nursing information session, in the dates for your term','Admission to CSUSB as a Pre-Nursing student','No more than three applications'],
 classNote:'C or better in each class. Finish at least two sciences and two others before you apply.',
 classes:['BIOL 2230 – Human Anatomy and Physiology I, 4 units','BIOL 2240 – Human Anatomy and Physiology II, 4 units','BIOL 2200 – Microbiology, 4 units','CHEM 2070 – Fundamentals of General, Organic and Biochemistry, 5 units','MATH 1201 – Introduction to Statistical Thinking, 3 units','GE 1A – Written Communication, 3 units','GE 1B – Critical Thinking, 3 units','GE 1C – Oral Communication, 3 units'],
 also:['PSYC 2201'],
 alsoNote:'C or better. Not needed to apply, but needed before some nursing classes.',
 submit:['The online nursing application','Official TEAS results from ATI, and a TEAS Transcript Report','Transcripts from every college'],
 after:['Reply within 5 working days','Background check and health records','Social Security card and California driver’s license']})
bsn('California State University, San Marcos|San Marcos',{
 eligibility:['First-year students need no TEAS. Transfer students do.','Local applicants get priority'],
 classNote:'This is the first-year path, straight from high school. Transfer students follow a separate criteria sheet on the school’s site.',
 classes:['No class list on the first-year nursing page'],
 submit:['Cal State Apply application'],
 after:['Student health and clinical compliance records']})
bsn(['San Diego State University|San Diego','San Diego State University|Brawley'],{
 eligibility:['These rules are for transfer students','3.2 GPA or higher in all college classes','TEAS score of 80% or higher. Scores are not rounded up.'],
 classNote:'C or better in each class. None may be in progress in the spring before you start.',
 classes:['BIOL 212 – Human Anatomy with lab, 4 units','BIOL 261 – Human Physiology with lab, 4 units','BIOL 211 and 211L – Microbiology with lab, 4 units','Chemistry with lab: general, organic, inorganic or integrated','COMM 103, CCS 111A or AFRAS 140 – Oral Communication','RWS 100 or RWS 101 – Written Communication','RWS 200 – Critical Thinking','STAT 119, STAT 250, PSY 280 or SOC 201 – Statistics'],
 also:['Introductory Psychology','Developmental Psychology'],
 alsoNote:'Required for the degree, not to apply.',
 submit:['Cal State Apply application','TEAS score']})
bsn('Sonoma State University|Rohnert Park',{
 eligibility:['3.0 GPA or higher in all college classes','TEAS score of 78% or higher'],
 classNote:'B or better in each class. One science and one other class may be in progress in the spring. The page gives subjects, not class numbers.',
 classes:['Integrated Chemistry','Anatomy with lab','Physiology with lab','Microbiology with lab','GE Area A1 – Oral Communication','GE Area A2 – English Composition','GE Area A3 – Critical Thinking','Statistics'],
 submit:['Cal State Apply application','NursingCAS application','Nursing application fee','Official transcripts','Writing sample','CNA license and employment form, if you have them']})
bsn('American University of Health Sciences|Signal Hill',{
 eligibility:['2.5 GPA or higher overall, in the sciences and in the prerequisites, for transfer students','TEAS score of 65% or higher'],
 classNote:'Sciences must be from the 5 years before you enroll. The school says there are 9 prerequisites, but the page does not name them.',
 classes:['No class names or numbers listed. Ask admissions for the 9 classes.']})
bsn('Angeles University|Glendale',{
 eligibility:['TEAS score of 60% or higher overall','High school diploma, GED or equivalent'],
 classNote:'You take these at the school as part of the degree, or ask to transfer them. Transfers need a B− or better in science and math and a C or better in the rest.',
 classes:['BIO100 – Human Anatomy with lab','BIO200 – Human Physiology with lab','BIO300 – Microbiology with lab','MTH101 – Intermediate Algebra','MTH200 – Introduction to Biostatistics','ENG101 and ENG102 – English Composition 1 and 2','COM100 – Public Speaking','PSY101 – Introduction to Psychology','PSY250 – Human Development Lifecycle','NUT335 – Nutrition and Diet Therapy','SOC300 – Sociology of Diversity'],
 submit:['The Angeles University application','Proof of high school completion'],
 after:['Financial aid interview','Enrollment agreement','New student orientation']})
bsn('Arizona College of Nursing|Ontario',{
 eligibility:['2.75 GPA or higher from high school or college. This is waived if your HESI A2 score is 75% or higher.','HESI A2 weighted score of 60% or higher','High school diploma or GED'],
 classNote:'You take general education at the school. Earlier college classes may transfer.',
 classes:['No prerequisite classes listed'],
 submit:['The online application','High school or college transcripts'],
 after:['Financial aid review']})
bsn(['Monrovia','High Desert','Inland Empire'].map(c=>'Azusa Pacific University|'+c),{
 eligibility:['3.0 GPA or higher in all college classes. A lower GPA may get provisional admission.','2.7 GPA or higher in the prerequisites','48 transferable units of nursing prerequisites'],
 classNote:'C or better in each class. The page names only these four. Ask admissions for the full list.',
 classes:['General Microbiology with lab, 4 units','Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','General, Organic and Biological Chemistry for the Health Sciences, 4 units'],
 submit:['The application and $45 fee','Official transcripts','Two professional recommendations','One-page statement of your goals in nursing','Resume for the last three years'],
 after:['Physical exam from the last 12 months','TB test and vaccine records','Background check','American Heart Association CPR card','$500 deposit within a week']})
bsn('Biola University|La Mirada',{
 eligibility:['3.2 GPA or higher from every college','2.5 GPA or higher in the sciences','TEAS score of 70 or higher','You can apply only twice'],
 classNote:'C or better in each class, and B or better in NURS 112. Three sciences must be finished. Online science labs do not count.',
 classes:['NURS 112 – Introduction to Professional Nursing','Four science classes. The page does not name them.','Core curriculum, Bible and theology classes'],
 submit:['Biola application','BSN application through NursingCAS, with references, resume and a biographical sketch'],
 after:[...clinical,'American Heart Association CPR card','Driver’s license and car insurance']})
bsn('California Baptist University|Riverside',{
 eligibility:['3.0 GPA or higher overall, or in your last 60 units','2.8 GPA or higher in the sciences','TEAS score of 64% or higher, taken in person. You get up to three attempts.','Age 18 by the start of the program'],
 classNote:'C or better in each class.',
 classes:['BIOL1530 and 1530L – Anatomy and Physiology I with lab, 4 units','BIOL1630 and 1630L – Anatomy and Physiology II with lab, 4 units','BIOL2050 and 2050L – Human Microbiology with lab, 4 units','CHEM1020 – Fundamentals of Chemistry, 3 units','CHEM1120 and 1120L – Organic and Biochemistry for Health Sciences with lab, 4 units','PSYC1200 – Lifespan Development, 3 units','MATH1150 – Intermediate Algebra, or STAT1440 – Introduction to Statistics, 3 units','COMM1130 – Oral Communication, or COMM3080 – Interpersonal Communications, 3 units','ENGL1130 – Composition, 3 units','ENGL1230 – Intermediate Composition, 3 units'],
 submit:['CBU application','NursingCAS application','Official transcripts, sent to NursingCAS','Two to four recommendations through NursingCAS','Official TEAS report, sent to CBU'],
 after:clinical})
bsn('California Northstate University|Rancho Cordova',{
 eligibility:['2.7 GPA or higher is recommended','TEAS score of 65% or higher is recommended. The SAT or ACT can replace it.'],
 classNote:'For first-year students. Transfer students follow a different list.',
 classes:['Four years of high school English','Three years of high school math','Two years of lab science','Two years of social science'],
 submit:['NursingCAS application','Transcripts','Reference letters','TEAS, SAT or ACT scores']})
bsn(['Chamberlain University|Rancho Cordova','Chamberlain University - Irwindale|Irwindale'],{
 eligibility:['HESI A2, TEAS, ACT or SAT results from the last five years. The page does not list a passing score.'],
 classNote:'The page asks for transcripts but names no classes.',
 classes:['No prerequisite classes listed'],
 submit:['The application','Transcripts from every school','Test results'],
 after:['Drug screen, background check and fingerprints']})
bsn('Charles R. Drew University of Medicine and Science, Mervyn M. Dymally College of Nursing|Los Angeles',{
 eligibility:['3.0 GPA or higher in all college classes. Lower GPAs are reviewed one by one.','TEAS score of 75% or higher overall and in each of the four sections, within one year'],
 classNote:'B or better in math, science and nursing, and C or better in the rest. Math and science must be from the last 7 years. The page gives numbers only for the nursing classes.',
 classes:['Nursing 418 and Nursing 419, taken at CDU','College Algebra, 3 units','General Biology, 3 units','General Chemistry with lab, 4 units','General Microbiology with lab, 4 units','Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','English Composition, 3 units','English Critical Thinking, 3 units','Public Speaking, 3 units','Sociology, 3 units','Psychology, 3 units','Creative Arts, 3 units','Humanities I and II, 6 units'],
 submit:['NursingCAS application','Official transcripts','One recommendation letter','Resume','Personal statement of at least one page']})
bsn(['Concordia University Irvine|Irvine','Concordia University Irvine|Rancho Cucamonga'],{
 eligibility:['A bachelor’s degree, or 65 college credits','3.0 GPA or higher in all college classes','3.0 GPA or higher in the prerequisites','An interview, by invitation'],
 classNote:'B− or better in the four lab sciences, from the last five years, and C or better in the rest. The page gives subjects, not class numbers.',
 classes:['Chemistry with lab','Human Anatomy with lab','Human Physiology with lab','Microbiology with lab','Human Nutrition','Statistics','General Psychology','Lifespan Developmental Psychology','Oral Communication','Written Communication','Introduction to Sociology or Cultural Anthropology'],
 also:['NTHL 101 – Foundations of Christian Theology','NTHL 202 – New Testament'],
 alsoNote:'Take these online at Concordia after you are accepted.',
 submit:['The application and checklist','Two recommendation letters','Healthcare Hours Verification Form','Personal essay','Background Check Waiver Form','Prerequisite Plan Form','Official college transcripts']})
bsn('Dominican University of California|San Rafael',{
 eligibility:['3.25 GPA or higher overall and in the prerequisites, for transfer students','3.5 GPA or higher, for first-year students','No TEAS needed'],
 classNote:'B or better in anatomy and physiology on the first try. This is the transfer list. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab','Human Physiology with lab','Chemistry, both organic and inorganic','General Psychology','College Writing','Public Speaking','Introduction to Sociology or Cultural Anthropology'],
 submit:['The application','High school and college transcripts','One recommendation letter','500-word personal statement'],
 after:[...clinical,'TB test','American Heart Association BLS card','Health insurance']})
bsn('Fresno Pacific University|Fresno',{
 eligibility:['3.0 GPA or higher','A Social Security number or tax ID'],
 classNote:'C or better in each class. Sciences must be from the last ten years. One school list shows BIOL 340 for microbiology, so confirm it.',
 classes:['BIOL 100 and 100L – Principles of Biology, 4 units','BIOL 231 and 231L – Anatomy and Physiology I, 4 units','BIOL 232 and 232L – Anatomy and Physiology II, 4 units','BIOL 235 and 235L – Microbiology for Health Sciences, 4 units','CHEM 210 and 212L – Chemistry for Allied Health, 4 units','MATH 205 and 206L – Introductory Statistics, 4 units'],
 submit:['BSN application package','Contacts for one academic and one professional reference','Personal statement of at least 500 words','Transcripts from other colleges'],
 after:['Background check and drug screen by May 1','Vaccine records']})
bsn(['Gurnick Academy of Medical Arts|Concord','Gurnick Academy of Medical Arts|San Jose'],{
 eligibility:['TEAS version 7 score of 64% or higher. You get up to three attempts in one year.','One information session','An interview'],
 classNote:'The page scores your grades in these subjects. It does not list class numbers or a minimum grade.',
 classes:['Anatomy and Physiology','Microbiology','Intermediate Algebra','Reading and Composition','Psychology','Public Speaking','Sociology','Critical Thinking','Nutrition'],
 submit:['The application','TEAS results','Essay of two to three pages','Three recommendation letters on letterhead','Proof of health or community work','Vaccine records, health screening, background check and CPR card']})
bsn('Loma Linda University|Loma Linda',{
 eligibility:['3.0 GPA or higher in college classes and in the prerequisites','TEAS and critical thinking tests. The page does not list a passing score.','An interview, if selected'],
 classNote:'C or better in each class. The fact sheet gives subjects, not class numbers.',
 classes:['Anatomy and Physiology I with lab','Anatomy and Physiology II with lab','Introduction to Organic Chemistry with lab','Introduction to Biochemistry with lab','Medical Microbiology with lab','College Algebra or Statistics','Public Speaking','English, the full sequence','General Psychology','Developmental Psychology','Introduction to Sociology','Nutrition','Physical Education, 2 activities','Humanities from 3 areas, 11 semester units'],
 submit:['NursingCAS application','Official transcripts, sent to NursingCAS and not to the university','Loma Linda secondary application','Three recommendations, two from instructors','High school transcript, if you have fewer than 60 semester units','Official AP scores, if you use them']})
bsn('Mount Saint Mary\'s University - Los Angeles|Los Angeles',{
 eligibility:['3.0 GPA or higher in all college classes','2.7 GPA or higher in the sciences','Entrance exam and video interview, by invitation. The passing score is not published.'],
 classNote:'C or better in each class. Sciences must be from the last five years. The page gives subjects, not class numbers.',
 classes:['Chemistry or Physics, 3 units','Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology with lab, 4 units','Introduction to Psychology, 3 units','Introduction to Sociology or Cultural Anthropology, 3 units','English 1A, 3 units','English 1B, 3 units','Introduction to Communication, 2 to 3 units','College math, 3 units'],
 submit:['The Nursing Transfer application','Official transcripts from every college','Proof of enrollment for classes in progress','One reference on letterhead','Personal essay of 2 to 3 pages']})
bsn('Mount Saint Mary\'s University - Los Angeles|Los Angeles (Doheny campus)',{
 eligibility:['A bachelor’s degree in another field','3.0 GPA or higher. It is not rounded.','No entrance exam','An in-person interview, if you qualify'],
 classNote:'C or better in each class. Sciences must be from the last five years. The page gives subjects, not class numbers.',
 classes:['Chemistry or Physics, 3 units','Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology with lab, 4 units','Introduction to Psychology, 3 units','Introduction to Sociology or Cultural Anthropology, 3 units','Human Nutrition, 3 units','English 1A or 1B, 3 units','Public Speaking, 2 to 3 units','Lifespan Development, 3 units','Community, 3 units','Global Awareness, 3 units','Women and Gender, 3 units'],
 submit:['The Nursing Transfer application, ABSN option','Official transcripts from every college','Proof of enrollment for classes in progress','Two references on letterhead','Personal essay of 2 to 3 pages']})
bsn(['San Diego','Los Angeles','Fresno'].map(c=>'National University|'+c),{
 eligibility:['ATI TEAS. The page does not list a passing score.','High school diploma or equivalent'],
 classNote:'The page does not give one full prerequisite list or a minimum grade. These are named on it, so ask for the current packet.',
 classes:['BIO 201 and 201A – Human Anatomy and Physiology I with lab, 4 units','ENG 102 – Effective College English, 3 units','PSY 100 – Introduction to Psychology, 3 units','BST 322 – Introduction to Biomedical Statistics, 3 units'],
 submit:['The online application','Official transcripts','Personal statement','Resume']})
bsn('Point Loma Nazarene University|San Diego',{
 eligibility:['3.0 GPA or higher','The math placement test'],
 classNote:'C or better in each class, for transfer students. Online classes do not count. The page gives subjects, not class numbers.',
 classes:['Chemistry with lab: inorganic and organic biological chemistry, or organic, 4 or 5 units','Human Anatomy and Physiology with labs, 8 units','Microbiology with lab, 4 units','General Psychology, 3 or 4 units','College Algebra'],
 submit:['PLNU application','School of Nursing application'],
 after:[...clinical,'American Heart Association BLS card. Red Cross cards are not accepted.']})
bsn(['San Francisco Peninsula','Sacramento','Fresno'].map(c=>'Samuel Merritt University|'+c),{
 eligibility:['75 or more semester units','3.0 GPA or higher is recommended, in your last 60 units and in the sciences','HESI A2 score of 75% or higher in each subject, or TEAS score of 65% or higher in each subject, is recommended'],
 classNote:'C or better in each class. The page gives subjects, not class numbers. Only approved pharmacology and pathophysiology classes count.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Chemistry with lab, 4 units','Microbiology with lab, 4 units','Pharmacology','Pathophysiology','English Composition, 3 units','English Literature or Critical Thinking, 3 units','Communication or Speech, 3 units','Sociology or Cultural Anthropology, 3 units','One more social science class, 3 units','Lifespan Developmental Psychology, 3 units','Nutrition, 3 units','Statistics, 3 units'],
 submit:['NursingCAS application and $60 fee','Short answers','Official transcripts, sent to NursingCAS'],
 after:['$350 deposit','Background check and drug screen','American Heart Association BLS card','Health forms']})
bsn('Simpson University|Redding',{
 eligibility:['No minimum GPA or entrance exam is listed','Age 18 before you enter the nursing school'],
 classNote:'C or better in each class. The page gives subjects, not class numbers.',
 classes:['Human Anatomy','Physiology','Introduction to Chemistry','English','Psychology','Bible'],
 submit:['Simpson application','NursingCAS application','Personal statement','Overall and prerequisite GPA','Two reference letters','Transcripts']})
bsn('University of San Francisco|Sacramento',{
 eligibility:['3.3 GPA or higher in college classes','30 or more semester units','At least seven Core Curriculum classes finished','No TEAS needed'],
 classNote:'B or better in each class, from the last seven years. They can be in progress. The page gives subjects, not class numbers.',
 classes:['Anatomy with lab','Physiology with lab','Microbiology with lab','General Psychology'],
 submit:['The Undergraduate Transfer application. The Common App is not accepted.','Transcripts from every college'],
 after:['Reply and deposit within two weeks','Official transcripts']})
bsn('William Jessup University|Rocklin',{
 eligibility:['3.0 GPA or higher in degree classes','3.0 GPA or higher in the sciences','TEAS score of 75% or higher, from the last 12 months. You get two attempts a year.'],
 classNote:'B or better in each class. One C may be considered outside the sciences. Sciences must be from the last 4 years. The guide gives subjects, not class numbers.',
 classes:['Human Anatomy with lab','Human Physiology with lab','Microbiology with lab','Chemistry with lab','Speech or Group Communication','Nutrition','Lifespan Developmental Psychology','Applied Statistics'],
 submit:['Jessup application','Jessup BSN application','College transcripts','TEAS transcripts for every attempt','Personal statement','Two recommendation letters','Proof you signed up for any science still left'],
 after:[...clinical,'CPR card','Health insurance','Car insurance']})
bsn('California State University, Chico|Chico',{
 eligibility:['3.0 GPA or higher in all college classes','A minimum prerequisite GPA. The fall 2026 criteria say 3.5 and the catalog says 3.0, so confirm it.','Casper test. TEAS is not used.'],
 classNote:'C or better in each class. Sciences and statistics must be from the last 7 years.',
 classes:['BIOL 103 – Human Anatomy, 4 units','BIOL 104 – Human Physiology, 4 units','BIOL 211 – Allied Health Microbiology, 4 units','One general or organic chemistry class with lab, 4 units','Statistics (GE Area 2), 3 units','GE Area 1A – English Composition, 3 units','GE Area 1B – Critical Thinking, 3 units','GE Area 1C – Oral Communication, 3 units'],
 also:['CHLD 252 – Child Development, 3 units','PSYC 101 – Principles of Psychology, 3 units','Basic Nutrition or Human Nutrition, 3 units','Human Cultural Diversity, Cultural Anthropology or Introduction to Sociology, 3 units'],
 alsoNote:'Finish these before or during your first semester.',
 submit:['University application','The supplemental nursing application']})
bsn('Azusa Pacific University|Azusa',{
 eligibility:['3.5 GPA or higher in high school or college','Math readiness, shown one of these ways: SAT math 540 or higher, ACT math 23 or higher, A− or better in precalculus, B or better in calculus, or a passing ALEKS score'],
 classNote:'B or better in each class. This is the first-year path.',
 classes:['One year of high school chemistry, or CHEM 101','One year of high school biology, or BIOL 101','Two years of high school algebra or geometry'],
 also:['Writing 1: The Art and Craft of Writing','Anatomy with lab, 4 units','Chemistry with lab, 4 units','College algebra credit or waiver'],
 alsoNote:'Finish these after you start, before the first nursing class. C or better in anatomy and chemistry.',
 submit:['Undergraduate application, marked for the nursing BSN','All transcripts','Name and email of a professional recommender','One-page statement of your goals in nursing','Resume or activity list for the last three years'],
 after:['$500 deposit by April 10','Physical exam from the last 12 months','TB test and vaccine records','Background check','American Heart Association BLS card']})
bsn('CNI College|Santa Ana',{
 eligibility:['TEAS version 7 score of 58% or higher, or HESI A2 score of 75% or higher, from the last three years','2.0 GPA or higher','Age 17 or older','High school diploma or GED','An interview and campus tour'],
 classNote:'The part of the catalog we could read does not name prerequisite classes. Ask an advisor to confirm.',
 classes:['No prerequisite classes listed'],
 submit:['Student questionnaire','$75 applicant fee','Proof of high school completion'],
 after:clinical})
bsn('Pepperdine University|Malibu',{
 eligibility:['No minimum GPA is listed','SAT and ACT are optional'],
 classNote:'This is the first-year path. The page does not list high school classes.',
 classes:['No class list on the application page'],
 submit:['Common Application and $65 fee','Common App essay','Pepperdine essay of 300 to 500 words','Two nursing questions, up to 200 words each','High school transcript through 11th grade','Recommendation letter from a core-subject teacher or counselor'],
 after:['Final high school transcript']})
bsn('Saint Mary\'s College of California|Moraga',{
 eligibility:['2.8 GPA or higher in the prerequisites','2.8 GPA or higher in the sciences','TEAS results. The page does not list a passing score.','An interview'],
 classNote:'B− or better in anatomy, physiology and microbiology, from the last 7 years. C or better in writing and C− or better in the rest.',
 classes:['BIOL 215 and 225 with labs, or BIOL 250 and 251 with labs – Anatomy and Physiology','BIOL 317 or BIOL 140, with lab – Microbiology','CHEM 105 or CHEM 110, with lab – Chemistry','MATH 104 or DATA 105 – Statistics','PSYCH 100 – Psychology','HS 331, KINES 361 or HS 121 – Nutrition','SOC 204 or another sociology class','WRIT 100 or WRIT 101 – Writing'],
 also:['Collegiate Seminar','Theological Understanding','Writing as Research','Arts or Humanities with practice, 4 units','Global Issues and Perspectives, 4 units','Language, level 2','One January Term class'],
 alsoNote:'These are the college’s core classes. Finish them before nursing starts.',
 submit:['NursingCAS application','Unofficial transcripts','Two recommendation letters','Resume','TEAS results'],
 after:['Health and safety records','Background check']})
bsn('Samuel Merritt University|Oakland',{
 eligibility:['60 or more transferable semester units','At least one term of 9 or more units in the last two years','3.0 GPA or higher is recommended, in all prerequisites and in the four sciences','HESI A2 score of 75% or higher in each subject, or TEAS score of 65% or higher in each subject, is recommended'],
 classNote:'C or better in each class. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Chemistry with lab, 4 units','Microbiology with lab, 4 units','English Composition (English 1A), 3 units','English Literature or Critical Thinking (English 1B or 1C), 3 units','Communication or Speech, 3 units','Sociology or Cultural Anthropology, 3 units','General Psychology, 3 units','Lifespan Developmental Psychology, 3 units','Nutrition, 3 units','Statistics, 3 units','Fine Arts Theory, 3 units','Philosophy, Ethics or Bioethics, 3 units','U.S. History, 3 units','Diversity class, 3 units','Humanities class, 3 units'],
 submit:['NursingCAS application and $60 fee','Short answers','Official transcripts, sent to NursingCAS','HESI A2 or TEAS scores'],
 after:['$350 deposit','Background check and drug screen','American Heart Association BLS card','Health forms']})
bsn(['Stanbridge University|Irvine','Stanbridge University|Los Angeles','Stanbridge University|Riverside'],{
 eligibility:['One of these tests: Next Generation ACCUPLACER, with 250 or higher in reading and 237 or higher in sentence skills, arithmetic and algebra, or TEAS version 6 with 70% or higher','ATI Critical Thinking score of 68% or higher','High school diploma or equivalent, or a college degree','An interview'],
 classNote:'B or better in transferred sciences, from the last five years. The policy page does not name the classes.',
 classes:['No class names or numbers listed'],
 submit:['The online application','Official transcripts from every high school and college','Background check','Transfer of Credit Request form, if you have college credit']})
bsn(['Fremont','Concord','Bakersfield','Sacramento','San Jose','Fresno'].map(c=>'Unitek College|'+c),{
 eligibility:['Age 17 or older','High school diploma or GED','Social Security number or federal tax ID','An entrance exam and interview. The page does not list a passing score.'],
 classNote:'You take general education at the school. Earlier college classes may transfer.',
 classes:['No prerequisite classes listed'],
 submit:['The application','Proof of high school completion','Valid ID. Military IDs are not accepted.'],
 after:['Enrollment agreement']})
bsn('University of California, Irvine|Irvine',{
 eligibility:['These rules are for transfer students','3.0 GPA or higher in transferable classes','No TEAS or HESI needed'],
 classNote:'B or better in each class.',
 classes:['CHEM 1A, 1B and 1C – one year of General Chemistry','BIO SCI 93 – Biology','BIO SCI 97 – Genetics','PHRMSCI 120 and 120L – Human Physiology with lab','BIO SCI M115 – Microbiology with lab','BIO SCI D170 – Human Anatomy with lab','PHILOS 4 or PHILOS 5 – Philosophy','COGS 7A or PSY 9 – Psychology','PUBHLTH 1 – Public Health','SOCIOL 1 – Sociology','STATS 7 or STATS 8 – Statistics'],
 also:['NUR SCI 116 – Lifespan Developmental Psychology','NUR SCI 50'],
 alsoNote:'Recommended, not required.',
 submit:['University of California application']})
bsn('University of California, Los Angeles|Los Angeles',{
 eligibility:['These rules are for transfer students','3.5 GPA or higher in all transferable classes','60 to 70 semester units, or 90 to 105 quarter units','Full IGETC or Cal-GETC certification, for California community college students','The American History and Institutions requirement'],
 classNote:'C or better in each class. The page gives subjects, not class numbers.',
 classes:['General Biology for majors, one year','General Chemistry for majors, one year','Organic Chemistry for majors, one semester','Human Anatomy with lab','Human Physiology with lab'],
 submit:['University of California application','Nursing supplemental application','Statement of purpose, as a PDF','Resume, as a PDF','Two recommendation forms']})
bsn('University of San Francisco|San Francisco',{
 eligibility:['No minimum GPA is listed. The fall 2026 class averaged 4.12.','Test scores are not required','High school chemistry finished before you apply'],
 classNote:'These are high school classes, for first-year students. You cannot switch into nursing later.',
 classes:['English, 4 years','Math, 3 years','Social science, 3 years','Lab science, 2 years: chemistry, plus biology or physics','Foreign language, 2 years'],
 submit:['Common App. There is no separate nursing application.','Transcripts'],
 after:['Reply and deposit by May 1, or March 1 for early decision']})
bsn('Vanguard University|Costa Mesa',{
 eligibility:['A proctored writing session','Ask the nursing department for the minimum GPA. The catalog page does not list it.'],
 classNote:'These are the classes students take before the nursing classes. The page does not list a minimum grade.',
 classes:['BIOL-204C and 204CL – Human Anatomy with lab, 4 units','BIOL-304 and 304L – Human Physiology with lab, 4 units','BIOL-209 and 209L – Principles of Microbiology with lab, 4 units','BIOL-100C and 100CL – Fundamentals of Biology with lab, 4 units','CHEM-210C and 210CL – Integrated Chemistry with lab, 5 units','PSYC-103C – Introduction to Psychology, 3 units','MATH-270C – Health Professions Statistical Methods, 3 units'],
 submit:['Vanguard application','Nursing application']})
bsn(['North Hollywood','Los Angeles','Anaheim (Orange County)','Ontario (Inland Empire)'].map(c=>'West Coast University|'+c),{
 eligibility:['One of these from the last three years: HESI 76 or higher, TEAS 52 or higher, SAT 835 or higher, or ACT 16 or higher','High school completion or equivalent','An interview'],
 classNote:'You take these at the school as part of the degree. Transfers need a C or better, with sciences from the last five years.',
 classes:['ANAT 260 – Human Anatomy, 4 units','PHYS 261 – Human Physiology, 4 units','CHEM 280 – Chemistry, 4 units','MICR 290 – General Microbiology, 4 units','ENGL 140 and ENGL 240 – Written Communication I and II, 6 units','SPCH 142 – Oral Communication, 3 units','PHIL 341 – Critical Reasoning, 3 units','MATH 108 – College Mathematics I, 3 units','MATH 211 – Statistics, 3 units','PSYC 160 – Psychology, 3 units','PSYC 290 – Life Span Psychology, 3 units'],
 submit:['The online application','Proof of high school graduation','Official transcripts, for transfer credit'],
 after:[...clinical,'American Heart Association BLS card','Health insurance']})
bsn('Westcliff University|Corona',{
 eligibility:['2.75 GPA or higher','TEAS composite score of 58 or higher','High school diploma or GED'],
 classNote:'You do not need college classes to apply. You take general education at the school.',
 classes:['No prerequisite classes needed'],
 submit:['The application','TEAS score'],
 after:['Background check','CPR card','Vaccine records','Health insurance']})
bsn('Westmont College|Santa Barbara',{
 eligibility:['A bachelor’s degree in another field','TEAS score at or above the national average for the test'],
 classNote:'Anatomy, physiology and microbiology must be from the last 7 years. The page gives subjects, not class numbers, and no minimum grade.',
 classes:['Anatomy with lab','Physiology with lab','Microbiology with lab','Any chemistry with lab','English Composition','Public Speaking','General Psychology','Introduction to Statistics','Thinking Historically','Working Artistically or Reading Imaginative Literature'],
 submit:['NursingCAS application','Official transcripts','Official TEAS score','Two recommendations from an employer, teacher or mentor','Personal statement'],
 after:clinical})
// Master's entry programs
const msn=(name,lists)=>need([].concat(name).map(n=>'CA|MSN|'+n),lists)
const degree='A bachelor’s degree in another field'
msn('Azusa Pacific University|Azusa',{
 eligibility:[degree,'3.0 GPA or higher on that degree. A lower GPA may get provisional admission.'],
 classNote:'The page gives subjects, not class numbers, and no minimum grade for each class.',
 classes:['Human Anatomy with lab, 4 units, and Human Physiology with lab, 4 units, or an 8-unit combined series from one college','Organic Chemistry with lab, 3 units','Biochemistry, 1 unit','Microbiology with lab, 4 units','Public Speaking, 3 units','Written Communication, 3 units','General Psychology, 3 units','Human Growth and Development, 3 units','Statistics, 3 units','Research Methods, 3 units'],
 submit:['Graduate application and $45 fee','Official transcripts from every college','Two recommendations','Resume','Personal statement of 2 to 3 pages'],
 after:['$500 deposit within a week','CPR card','Malpractice insurance','TB test and vaccine records','Background check']})
msn('California Baptist University|Riverside',{
 eligibility:[degree,'3.0 GPA or higher overall, or in your last 60 semester units','2.8 GPA or higher in the four sciences','TEAS score of 64% or higher'],
 classNote:'C or better in each class. The class list we found is from 2021, so check it against the current self-evaluation form.',
 classes:['BIO 153 – Anatomy and Physiology I with lab, 4 units','BIO 163 – Anatomy and Physiology II with lab, 4 units','BIO 205 – Human Microbiology with lab, 4 units','CHE 112 – Organic and Biochemistry for Health Sciences with lab, 4 units','PSY 346 – Abnormal Psychology','PSY 120 or PSY 320 – Lifespan Development','SOC 213 – Introduction to Sociology, or ANT 225 – Cultural Anthropology','MAT 144 – Introduction to Statistics, or MAT 115 – Intermediate Algebra','ENG 123 – Intermediate Composition','COM 113 – Oral Communications, or COM 308 – Interpersonal Communications'],
 submit:['NursingCAS application, with EL MSN as the program','Official transcripts','Prerequisite self-evaluation','Resume','Personal statement of at least 1,000 words']})
msn('Charles R. Drew University of Medicine and Science, Mervyn M. Dymally College of Nursing|Los Angeles',{
 eligibility:[degree,'3.0 GPA or higher overall and in the sciences','TEAS score of 75% or higher overall and in every section, from the last year'],
 classNote:'B or better in each class, from the last 7 years for spring or 5 years for fall. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology, 4 units','English, 3 units','Nutrition, 3 units','Sociology, 3 units','Statistics, 3 units','Psychology, 3 units','Speech or Communication, 3 units'],
 submit:['NursingCAS application','Official transcripts from every college','Three recommendation letters','Personal statement of one to two pages','Resume','TEAS results'],
 after:['Background check within a month','Fingerprints, at some clinical sites']})
msn('Loma Linda University|Loma Linda',{
 eligibility:[degree,'3.3 GPA or higher overall and in the prerequisites','TEAS and critical thinking tests. The passing scores are not listed.','An interview, by invitation'],
 classNote:'C or better in each class. The fact sheet gives subjects, not class numbers.',
 classes:['Anatomy and Physiology I with lab','Anatomy and Physiology II with lab','General, Organic or Biochemistry with lab','Medical Microbiology with lab','Public Speaking','English, the full sequence','General or Developmental Psychology','One more psychology or anthropology class','Introduction to Sociology or Cultural Anthropology','Nutrition','Undergraduate Statistics and Research'],
 submit:['NursingCAS application','Loma Linda secondary application','Official transcripts, sent to NursingCAS','Three recommendations, two from instructors']})
msn('Pepperdine University|Malibu',{
 eligibility:['A bachelor’s degree','A minimum GPA on that degree. The page says both 3.0 and 3.3, so confirm it.','3.0 GPA or higher in the prerequisites'],
 classNote:'C or better in each class. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology with lab, 4 units','Chemistry with lab, 4 units','Introduction to Psychology, 3 units','Introduction to Sociology, 3 units','English Composition, 3 units','Speech and Rhetoric, 4 units','Introductory Statistics for Healthcare Professionals, 3 units'],
 submit:['NursingCAS application','Pepperdine application and $75 fee','Official transcripts from every college','American Heart Association BLS card','Program essay','University mission essay','Two recommendation letters, one from a teacher and one from a supervisor']})
msn(['Samuel Merritt University|Oakland','Samuel Merritt University|Sacramento'],{
 eligibility:['A bachelor’s degree','3.0 GPA or higher is recommended, in your last 60 semester units and in the four sciences','HESI A2 score of 75% or higher in each subject, or TEAS score of 65% or higher in each subject, is recommended'],
 classNote:'C or better in each class. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Chemistry with lab, 4 units','Microbiology with lab, 4 units','English Composition, 3 units','English Literature or Critical Thinking, 3 units','Communication or Speech, 3 units','Sociology or Cultural Anthropology, 3 units','One more social science class, 3 units','Lifespan Developmental Psychology, 3 units','Nutrition, 3 units','Statistics, 3 units'],
 submit:['NursingCAS application and $80 fee','Short answers','Official transcripts, sent to NursingCAS'],
 after:['$350 deposit','Background check and drug screen','American Heart Association BLS card','Health forms']})
msn('San Francisco State University|San Francisco',{
 eligibility:['A bachelor’s degree','California residency','3.0 GPA or higher in your last 60 semester units','Health-related work or volunteer experience','No admission test is listed'],
 classNote:'C or better in each class, from the last seven years.',
 classes:['BIOL 220 – Human Anatomy with lab, 4 units','BIOL 212 and 213 – Human Physiology with lab, 4 units','CHEM 101 and 102 – Survey of Chemistry with lab, 4 units','BIOL 210 and 211 – General Microbiology with lab, 4 units','MATH 124 – Statistics, 3 units'],
 submit:['Cal State Apply application','NursingCAS application','Personal statement','Official transcripts from every college','Three reference letters, one about your health-related work']})
msn('University of California, Davis - Betty Irene Moore School of Nursing|Sacramento',{
 eligibility:['A bachelor’s degree by June','3.0 GPA or higher on that degree','3.0 GPA or higher in the sciences','No GRE needed'],
 classNote:'C or better in each class, finished before you apply. The page gives subjects and the smallest number of semester units.',
 classes:['Human Anatomy with lab, 3 units','Human Physiology with lab, 3 units, or Anatomy and Physiology I and II with labs','Microbiology or Bacteriology with lab, 2 units','Chemistry with lab, 3 units','Statistics or Epidemiology, 3 units','Psychology, 2 units','Sociology or Cultural Anthropology, 2 units','Human Development Across the Lifespan, 2 units','Communication, both verbal and written, 6 units'],
 submit:['NursingCAS application','Statement of purpose','Three recommendation letters','Transcripts','More essays and a UC Davis application, if you are invited'],
 after:['Background check']})
msn('University of California, Irvine|Irvine',{
 eligibility:['A bachelor’s degree','3.0 GPA or higher on that degree','No nursing entrance test is listed'],
 classNote:'C or better in each class. AP scores do not count. Anatomy, physiology and microbiology must be from the last 5 years. The page gives subjects, not class numbers.',
 classes:['Statistics, 3 units','Introductory or Developmental Psychology, 3 units','Introductory Sociology or Cultural Anthropology, 3 units','Human Anatomy with lab, 3 units','Human Physiology with lab, 3 units','Microbiology with lab, 3 units','General Chemistry, or a combined general, organic and biochemistry class, 3 units'],
 submit:['UC Irvine graduate application','Statement of purpose','Resume','Prerequisite Checklist','Transcripts from every college','Do not send recommendation letters. They are not read.']})
msn('University of California, Los Angeles|Los Angeles',{
 eligibility:['A bachelor’s degree','3.0 GPA or higher on that degree'],
 classNote:'C or better in each class. Physiology, nutrition and lifespan psychology must be from the last five years. These are UCLA’s numbers, 4 quarter units each unless noted.',
 classes:['Physiological Science 13 or Nursing 13 – Human Anatomy','Physiological Science 3 or Nursing 3 – Human Physiology','Microbiology 6 or 101 – Microbiology','Chemistry that covers inorganic, organic and biochemistry','COMHLT 130 or NURS 152B – Nutrition','Psychology 10 – Introduction to Psychology','Psychology 130 – Lifespan Psychology','Biostatistics 100A – Statistics','Epidemiology 100A or Nursing 50 – Epidemiology','Two college writing classes','One oral or group communication class'],
 submit:['UCLA graduate application','Three recommendation letters','Proof you finished the prerequisites']})
msn('University of San Diego-Hahn School of Nursing & Beyster Institute for Nursing Research|San Diego',{
 eligibility:[degree,'3.0 GPA or higher in college classes'],
 classNote:'The page says there are minimum grades but does not give them. It gives subjects, not class numbers.',
 classes:['Anatomy with lab','Physiology with lab','Microbiology with lab','Psychology','Statistics'],
 submit:['NursingCAS application','Two recommendation letters','Personal statement','Resume']})
msn('University of San Francisco|San Francisco',{
 eligibility:['A bachelor’s degree in any field','A GPA above 2.75 on that degree. 3.0 or higher is preferred.','No TEAS or GRE needed'],
 classNote:'C or better in each class, finished by the deadline. The three sciences must be from the last five years. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology with lab, 4 units','More natural, behavioral or social science, to reach 16 units','One psychology class','Communication, 6 units, with one college composition class','One statistics class'],
 submit:['NursingCAS application','Official transcripts from every college','Personal statement of up to 500 words','Two supplemental answers of up to 350 words each','Resume of 1 to 2 pages','Two signed recommendation letters on letterhead']})
msn('University of the Pacific|Sacramento',{
 eligibility:['A bachelor’s degree','3.0 GPA or higher overall','3.2 GPA or higher in your last 60 units','3.2 GPA or higher in the prerequisites','An interview with a one-hour writing test'],
 classNote:'Finish them at least six weeks before classes start. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology or Bacteriology with lab, 4 units','Statistics or Epidemiology, 3 units','Nutrition, 3 units','Sociology or another social science, 3 units','English or Written Composition, 3 units','Public Speaking or Group Communication, 3 units','Psychology, 3 units. Lifespan is preferred.'],
 submit:['NursingCAS application','Transcripts, sent to NursingCAS','Three recommendation letters','Statement of purpose','Personal history statement','Career goals','Resume'],
 after:['A valid driver’s license']})
msn('Westcliff University|Corona',{
 eligibility:['A bachelor’s degree in any field, with a 2.75 GPA or higher','TEAS. The page does not list a passing score.'],
 classNote:'B− or better in each class.',
 classes:['SCI 211 – Chemistry with Lab','SCI 221 – Anatomy and Physiology I with Lab','SCI 223 – Anatomy and Physiology II with Lab','SCI 231 – Applied Microbiology with Lab','COM 206 – Speech, Debate, and Ethics','COM 207 – Critical Thinking and Research','SBS 210 – Psychology, Motivation and Decision Making','SBS 230 – Developmental Sociological Perspective','MTH 130 – Intro to Life Science Statistics'],
 submit:['The application and $75 fee'],
 after:['Background check','CPR card','Vaccine records','Health insurance']})
msn('Western University of Health Sciences|Pomona',{
 eligibility:['A bachelor’s degree','3.0 GPA or higher overall and in your last 60 semester units'],
 classNote:'C or better in each class. C− does not count, and neither do AP or pass/no pass. The page gives subjects, not class numbers.',
 classes:['Human Anatomy with lab, 4 units','Human Physiology with lab, 4 units','Microbiology with lab, 4 units','Statistics, 3 units','Psychology, 3 units','Nutrition, 3 units','Social Science, 3 units','Two communication classes, 6 units'],
 submit:['The online application and $60 fee','Essay answers','Resume','Two reference forms from teachers or supervisors','Official transcripts from every college','Prerequisite Worksheet','Repeated Courses Worksheet, if you repeated a class']})
msn('Westmont College|Santa Barbara',{
 eligibility:['A bachelor’s degree','TEAS score at or above the national average for the test'],
 classNote:'Anatomy, physiology and microbiology must be from the last 7 years. The page gives subjects, not class numbers, and no minimum grade.',
 classes:['Anatomy with lab','Physiology with lab','Microbiology with lab','Any chemistry with lab','English Composition','Public Speaking','One behavioral science class, such as psychology','One social science class, such as sociology','Introduction to Statistics'],
 submit:['NursingCAS application','Official transcripts','Official TEAS score','Two recommendations from an employer, teacher or mentor','Personal statement'],
 after:clinical})
// Nevada
const nv=(name,lists)=>need([].concat(name).map(n=>'NV|'+n),lists)
const noneListed={classNote:'We found no prerequisite classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed']}
nv('ADN|Truckee Meadows Community College|Reno',{
 eligibility:['2.75 GPA or higher in the nursing degree classes','HESI score of 75% or higher in each of the six sections. Take all six through TMCC.','NURS 130, or an approved alternative'],
 classNote:'Finish these before you apply. The catalog does not list a minimum grade.',
 classes:['BIOL 223 – Human Anatomy and Physiology I, 4 units','BIOL 224 – Human Anatomy and Physiology II, 4 units','BIOL 251 – General Microbiology, 4 units','MATH 124 – College Algebra or higher, 3 units'],
 also:['BIOL 189 or BIOL 190, with lab – biology, 4 units','ENG 101 – Composition I, 3 units','ENG 102 – Composition II, 3 units','PSY 101 – General Psychology, 3 units','One humanities class, 3 units','One fine arts class, 3 units'],
 alsoNote:'These are part of the degree.',
 after:['Background check for clinical sites']})
nv('LVN|College of Southern Nevada|Las Vegas',{
 eligibility:['2.5 GPA or higher in the prerequisite classes','TEAS score of 60% or higher, from the last six years','Finished an accredited CNA program','Health Programs Orientation, advisor meeting and Limited Entry Workshop, all in the last two years'],
 classNote:'C or better in each class. The sheet gives class numbers without full names.',
 classes:['ENG 100, 101, 102, 110, 113 or 114 – English, 3 to 5 credits','MATH 120, 120E or higher – Math, 3 credits. MATH 122 and 123 do not count.','HHP 123 – Science, 4 credits. BIOL 223 also counts.','HHP 124 – Science, 1 credit. BIOL 224 also counts.'],
 submit:['High school or college transcript showing you graduated','Proof you finished a CNA program','$20 application fee'],
 after:['Active Nevada CNA certification by the end of the first semester']})
nv('ADN|College of Southern Nevada|Las Vegas',{
 eligibility:['2.5 GPA or higher in the prerequisite classes','TEAS scores of 75% or higher in reading, 75% or higher in math, 75% or higher in science and 70% or higher in English, from the last five years','Health Programs Orientation, advisor meeting and Limited Entry Workshop, all in the last two years'],
 classNote:'C or better in each class. Biology must be from the last 7 years. Online biology labs count only from Nevada public colleges.',
 classes:['BIOL 189 – Fundamentals of Life Science, 4 credits','BIOL 223 – Anatomy and Physiology I, 4 credits','BIOL 224 – Anatomy and Physiology II, 4 credits','ENG 100, 101, 110 or 113 – Composition, 3 credits','MATH 120, 120E or higher – Math, 3 credits. MATH 122 and 123 do not count.','PSY 101 – General Psychology, 3 credits'],
 also:['BIOL 251, 4 credits','COM 101 or COM 215, 3 credits','SOC 101, 3 credits','U.S. and Nevada Constitution, 4 credits'],
 alsoNote:'Finish BIOL 251 before the third semester. Communication and sociology are due before the fourth.',
 submit:['Proof of every prerequisite','High school or college transcript showing you graduated','TEAS results','$20 application fee']})
nv('Bridge|College of Southern Nevada|Las Vegas',{
 eligibility:['Graduate of an approved practical nursing program','Current Nevada LPN license','2.5 GPA or higher in the prerequisite classes'],
 classNote:'C or better in each class.',
 classes:['BIOL 189 – Fundamentals of Life Science, 4 credits','BIOL 223 – Anatomy and Physiology I, 4 credits','BIOL 224 – Anatomy and Physiology II, 4 credits','ENG 100, 101 or 113 – Composition, 3 credits','MATH 120 or higher – Math, 3 credits. MATH 122 and 123 do not count.','PSY 101 – General Psychology, 3 credits'],
 submit:['Application packet, sent to LP-RNBridgeAPP@CSN.edu','Nevada LPN license, sent to transfer.credit@csn.edu','Transcripts from other colleges','Proof of every prerequisite'],
 after:['CPR card','Health insurance','Vaccine records and TB test','Physical exam']})
nv('ADN|Great Basin College|Elko',{
 eligibility:['TEAS composite score of 58.7% or higher','32 points or higher out of 44','Current Nevada CNA license'],
 classNote:'An A or B earns 4 points and a C earns 2. The sheet gives class numbers without names.',
 classes:['BIOL 223 – anatomy and physiology I','BIOL 224 – anatomy and physiology II','BIOL 251 – microbiology','MATH 120 or MATH 126 – math','PSY 101 – general psychology'],
 submit:['Official grades from other colleges, sent to the GBC Registrar']})
nv('Bridge|Great Basin College|Elko',{
 eligibility:['Nevada LPN license, or both national and Nevada paramedic certification','One year of work as an LPN or paramedic','No entrance exam is listed'],
 classNote:'An A or B earns 4 points and a C earns 2.',
 classes:['BIOL 251 – microbiology. You need BIOL 100 or BIOL 190 first.','PSY 101 or PSY 208 – psychology'],
 submit:['Official grades from other colleges, sent to the GBC Registrar']})
nv('ADN|Western Nevada College|Carson City',{
 eligibility:['TEAS results. There is no passing score, but higher scores earn points.','Current CNA certificate, or NURS 129 or NURS 130 in the last five years'],
 classNote:'C or better in each class. C− does not count. Science must be from the last five years. 21 credits.',
 classes:['BIOL 223 and BIOL 224 – Anatomy and Physiology I and II','Chemistry or cell biology','MATH 120, MATH 124 or higher – Math, 3 credits. STAT 152 also counts.','ENG 101 – English, 3 credits','PSY 101 – General Psychology, 3 credits'],
 also:['BIOL 251 – microbiology, 4 credits','One more English class, 3 credits','U.S. and Nevada Constitutions, 3 credits: PSC 101, HIST 111 or CH 203'],
 alsoNote:'C or better by the end of the fourth semester.',
 submit:['WNC application and the nursing application','TEAS results','Transcripts from every college'],
 after:['One-day orientation','Physical exam and vaccine records','American Heart Association BLS card','Health insurance','Background check and drug screen']})
nv('BSN|Nevada State University|Henderson',{
 eligibility:['2.5 GPA or higher overall','3.25 GPA or higher in the nursing program classes','TEAS score of 60% or higher overall and in reading, math, science and English, from the last two years'],
 classNote:'C or better in each class. Biology must be from the last 7 years. The admission page names only the biology classes.',
 classes:['BIOL 223 – Anatomy and Physiology I. Finish it before you apply.','BIOL 224 – Anatomy and Physiology II. It can be in progress.','BIOL 251 – Microbiology. It can be in progress.'],
 submit:['The application','Current Degree Audit Report','TEAS scores'],
 after:['Vaccine records and TB test','10-panel drug screen','CPR card','Background check','Physical exam','Health insurance']})
nv('BSN|University of Nevada-Las Vegas|Las Vegas',{
 eligibility:['3.0 GPA or higher overall','You must be a degree student at UNLV. Transfer students apply to UNLV one semester earlier.','Ask advising about the entrance exam. The current pages do not list one.'],
 classNote:'Your last grade counts if you repeat a class. This list is from the 2026–27 transfer agreement and uses College of Southern Nevada numbers.',
 classes:['BIOL 223 (KIN 223 at UNLV) – anatomy and physiology I, 4 credits, B or better','BIOL 224 (KIN 224 at UNLV) – anatomy and physiology II, 4 credits, B or better','BIOL 251 – microbiology, 4 credits, B or better','NURS 299, taken at UNLV, 3 credits, B or better','CHEM 108 – chemistry, 4 credits, C or better','STAT 152 – statistics, 3 credits, C or better','MATH 124 or 124E – math, 3 credits','BIOL 189 – life science, 4 credits','ENG 101 and ENG 102 – composition, 6 credits','COM 101 – communication, 3 credits','PSY 101 – psychology, 3 credits','SOC 101 – sociology, 3 credits'],
 submit:['UNLV application','The BSN application'],
 after:['Orientation','Background check and drug screen','Vaccine records','CPR card']})
nv('MSN|University of Nevada-Las Vegas|Las Vegas',{
 eligibility:['Finish every prerequisite before you start'],
 classNote:'We could not read the class list. It is on UNLV’s catalog page for the MSN. Questions: nursing.demsn@unlv.edu.',
 classes:['No class names or numbers found'],
 submit:['UNLV Graduate College application']})
nv('BSN|University of Nevada-Reno|Reno',{
 eligibility:['2.8 GPA or higher in the required classes','TEAS score of 65% or higher, from the year before you apply. You get two attempts and the latest one counts.'],
 classNote:'C or better in each class. The page gives class numbers without full names.',
 classes:['BIOL 223A and L – anatomy and physiology I','BIOL 224A and L – anatomy and physiology II','BIOL 251A and L – microbiology','CHEM 121A and L – chemistry','MATH 126 or higher – math','NUTR 223 – nutrition','HDFS 201 – human development','NURS 407','One communication class'],
 also:['ENGL 102','CH 201 or CH 202','CH 203 or U.S. Constitution','PSC 100 or Nevada Constitution','PSY 101, ANTH 101, SOC 101 or WMST 101','One fine arts class (CO7)','One global context class (CO11)','One capstone class (CO13)','Statistics'],
 alsoNote:'C− or better in each.',
 submit:['UNR application','NursingCAS application','Official transcripts, sent to both UNR and NursingCAS','TEAS transcript, sent by ATI to “U of NV Reno”','Professional attributes reflection and worksheets']})
nv('BSN|Roseman University of Health Sciences|Henderson',{
 eligibility:['2.75 GPA or higher','TEAS score of 58.7% or higher, from the last 12 months. You get up to three attempts a year.','An interview, with a short writing sample'],
 classNote:'C or better in each class. 49 credits. The school gives subjects, not class numbers.',
 classes:['Science, 16 credits, with 12 in anatomy, physiology and microbiology with labs','Statistics, 3 credits','English composition, 6 credits','Social science, 6 credits','Humanities, 6 credits','U.S. or Nevada Constitution, 3 credits','Electives, 9 credits'],
 submit:['NursingCAS application and fee','Transcripts','TEAS results, sent by ATI','Social Security number, for the background check'],
 after:['$250 deposit within 14 days','Background check']})
nv('BSN|Grand Canyon University|Henderson',{
 eligibility:['A bachelor’s degree in another field, or at least 60 college credits, depending on the site','3.0 GPA or higher in your last 60 credits','3.25 GPA or higher in the prerequisites','HESI A2: 80% or higher in reading, vocabulary and grammar, 80% or higher in math, and 75% or higher in anatomy and physiology. You get up to four attempts.'],
 classNote:'C or better in each class, from the last 7 years. 24 credits.',
 classes:['BIO-202 and 202L – Human Anatomy and Physiology II with lab, 4 credits','BIO-205 and 205L – Microbiology with lab, 4 credits','BIO-319 – Applied Nutrition, 4 credits','BIO-322 – Applied Pathophysiology, 4 credits','CHM-101 and 101L – General, Organic and Biochemistry with lab, 4 credits','PSY-357 – Lifespan Development, 4 credits'],
 submit:['The online application','Official transcripts from every college','HESI A2 scores','GCU background check','Fingerprint clearance card, if your state needs one'],
 after:['Drug screen before your first clinical']})
nv('BSN|Arizona College of Nursing|Las Vegas',{
 eligibility:['2.75 GPA or higher from high school or college. This is waived if your HESI A2 score is 75% or higher.','HESI A2 weighted score of 60% or higher','High school diploma or GED'],
 classNote:'You take general education at the school. Earlier college classes may transfer.',classes:['No prerequisite classes listed'],
 submit:['The online application','High school or college transcripts']})
nv(['ADN|Carrington College|Las Vegas','ADN|Carrington College|Reno'],{
 eligibility:['TEAS combined score of 58% or higher','One associate degree nursing information session'],...noneListed,
 after:['Vaccine records']})
nv('BSN|Chamberlain University|Las Vegas',{
 eligibility:['HESI A2, TEAS, ACT or SAT results from the last five years. The page does not list a passing score.','High school diploma or GED'],
 classNote:'The school says you do not need any classes first.',classes:['No prerequisite classes needed'],
 submit:['The application','Transcripts from every school','Test results'],
 after:['Drug screen, background check and fingerprints']})
nv('ADN|Galen College of Nursing|Las Vegas',{
 eligibility:['One of these from the last five years: ACT 19 or higher, SAT 1030 or higher, PAX 95 or higher, or TEAS 55 or higher. A bachelor’s degree may also count.','High school diploma or GED'],...noneListed})
nv('BSN|Galen College of Nursing|Las Vegas',{
 eligibility:['One of these from the last five years: ACT 20 or higher, SAT 1100 or higher, PAX 101 or higher, or TEAS 58.7 or higher. A bachelor’s degree may also count.','High school diploma or GED'],...noneListed})
nv('Bridge|Galen College of Nursing|Las Vegas',{
 eligibility:['A practical nursing license','ACT, SAT, HESI A2 or TEAS. No Las Vegas score is listed.'],...noneListed})
nv('ADN|Nevada Career Institute|Las Vegas',{
 eligibility:['Wonderlic Scholastic Level Exam. The passing score is not published.','High school diploma or equivalent'],...noneListed,
 submit:['Proof of high school completion','$100 application fee']})
nv('LVN|Unitek College|Reno',{
 eligibility:['Age 17 or older','High school diploma or GED','An entrance exam. The page does not list a passing score.'],
 classNote:'75% or higher. You may retake it once.',classes:['The school’s own practical nursing prerequisite course'],
 submit:['The application','Proof of high school completion','Valid ID','Social Security number or federal tax ID']})
nv('BSN|Unitek College|Reno',{
 eligibility:['Age 17 or older','High school diploma or GED','An entrance exam and interview. The page does not list a passing score.'],...noneListed,
 submit:['The application','Proof of high school completion','Valid ID','Social Security number or federal tax ID']})
// Arizona
const az=(name,lists)=>need([].concat(name).map(n=>'AZ|'+n),lists)
az(['GateWay Community College|Phoenix','Chandler-Gilbert Community College|Mesa','Estrella Mountain Community College|Avondale','Glendale Community College|Glendale','Mesa Community College|Mesa','Paradise Valley Community College|Phoenix','Phoenix College|Phoenix','Scottsdale Community College|Scottsdale'].map(s=>'ADN|'+s),{
 eligibility:['HESI A2 scores of 80% or higher in English and 75% or higher in math, taken on the same day in the last 24 months. You get up to three attempts a year, 60 days apart.','High school graduation or GED','Level One fingerprint clearance card from Arizona DPS. Allow up to 8 weeks.'],
 classNote:'C or better in each class. The nursing packet gives class numbers without all the names.',
 classes:['MAT 140, 141 or 142 – College Math, 3 credits','BIO 156 or BIO 181 – biology, or one year of high school biology with lab','BIO 201 – Human Anatomy and Physiology I, 4 credits','CHM 130 and 130LL – chemistry with lab, or one year of high school chemistry with lab','ENG 101 or ENG 107 – First Year Composition, 3 credits'],
 also:['BIO 202 – Human Anatomy and Physiology II, 4 credits','PSY 101 – Introduction to Psychology, 3 credits','BIO 205 – Microbiology, 4 credits','One humanities class, 2 credits','CRE 101 – Critical Reading, up to 3 credits','ENG 102 or ENG 108 – First Year Composition, 3 credits'],
 alsoNote:'Finish these during the program. BIO 202 is best before you start.',
 submit:['Official HESI A2 scores','Fingerprint clearance card','Official transcripts, at your first-choice college','Proof of identity and residency, for new students'],
 after:['Accept your seat within 7 business days','Vaccine and health records','Background check and drug screen']})
az(['GateWay Community College|Phoenix','Glendale Community College|Glendale','Mesa Community College|Mesa'].map(s=>'LVN|'+s),{
 eligibility:['Current CNA or LNA, or direct patient care work in the last five years: one year full time or two years part time','HESI A2 score of 75% or higher in English, or the reading class or placement below','HESI A2 score of 75% or higher in math, or a math class below','Level One fingerprint clearance card from Arizona DPS'],
 classNote:'You can use HESI A2 scores in place of the reading and math classes.',
 classes:['NCE 150 – Basic Certified Nursing Assistant, or NUR 158 – Nurse Assisting, unless you have the license or work experience','RDG 100 or higher – reading, or CRE 101 placement','MAT 082 or MAT 090 – math'],
 after:['Background check','Health and safety records']})
az('LVN|Pima Community College|Tucson',{
 eligibility:['NLN Nursing Entrance Exam (NEX) with Proctor360, for fall 2027. The page does not list a passing score. Scores last one year and you can test twice a year.'],
 classNote:'C or better in each class, or Accuplacer placement instead. The page gives class numbers without names.',
 classes:['REA 091 – reading, or placement into REA 112','WRT 090 or WRT 096 – writing, or placement into WRT 101','MAT 092 or MAT 097 – math, or placement into MAT 142 or MAT 151'],
 submit:['Practical Nurse Application (PDF)','Unofficial transcript with posted grades','Accuplacer score reports, if you used placement','NEX scores']})
az('ADN|Pima Community College|Tucson',{
 eligibility:['NLN Nursing Entrance Exam (NEX) with Proctor360. The page does not list a passing score. Scores last one year and you can test twice a year.','No minimum number of points. Higher scores rank first.'],
 classNote:'Grades must be posted on a Pima transcript before you apply. We could not read the class list on the program requirements page, so ask an advisor for it.',
 classes:['WRT 101. You can take it in the first part of the program.'],
 submit:['The application, in the MyPima portal'],
 after:['Orientation the semester before','Arizona DPS fingerprint clearance card','Urine drug screen','Vaccine records and TB test','Health insurance','American Heart Association BLS card']})
az('MSN|Alliant International University|Mesa',{
 eligibility:['A bachelor’s degree in another field','3.0 GPA or higher, or a GPA exemption petition','HESI A2. The passing score is not published.'],
 classNote:'C or better in each class, from the last seven years. The page gives subjects, not class numbers.',
 classes:['Human Anatomy and Physiology I and II with labs, 8 credits','Microbiology with lab, 4 credits','Statistics, 3 credits','Developmental or Lifespan Psychology, 3 credits'],
 submit:['The online application'],
 after:['Background check and drug screen, before classes start']})
az('MSN|Alverno College|Mesa',{
 eligibility:['A bachelor’s degree in another field','3.0 GPA or higher is preferred','No entrance exam is listed'],
 classNote:'C or better in each class, from the last seven years. The page gives subjects, not class numbers.',
 classes:['Human Anatomy and Physiology I with lab, 4 credits','Human Anatomy and Physiology II with lab, 4 credits','Microbiology with lab, 3 credits','Chemistry or Biochemistry, 3 credits','Developmental Psychology, 3 credits','Abnormal Psychology, 3 credits','Statistics, 3 credits'],
 submit:['NursingCAS application','Official transcripts from every college','Personal statement','Health form and physical','Background check','American Heart Association BLS card']})
az(['Phoenix','Tempe','Tucson'].map(c=>'BSN|Arizona College of Nursing|'+c),{
 eligibility:['2.75 GPA or higher from high school or college. This is waived if your HESI A2 score is 75% or higher.','HESI A2 weighted score of 60% or higher','High school diploma or GED'],
 classNote:'You take general education at the school. Earlier college classes may transfer.',classes:['No prerequisite classes listed'],
 submit:['The online application','College transcripts, if you want credit for past classes']})
az('BSN|Arizona State University|Phoenix',{
 eligibility:['TEAS score, for students who compete for a seat. No passing score is listed.','Students admitted directly from high school must keep a 3.5 GPA or higher in the prerequisites'],
 classNote:'C or better in each class. This is from the 2025 degree checklist.',
 classes:['BIO 201 – Human Anatomy and Physiology I, 4 credits','BIO 202 – Human Anatomy and Physiology II, 4 credits','MIC 205 and MIC 206 – Microbiology with lab, 4 credits','CHM 101 – Introductory Chemistry, 4 credits','HCR 240 – Human Pathophysiology, 4 credits','NTR 241 – Human Nutrition, 3 credits','PSY 101 – Introduction to Psychology, 3 credits','CDE 232 – Human Development, or PSY 341 – Developmental Psychology, 3 credits','STP 226 – Elements of Statistics, 3 credits','One math class, 3 credits','HCR 210 – Ethics for the Health Care Professional, 3 credits','HCR 220 – Introduction to Health Professions and the U.S. Health Care System, 3 credits','HCR 230 – Culture and Health, 3 credits'],
 also:['ENG 101 and ENG 102 – First-Year Composition, 6 credits'],
 alsoNote:'C or better. Part of the first year.',
 submit:['ASU application','The nursing advancement application','TEAS score']})
az('MSN|Arizona State University|Phoenix',{
 eligibility:['A bachelor’s degree in any field but nursing','3.0 GPA or higher in the last 60 credits of that degree','TEAS score of 58.7% or higher'],
 classNote:'ASU may assign any of these when it admits you. B or better in each one.',
 classes:['BIO 201 – Human Anatomy and Physiology I','BIO 202 – Human Anatomy and Physiology II','CDE 232 – Human Development','CHM 101 – Introductory Chemistry','HCR 240 – Human Pathophysiology','MIC 205 and MIC 206 – Microbiology with lab','NTR 241 – Human Nutrition','A statistics class, 3 credits'],
 submit:['Graduate application and fee','Official transcripts','Prerequisite class information','TEAS score'],
 after:['Background check and drug screen']})
az('ADN|Arizona Western College|Yuma',{
 eligibility:['2.5 GPA or higher from every college','HESI A2 scores of 75% or higher in math, 75% or higher in English and 75% or higher overall, from the last 24 months','CNA or LNA license, or proof you are enrolled in the class','One nursing information session in the last 24 months','Placement into MAT 142 or higher'],
 classNote:'C or better in each class. They can be in progress. The form gives class numbers without names.',
 classes:['ENG 101 – English','BIO 201 – anatomy and physiology I'],
 also:['BIO 202','PSY 101','FAS 238 or PSY 238','BIO 205','ENG 102','MAT 142 or higher','One Institutions in the Americas class','One humanities class'],
 alsoNote:'Each one you finish early earns 5 points.',
 submit:['Forms A and B','License number, or proof of enrollment','HESI scores for every attempt','Unofficial transcripts from every college','Proof of the information session'],
 after:['Drug screen','Health and safety records']})
az('LVN|Arizona Western College|Yuma',{
 eligibility:['You must already be in the college’s associate degree nursing program','HESI PN exit exam score of 850 or higher'],
 classNote:'This is an exit option, not a separate program. Apply to the associate degree instead.',
 classes:['NUR 221']})
az('BSN|Unitek College of Nursing|Phoenix',{
 eligibility:['Admissions test score of 58.7% or higher. The school does not name the test.'],
 classNote:'The school enrolls students straight into the BSN.',classes:['No prerequisite classes needed'],
 submit:['The application']})
az(['Mesa','Phoenix','Tucson'].map(c=>'ADN|Carrington College|'+c),{
 eligibility:['TEAS combined score of 58% or higher','One associate degree nursing information session'],
 classNote:'We found no prerequisite classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed']})
const cac={
 eligibility:['2.75 GPA or higher in the nursing classes listed here','HESI scores of 80% or higher in reading, grammar, vocabulary and math, and 70% or higher in anatomy and physiology, within three attempts','Arizona LNA or LPN license','One information session in the last year'],
 classNote:'C or better in anatomy and physiology, from the last 5 years.',
 classes:['BIO 181 – General Biology I, BIO 156, or placement','BIO 201 – Anatomy and Physiology I, 4 credits','BIO 202 – Anatomy and Physiology II, 4 credits','Placement into ENG 101 – College Composition I','Placement into MAT 141 – College Mathematics or higher'],
 submit:['The nursing application, given out at the information session']}
az(['Coolidge','San Tan Valley'].map(c=>'ADN|Central Arizona College|'+c),cac)
az(['Coolidge','San Tan Valley'].map(c=>'LVN|Central Arizona College|'+c),{...cac,
 also:['ENG 101 – College Composition I, 3 credits','ENG 102 – College Composition II, 3 credits','PSY 101 – Introduction to Psychology, 3 credits','MAT 141 – College Mathematics or higher, 3 to 4 credits'],
 alsoNote:'Finish these during the program. This is from the March 2025 program map.'})
az('BSN|Chamberlain University|Phoenix',{
 eligibility:['HESI A2, TEAS, ACT or SAT results from the last five years. The page does not list a passing score.','High school diploma or GED'],
 classNote:'The school says you do not need any classes first.',classes:['No prerequisite classes needed'],
 submit:['The application','Transcripts from every school','Test results'],
 after:['Drug screen, background check and fingerprints']})
az('ADN|Cochise County Community College|Sierra Vista',{
 eligibility:['TEAS score of 66.1 or higher. You get two attempts in each application period.','A pre-nursing advising meeting','Fingerprint clearance card'],
 classNote:'B or better in the sciences, math and nursing. Science must be from the last 7 years, and NUR 203 from the last 5. Finish them before or during the semester you take the TEAS.',
 classes:['BIO 201 – Human Anatomy and Physiology I, 4 credits','BIO 202 – Human Anatomy and Physiology II, 4 credits','BIO 205 – Microbiology, 4 credits','MAT 142 – College Mathematics, 3 credits','NUR 203 – Update to Pharmacology, 3 credits','ENG 101 – Composition, 3 credits','PSY 101 – Introduction to Psychology, 3 credits','PSY 240 – Developmental Psychology, 3 credits'],
 submit:['Nursing Program Application, by mail','Waiver of Licensure','Official transcripts from other colleges','Copy of your fingerprint clearance card','ATI transcript, if you took the TEAS somewhere else']})
az('LVN|Cochise County Community College|Sierra Vista',{
 eligibility:['TEAS score of 58.4% or higher','A pre-nursing advising meeting'],
 classNote:'The page does not name any classes. See the LPN Admissions Criteria PDF on it.',classes:['No class names or numbers on the program page'],
 submit:['The online LPN application']})
az('ADN|Coconino Community College|Flagstaff',{
 eligibility:['3.0 GPA or higher in the six prerequisites','NLN NEX score in the 50th percentile or higher on the RN rank, taken in person in the last 12 months. You get two attempts a year.','Active Arizona CNA or LNA','Arizona DPS Level 1 fingerprint clearance card'],
 classNote:'C or better in each class, with final grades posted. Classes do not expire.',
 classes:['ENG 101 – College Composition I, 3 credits','ENG 102 – College Composition II, 3 credits','MAT 140 – College Math with Algebra Review or higher, 3 to 5 credits','CHM 130 – Fundamental Chemistry or higher, 4 credits','BIO 201 – Anatomy and Physiology I, 4 credits','BIO 202 – Anatomy and Physiology II, 4 credits'],
 submit:['The online application','Unofficial transcripts from every college','NEX score report','Proof of your CNA or LNA','Healthcare Experience Verification Form, if you claim points']})
az('BSN|Creighton University|Phoenix',{
 eligibility:['A bachelor’s degree in another field, finished 45 days before you start','3.0 GPA or higher','No entrance exam is listed'],
 classNote:'C or better in each class. Sciences must be from the last 10 years. Finish two of the first three before the deadline. The page gives subjects, not class numbers.',
 classes:['Human Anatomy, or Anatomy and Physiology I, 4 credits','Human Physiology, or Anatomy and Physiology II, 4 credits','General Chemistry, 4 credits. Introductory chemistry does not count.','Microbiology, 4 credits','Statistics, 3 credits','General Psychology, 3 credits','Developmental Psychology, 3 credits','Cultural Anthropology or General Sociology, 3 credits','Ethics, 3 credits','Human Nutrition, 2 to 3 credits'],
 submit:['NursingCAS application','Official transcripts from every college','Personal statement with five short answers','Contacts for three references'],
 after:['Official transcript showing your degree']})
az('ADN|Eastern Arizona College|Thatcher',{
 eligibility:['TEAS score of 58.7% or higher','The college’s reading test at a 12th-grade level or higher','DPS fingerprint clearance card'],
 classNote:'C or better in each class. Higher grades earn more points.',
 classes:['BIO 201','CHM 130 or higher','PSY 101','MAT 100, or placement into MAT 154','HCE 116 – Medical Dosage Calculations, or 70% or higher on the challenge exam'],
 also:['BIO 202','BIO 205','ENG 101','ENG 102','HCE 240','NUR 219, B or better'],
 alsoNote:'Finishing these early earns points.',
 submit:['Nursing Program Application for Admission','Official transcripts from other colleges','TEAS score','Fingerprint clearance card'],
 after:['American Heart Association BLS card','Arizona LNA, medical assistant certificate or paramedic license','Background check and drug screen','Physical exam and vaccine records']})
az(['Chandler','Sun City','Tucson','West Valley (Phoenix)'].map(c=>'BSN|Grand Canyon University|'+c),{
 eligibility:['A bachelor’s degree in another field, or at least 60 college credits, depending on the site','3.0 GPA or higher in your last 60 credits','3.25 GPA or higher in the prerequisites','HESI A2: 80% or higher in reading, vocabulary and grammar, 80% or higher in math, and 75% or higher in anatomy and physiology. You get up to four attempts.'],
 classNote:'C or better in each class, from the last 7 years. 24 credits.',
 classes:['BIO-202 and 202L – Human Anatomy and Physiology II with lab, 4 credits','BIO-205 and 205L – Microbiology with lab, 4 credits','BIO-319 – Applied Nutrition, 4 credits','BIO-322 – Applied Pathophysiology, 4 credits','CHM-101 and 101L – General, Organic and Biochemistry with lab, 4 credits','PSY-357 – Lifespan Development, 4 credits'],
 submit:['The online application','Official transcripts from every college','HESI A2 scores','GCU background check','Fingerprint clearance card'],
 after:['Drug screen before your first clinical']})
az('BSN|Grand Canyon University|Phoenix',{
 eligibility:['2.8 unweighted high school GPA or higher, or 2.5 or higher with an ACT of 19 or higher or an SAT of 1000 or higher','Age 16 or older','High school graduation'],
 classNote:'You do not need college classes to start. You take these at GCU before the nursing classes, along with others. Ask how students move into the nursing part.',
 classes:['BIO-201 and 201L, then BIO-202 and 202L – Human Anatomy and Physiology I and II with labs','ENG-105 and ENG-106 – English Composition I and II','MAT-274 – Probability and Statistics'],
 submit:['The online application. There is no fee or essay.','Official transcripts','ACT or SAT scores, if you use them']})
az(['Tempe','Tucson'].map(c=>'ADN|Jersey College|'+c),{
 eligibility:['One of these: ACT 19 or higher, SAT 990 or higher, or 165 or higher on the school’s own exam with 80 or higher in reading','Age 18 or older','High school diploma or equivalent','An interview and a recommendation for admission'],
 classNote:'We found no prerequisite classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed'],
 submit:['Proof of high school completion','Proof of citizenship, permanent residence or asylum status','Program deposit of $500 or more']})
az('ADN|Mohave Community College|Lake Havasu City',{
 eligibility:['3.0 GPA or higher in the prerequisite classes','TEAS version 7 score of 62% or higher, taken in person. Wait 30 days between attempts.','Active CNA or LNA, or an assisted living caregiver certificate with 6 months of recent work','Healthcare provider CPR certification','The nursing program competency exam'],
 classNote:'The page gives class numbers without names, and no minimum grade for each class.',
 classes:['BIO 181 or BIO 160','BIO 201','BIO 202','BIO 205','CHM 130 or higher','ENG 101','MAT 101 or higher','PSY 101 or PSY 245']})
az('BSN|Northern Arizona University|Flagstaff',{
 eligibility:['HESI A2, by invitation. The passing score is not listed.','Ask the nursing school for the minimum GPA. The pages we read do not list one.'],
 classNote:'30 to 32 units. The catalog gives class numbers without names or minimum grades.',
 classes:['BIO 181, or both CHM 130 and CHM 130L, 3 to 5 units','BIO 201, 201L, 202 and 202L, and BIO 205 and 205L, 12 units','BIO 320 or NUR 370, 3 units','NTS 135, or another approved human nutrition class, 3 units','PSY 101 and PSY 240, 6 units','STA 270 or PSY 230, 3 units'],
 also:['General studies classes'],
 alsoNote:'Finish the rest of these before the nursing program too.',
 submit:['Nursing program application','Transcripts, for transfer students']})
const npc={
 eligibility:['HESI Admission Assessment, from the last 18 months. No passing score is listed.','3.0 GPA or higher is preferred','Math: a NextGen score of 250, an ACT of 21, or MAT 142 or higher, in the last year','NAT 101 in the last year, or an Arizona CNA or LNA'],
 classNote:'C or better in each class. Science must be from the last eight years. 23 credits.',
 classes:['BIO 181 – General Biology, 4 credits','BIO 201 – Human Anatomy and Physiology I, 4 credits','BIO 202 – Human Anatomy and Physiology II, 4 credits','BIO 205 – Microbiology, 4 credits','CHM 130 – Fundamental Chemistry, 4 credits','ENL 101 – College Composition I, 3 credits'],
 submit:['Notarized application','Notice of No Guarantee of Licensure','Official transcripts from other colleges','Printed degree audit','HESI report','Arizona DPS Level 1 fingerprint card, front and back','Driver’s license, front and back','Nursing assistant proof from the state board'],
 after:['Drug screen','Health insurance','Physical exam and vaccine records','CPR and First Aid cards','Laptop with a webcam']}
az('ADN|Northland Pioneer College|Show Low',npc)
az('LVN|Northland Pioneer College|Show Low',{...npc,eligibility:['You apply to the associate degree program and can leave after the first year with this certificate',...npc.eligibility]})
az(['Mesa','Tucson'].map(c=>'ADN|Pima Medical Institute|'+c),{
 eligibility:['Wonderlic score of 23 or higher','Math test score of 80% or higher (24 of 30)','Kaplan admissions test: 54% or higher overall and 63% or higher in reading','High school diploma or equivalent','DPS fingerprint clearance card','An interview'],
 classNote:'The handout says prerequisites are in the catalog. These are first-semester classes you take at the school.',
 classes:['ENG 137 – Composition and Communication, 3 credits','BIO 147 – Human Anatomy and Physiology, 4 credits','MTH 155 – Applied Mathematics and Drug Calculations, 3 credits'],
 submit:['Calendar for Success, resume and college transcripts. These are optional, but they earn interview points.'],
 after:['Background check','Vaccine records','CPR card']})
az('LVN|Regional Center for Border Health|Somerton',{
 eligibility:['HESI-PN entrance exam. The passing score is not listed.','TABE score of 8.0 or higher. A college degree may replace it.','High school diploma or GED','Active Arizona CNA','An interview'],
 classNote:'The page asks for college health classes but does not name them all.',
 classes:['Anatomy and Physiology, or a similar college health class'],
 submit:['Admission application, by mail or in person','High school diploma or GED','Tuition payment plan, if you need one']})
az('BSN|University of Arizona|Tucson',{
 eligibility:['3.6 GPA or higher in all transfer classes, or in all UA classes if you are changing majors','No entrance exam is listed'],
 classNote:'B or better in each class. The chart gives UA class numbers without all the names.',
 classes:['PSIO 201 – Human Anatomy and Physiology I','PSIO 202 – Human Anatomy and Physiology II','CHEM 130 and 130L, or both CHEM 151 and CHEM 152 – Chemistry','MCB 181R – Introductory Biology','MIC 205A or MIC 285R – Microbiology','MATH 163, PSY 230, SBS 200, ISTA 116 or BIOS 376 – Statistics','HDFS 117, HDFS 200, EDP 200 or PSY 200 – Lifespan Development','NSC 170C1, NSC 101 or NSC 310 – Nutrition','WRIT 101 and WRIT 102, or another first-year writing pair – Composition'],
 submit:['University of Arizona application','Transcripts']})
az('MSN|University of Arizona|Tucson',{
 eligibility:['A bachelor’s degree before you start','3.0 GPA or higher in the prerequisites','3.0 GPA or higher in your last 60 credits','HESI A2 score of 75% or higher, or TEAS score of 75.3% or higher, from the last year'],
 classNote:'C or better in each class. Two can be in progress at the deadline. These are University of Arizona numbers.',
 classes:['PSIO 201 and PSIO 202 – Human Anatomy and Physiology I and II with labs','CHEM 130 and 130L, or both CHEM 151 and CHEM 152 – Chemistry','MIC 205A or MIC 285R – Microbiology','MATH 163, PSY 230, SBS 200, ISTA 116 or BIOS 376 – Statistics','HDFS 117, HDFS 200, EDP 200 or PSY 200 – Lifespan Development','NSC 170C1, NSC 101 or NSC 310 – Nutrition'],
 submit:['NursingCAS application','Official transcripts from every college, sent to NursingCAS','HESI A2 or TEAS score']})
az('ADN|Yavapai College|Prescott',{
 eligibility:['2.5 GPA or higher in the prerequisite classes','TEAS cumulative score of 60% or higher, taken at Yavapai College. You get one attempt per cycle.','Arizona CNA or LNA, or AHS 114 in the last three years','Nursing Information Workshop in the last 12 months'],
 classNote:'28 credits, finished or in progress. Biology and math must be from the last 10 years.',
 classes:['MAT 141 or MAT 142 – college math or higher, 3 credits','ENG 101 or ENG 101A – College Composition I, 3 credits','ENG 102 – College Composition II, 3 credits','BIO 156 – Human Biology for Allied Health, or BIO 181 – General Biology I, 4 credits','BIO 201 – Human Anatomy and Physiology I, 4 credits','BIO 202 – Human Anatomy and Physiology II, 4 credits','BIO 205 – Microbiology, 4 credits','PHI 204 – Medical Ethics, or PSY 101 – Introduction to Psychology, 3 credits'],
 submit:['Nursing application','Workshop certificate','TEAS results','Signed Advisor Pre-Entry Check Sheet','Unofficial transcripts from every college','CNA or LNA proof','Residency proof and Arizona driver’s license','Arizona Level I fingerprint card, front and back'],
 after:['Background check and drug screen','Vaccine records']})
az('LVN|Yavapai College|Prescott',{
 eligibility:['TEAS cumulative score of 58.7% or higher','Age 18 by the start of the program','High school diploma or GED','Active Arizona CNA, LNA or MMP, or a nursing assistant class in the last 2 years','Pre-Practical Nursing Workshop in the last 12 months'],
 classNote:'The application does not ask for college classes.',classes:['No prerequisite classes listed'],
 submit:['Signed application checklist','TEAS report','Workshop certificate','High school diploma or GED','CNA or LNA proof','Residency proof and driver’s license','Health Care Provider Signature form','Arizona DPS Level I fingerprint card, front and back'],
 after:['Background check, drug test and vaccine records','American Heart Association BLS card, taken in person','Two REAL ID-compliant IDs','Health insurance']})
// Oregon
const or=(name,lists)=>need([].concat(name).map(n=>'OR|'+n),lists)
const orAfter=['Background check and drug screen','Vaccine records','American Heart Association BLS card']
or('ADN|Portland Community College|Portland',{
 eligibility:['3.0 GPA or higher in the prerequisites','30 of the 45 prerequisite credits done by the end of fall term, including BI 231Z and math'],
 classNote:'C or better in each class. The latest grade counts. For 2027, sciences, math, nutrition and human development must be from 2020 or later. Finish the rest by the end of spring term.',
 classes:['BI 231Z – Anatomy and Physiology I, 4 credits','BI 232Z – Anatomy and Physiology II, 4 credits','BI 233Z – Anatomy and Physiology III, 4 credits','BI 234 – Microbiology, 4 to 5 credits','MTH 95 – Intermediate Algebra or higher, or ALEKS placement','FN 225 – Nutrition, 4 credits','PSY 215 – Human Development, 4 credits','WR 121Z – English Composition I, 3 to 4 credits','WR 122Z – English Composition II, 3 to 4 credits','Social science electives, 6 to 8 credits']})
const ohsuClasses=['Anatomy and physiology with lab, the full series, 12 quarter credits','Microbiology with lab, 4 quarter credits','Nutrition, 3 quarter credits','Human development from birth to death, 3 quarter credits','WR 121 and WR 122 – college writing, 6 quarter credits','Social science electives, 8 quarter credits. Human development counts toward these.','Math 95 – Intermediate Algebra or higher, or a math placement test']
const ohsu=when=>({
 eligibility:['3.0 GPA or higher in the prerequisites','28 quarter or 19 semester credits of prerequisites, including one anatomy and physiology class with lab','No entrance exam is listed'],
 classNote:'C- or better in each class. The latest grade counts. Sciences must be from the last 7 years. Math and one anatomy class are due by the end of '+when+' term. OHSU accepts matching classes from any accredited college.',
 classes:ohsuClasses,
 submit:['NursingCAS application','Official transcripts, sent to NursingCAS','Math placement score report, if you used a test','Short essay on life or health care experience']})
or(['Portland','Ashland','Monmouth'].map(c=>'BSN|Oregon Health & Science University|'+c),ohsu('fall'))
or(['Klamath Falls','La Grande'].map(c=>'BSN|Oregon Health & Science University|'+c),ohsu('winter'))
or('BSN|Oregon Health & Science University|Bend',{
 eligibility:['A bachelor’s degree in another field, finished before you start','3.0 GPA or higher overall','3.0 GPA or higher in the prerequisites','One anatomy and physiology class with lab','No entrance exam is listed'],
 classNote:'B- or better in each class. The latest grade counts. Anatomy, nutrition, microbiology and genetics must be from the last seven years. The page gives subjects, not class numbers.',
 classes:['Human anatomy and physiology with lab, 12 quarter credits','Microbiology with lab, 3 to 4 quarter credits','Nutrition, 3 quarter credits','Human development from birth to death, 3 quarter credits','Introduction to genetics, 3 credits','Statistics, 3 credits'],
 submit:['NursingCAS application','Official transcripts, sent to NursingCAS','Essays on leadership, community work and nursing-related experience']})
or('ADN|Blue Mountain Community College|Pendleton',{
 eligibility:['3.0 GPA or higher','At least 28 prerequisite credits','No entrance exam is listed'],
 classNote:'Finish all prerequisites by the end of summer term 2027. We could not read the college’s class list. Look for “Prerequisite Requirements for 2027-2029” on its nursing page.',
 classes:['The class list is in the college’s prerequisite document'],
 submit:['Nursing application and $50 fee','Official transcripts from every college','Leadership Verification Form','Healthcare Work Experience Form','Community Service Volunteer Verification Form'],
 after:['An interview or essay comes first, for students who move to step 2']})
or('BSN|Bushnell University|Eugene',{
 eligibility:['With a bachelor’s degree: 2.75 GPA or higher','Without one: 3.0 GPA or higher and at least 80 semester credits','Current CNA or LPN license','No nursing entrance exam is listed'],
 classNote:'B- or better in each class. Sciences must be from the last 7 years. Nutrition and development must be from the last 10. The checklist gives subjects, not class numbers.',
 classes:['General Biology, covering cells, molecules and genetics','Human Anatomy and Physiology series with labs','Microbiology with lab','General Nutrition','Human Growth and Development, or Developmental Psychology','One elective in science, behavior or humanities'],
 submit:['The online application','Official transcripts from every college','Proof of your CNA or LPN license','TOEFL or IELTS score, if asked']})
or('ADN|Carrington College|Portland',{
 eligibility:['TEAS combined score of 58% or higher, not taken online','One associate degree nursing information session'],
 classNote:'We found no prerequisite classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed'],
 after:['Vaccine records before on-campus classes']})
or('ADN|Central Oregon Community College|Bend',{
 eligibility:['3.0 GPA or higher in the prerequisites','TEAS and Health Sciences Reasoning Test scores. No passing scores are listed.','You do not need a CNA to apply'],
 classNote:'C or better in each class. Chemistry, anatomy and microbiology must be from the last five years.',
 classes:['BI 231Z – Human Anatomy and Physiology I, 4 credits','BI 232Z – Human Anatomy and Physiology II, 4 credits','BI 233Z – Human Anatomy and Physiology III, 4 credits','BI 234 – Microbiology, 4 credits','MTH 105Z – Math in Society, or another listed math class, 4 credits','WR 121Z – Composition I, 4 credits'],
 submit:['Program application','TEAS and Health Sciences Reasoning Test scores'],
 after:orAfter})
or('ADN|Chemeketa Community College|Salem',{
 eligibility:['Kaplan entrance exam, once per application period. A score of 70% or higher earns points, and 95% or higher earns all 20.','No minimum GPA is listed. A 3.25 or higher earns all 13 GPA points.'],
 classNote:'C or better in each class, finished by the end of winter term. Anatomy and physiology must be from fall 2019 or later. This is from the college’s 2027 draft guide.',
 classes:['BI 231, 232 and 233 – Anatomy and Physiology series, 12 credits','MTH 095 – Intermediate Algebra or higher, 3 to 4 credits. A placement test does not count.','WR 121 – college writing or higher, 3 to 4 credits','PSY 201 – General Psychology, 3 to 4 credits','PSY 237 – Human Development, 3 to 4 credits','General education elective, 4 credits','One more elective, 3 credits'],
 submit:['Application and $25 fee','Official transcripts and Request for Evaluation form, for classes from other colleges','Healthcare Experience form, if you claim points','Community Service form, if you claim points'],
 after:['Background check and drug screen','TB test and vaccine records','American Heart Association BLS card','Orientation']})
or('ADN|Clackamas Community College|Milwaukie',{
 eligibility:['3.0 GPA or higher in the prerequisites','28 of the 45 credits done by the end of fall 2026, including BI-231 and math','No entrance exam is listed'],
 classNote:'C or better in each class. Anatomy and microbiology must be from summer 2017 or later. Finish the rest by the end of spring 2027. AP, IB and CLEP do not count.',
 classes:['BI-231, BI-232 and BI-233 – Anatomy and Physiology I, II and III, 12 credits','BI-234 – Microbiology, 4 credits','MTH-095, MTH-098 or higher, or math placement','PSY-215 – Introduction to Developmental Psychology, 4 credits','WR-121Z and WR-122Z – English Composition, 8 credits','FN-225 – Nutrition, 4 credits','At least 9 credits of arts and letters, social science or natural science, with 6 in social science'],
 submit:['NursingCAS application and $65 fee','Official transcripts from every college, sent to NursingCAS','Personal statement, about 500 to 600 words','Healthcare training, work and volunteer forms, if you claim points'],
 after:['Ten-panel drug screen and background check','Vaccine records','American Heart Association BLS card','Two orientations on campus']})
or('ADN|Clatsop Community College|Astoria',{
 eligibility:['3.0 GPA or higher in the prerequisites','TEAS level of Proficient or higher, taken after August 16, 2026','28 credits already finished. Classes in progress do not count.'],
 classNote:'C or better in each class. The first three are required to apply. Sciences and math must be from after September 1, 2020.',
 classes:['BI 231 – Human Anatomy and Physiology I with lab','WR 121 – English Composition, 3 to 4 credits, or a bachelor’s degree','MTH 95 or higher, 4 credits or more'],
 also:['BI 232 and BI 233 – Anatomy and Physiology II and III with labs','BI 234 – Microbiology, 4 to 5 credits','WR 122 or WR 227 – Technical Writing','NFM 225 – Human Nutrition, 4 credits','PSY 215 – Developmental Psychology','A class with human genetics, such as BI 112 or BI 221Z','One arts and letters class','One social science class'],
 alsoNote:'These count toward your 28 credits.',
 submit:['Completed application and $75 fee','TEAS score','Official transcripts from other colleges','Pre-Requisite Course Completion Form','Phase I Points by Category form','Point forms for work, volunteering, residency or language, if you claim them'],
 after:['$100 deposit by May 17, 2027','Orientations in June and September']})
or('ADN|Columbia Gorge Community College|The Dalles',{
 eligibility:['3.0 GPA or higher in the prerequisites','28 of the 45 credits done by the deadline','Health Sciences Reasoning Test and essay, for the top 70 applicants. No passing score is listed.'],
 classNote:'C or better in each class. Finish these two by the end of fall 2026, from the last 7 years.',
 classes:['BI 231Z – Human Anatomy and Physiology I, 4 credits','MTH 95 – Intermediate Algebra, 4 credits, or placement into MTH 111Z'],
 also:['BI 232Z and BI 233Z – Anatomy and Physiology II and III, 8 credits','BI 234 – Microbiology, 4 to 5 credits','BI 221Z – Principles of Biology: Cells','FN 225 – Nutrition, 3 to 4 credits','PSY 201Z – General Psychology, 3 to 4 credits','PSY 215 – Human Development, 3 to 4 credits','WR 121Z – Composition I, 4 credits','WR 122Z – Composition II, or WR 227Z – Technical Writing, 4 credits'],
 alsoNote:'Finish these by the end of spring 2027.',
 submit:['Online Nursing Program Application and $50 fee','Checklist and Course Planning Sheet','Official transcripts from every college','College admissions application, for new students','License, residency or DD214 papers, if you claim points'],
 after:['$100 deposit and first Hepatitis B shot by June 17, 2027','Orientation July 22, 2027','Program meeting August 26, 2027']})
or('LVN|Concorde Career College|Portland',{
 eligibility:['Wonderlic SLE score of 17 or higher, and HESI A2 score of 70 or higher. The catalog lists both, so ask if you need one or both.','High school diploma or GED','Age 18 by the start of clinicals'],
 classNote:'We found no prerequisite classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed']})
or('BSN|Concordia University-Saint Paul|Portland',{
 eligibility:['3.0 GPA or higher overall','3.0 GPA or higher in the sciences','TEAS from the last year: 65% or higher overall, 70% or higher in reading, 64% or higher in math, 60% or higher in English and 46% or higher in science','54 college credits outside nursing, an associate degree, or a bachelor’s degree in another field'],
 classNote:'C or better in each class. Sciences and math must be from the last 7 years, and psychology from the last 10. You need BIO 120 – General Biology I, or a match, before the sciences.',
 classes:['BIO 315 – Human A&P I with Lab, 4 credits','BIO 316 – Human A&P II with Lab, 4 credits','BIO 300 – Microbiology, 4 credits','CHE 105 – Chemistry for Health Sciences, 4 credits','PSY 150 – Lifespan Developmental Psychology, 3 credits','MAT 165 – Quantitative Reasoning for Health Care Professionals, 3 credits'],
 submit:['The online application','Official transcripts','TEAS scores','English test, if English is not your first language'],
 after:['Background check']})
or('BSN|Corban University|Salem',{
 eligibility:['Apply to Corban as a first-year student. The school’s 2020 announcement says transfer students cannot join.','Ask the school for its GPA and exam rules'],
 classNote:'You study two years at Corban, then take George Fox nursing classes. The page does not list the classes.',
 classes:['Ask the school for the class list']})
or('BSN|George Fox University|Newberg',{
 eligibility:['3.0 GPA or higher overall','3.0 GPA or higher in the sciences','No entrance exam is listed'],
 classNote:'C or better in each class. C- and pass or fail grades do not count. Sciences must be from the last seven years. These rules are for transfer students.',
 classes:['BIOL 221 – Anatomy and Physiology I','BIOL 222 – Anatomy and Physiology II','BIOL 367 – Microbiology','CHEM 150 – General, Organic and Biological Chemistry','COMM 111 – Communication in Society','WRIT 111 – Caring for Words, or English composition','MATH 120 – Intermediate Algebra','MATH 240 – Statistical Procedures','PSYC 150 – General Psychology','PSYC 310 – Lifespan Human Development','THEO 380 – Ethics','NURS 220 – Nutrition Essentials'],
 submit:['George Fox application, then the nursing application','Prerequisite verification','Two short essays','Resume, two pages or less','Official transcripts']})
or('LVN|Institute of Technology|Salem',{
 eligibility:['Wonderlic SLE score of 20 or higher on campus. Ask about the shorter online version, which is pass or fail.','Computer skills test (CLIK) score of 14 or higher','Policy quiz score of 75% or higher','Age 18 by the start of the program','High school diploma or GED','One information session'],
 classNote:'The school says you do not need any classes first.',classes:['No prerequisite classes needed'],
 submit:['The online application','Government photo ID','High school diploma or GED','One typed letter of recommendation','Unofficial transcripts, if you want points for college classes','Drug-free statement','Background check'],
 after:['Orientation','Vaccine records, TB test and American Heart Association BLS card by term 3']})
or(['ADN','LVN'].map(t=>t+'|Klamath Community College|Klamath Falls'),{
 eligibility:['3.0 GPA or higher in the 45 prerequisite credits','Kaplan nursing entrance exam, once per cycle. No passing score is listed. It is worth up to 20 points.'],
 classNote:'These are the 2026 rules. The guide does not list every class by number, so ask the college for the full list.',
 classes:['Anatomy and Physiology III with lab, from the last 7 years','Math, from the last 7 years','Other classes to reach 45 credits'],
 submit:['The online application','License and employer letter, if you claim work points','Military or language proof, if you claim points']})
or('ADN|Lane Community College|Eugene',{
 eligibility:['3.0 GPA or higher in the prerequisites','25 prerequisite credits, including BI 231 and math','No entrance exam'],
 classNote:'C or better in each class. C- does not count. These are the 2026 rules, so ask about 2027.',
 classes:['BI 231 – Anatomy and Physiology I, 4 credits, by the end of winter term','MTH 95 or higher, 4 to 5 credits'],
 also:['BI 232 – Anatomy and Physiology II, 4 credits','BI 233 – Anatomy and Physiology III, 4 credits, from the last 7 years','PSY 215 – Human Development, 3 to 4 credits','WR 121 – English Composition I, 3 to 4 credits','WR 122 – English Composition II, 3 to 4 credits'],
 alsoNote:'Finish these before fall. They can count toward your 25 credits.',
 submit:['Online application and $60 fee','$25 college deposit','Transcripts from other colleges','Point Petition Sheet','Proof for each point you claim'],
 after:['Orientation in June','Background check and ten-panel drug screen','Vaccine records','American Heart Association BLS card']})
or('LVN|Lane Community College|Eugene',{
 eligibility:['No minimum GPA is listed','No entrance exam is listed'],
 classNote:'C or better in each class. Pass grades do not count. Finish these two before you apply.',
 classes:['BI 231Z – Human Anatomy and Physiology 1, 4 credits','MTH 095 – Intermediate Algebra or higher, 5 credits'],
 also:['BI 232Z – Human Anatomy and Physiology 2, 4 credits','BI 233Z – Human Anatomy and Physiology 3, 4 credits, from the last 7 years','WR 121Z – Composition I, 4 credits','PSY 215 – Lifespan Developmental Psychology, 4 credits'],
 alsoNote:'Finish these before you start the program.',
 after:['Background check and drug test','Vaccine records']})
or('BSN|Linfield University|Portland',{
 eligibility:['3.0 GPA or higher in the prerequisites','3.0 GPA or higher in the sciences','2.65 GPA or higher in anatomy and physiology','60 semester or 90 quarter credits that transfer','No entrance exam is listed'],
 classNote:'C or better in each class. Anatomy, physiology and microbiology must be from the last seven years. Only your first two tries at anatomy or physiology count.',
 classes:['BIOL 212 – Human Anatomy, 4 credits','BIOL 213 – Human Physiology, 4 credits','BIOL 275 – Introduction to Microbiology, 4 credits, or BIOL 361 – General Microbiology','BIOL 210 – biology, or a listed chemistry pair such as CHEM 210 and CHEM 211','HHPA 280 – Nutrition, 3 credits','MATH 140 – Introduction to Statistics, 4 credits','PSYC 155 – Lifespan Developmental Psychology, 4 credits','INQS 125 – Inquiry Seminar, 4 credits, or college writing'],
 after:['Background check and drug screen','Vaccine records and TB test','American Heart Association BLS card','Health insurance']})
or('MSN|Linfield University|Portland',{
 eligibility:['A bachelor’s degree in another field','3.0 GPA or higher in the prerequisites','3.0 GPA or higher in the sciences','2.65 GPA or higher in anatomy and physiology','An interview','No entrance exam'],
 classNote:'C or better in each class. Only your first two tries at anatomy and physiology count. The page gives subjects, not class numbers.',
 classes:['Anatomy and physiology with labs, the full series, from the last seven years','Microbiology with lab, from the last seven years','Biology with lab, or chemistry with lab','Lifespan developmental psychology','Human nutrition','Statistics'],
 after:['Background check and drug screen','Vaccine records and TB test','American Heart Association BLS card','Health insurance']})
or('ADN|Linn-Benton Community College|Lebanon',{
 eligibility:['3.0 GPA or higher overall','HESI A2 score of 75% or higher, taken at the college between December and March','Active health care credential, such as CNA, EMT, medical assistant or LPN','Hepatitis B proof'],
 classNote:'C or better in each class. Finish these three before you apply. Math must be from the last five years.',
 classes:['MTH 95, MTH 105Z or higher','WR 121Z – Composition I','BI 231 – Anatomy and Physiology I'],
 also:['BI 232 – Anatomy and Physiology II','BI 233 – Anatomy and Physiology III, from the last five years','BI 234 – Microbiology, from the last five years','NUTR 225 – Nutrition','PSY 215 – Developmental Psychology'],
 alsoNote:'Finish these before the program starts.',
 submit:['Nursing application','Official transcripts by April 9, 2027','Hepatitis B test or vaccine record','Your address history for the last 90 days'],
 after:['Orientation in June','Background check and drug test','Vaccine records, TB test and physical exam','American Heart Association BLS card']})
or('ADN|Mt Hood Community College|Gresham',{
 eligibility:['3.0 GPA or higher','28 of the 45 credits done, including BI231 and math','No entrance exam is listed'],
 classNote:'C or better in each class. These are the fall 2026 rules, so ask about 2027.',
 classes:['BI231 – Human Anatomy and Physiology I','MTH095 – Intermediate Algebra with Right Triangle Trigonometry, or MTH098 – Quantitative Reasoning II, or higher'],
 also:['BI232 and BI233 – Human Anatomy and Physiology II and III','BI234 – Microbiology','BI102, BI112 or BI221Z – biology','FN225 or HE225 – Nutrition','PSY237 – Human Development','WR121Z – Composition I','WR122Z – Composition II, or WR227Z – Technical Writing','One social science class'],
 alsoNote:'Pick from these to reach 28 credits. Finish all of them before the program starts.'})
or('ADN|Oregon Coast Community College|Newport',{
 eligibility:['No minimum GPA is listed','No exam score is listed. The college may ask for an essay, exam or interview.','You do not need a CNA to apply'],
 classNote:'C or better in each class. The page gives class numbers without names. There is no time limit on math or science.',
 classes:['BI231 – anatomy and physiology I','BI232 – anatomy and physiology II','MTH95 – intermediate algebra','MP111 – medical terminology','PSY201 – introductory psychology','PSY215 – human development','WR121 – writing','WR122, WR123 or WR227 – writing'],
 also:['BI233','BI234','FN225','Arts and letters'],
 alsoNote:'You can finish these after you are admitted.',
 submit:['Nursing application and $200 fee','Letter of recommendation','Completed point sheet','Work verification form, if you need it','Official transcripts'],
 after:['$200 fee to hold your seat']})
or('ADN|Rogue Community College|Grants Pass',{
 eligibility:['3.0 GPA or higher in the prerequisites','28 of the 45 credits done, including math and anatomy and physiology I','No entrance exam is listed'],
 classNote:'C- or better in each class. Anatomy and physiology must be from the last seven years. This is from the 2025-26 catalog, and we could not read its full class table.',
 classes:['BI 231 and BI 231L – Anatomy and Physiology I with lab','MTH 95 or higher, 4 credits','BI 221Z – biology, or a genetics class','PSY 201Z – psychology','WR 121 and WR 122Z or WR 227Z – writing','Electives, such as NFM 225 or PSY 215'],
 submit:['Nursing application','Transcripts'],
 after:['Background check and drug screen','Vaccine records','American Heart Association CPR card']})
or('ADN|Southwestern Oregon Community College|Coos Bay',{
 eligibility:['28 credits done by the end of fall term, before you apply','Kaplan admission exam and essay, if you are invited. No passing score is listed.','No minimum GPA is listed on the page'],
 classNote:'C or better in each class. You need 45 set credits before you start. The full list is in the college’s Nursing Information Packet, which we could not open.',
 classes:['BI 231Z – Anatomy and Physiology I, from the last 7 years'],
 submit:['Nursing Program Application'],
 after:['Background check and drug screen','Vaccine records']})
or('ADN|Sumner College|Portland',{
 eligibility:['The school’s pages describe practical nursing and BSN programs, not this one. Ask if it is still open.'],
 classNote:'The school does not list classes for this program.',classes:['Ask the school for the class list']})
or(['Bend','Portland'].map(c=>'BSN|Sumner College|'+c),{
 eligibility:['TEAS. No passing score is listed.','High school diploma or GED','A panel interview'],
 classNote:'The school says you do not need any classes first.',classes:['No prerequisite classes needed'],
 submit:['BSN application','Four essays','One letter of recommendation']})
or('LVN|Sumner College|Portland',{
 eligibility:['Accuplacer test. No passing score is listed.','High school diploma or GED','An interview with admissions'],
 classNote:'We found no prerequisite classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed'],
 submit:['Practical Nursing Application','Three essays','Two references']})
or('ADN|Tillamook Bay Community College|Tillamook',{
 eligibility:['TEAS, with official scores in by the deadline. No passing score is listed.','CNA before the program starts. An LPN also counts.','No minimum GPA is listed'],
 classNote:'A, B or C earns points in each class. The packet does not list credits for each one.',
 classes:['BI 231, BI 232 and BI 233 – Human Anatomy and Physiology 1, 2 and 3','BI 234 – Microbiology','NUTR 240 or FN 225 – Human Nutrition','PSY 201 – Introduction to Psychology','PSY 215 – Human Development','AH 100 – Medical Terminology','NA 100 – Nursing Assistant, or your CNA certificate','COMM 111 – Public Speaking','MTH 105 or higher – college-level math','WR 121 – English Composition I','WR 122 – English Composition II'],
 submit:['Forms 1, 2, 3 and 4, by email','Unofficial transcripts','Health care certificates, such as CNA or BLS','Vaccine record','Residency proof or DD214, if you claim points'],
 after:['Orientation','Five-week pre-nursing class, with 75% or higher','Fingerprints, background check and drug screen','Liability insurance']})
or('ADN|Treasure Valley Community College|Ontario',{
 eligibility:['3.0 GPA or higher in the pre-nursing classes','30 credits done to apply, including math and one anatomy and physiology class','No entrance exam is listed'],
 classNote:'C or better in each class, 41 credits. Biology and chemistry must be from the last 5 years, with an in-person lab.',
 classes:['BIOL 231Z – Human Anatomy and Physiology I, 4 credits. BIOL 101 comes first.','BIOL 232Z – Human Anatomy and Physiology II, 4 credits. CHEM 104Z comes first.','BIOL 233Z – Human Anatomy and Physiology III, 4 credits','BIOL 234 – Microbiology with Lab, 4 credits','MATH 95 – Intermediate Algebra I or higher, 5 credits','WR 121Z – Composition I, 4 credits','WR 122Z – Composition II, 4 credits','PSYC 201Z – Introduction to Psychology I, 4 credits','PSYC 237 – Seasons of Life, 4 credits','FNUTT 225 – Nutrition, 4 credits']})
or('BSN|University of Portland|Portland',{
 eligibility:['3.0 GPA or higher overall','At least 54 semester or 81 quarter credits','No entrance exam is listed'],
 classNote:'B- or better in anatomy, physiology and microbiology, and C or better in the rest. These rules are for transfer students. The page gives subjects, not class numbers.',
 classes:['Anatomy and Physiology with labs, before you apply','Microbiology with lab, before you apply','General chemistry, from high school or college','Other classes on the school’s Prerequisites and Equivalency Guidelines page'],
 submit:['The online application','Transcripts from every college'],
 after:['Background check and drug screen','BLS card','Vaccine records']})
or('BSN|Warner Pacific University|Portland',{
 eligibility:['2.5 GPA or higher overall','2.5 GPA or higher in the prerequisite sciences','Junior standing with general education done','No entrance exam is listed'],
 classNote:'Sciences must be from the last seven years. The page gives subjects, not class numbers, and no minimum grade for each class.',
 classes:['Human Anatomy and Physiology series, two semesters','Microbiology with lab','Chemistry with lab, above the 100 level','College math, above the 100 level','General Psychology','General Sociology','Life-Span Human Development'],
 submit:['Warner Pacific application','Essay of 500 words or less on diversity in health care','Resume or short answer about health care experience','Names of two professional references','Transcripts'],
 after:['$200 tuition deposit']})
// Washington
const wa=(name,lists)=>need([].concat(name).map(n=>'WA|'+n),lists)
const waAfter=['Background check and drug screen','Vaccine records and TB test','American Heart Association BLS card']
wa('LVN|Bates Technical College|Tacoma',{
 eligibility:['3.0 GPA or higher across the seven prerequisites. A lower GPA may be reviewed case by case.','No entrance exam is listed','A nursing assistant class is encouraged, not required'],
 classNote:'Each class is 5 credits. The page lists no minimum grade for each one.',
 classes:['ENGL& 101 – English Composition I','PSYC& 100 – General Psychology','PSYC& 200 – Lifespan Psychology','BIOL& 160 – General Biology with lab','BIOL& 241 – Human Anatomy and Physiology I with lab','BIOL& 242 – Human Anatomy and Physiology II with lab','MATH& 146 – Statistics'],
 submit:['Online application and $50 fee','Vaccine records and TB test'],
 after:['Background check and ten-panel drug screen','American Heart Association BLS card']})
wa('ADN|Bellevue College|Bellevue',{
 eligibility:['3.0 GPA or higher in the science, math and psychology classes','3.0 GPA or higher in the communication classes','TEAS. A score of 70% or higher in each section earns points.','A CNA is not required, but it earns a point'],
 classNote:'Finish all nine with a grade by the deadline. The guide gives class names, not numbers.',
 classes:['Introduction to Chemistry','Human Anatomy and Physiology I','Human Anatomy and Physiology II','Microbiology','Lifespan Psychology','Introduction to Nutrition','Introduction to Statistics','English Composition and communications classes'],
 submit:['Nursing application','TEAS scores','Recorded video response'],
 after:['Vaccine records','American Heart Association BLS card']})
const btcB=['MATH& 146 – Intro to Statistics, B or better','BIOL& 241 – Human Anatomy and Physiology 1, B or better','BIOL& 242 – Human Anatomy and Physiology 2, B or better'],btcC=['CHEM& 121 – Introduction to Chemistry, or CHEM& 161 – General Chemistry, B or better','ENGL& 101 – English Composition I, B or better'],btcD=['PSYC& 100 – General Psychology, C or better','BIOL& 160 – General Biology with lab, C or better']
const btcFull=[...btcB,'BIOL& 260 – Microbiology, B or better',...btcC,'PSYC& 200 – Lifespan Psychology, B or better',...btcD,'Communication class, C or better. CMST& 210 does not count.','Humanities classes, 10 credits, C or better']
const btcNote='Each class must be at least 5 quarter or 3 semester credits.'
wa('ADN|Bellingham Technical College|Bellingham',{
 eligibility:['Health care experience, approved before you apply. Training in a health field can count.','No overall GPA or entrance exam is listed'],
 classNote:btcNote,classes:btcFull,
 submit:['College application','Healthcare Experience Verification Form','Transcripts, sent 6 to 8 weeks early to be checked'],
 after:[...waAfter,'Health insurance']})
wa('Bridge|Bellingham Technical College|Bellingham',{
 eligibility:['Active, unencumbered Washington or multistate LPN license','No overall GPA or entrance exam is listed'],
 classNote:btcNote,classes:[...btcFull,'Practical nursing classes, 30 credits, if you studied somewhere else'],
 submit:['College application','LPN Licensure Verification Form, approved before you apply','Transcripts, sent 6 to 8 weeks early to be checked'],
 after:[...waAfter,'Health insurance']})
wa('LVN|Bellingham Technical College|Bellingham',{
 eligibility:['Health care experience, approved before you apply. Training in a health field can count.','No overall GPA or entrance exam is listed'],
 classNote:btcNote,classes:[...btcB,...btcC,...btcD],
 submit:['College application','Practical Nursing Certificate Admission Application','Healthcare Experience Verification Form','Transcripts, sent 6 to 8 weeks early to be checked'],
 after:[...waAfter,'Health insurance']})
wa('ADN|Big Bend Community College|Moses Lake',{
 eligibility:['TEAS version 7 score of 60% or higher overall and 65% or higher in reading. Wait 90 days between tries.','No overall GPA is listed'],
 classNote:'C or better in each class. Anatomy must be from the last seven years. These are the fall 2026 rules. The college expects to post 2027 rules in January.',
 classes:['ENGL& 101 – English Composition','BIOL& 160 – General Biology with lab, or BIOL& 211','CHEM& 121 – Intro to Chemistry','BIOL& 241 – Anatomy and Physiology I','BIOL& 242 – Anatomy and Physiology II'],
 also:['BIOL& 260 – Microbiology','NUTR& 101 – Nutrition','PSYC& 100 – Intro to Psychology','PSYC& 200 – Life-Span Development','ENGL& 102 – English','CMST& 210 or CMST& 220 – communication','MATH& 146 – Intro to Statistics','One humanities class'],
 alsoNote:'You can take these before or during the program.',
 submit:['College application','Nursing Cohort Application','Official transcripts','TEAS results, sent by ATI'],
 after:['Three-day orientation in September','Vaccine records, including COVID-19']})
wa('ADN|Centralia College|Centralia',{
 eligibility:['Washington nursing assistant certification, pending when you apply and active when classes start','No overall GPA or entrance exam is listed'],
 classNote:'2.0 or better in each class, 5 credits each. Math and science must be from the last 10 years. The better of your first two tries counts.',
 classes:['ENGL& 101 – English Composition','MATH& 146 – Intro to Statistics','CMST& 220 – Public Speaking, or CMST 250 – Intercultural Communication','PSYC& 200 – Lifespan Psychology','ANTH& 206 – Cultural Anthropology, or SOC& 101 – Intro to Sociology','BIOL& 241 – Human Anatomy and Physiology 1','BIOL& 242 – Human Anatomy and Physiology 2','CHEM& 121 – Intro to Chemistry','BIOL& 260 – Microbiology'],
 submit:['Nursing application and fee','Unofficial transcripts','Proof of nursing assistant status','Vaccine records and TB test'],
 after:['Orientation']})
wa('ADN|Clark College|Vancouver',{
 eligibility:['3.0 GPA or higher in the listed classes','Kira video and written assessment, by invitation','Age 18 to start','A CNA is not required'],
 classNote:'C or better in each class. Sciences must be from the last 7 years when you start, except BIOL& 160.',
 classes:['ENGL& 101 – English Composition I, 5 credits','PSYC& 200 – Lifespan Psychology, 5 credits','CHEM& 121 – Intro to Chemistry, 5 credits','NUTR& 101 – Nutrition, 3 credits','BIOL& 160 – General Biology, 5 credits','BIOL& 241 – Anatomy and Physiology I, 5 credits','BIOL& 242 – Anatomy and Physiology II, 5 credits','BIOL& 260 – Microbiology, 5 credits'],
 also:['PSYC& 100 – General Psychology, 5 credits','MATH& 146 – Statistics, 5 credits','Humanities, 10 credits'],
 alsoNote:'Finish these before you start.',
 submit:['Clark College application','NursingCAS application and $60 fee']})
wa('ADN|Columbia Basin College|Pasco',{
 eligibility:['TEAS from the last two years. No passing score is listed. You get two tries per school year.','2.0 GPA or higher in the required classes'],
 classNote:'You do not have to finish these to apply, but each finished class earns points.',
 classes:['CHEM& 121 or higher – Chemistry','BIOL& 241 – Human Anatomy and Physiology 1','BIOL& 242 – Human Anatomy and Physiology 2','BIOL& 260 – Microbiology','MATH& 146 – Introduction to Statistics','ENGL& 101, ENGL& 102 or ENGL& 235 – English','PSYC& 200 – Lifespan Psychology','CMST& 101, 210, 220 or CMST 260 – Communication Studies'],
 submit:['NursingCAS application','Official transcripts from every college','TEAS score'],
 after:['Vaccine records','American Heart Association BLS card','Background check']})
wa('Bridge|Columbia Basin College|Pasco',{
 eligibility:['Unrestricted Washington LPN license. New graduates need it by the summer start.','2.0 GPA or higher in every prerequisite and nursing class','No entrance exam is listed'],
 classNote:'This program leads to a BSN. These are the summer 2026 rules, so ask about 2027. Most classes are 5 credits.',
 classes:['BIOL& 160 – General Biology with Lab','BIOL& 241 – Anatomy and Physiology I with Lab','BIOL& 242 – Anatomy and Physiology II with Lab','BIOL& 260 – Microbiology with Lab','CHEM& 121 – Intro to Chemistry with Lab','ENGL& 101 – English Composition I','MATH& 146 – Statistics','PSYC& 100 – Introduction to Psychology','PSYC& 200 – Lifespan Psychology','CMST 101, 210, 220 or 260 – communication'],
 also:['NUTR& 101 – Nutrition'],alsoNote:'You can take this during the program.',
 submit:['LPN-BSN Program Application','Video essay, 5 to 10 minutes','Resume','Official transcripts from other colleges'],
 after:['Orientation','Background check','Vaccine records','American Heart Association BLS card']})
wa('BSN|Eastern Washington University|Spokane',{
 eligibility:['3.0 GPA or higher in the prerequisites','3.0 GPA or higher in all college classes','Age 18 by the start term','In-person interview','No entrance exam is listed'],
 classNote:'C or better in each class. Pass or fail, AP, IB and CLEP do not count. Finish the biology series at one college, and the chemistry series too.',
 classes:['BIOL 232, 233 and 234 with labs – Human Anatomy and Physiology I, II and III','BIOL 235 and 235L – Elementary Medical Microbiology','CHEM 161 and 161L – General Chemistry for the Health Sciences','CHEM 162 and 162L – Organic Chemistry for the Health Sciences','CHEM 163 and 163L – Biochemistry for the Health Sciences','CSBS 320 – Statistics for the Social Sciences, or PSYC 310 – Psychological Statistics','FNDT 356 – Nutrition','PSYC 100 – General Psychology','PSYC 201 – Life-Span Development'],
 submit:['Nursing application and $75 fee','Resume without references','Courses in Progress Form','Essay answers','Transcripts, for transfer students']})
const edBio=['BIOL& 160 – General Biology with Lab, or BIOL& 211 – Cell Biology with Lab','BIOL& 241 – Human Anatomy and Physiology I with Lab, or BIOL& 231','BIOL& 242 – Human Anatomy and Physiology II with Lab, or BIOL& 232','CHEM& 121 – Intro to Chemistry with Lab','ENGL& 101 – English Composition I','MATH& 146 – Intro to Statistics','PSYC& 100 – General Psychology']
wa('Bridge|Edmonds College|Lynnwood',{
 eligibility:['LPN license by the start of fall quarter 2026, for the 2027 group','One year of LPN work, at least two days a week','2.5 GPA or higher in your practical nursing classes','No entrance exam is listed'],
 classNote:'Each class is 5 credits. The page lists no minimum grade for each one.',
 classes:[...edBio,'BIOL& 260 – Microbiology','NUTR& 101 – Nutrition','PSYC& 200 – Lifespan Psychology','CMST& 210, 220, 230 or ENGL& 102 – communication','Humanities, 10 credits'],
 submit:['Application, in the college’s online course','Unofficial transcripts','Copy of your LPN license','Signed statement of your LPN work']})
wa('LVN|Edmonds College|Lynnwood',{
 eligibility:['2.5 GPA or higher in the prerequisites','TEAS, or the NLN NEX, PAX or HESI. There is no cutoff. The college prefers about 58% or higher overall and above 50% in reading.','Six months of paid direct patient care in a licensed role, such as CNA'],
 classNote:'2.0 or better in each class, 5 credits each.',classes:edBio,
 submit:['Nursing application','Test results','Proof of your health care work']})
wa('ADN|Everett Community College|Everett',{
 eligibility:['3.0 GPA or higher in the required science classes','NLN NEX score in the 57th RN percentile or higher','A CNA is not required, but it earns points'],
 classNote:'C or better in each class. Finish the sciences by the deadline. The class list is on the college’s pathway map, terms 1 to 5, which this page does not name by number.',
 classes:['Required science classes','Other classes on the pathway map'],
 submit:['Application, in the college’s short online course','NEX score','Proof for points you claim, such as work, a license or a degree']})
wa('BSN|Gonzaga University|Spokane',{
 eligibility:['Apply as a high school senior. The school is not taking transfer students or current Gonzaga students.','3.0 GPA or higher in your first two years of college, to stay in the program','No nursing entrance exam is listed'],
 classNote:'You take the prerequisites at Gonzaga in your first two years, with C or better in each one. You may retake one class once.',
 classes:['No college classes needed to apply'],
 submit:['Gonzaga first-year application']})
wa('ADN|Grays Harbor College|Aberdeen',{
 eligibility:['2.5 GPA or higher','TEAS score of 59% or higher overall, from the last three years. You get two tries per calendar year.','Washington nursing assistant license or class certificate','Age 18 by the first day'],
 classNote:'C or better in each class, 5 credits each, finished by the end of spring quarter.',
 classes:['BIOL& 160 – General Biology with Lab','BIOL& 241 – Anatomy and Physiology I with Lab','BIOL& 242 – Anatomy and Physiology II with Lab','BIOL& 260 – Microbiology with Lab','CHEM& 121 – Introduction to Chemistry with Lab','ENGL& 101 – English Composition I','MATH& 146 – Introduction to Statistics','PSYC& 100 – General Psychology','PSYC& 200 – Lifespan Psychology'],
 also:['ENGL& 102, ENGL& 235 or CMST& 220 – communication, 5 credits','Humanities, 10 credits'],
 alsoNote:'You can take these during the program.',
 submit:['Nursing application','Transcripts by the first Monday in July','TEAS results by June 30','Nursing assistant license or certificate'],
 after:['Background checks','Vaccine records and TB test','American Heart Association BLS card','Health insurance']})
wa('LVN|Green River College|Auburn',{
 eligibility:['3.0 GPA or higher in the prerequisites. Most students who get in have 3.2 to 4.0.','American Heart Association BLS card','Age 18 within three months of finishing the program','No entrance exam or CNA is listed'],
 classNote:'2.5 or better in each class, 5 credits each. Classes do not expire. One may be in progress, but it earns no points.',
 classes:['BIOL& 160 – General Biology with Lab, or BIOL& 211','BIOL& 241 – Anatomy and Physiology I','BIOL& 242 – Anatomy and Physiology II','CMST& 101, 210, 220, 230 or 240 – Communication Studies','ENGL& 101 – English Composition','MATH& 146 – Introduction to Statistics, or MATH 256','NUTR& 101 – Nutrition','PSYC& 100 – General Psychology','PSYC& 200 – Lifespan Psychology'],
 submit:['College application','LPN application form','Transcript evaluation, for classes from outside Washington’s community colleges','Vaccine records and TB test'],
 after:['Orientation','Background check and drug screen, if the clinical site asks']})
const cptc=['CHEM& 121 – Introduction to Chemistry','BIOL& 160 – General Biology','BIOL& 241 – Human A & P 1 with Lab','BIOL& 242 – Human A & P 2 with Lab','ENGL& 101 – English Composition I','MATH& 146 – Introduction to Stats','PSYC& 100 – General Psychology']
const cptcDocs=['Online nursing application, finished in one sitting','Official transcripts','Printed vaccine records and TB test','American Heart Association BLS card','Proof of health insurance']
wa('LVN|Clover Park Technical College|Tacoma',{
 eligibility:['2.7 GPA or higher overall','No entrance exam is listed'],
 classNote:'C or better in each class, with a B- average. Each is 5 credits unless noted. Grades must be on your college transcript when you apply.',
 classes:[...cptc,'COLL 102 – College Success for All, 3 credits'],submit:cptcDocs})
wa('Bridge|Clover Park Technical College|Tacoma',{
 eligibility:['Active, unencumbered Washington or multistate LPN license','2.7 GPA or higher overall','No entrance exam is listed'],
 classNote:'C or better in each class, with a B- average. Each is 5 credits unless noted. Grades must be on your college transcript when you apply.',
 classes:[...cptc,'BIOL& 260 – Microbiology with Lab','NUTR& 101 – Nutrition','PSYC& 200 – Lifespan Psychology','COLL 102 – College Success for All, 3 credits'],
 submit:[...cptcDocs,'Copy of your LPN license','Work Experience Verification Form, if you claim points']})
wa('Bridge|Green River College|Auburn',{
 eligibility:['Active, unencumbered Washington LPN license','3.0 GPA or higher in the prerequisites','American Heart Association BLS card','No entrance exam is listed'],
 classNote:'2.5 or better in each class, 5 credits each. Classes do not expire. One may be in progress. This program leads to a BSN.',
 classes:['BIOL& 160 – General Biology with Lab, or BIOL& 211','BIOL& 241 – Human Anatomy and Physiology 1','BIOL& 242 – Human Anatomy and Physiology 2','BIOL& 260 – Microbiology','CHEM& 121 – Introduction to Chemistry','ENGL& 101 – English Composition I','PSYC& 100 – General Psychology','PSYC& 200 – Lifespan Psychology','MATH& 146 or MATH 256 – Statistics','CMST& 101, 210, 220, 230 or 240 – Communication Studies','NUTR& 101 – Nutrition','One humanities, fine arts or English class'],
 submit:['College application','LPN-BSN Application','Transcript evaluation, for classes from outside Washington’s community colleges','Vaccine records','Government photo ID'],
 after:['Background check and drug screen']})
wa('BSN|Heritage University|Toppenish',{
 eligibility:['3.0 GPA or higher overall','2.75 GPA or higher in the sciences','HESI A2 score of 75% or higher in each academic section, from the last two years','An interview, if the school asks'],
 classNote:'C+ or better in each class. C or better is fine for general chemistry and anatomy. These rules are for transfer students. The page gives subjects, not class numbers.',
 classes:['Introduction to General Chemistry with lab, 4 semester or 5 quarter credits','Organic and Biochemistry with lab, 4 semester or 5 quarter credits','Introduction to Biology with lab, 4 semester or 5 quarter credits','College English, 3 semester or 5 quarter credits','College Psychology or Sociology, 3 semester or 5 quarter credits'],
 submit:['NursingCAS application','Four short essays, 250 words each','HESI A2 scores','Background check waiver','Application Cover Sheet']})
wa('ADN|Highline College|Des Moines',{
 eligibility:['Finished Washington-approved nursing assistant class, or an active nursing assistant license, by the deadline. An LPN license also counts.','No overall GPA or entrance exam is listed'],
 classNote:'3.0 or better in each class. Statistics needs 2.7 or better. Each needs at least 4.5 credits. Classes have no time limit.',
 classes:['BIOL& 241 – Human Anatomy and Physiology I','BIOL& 242 – Human Anatomy and Physiology II','BIOL& 260 – Microbiology','CHEM& 131 – Introduction to Organic/Biochemistry','CMST& 210, 220 or 240 – communication','ENGL& 101, ENGL& 102 or ENGL& 235 – English','MATH& 146 – Introduction to Statistics','NUTR& 101 – Nutrition','PSYC& 200 – Lifespan Developmental Psychology'],
 submit:['College application, 1 to 2 weeks early','Nursing application and $45 fee','Nursing assistant certificate or license','Unofficial transcripts'],
 after:['Official transcripts within two weeks','Vaccine records','Background check','Two orientations']})
wa('ADN|Lake Washington Institute of Technology|Kirkland',{
 eligibility:['3.0 GPA or higher in the four sciences','3.0 GPA or higher in English, statistics and psychology','TEAS score of 70 or higher, from the last two years','Essay on campus, for the top 50 applicants'],
 classNote:'C or better in each class. Sciences and nutrition must be from the last 7 years.',
 classes:['BIOL& 241 – Anatomy and Physiology 1','BIOL& 242 – Anatomy and Physiology 2','BIOL& 260 – Microbiology','CHEM& 121 – Introduction to Chemistry','ENGL& 101 – English Composition 1','MATH& 146 – Introduction to Statistics','PSYC& 200 – Lifespan Psychology','NUTR& 101 – Nutrition','CMST& 220, 230 or 240 – Communications'],
 submit:['Online nursing application','Official transcripts from every school','TEAS score, sent by ATI'],
 after:['Background check','Vaccine records','American Heart Association BLS card','Nursing orientation']})
wa('ADN|Lower Columbia College|Longview',{
 eligibility:['2.8 GPA or higher in the required support classes','TEAS: 69% or higher in reading, 63.3% or higher in math, 45.8% or higher in science and 60% or higher in English','Current Washington or Oregon nursing assistant certification','Avant STAMP 4S language test, if English is not your first language'],
 classNote:'C or better in each class. The page does not give a class number for each subject, so ask for the list.',
 classes:['English composition','Statistics','General psychology','Lifespan psychology','General biology','Anatomy and physiology I and II','Microbiology','Chemistry','NUTR& 101 – Nutrition, 5 credits'],
 also:['ENGL& 102 – English Composition II, or CMST& 220 – Public Speaking, 5 credits','Humanities, 10 credits','One diversity class, 4 credits or more'],
 alsoNote:'You can take these before or after you are admitted.',
 submit:['Nursing application','TEAS score','Transcripts and evaluation request','Nursing assistant proof'],
 after:['Vaccine records and TB test','American Heart Association CPR card','First Aid card']})
wa('Bridge|Lower Columbia College|Longview',{
 eligibility:['Current, unencumbered Washington, Oregon or multistate LPN license','2.8 GPA or higher in the required support classes','TEAS: 69% or higher in reading, 63.3% or higher in math, 45.8% or higher in science and 60% or higher in English','Kaplan Fundamentals exam score of 58% or higher','For the online option: 1,000 hours of LPN work in the last three years'],
 classNote:'C or better in each class. The page does not give a class number for each subject, so ask for the list.',
 classes:['English composition','Statistics','General psychology','Lifespan psychology','General biology','Anatomy and physiology I and II','Microbiology','Chemistry','NUTR& 101 – Nutrition, 5 credits'],
 also:['NURS 209 – Nursing Success, 2 credits, for the campus option','ENGL& 102 – English Composition II, or CMST& 220 – Public Speaking, 5 credits','Humanities, 10 credits','One diversity class, 4 credits or more'],
 alsoNote:'Finish NURS 209 before your first clinical.',
 submit:['LPN2RN application','TEAS and Kaplan scores','Transcripts and evaluation request','LPN license'],
 after:['Vaccine records and TB test','American Heart Association CPR card']})
wa('BSN|Northwest University|Kirkland',{
 eligibility:['3.0 GPA or higher in the prerequisites','Acceptance to the university','Recorded interview, if you qualify','No entrance exam is listed'],
 classNote:'2.7 or better in the four core classes marked below. When you apply, up to six classes may be unfinished, and only one of those can be core.',
 classes:['SCIE 2203/1 – Human Anatomy and Physiology I with lab, 4 credits (core)','SCIE 2213/1 – Human Anatomy and Physiology II with lab, 4 credits (core)','SCIE 1213/1 – Survey of Organic and Biochemistry with lab, 4 credits (core)','PSYC 1013 – General Psychology, 3 credits (core)','SCIE 1333/1 – General Chemistry I with lab, 4 credits','SCIE 3104 – Microbiology, 4 credits','SCIE 2613 – Diet and Nutrition, 3 credits','MATH 1313 – Introduction to Statistics, 3 credits','PSYC 2563 – Lifespan Psychology, 3 credits','ENGL 1013 and ENGL 1023 – Composition I and II, 6 credits','COMM 1213 – Speech, 3 credits','One sociology class, 3 credits'],
 also:['BIBL 1053 – The Christian Scriptures','THEO 1093 – Foundations of Christian Faith','THEO 2063 – God and Society','THEO 2293 – Christian Vocation','UNIV 1091 – Life Together','General electives, 2 credits'],
 alsoNote:'The university lists these with the prerequisites. Ask which ones transfer students need.',
 submit:['University application','Nursing application','Self-analysis essay'],
 after:['Vaccine records and TB test']})
const olyDocs=['Online nursing application and $37 fee','Reflective statement, two pages or less','Resume, two pages or less','Official transcripts and evaluation request, for other colleges']
wa('ADN|Olympic College|Bremerton',{
 eligibility:['No overall GPA is listed','No entrance exam','A nursing assistant certificate is recommended, not required'],
 classNote:'2.0 or better in each class. Finish these three by March 31.',
 classes:['ENGL& 101 – English Composition I','CHEM& 121 – Introduction to Chemistry','BIOL& 241 – Anatomy and Physiology I'],
 also:['BIOL& 242 – Anatomy and Physiology II, by the end of spring','BIOL& 260 – Microbiology, by the end of summer','NURSE 151 – Dosage Calculations and NURSE 152 – Pharmacology, 2.2 or better, by the end of summer','PSYC& 100 or PSYC 102 – psychology'],
 alsoNote:'Finish these before you start.',
 submit:olyDocs})
wa('Bridge|Olympic College|Bremerton',{
 eligibility:['Current, unencumbered Washington LPN license','No overall GPA or entrance exam is listed'],
 classNote:'2.0 or better in each class, finished by August 31. You get three tries, and the latest grade counts.',
 classes:['ENGL& 101 – English Composition I','CHEM& 121 – Introduction to Chemistry','BIOL& 241 – Anatomy and Physiology I','BIOL& 242 – Anatomy and Physiology II','BIOL& 260 – Microbiology','PSYC& 100 – General Psychology, or PSYC& 102 – Psychology of Adjustment','NURSE 151 – Dosage Calculation and NURSE 152 – Pharmacology, 2.2 or better, or NURSE 150 in fall'],
 submit:[...olyDocs,'Proof of your LPN license'],after:['Orientation']})
wa('LVN|Olympic College|Bremerton',{
 eligibility:['No overall GPA or entrance exam is listed'],
 classNote:'2.0 or better in each class, finished by August 31.',
 classes:['ENGL& 101 – English Composition I','PSYC& 100 – Introduction to Psychology','BIOL& 241 – Anatomy and Physiology I. CHEM& 121 and BIOL& 160 come first.'],
 also:['BIOL& 242 – Anatomy and Physiology II. The page lists both 2.0 and 2.2, so aim for 2.2 or better.','NURSE 150 – Applied Pharmacology and Dosage Calculations, or both NURSE 151 and NURSE 152, 2.2 or better'],
 alsoNote:'You need these to start, not to apply.',
 submit:olyDocs})
wa('BSN|Pacific Lutheran University|Lynnwood',{
 eligibility:['3.0 GPA or higher overall','A bachelor’s degree in another field, or at least 60 semester credits','No entrance exam is listed'],
 classNote:'B- or better in each class. Sciences must be from the last six years when you start.',
 classes:['BIOL 205 – Human Anatomy and Physiology I with Lab, 4 credits','BIOL 206 – Human Anatomy and Physiology II with Lab, 4 credits','BIOL 201 – Intro to Microbiology with Lab, 4 credits','CHEM 105 – Chemistry of Life, 4 credits','PSYC 320 – Development Across the Lifespan, 4 credits','STAT 231 – Introductory Statistics, 4 credits','NURA 120 – Nutrition in Healthcare, 1 credit'],
 submit:['The online application']})
wa('BSN|Pacific Lutheran University|Tacoma',{
 eligibility:['3.0 GPA or higher overall','3.0 GPA or higher in the prerequisites','From high school: 3.4 weighted GPA or higher','No entrance exam is listed'],
 classNote:'2.5 (B-) or better in each class. Sciences must be from the last 6 years.',
 classes:['BIOL 205 – Anatomy and Physiology I with lab','BIOL 206 – Anatomy and Physiology II with lab','CHEM 105 – Chemistry of Life (Organic and Biochemistry)','BIOL 201 – Microbiology with lab','PSYC 320 – Developmental Psychology: Lifespan','STAT 231, 232 or 233 – statistics','NURS 120 – Nutrition'],
 submit:['The transfer or first-year application','Prerequisite Review Form, if a class is not on the school’s list'],
 after:['Background check']})
wa('ADN|Peninsula College|Port Angeles',{
 eligibility:['3.0 GPA or higher across anatomy and physiology I and II, microbiology and chemistry','TEAS: 64% or higher overall, 69% or higher in reading, 63.3% or higher in math, 45.8% or higher in science and 60% or higher in English to earn points. You get two tries per cycle.','Join the college’s nursing application group first'],
 classNote:'2.0 or better in each class, finished by spring quarter. The page names only these. The full list is in the college catalog.',
 classes:['BIO 241L – Anatomy and Physiology I with lab','BIO 242L – Anatomy and Physiology II with lab','BIO 260L – Microbiology with lab','CHEM 121L – Chemistry with lab','Humanities, 10 credits','Other classes in the college catalog'],
 submit:['Application, in the college’s online course','TEAS scores','Essay','Resume','Health care license, if you have one'],
 after:['Vaccine records','Background check','American Heart Association CPR card']})
const pierce=['CHEM& 121 – Introduction to Chemistry with lab','BIOL& 241 – Human A&P 1 with lab','BIOL& 242 – Human A&P 2 with lab','BIOL& 260 – Microbiology with lab','ENGL& 101 – English Composition I','PSYC& 200 – Lifespan Psychology']
const pierceNote='3.0 (B) or better in each class. Classes do not expire. MATH& 146 – Introduction to Statistics is also required from January 2028.'
const pierceDocs=['Pierce College application','Online nursing application','Official transcripts from other colleges','Resume, on the college’s template']
wa('ADN|Pierce College District|Puyallup',{
 eligibility:['No overall GPA or entrance exam is listed','A nursing assistant certificate is recommended, not required'],
 classNote:pierceNote,classes:pierce,submit:pierceDocs})
wa('Bridge|Pierce College District|Puyallup',{
 eligibility:['Active, unencumbered Washington LPN license','No overall GPA or entrance exam is listed'],
 classNote:pierceNote,classes:pierce,submit:[...pierceDocs,'LPN license, later in the process']})
wa("Bridge|Saint Martin's University|Lacey",{
 eligibility:['Unrestricted Washington LPN license','3.0 GPA or higher overall','3.0 GPA or higher in the prerequisite sciences','No entrance exam is listed'],
 classNote:'B or better in the sciences. You may repeat one science class once. This program leads to a BSN.',
 classes:['BIO 121 – Human Biology','BIO 228/328 – Human Anatomy and Physiology I','BIO 229/329 – Human Anatomy and Physiology II','BIO 251 – Microbiology for Applied Health','CHM 121 – Introduction to Chemistry','MTH 101 – Intermediate Algebra','MTH 201 – Introduction to Statistics','NUR 203 – Human Nutrition','PSY 101 – Introduction to Psychology','PSY 215 – Lifespan Development'],
 submit:['The online application'],
 after:['Background check and drug screen','Vaccine records']})
wa('BSN|Seattle Pacific University|Seattle',{
 eligibility:['Transfer students: 3.5 GPA or higher in the prerequisites','Current Seattle Pacific students: 2.85 GPA or higher','Four prerequisites finished when you apply, including two sciences','No TEAS'],
 classNote:'C or better in each class. You may repeat up to two. The page gives science class numbers without names, and does not list all nine classes.',
 classes:['Two of these sciences: BIO 2129, BIO 2130, BIO 3351, CHM 1310 or CHM 1360','Two more prerequisites from the school’s list'],
 submit:['Nursing application','Short statement on why you chose nursing','Work or volunteer hours and awards from the last three years','One professional reference','Official transcripts, for transfer students']})
wa('BSN|Seattle University|Seattle',{
 eligibility:['3.0 GPA or higher overall','3.0 GPA or higher in the prerequisites','7 of the 10 prerequisites done by the end of fall, including math and one of microbiology or anatomy','90 quarter credits, or a transfer or bachelor’s degree','No entrance exam is listed'],
 classNote:'2.0 or better in each class. Sciences and statistics must be from the last 5 years, and math, psychology and nutrition from the last 10. You may repeat up to two.',
 classes:['MATH 1024 – College Algebra for Business, or Precalculus or higher','MATH 1210 – Statistics','BIOL 1100 – Introductory Biology','CHEM 1200 – Introductory Chemistry','BIOL 2200 – Anatomy and Physiology I','BIOL 2210 – Anatomy and Physiology II','BIOL 2100 – Microbiology','PSYC 1200 – Introductory Psychology','PSYC 3220 – Lifespan Growth and Development','NURS 3705 – Nutrition'],
 submit:['The online application','Transcripts']})
const shore=['ENGL& 101 or ENGL& 102 – English Composition','MATH& 146 – Intro to Statistics','PSYC& 200 – Lifespan Psychology','NUTR& 101 – Nutrition','CHEM& 121 – Intro to Chemistry','BIOL& 241 – Human Anatomy and Physiology I','BIOL& 242 – Human Anatomy and Physiology II','BIOL& 260 – Microbiology']
wa('ADN|Shoreline Community College|Seattle',{
 eligibility:['TEAS score of 70% or higher in each section, or NLN NEX RN score of 145 or higher, from the last year. The NEX counts only through fall 2027.','A CNA is not required, but the work earns points'],
 classNote:'2.0 or better in each class. Sciences must be from the last 10 years.',
 classes:shore,
 submit:['Nursing application and $20 fee, in one sitting','TEAS or NEX score report','Proof of classes in progress','Course Equivalence Form and official transcripts, in step 2']})
wa('Bridge|Shoreline Community College|Seattle',{
 eligibility:['Current Washington LPN license','One year of LPN work','TEAS or NLN NEX score, starting with fall 2027. The passing score listed for RN applicants is 70% or higher in each TEAS section, or 145 or higher on the NEX.'],
 classNote:'2.0 or better in each class. LPN applicants have no time limit on classes.',
 classes:shore,
 submit:['Nursing application and $20 fee, in one sitting','LPN license','Employment/Volunteer form','TEAS or NEX score report']})
const skagit=['CHEM& 121 – Chemistry','BIOL& 160 – General Biology','BIOL& 241 – A&P I','BIOL& 242 – A&P II','BIOL& 260 – Microbiology','NUTR& 101 – Nutrition','ENGL& 101 – Composition I','MATH& 146 – Statistics','PSYC& 100 – General Psychology','PSYC& 200 – Developmental Psychology','Humanities, 9 to 10 credits','ENGL& 102 – Composition II, or a listed match such as CMST& 210. This one is strongly recommended.']
wa('ADN|Skagit Valley College|Mount Vernon',{
 eligibility:['3.0 GPA or higher in the science classes','3.0 GPA or higher in the general education classes','Active nursing assistant (NAC) license. A pending one does not count.','American Heart Association BLS card','No entrance exam is listed'],
 classNote:'C or better in each class. Sciences must be from the last 10 years.',
 classes:skagit,
 submit:['Nursing application','Copy of your NAC license','Copy of your BLS card','Transcript evaluation, for other colleges. Allow four to six weeks.']})
wa('Bridge|Skagit Valley College|Mount Vernon',{
 eligibility:['Current, unencumbered Washington LPN license','The page does not list a separate GPA or exam for LPNs. Ask the school.'],
 classNote:'LPNs need the same classes as RN students. For them, it is C or better in each class, with sciences from the last 10 years.',
 classes:skagit})
const ww=['BIOL& 160 – General Biology with lab','BIOL& 241 – Human A&P I','BIOL& 242 – Human A&P II','BIOL& 260 – Microbiology','CHEM& 121 – Intro to Chemistry','ENGL& 101 – English Composition I','MATH& 146 – Intro to Statistics','NUTR& 101 – Nutrition','PSYC& 100 – General Psychology','PSYC& 200 – Lifespan Psychology']
const wwAlso=['ENGL& 102 or another communication class, 5 credits','Humanities, 10 credits']
wa('ADN|Walla Walla Community College|Walla Walla',{
 eligibility:['2.0 GPA or higher in your college classes','Nursing assistant certificate or finished class, by September 1','No entrance exam'],
 classNote:'2.0 or better in each class, 5 credits each. Finish them before fall.',
 classes:ww,also:wwAlso,alsoNote:'Finish these before your second year.',
 submit:['NursingCAS application','College application','Official transcripts, sent to NursingCAS','“What If” report from your college account'],
 after:['$200 deposit','Background check and drug screen','Vaccine records and TB test','BLS card']})
wa('Bridge|Walla Walla Community College|Walla Walla',{
 eligibility:['Washington or multistate LPN license','You finished nursing school in the last five years','2.0 GPA or higher in your college classes','No entrance exam is listed'],
 classNote:'2.0 or better in each class, 5 credits each. A program change may affect this option, so ask first.',
 classes:ww,also:wwAlso,alsoNote:'Finish these before your second year.',
 submit:['NursingCAS application, LPN to RN choice','College application','Official transcripts','Proof of LPN work'],
 after:['A meeting with the nursing office']})
wa('BSN|Walla Walla University|College Place',{
 eligibility:['3.0 GPA or higher overall','96 college credits by the start date','No entrance exam, per the nursing FAQ. An older page lists one, so ask.'],
 classNote:'C or better in classes you still have to finish. Sciences must be from the last 5 years. The page gives subjects, not class numbers, so ask for the Transfer Course guide.',
 classes:['Anatomy and Physiology','Chemistry','Microbiology','Nutrition','Psychology','English and general studies'],
 submit:['University application','Nursing application','Essays','Official transcripts']})
wa(['Richland','Spokane','Yakima'].map(c=>'BSN|Washington State University|'+c),{
 eligibility:['3.0 GPA or higher overall','3.0 GPA or higher in the prerequisites','TEAS score of 70 or higher, from the last year','60 semester or 90 quarter credits'],
 classNote:'C or better in each class. Up to three may be in progress when you apply. The page gives subjects, not class numbers.',
 classes:['Human Anatomy and Physiology with labs, 8 semester or 10 quarter credits','Chemistry with labs, 8 semester or 10 quarter credits','Microbiology with lab, 4 semester or 5 quarter credits','Statistics, 3 semester or 4 quarter credits','Human Nutrition, 3 semester or 4 quarter credits','Human Growth and Development, 3 semester or 4 quarter credits','Introduction to Psychology, 3 semester or 4 quarter credits','Introduction to Sociology, 3 semester or 4 quarter credits'],
 submit:['NursingCAS application','Official transcripts from every college','TEAS score','Contact details for references']})
wa('ADN|Yakima Valley College|Yakima',{
 eligibility:['2.5 GPA or higher in the prerequisites and supporting classes','TEAS from the last two years: 58.7% or higher overall, 69% or higher in reading, 63.3% or higher in math, 45.8% or higher in science and 60% or higher in English. Your last try counts.'],
 classNote:'C or better in each class.',
 classes:['CHEM& 121 – Introduction to Chemistry','MATH& 146 – Introduction to Statistics','BIOL& 160 – General Biology','BIOL& 241 – Human Anatomy and Physiology I','BIOL& 242 – Human Anatomy and Physiology II','BIOL& 260 – Microbiology','ENGL& 101 – English Composition I','ENGL 102 – English Composition II','NUTR& 101 – Human Nutrition','PSYC& 100 – General Psychology','PSYC& 200 – Lifespan Psychology'],
 also:['Humanities, 10 credits','Communication, 5 credits'],alsoNote:'Finish these before the fifth quarter.',
 submit:['Nursing application','Vaccine records, signed by a provider','Unofficial transcripts from every school','Health care license, if you claim points','BLS card, if you have one']})
wa('BSN|University of Washington|Seattle',{
 eligibility:['Three natural science classes with a 3.0 GPA or higher, or four with a 2.8 GPA or higher','2.0 GPA or higher in all college classes','100 hours of hands-on health care in one place, within three months, in the last year','90 quarter credits before you start','No entrance exam is listed'],
 classNote:'2.0 (C) or better in each class. These are the school’s sample class numbers, and matching classes count. You need a 2.8 GPA or higher across the six natural science subjects to start.',
 classes:['General chemistry, 5 to 10 credits: CHEM 120, 142, 152 or 162','Organic chemistry, 5 to 10 credits: CHEM 220 and 221, or CHEM 237, 238 and 239','Human anatomy, or anatomy and physiology I, 5 credits: NURS 301','Human physiology, or anatomy and physiology II, 5 credits: BIOL 118 and 119','General microbiology, 5 credits: MICROM 301 and 302','Nutrition, 4 credits: NUTR 200','Lifespan growth and development, 5 credits: NURS 201','Statistics, 3 to 4 credits: STAT 220, EDPSY 490 or QMETH 201','College math or logic, 4 to 5 credits: MATH 111, 120 or 124, or PHIL 115 or 120','English composition, 5 credits: ENGL 111, 121 or 131','One more writing class, 3 to 5 credits','Social science, 10 more credits','Arts and humanities, 15 credits'],
 submit:['Nursing application','Official transcripts from every college','Essays','One recommendation form','Descriptions of your health care, work and volunteer experience']})
const tcc=['ENGL& 101 – English Composition I, B or better','CHEM& 121 – Introduction to Inorganic Chemistry, or CHEM& 161 – General Chemistry with lab I, B or better','BIOL& 241 – Human Anatomy and Physiology I, B or better','BIOL& 242 – Human Anatomy and Physiology II, B or better','BIOL& 260 – General Microbiology, B or better','PSYC& 200 – Lifespan Psychology, B or better','PSYC& 100 – General Psychology, C or better','BIOL& 160 – General Cell Biology, or BIOL& 211 or 222, C or better','MATH& 146 – Statistics, C or better','NUTR& 101 – Nutrition, C or better','ENGL& 102, 103 or 235 – English, C or better','CMST& 101, 210, 220 or 240 – communication, C or better','Humanities, 5 credits, C or better']
const tccNote='Finish all 13 by the deadline. Classes do not expire, and you can retake them.'
wa('ADN|Tacoma Community College|Tacoma',{
 eligibility:['No overall GPA or entrance exam is listed','Health care experience is not required, but a license can earn points'],
 classNote:tccNote,classes:tcc,
 submit:['Nursing application','Unofficial transcripts from every college','Official transcripts from other colleges','Proof for points you claim, such as a license']})
wa('Bridge|Tacoma Community College|Tacoma',{
 eligibility:['Active, unencumbered LPN license','No overall GPA or entrance exam is listed'],
 classNote:tccNote,classes:tcc,
 submit:['Nursing application','LPN license','Unofficial transcripts from every college','Official transcripts from other colleges']})
wa("BSN|Saint Martin's University|Lacey",{
 eligibility:['3.0 GPA or higher overall','3.0 GPA or higher in the prerequisite sciences','From high school: three years of science, one with a lab, and math through algebra, with B or better','No entrance exam is listed'],
 classNote:'B or better in each class. You may repeat one science class once.',
 classes:['BIO 141 – Biology with lab, 4 credits','BIO 228/328 – Human Anatomy and Physiology I with lab, 4 credits','BIO 229/329 – Human Anatomy and Physiology II with lab, 4 credits','BIO 251 – Microbiology for Applied Health with lab, 4 credits','CHM 121 – Introduction to Chemistry with lab, 4 credits','MTH 101 – Intermediate Algebra, 3 credits, or placement','MTH 201 – Introduction to Statistics, 3 credits','NUR/EXS 203 – Human Nutrition, 3 credits','PSY 215 – Lifespan Development, 4 credits'],
 submit:['Saint Martin’s application with the nursing questions','Transcripts from every college','Resume, for transfer students','Two letters of recommendation, for transfer students'],
 after:waAfter})
wa('ADN|Seattle Central College|Seattle',{
 eligibility:['TEAS adjusted total score of 75% or higher, from the last 24 months. Scores are not rounded.','Active Washington nursing assistant (NA-C) certification','No overall GPA is listed'],
 classNote:'2.5 or better in each class, 5 credits each, finished before you apply.',
 classes:['BIOL& 160 – General Biology','BIOL& 241 – Human Anatomy and Physiology 1','BIOL& 242 – Human Anatomy and Physiology 2','BIOL& 260 – Microbiology','CHEM& 121 – Introduction to Chemistry','MATH& 146 – Introduction to Statistics','ENGL& 101 – English Composition','PSYC& 100 – General Psychology','PSYC& 200 – Lifespan Psychology'],
 also:['ENGL& 102 – English Composition II','HUM 105 – Intercultural Communications','PHIL 102, 110 or 111 – humanities'],alsoNote:'Finish these by the end of the fifth quarter.',
 submit:['Online nursing application','Transcript evaluation, for other colleges. Allow up to 10 weeks.','Criminal History Disclosure form','TEAS score','Nursing assistant certification'],
 after:[...waAfter,'Health insurance']})
wa('ADN|South Puget Sound Community College|Olympia',{
 eligibility:['No overall GPA or entrance exam is listed'],
 classNote:'Each class is 5 credits.',
 classes:['BIOL& 241 – Human A & P 1, B+ or better','BIOL& 242 – Human A & P 2, B+ or better','BIOL& 260 – Microbiology, B or better','CHEM& 121 – Introduction to Chemistry, B or better','ENGL& 101 – English Composition I, B or better','MATH& 146 – Introduction to Statistics, B or better','PSYC& 200 – Lifespan Psychology, B or better'],
 submit:['College application','Nursing Program Application and $35 fee','Unofficial transcripts'],
 after:['Official transcripts','Vaccine records','Background check']})
wa('ADN|Spokane Community College|Spokane',{
 eligibility:['3.0 GPA or higher in these classes','Seven-hour Washington HIV and bloodborne pathogens class','No entrance exam is listed'],
 classNote:'2.5 or better in each class. The highest grade counts. Sciences and statistics must be from the last ten years. This is from an older college document, so ask for current rules.',
 classes:['BIOL 160 – General Biology with Lab','BIOL 241 – Human Anatomy and Physiology','BIOL 242 – Human Anatomy and Physiology','BIOL 260 – Microbiology','CHEM 121 – Intro to Chemistry with Lab','ENGL 101 – English Composition','MATH 146 – Introduction to Stats','PSYC 100 – General Psychology','PSYC 200 – Lifespan Psychology'],
 also:['CMST 227 – Intercultural Communication','ENGL 102 – Composition II','HUM 101 – Intro to Humanities, or another listed humanities class'],alsoNote:'Finish these before you start the program.',
 submit:['Signed admission requirements form'],
 after:waAfter})
wa('LVN|Spokane Community College|Spokane',{
 eligibility:['The document we could open shows only how points are scored. Ask the college for its GPA and exam rules.'],
 classNote:'These three classes count for points. Ask for the full class list.',
 classes:['BIOL 241 – Anatomy and Physiology 1','BIOL 242 – Anatomy and Physiology 2','PSYC 100 – General Psychology'],
 submit:['Points worksheet','Proof of work or volunteer hours, if you claim points']})
wa('ADN|Wenatchee Valley College|Wenatchee',{
 eligibility:['TEAS, with a minimum score in each subject. The page does not list the scores.','Nursing assistant class certificate, or a current Washington NA-C license','Age 18 by the first day'],
 classNote:'C or better in each class. The class list is in the college’s prerequisites document, which we could not open.',
 classes:['See “ADN Prerequisites” on the nursing admission page'],
 submit:['Nursing application','TEAS score report with your name','Nursing assistant proof','Official transcripts from other colleges']})
// Idaho
const idh=(name,lists)=>need([].concat(name).map(n=>'ID|'+n),lists)
idh('LVN|College of Western Idaho|Nampa',{
 eligibility:['Kaplan Nursing Admissions Exam score above 60%, from the last five years. You get two tries a year.','A CNA is not required, but it can earn points','No minimum GPA is listed'],
 classNote:'C or better in each class. Math and sciences must be from the last seven years.',
 classes:['HLTH 101 – Medical Terminology','GEM 3 – Mathematical Ways of Knowing','One science choice: BIOL 127 – Human Structure and Function with lab','Or BIOL 226, BIOL 227 and BIOL 228 with labs','Or MMBS 111, BIOL 227 and BIOL 228 with labs'],
 also:['ENGL 101 – English','PSYC 101 – psychology'],alsoNote:'You need these to graduate. Finishing them early earns points.',
 submit:['Signed application, in a sealed envelope','Kaplan results','Copies of certificates, if you have any','In-Progress Course Verification form, if you are still in a class'],
 after:['Background check']})
idh('ADN|College of Western Idaho|Nampa',{
 eligibility:['Kaplan Nursing Admissions Exam. No passing score is listed. It is worth up to 10 points.','Two professional references','No minimum GPA is listed. Math and science grades earn points.'],
 classNote:'You do not have to finish these to apply. Each one finished or in progress earns points.',
 classes:['GEM 3 – math','BIOL 227 and 227L – Human Anatomy and Physiology I with lab','BIOL 228 and 228L – Human Anatomy and Physiology II with lab','MMBS 111 – Introductory Microbiology, or MMBS 250 – General Microbiology, with lab','ENGL 101 – Writing and Rhetoric I','ENGL 102 – Writing and Rhetoric II','PHIL 103 – Introduction to Ethics, or PHIL 123 – Artificial Intelligence and Ethics','PSYC 101 – Introduction to Psychology','SOC 101 – Introduction to Sociology','One global class: HLTH 280, HLTH 115 or MMBS 106'],
 submit:['Application, in a sealed envelope','Kaplan results','Two professional references','Copies of certificates, if you have any']})
idh('BSN|Boise State University|Boise',{
 eligibility:['2.5 GPA or higher in all college classes','3.0 GPA or higher in the classes marked “3.0 group”','An interview','No entrance exam is listed'],
 classNote:'C or better in each class.',
 classes:['ENGL 101 – Introduction to College Writing','ENGL 102 – Introduction to College Writing and Research','PSYC 101 – General Psychology','BIOL 227 – Human Anatomy and Physiology (3.0 group)','BIOL 228 – Human Anatomy and Physiology II (3.0 group)','CHEM 101 and 101L – Essentials of Chemistry, or CHEM 111 and 111L – General Chemistry (3.0 group)','HLTH 207 – Nutrition (3.0 group)','MATH 153 – Statistical Reasoning, or MATH 254 – Introduction to Statistics (3.0 group)'],
 also:['BIOL 205 – Introductory Microbiology','HLTH 300 – Pathophysiology','SOC 101, SOC 102, SOC 230, SOCWRK 101 or HLTH 110'],alsoNote:'These can be in progress when you apply.',
 submit:['Nursing application and $20 fee'],
 after:['Intent to Enroll form and $100 fee','Background check and drug and alcohol test','Final transcripts']})
idh('BSN|Brigham Young University-Idaho|Rexburg',{
 eligibility:['You must already be a student at the university','3.4 GPA or higher in the core classes','3.0 GPA or higher overall','No TEAS is listed'],
 classNote:'The core classes can be in progress when you apply. The page gives class numbers without names.',
 classes:['CHEM 101 and 101L – chemistry with lab, C- or better','BIO 264 and 264L – anatomy and physiology with lab, B- or better','BIO 265 and 265L – anatomy and physiology with lab, B- or better'],
 also:['NURS 105. From spring 2027, PUBH 240 replaces it.','MATH 221B','NUTR 150','BIO 381','BIO 221','BIO 222'],alsoNote:'C- or better in each one, finished before you start.',
 submit:['Online application form','Vaccine records and TB blood test','Physical exam form','American Heart Association BLS card','Photo','Resume','Two recommendations, one personal and one professional','Unofficial transcripts'],
 after:['Ten-panel drug test']})
idh('ADN|Carrington College|Boise',{
 eligibility:['TEAS combined score of 58% or higher','Current Idaho LPN license, or a multistate license that includes Idaho','Age 18 or older','Current CPR card'],
 classNote:'In Boise, this program is only for LPNs. We found no prerequisite classes listed, so ask an advisor to confirm.',classes:['No prerequisite classes listed']})
idh('LVN|Carrington College|Boise',{
 eligibility:['TEAS combined score of 53% or higher','Age 18 or older','Current CPR card'],
 classNote:'We found no prerequisite classes listed for this program. Ask an advisor to confirm.',classes:['No prerequisite classes listed'],
 after:['Background check and drug screen']})
const ceiAfter=['American Heart Association BLS card','QuantiFERON TB blood test','Health insurance','Orientation and a one-day bootcamp']
idh('ADN|College of Eastern Idaho|Idaho Falls',{
 eligibility:['3.0 GPA or higher in the prerequisites','One of these: TEAS 62% or higher, ACT 22 or higher, or SAT 1100 or higher','Current CNA, LPN license, or NUR 101 with C+ or better'],
 classNote:'C+ or better in each class. Science must be from the last 5 years and math from the last 10. These rules are from the January 2025 guide.',
 classes:['ENGL 101 – Writing and Rhetoric 1, 3 credits','MATH 153 – Statistical Reasoning, 3 credits','PSYC 101 or SOC 101 – psychology or sociology, 3 credits','BIO 227 – Anatomy and Physiology 1 with lab, 4 credits','MICRO 111 – Intro to Microbiology with lab, 4 credits'],
 also:['ENGL 102 – Writing and Rhetoric 2, 3 credits','COMM 101 – Fundamentals of Oral Communication, 3 credits','BIO 228 – Anatomy and Physiology 2 with lab, 4 credits','ENGL 175 – Literature and Ideas, or another arts class, 3 credits'],alsoNote:'You need these only for the alternative schedule.',
 submit:['Nursing application','Background check','One signed recommendation letter from an employer','TEAS, ACT or SAT score','Vaccine records','Physical exam form','CNA or LPN proof'],
 after:ceiAfter})
idh('LVN|College of Eastern Idaho|Idaho Falls',{
 eligibility:['2.5 high school GPA or higher, or college GPA if you have six or more credits','One of these: TEAS 60% or higher, ACT 22 or higher, or SAT 1100 or higher','High school diploma or GED','Age 18 by the second semester'],
 classNote:'The guide lists no required classes. These rules are from the December 2024 guide.',classes:['NUR 101 or a CNA is recommended, not required'],
 submit:['Nursing application','Background check','Vaccine records','Physical exam form','TEAS, ACT or SAT score'],
 after:['American Heart Association or Red Cross BLS card','QuantiFERON TB blood test','Health insurance','Orientation and a one-day bootcamp']})
const csiAfter=['Physical exam','American Heart Association BLS card','Vaccine records and TB test','Health insurance','Orientation in person']
idh('ADN|College of Southern Idaho|Twin Falls',{
 eligibility:['3.0 GPA or higher in the prerequisites','TEAS score of 58.7% or higher, from the last six months. You get three tries, two weeks apart.','Current CNA','Age 18 or older','Current student at the college'],
 classNote:'C or better in each class. Math and science must be from the last five years.',
 classes:['BIOL 227 – Human Anatomy and Physiology 1 with lab','ALLH 220 – Fundamentals of Nutrition','MATH 143 – Precalculus I: Algebra, or MATH 254 – Statistical Reasoning','PSYC 101 – Introduction to Psychology','One general education speech class (COMM)'],
 submit:['Online program application','Copy of your CNA','Unofficial transcripts','TEAS score report'],after:csiAfter})
idh('LVN|College of Southern Idaho|Twin Falls',{
 eligibility:['2.5 GPA or higher in prerequisites you have finished','TEAS score of 58.7% or higher, from the last six months. You get three tries, two weeks apart.','Current CNA, or NURP 103 – Introduction to Practical Nursing'],
 classNote:'C or better in each class. Math and science must be from the last five years.',
 classes:['MATH 123 – Math in Modern Society. Required from fall 2027.','BIOL 105 and 105L – Human Structure and Function with lab','ENGL 101 – English Composition','PSYC 101 – General Psychology','NURP 103 – Introduction to Practical Nursing. Required for everyone from fall 2027.'],
 submit:['Online program application','Copy of your CNA','Unofficial transcripts','TEAS score report'],after:['Background check',...csiAfter]})
const unitekId={
 eligibility:['Age 17 or older','High school diploma or GED','A passing score on the entrance exam. The school does not list the exam or the score.','An interview with admissions'],
 classNote:'The school’s pages list no prerequisite classes. Ask the campus to confirm.',classes:['No prerequisite classes listed'],
 submit:['The online application','Proof of high school completion','Valid ID','Social Security number or tax ID number']}
idh(['BSN|Unitek College of Nursing|Boise','BSN|Unitek College of Nursing|Idaho Falls','LVN|Unitek College of Nursing|Boise','LVN|Unitek College of Nursing|Idaho Falls'],unitekId)
idh('MSN|Unitek College of Nursing|Boise',{
 eligibility:['The school’s page says this program has stopped taking new students, but it also lists a next start date. Call before you plan on it.','A bachelor’s degree in another field','HESI, unless your college GPA is 3.0 or higher. No passing score is listed.'],
 classNote:'The page asks for prerequisite classes but does not name them.',classes:['Ask the school for the class list'],
 submit:['The online application','Transcripts for your bachelor’s degree and prerequisites']})
idh('ADN|Idaho State University|Pocatello',{
 eligibility:['TEAS from the last 12 months. No passing score is listed. You get two tries, 30 days apart.','No minimum GPA is listed. GPA counts in the ranking.'],
 classNote:'C or better in each class. The page suggests three semesters.',
 classes:['ENGL 1101 – Writing and Rhetoric I, 3 credits','ENGL 1102 – Writing and Rhetoric II, 3 credits','COMM 1101 – Fundamentals of Oral Communication, 3 credits','BIOL 2227 – Human Anatomy and Physiology 1 with lab, 4 credits','BIOL 2228 – Human Anatomy and Physiology 2 with lab, 4 credits','PSYC 1101 – Introduction to Psychology, 3 credits','NTD 2239 – Nutrition, or NTD 3340, 3 credits','MATH 1153 – Statistical Reasoning, 3 credits','HO 2208 – Introduction to Pathology, or BIOL 2229 – Introduction to Pathobiology, 3 credits','One more social science class, not psychology, 3 credits, D- or better'],
 submit:['Online application and $35 fee','Application checklist','Advising Signature Form','Proof of direct patient care experience, if you have it','TEAS score']})
idh('LVN|Idaho State University|Pocatello',{
 eligibility:['2.0 GPA or higher overall','TEAS from the last 12 months. No passing score is listed. You get two tries, 30 days apart.','Current CNA card, or military medic record','Current CPR card'],
 classNote:'C or better in each class. The page gives class numbers without names.',
 classes:['HO 1111, or BIOL 2227 and BIOL 2228 with labs – anatomy and physiology','ENGL 1101 – English composition','LLIB 1115 – library class','Online dosage calculation math class'],
 submit:['Online application and $35 fee','Application checklist','Advising Signature Form','Proof of direct patient care experience, if you have it','TEAS score']})
const lcRule=['2.5 GPA or higher in all college classes','2.75 GPA or higher in anatomy, chemistry, microbiology and statistics','No entrance exam'],lcClasses=['Anatomy and Physiology I with lab','Anatomy and Physiology II with lab','Chemistry with lab','Microbiology with lab','Statistics','Nutrition','Written and oral communication']
const lcNote='C or better in each class. The page gives subjects, not class numbers.'
idh('BSN|Lewis-Clark State College|Lewiston',{
 eligibility:[...lcRule,'A nursing assistant class or LPN license, by August 1 for fall or January 1 for spring'],
 classNote:lcNote+' Classes have no age limit.',classes:lcClasses,
 submit:['NursingCAS application and $65 fee','Official transcripts from every college'],after:['Background check','Health records']})
idh('Bridge|Lewis-Clark State College|Lewiston',{
 eligibility:['Active, unencumbered LPN or LVN license',...lcRule.slice(0,2),'No entrance exam is listed'],
 classNote:lcNote+' This program leads to a BSN.',classes:lcClasses.slice(0,6),
 submit:['NursingCAS application and $65 fee','Official transcripts from every college'],after:['Background check','Health records']})
idh("ADN|North Idaho College|Coeur D'alene",{
 eligibility:['3.0 GPA or higher in the degree classes','TEAS adjusted score of 58.7% or higher'],
 classNote:'C or better in each class.',
 classes:['ENGL-101 – English','BIOL-227 – anatomy and physiology I','PSYC-101 – psychology','COMM-101 – communication','One college math class that meets degree rules'],
 submit:['College application','Nursing program application','Official college transcripts','TEAS results'],after:['Background check']})
idh("LVN|North Idaho College|Coeur D'alene",{
 eligibility:['2.5 GPA or higher in the program classes','TEAS results. No passing score is listed.','Current CNA from any state'],
 classNote:'C or better in each class. Lab science and medical terminology must be from the last seven years.',
 classes:['CAOT-179 – Medical Terminology','PHAR-150 – Introduction to Pharmacology','ENGL-101 – English Composition','MCTE-102 – Computational Skills for Allied Health','BIOL-175 – Human Biology','PSYC-101 – Introduction to Psychology'],
 submit:['Practical nursing application','CNA certificate','TEAS results'],after:['Background check']})
idh('BSN|Northwest Nazarene University|Nampa',{
 eligibility:['3.0 GPA or higher','A meeting with a nursing advisor','Age 18 to start','No entrance exam is listed'],
 classNote:'C or better in each class.',
 classes:['BIOL2010 and 2010L – Human Anatomy and Physiology I with lab, 4 credits','BIOL2030 and 2030L – Human Anatomy and Physiology II with lab, 4 credits','BIOL2420 and 2420L – Microbiology with lab, 4 credits','BIOL3820 – Pathophysiology, 3 credits','MATH2240, or PSYC3640 with PSYC2245L – statistics, 3 to 4 credits','PSYC2100 – Lifespan Development, 3 credits. This one is strongly recommended.'],
 submit:['University application','BSN application, after your advisor approves','Unofficial transcripts, then official ones','Background check']})
// Alaska
const ak=(name,lists)=>need([].concat(name).map(n=>'AK|'+n),lists)
const uaaAfter=['Vaccine records','BLS card','Background check and drug screen','Health insurance']
ak('ADN|University of Alaska Anchorage|Anchorage',{
 eligibility:['2.0 GPA or higher in the prerequisites','TEAS overall score of 58.7 or higher, from the last 36 months. The highest score counts.','Kira video interview'],
 classNote:'C or better in each class by the deadline.',
 classes:['BIOL A111 – Anatomy and Physiology I with lab','WRTG A111 – Writing Across Contexts','PSY A150 – Lifespan Development','MATH A105 – Intermediate Algebra, or high school algebra with an ALEKS score of 55 or higher','CHEM 054 or higher, or high school chemistry with C or better'],
 also:['BIOL A112 and A112L – Anatomy and Physiology II with lab','BIOL A240 and A240L – Introductory Microbiology for Health Sciences with lab','WRTG A211, A212, A213, A214 or A2W – writing','COMM A111, A235, A237 or A241 – communication'],alsoNote:'Finish these by the start of the program.',
 submit:['NursingCAS application','TEAS score','Kira interview'],after:uaaAfter})
ak(['Anchorage','Fairbanks'].map(c=>'BSN|University of Alaska Anchorage|'+c),{
 eligibility:['3.0 GPA or higher in the prerequisites','TEAS overall score of 58.7 or higher, from the last 36 months. The highest score counts.','Kira video interview'],
 classNote:'C or better in each class by the deadline.',
 classes:['BIOL A111 and A111L – Anatomy and Physiology I with lab','BIOL A112 and A112L – Anatomy and Physiology II with lab','CHEM A103 – Intro General Chemistry','CHEM A104 – Intro to Organic and Biochemistry','WRTG A111 – Writing Across Contexts','WRTG A211, A212, A213, A214 or A2W – writing','PSY A150 – Lifespan Development','MATH A121 or MATH A151, or an ALEKS score of 65 or higher','PHIL A101, PHIL A201 or ENGL A120 – reasoning'],
 also:['BIOL A240 and A240L – Microbiology with lab','PHIL A301, A302 or A305 – ethics','DN A203 – Nutrition for Health Sciences','STAT A200 – statistics'],alsoNote:'Finish these by the start of the program.',
 submit:['NursingCAS application','TEAS score','Kira interview'],after:uaaAfter})
const apu=['HS 20500 – Culturally Safe Healthcare: Inquiry and Practice. Take this one at the university.','SC 16100 – Principles of Biology I','SC 17000 – Principles of Chemistry I','SC 26000 – Human Anatomy and Physiology I','SC 26200 – Human Anatomy and Physiology II','MT 11000 – Algebra for Health Sciences','PY 21500 – Lifespan Human Development','WRIT 10100 – Writing and Research I: Argumentation']
ak('ADN|Alaska Pacific University|Anchorage',{
 eligibility:['2.5 GPA or higher overall','3.0 GPA or higher in the prerequisites','An interview, if you are selected','No entrance exam is listed'],
 classNote:'C or better in each class, from the last 10 years, 4 credits each. Finish them by the deadline.',classes:apu,
 submit:['University application and fee','Official college transcripts','High school transcript, if you have under 24 college credits','Cover letter','Resume','Prerequisite course inventory']})
ak('Bridge|Alaska Pacific University|Anchorage',{
 eligibility:['Unencumbered Alaska LPN license','2.5 GPA or higher overall','High school diploma or GED','You finished an accredited practical nursing program','No entrance exam is listed'],
 classNote:'C or better in each class, from the last 10 years, 4 credits each.',classes:apu,
 also:['NUR 11500 – LPN to RN Transition'],alsoNote:'Take this after you get in, before nursing classes.',
 submit:['Online application','Official transcripts from every school','High school transcript, if you have under 24 college credits','Cover letter','Resume','Your first choice of clinical site']})
ak('LVN|Alaska Pacific University|Anchorage',{
 eligibility:['2.5 GPA or higher overall','Health care experience, such as CNA, medical assistant, health aide, EMT or paramedic','An interview','No entrance exam is listed'],
 classNote:'C or better in each class, from the last 10 years.',
 classes:['HS 20500 – Culturally Safe Healthcare, 4 credits','SC 26000 – Human Anatomy and Physiology with lab, 4 credits'],
 submit:['Application and $35 fee','College transcripts','High school transcript, if you have under 24 college credits','Proof of health care experience']})
ak('LVN|UAF Community and Technical College|Fairbanks',{
 eligibility:['An interview','No minimum GPA or entrance exam is listed'],
 classNote:'You do not take these first. You need to place into them.',
 classes:['WRTG F111X – college writing placement','MATH F105 – math placement'],
 submit:['LPN program application','Vaccine records and two-step TB test','American Heart Association CPR and first aid cards','Alaska State Troopers background check']})
// Hawaii
const hi=(name,lists)=>need([].concat(name).map(n=>'HI|'+n),lists)
hi('ADN|Kapiʻolani Community College|Honolulu',{
 eligibility:['2.5 GPA or higher in the prerequisites and co-requisites, not counting chemistry','TEAS adjusted total score of 65% or higher, from the last 3 years, taken at a testing center. An internal checklist on the form mentions 78%, so ask.','2.0 GPA or higher at the college, if you study there'],
 classNote:'C or better in each class. There is no time limit. The form gives class numbers without names.',
 classes:['PHYL 141 with lab – anatomy and physiology I','PHYL 142 with lab – anatomy and physiology II','MICR 130 – microbiology','Chemistry: one year in high school, or one 3-credit college class','ENG 100 – English','MATH 100 or higher – math','HDFS 230 – human development','PSY 100 or ANTH 200 – psychology or anthropology'],
 also:['PHRM 203 – General Pharmacology','One humanities class'],alsoNote:'These are co-requisites.',
 submit:['UH System Application Form','TEAS score profile, plus the official report from ATI','Transcripts, with prerequisites highlighted','“MyPlan” essay','Stamped envelope addressed to you']})
hi('LVN|Kapiolani Community College|Honolulu',{
 eligibility:['2.5 GPA or higher in the prerequisites','2.0 GPA or higher at the college, if you study there','TEAS, taken at a testing center. No passing score is listed on the page.','Hawaii-approved nurse aide class of 135 hours or more, or nurse aide work'],
 classNote:'C or better in each class. Sciences must be from the last five years. The full list is in the college’s PRCN Curriculum PDF.',
 classes:['ZOOL/PHYL 141 – Human Anatomy and Physiology I','ZOOL/PHYL 142 – Human Anatomy and Physiology II','PHRM 203 – General Pharmacology','English','Math','Medical terminology, 15 hours'],
 submit:['UH System Application Form','Application checklist for the PRCN program','TEAS score','Nurse aide proof']})
const hcc=['PHYL 141 and 141L – Human Anatomy and Physiology I with lab, 4 credits','PHYL 142 and 142L – Human Anatomy and Physiology II with lab, 4 credits','MICR 130 – Microbiology, 3 credits','MICR 140L – Microbiology Lab, 1 to 2 credits','ENG 100 – Composition I, 3 credits','HDFS 230 – Human Development, 3 credits','MATH 100 – Survey of Mathematics or higher, 3 credits. MATH 120 does not count.']
const hccRule=['2.0 GPA or higher overall','TEAS adjusted score of 58.7% or higher'],hccDocs=['Intent to Apply application and checklist','Transcripts, with prerequisites highlighted','Point Allocation Worksheet','Printed TEAS scores']
hi('ADN|Hawaii Community College|Hilo',{
 eligibility:hccRule,classNote:'C or better in each class, finished by the end of spring. C- does not count. The GPA and exam rules are from the 2025-26 guide.',classes:hcc,submit:hccDocs})
hi('LVN|Hawaiʻi Community College|Hilo',{
 eligibility:hccRule,classNote:'C or better in each class, finished by the end of spring. C- does not count. The 2025-26 guide does not name the practical nursing classes.',
 classes:['Ask the college for the practical nursing class list'],submit:hccDocs})
hi('BSN|Chaminade University of Honolulu|Honolulu',{
 eligibility:['2.75 GPA or higher from every college','16 or more college credits','No entrance exam is listed'],
 classNote:'C or better in each class. These rules are for transfer students. The page gives subjects, not class numbers.',
 classes:['Math 100 or higher. Statistics does not count.','Chemistry','Biology'],
 submit:['Online application and $50 fee','Official transcripts from every college','Nursing Acknowledgement Form'],after:['$200 deposit']})
hi('BSN|Hawaii Pacific University|Kaneohe',{
 eligibility:['3.0 GPA or higher in all college classes','3.0 GPA or higher in the prerequisites','TEAS overall score of 70% or higher, from the last two years. You get three tries, 14 days apart.'],
 classNote:'C or better in each class. Up to two may be in progress. These are the competitive rules for transfer and current students.',
 classes:['BIOL 2030 and 2031 – Anatomy and Physiology I with lab','BIOL 2032 and 2033 – Anatomy and Physiology II with lab','BIOL 2040 and 2041 – Microbiology with lab','CHEM 1000 – Introduction to Chemistry','MATH 1123 – Statistics'],
 submit:['Two professional recommendation letters','Personal statement','Official transcripts from other colleges','TEAS score']})
hi(['ADN','LVN'].map(t=>t+'|Kauai Community College|Lihue'),{
 eligibility:['2.75 GPA or higher in the prerequisites','TEAS level of Proficient or higher in every section'],
 classNote:'C or better in each class. C- does not count.',
 classes:['ENG 100 – Composition I, 3 credits','MATH 100, or another FQ math class, 3 credits','PHYL 141 and 141L – Human Anatomy and Physiology I with lab, 4 credits','PHYL 142 and 142L – Human Anatomy and Physiology II with lab, 4 credits','MICR 130 – General Microbiology, 3 credits','HDFS 230 – Human Development, 3 credits','NURS 212 – Pathophysiology, 3 credits','One Cultural Environment class, 3 credits, for the RN degree only']})
hi('BSN|University of Hawaii at Hilo|Hilo',{
 eligibility:['2.7 GPA or higher in all college classes','3.0 GPA or higher in the natural sciences','TEAS score of 70% or higher, from the last year. You get up to three retakes, two weeks apart.'],
 classNote:'C or better in each class. Classes you took more than twice do not count. The page gives class numbers without names.',
 classes:['CHEM 141','BIOL 243 and 243L','BIOL 244 and 244L','BIOL 275 and 275L','NURS 203','NURS 348'],
 also:['General education classes'],alsoNote:'You can have up to 16 credits left, with up to 8 of them in science.',
 submit:['UH Hilo application, or Change of Program form','Nursing application form','TEAS reports for every try']})
hi('BSN|University of Hawaii at Manoa|Honolulu',{
 eligibility:['3.0 GPA or higher in all college classes','3.0 GPA or higher in the prerequisites','TEAS overall score of 78% or higher, from the last 3 years','Two of these TEAS scores: 83.3% or higher in reading, 86.7% or higher in math, 66.7% or higher in science, 80% or higher in English'],
 classNote:'32 credits. You need 16 done when you apply, including anatomy and physiology and microbiology. Finish the rest by August 1.',
 classes:['PHYL 141 and 141L – Human Anatomy and Physiology with lab, 4 credits, B or better','PHYL 142 and 142L – Human Anatomy and Physiology with lab, 4 credits, B or better','MICR 130 – General Microbiology, 3 credits, B or better','Quantitative Reasoning (FQ), 3 credits, B or better','CHEM 151, 152, 161 or 162, or BIOC 141, 244 or 341, 3 credits, C or better','Written Communication (FW), 3 credits, C or better','COMG 151 or COMG 251 – Public Speech, 3 credits, C or better','PSY 100 – Survey of Psychology, 3 credits, C or better','HDFS 230 – Human Development, 3 credits, C or better','Global and Multicultural Perspectives (FG), 3 credits, C or better'],
 submit:['University application and $70 fee','NursingCAS application','Official transcripts from colleges outside UH','Official TEAS profile for every try','Personal statement with four short answers','Resume']})
hi('BSN|University of Hawaii Maui College|Kahului',{
 eligibility:['TEAS level of Proficient or higher','No minimum GPA is listed. GPA breaks ties.'],
 classNote:'Anatomy, physiology and microbiology must be from the last 10 years. The page gives class numbers without names, and no minimum grade.',
 classes:['ENG 100 – English, 3 credits','MATH 100, 103 or 115 – math, 3 credits','HDFS 230 or PSY 240 – human development, 3 credits','PHYL 141 and 141L – anatomy and physiology I with lab, 4 credits','PHYL 142 and 142L – anatomy and physiology II with lab, 4 credits','MICR 130 – microbiology, 3 credits','One humanities class, 3 credits'],
 submit:['Nursing application','Official transcripts and evaluation request, for colleges outside UH'],after:['Background check and drug test']})
hi('LVN|University of Hawaii Maui College|Kahului',{
 eligibility:['TEAS adjusted score of 62% or higher, from the last three years. You get three tries in 12 months.','Six months of paid nurse aide work in the last two years','No minimum GPA is listed'],
 classNote:'C or better in each class, 3 credits each. Human biology and pharmacology must be from the last ten years. This is from a spring 2022 sheet, so ask for current rules.',
 classes:['ENG 22 – Intro to Composition, or ENG 100 – Composition I','MATH 75x – Intro to Math Reasoning, or higher','BIOL 100 – Human Biology','PHRM 203 – General Pharmacology','PSY 100 – Survey of Psychology'],
 submit:['College application','Official transcripts from colleges outside UH','TEAS report, sent by ATI','Nurse aide letter from your employer']})
idh('BSN|Idaho State University|Pocatello',{
 eligibility:['3.0 GPA or higher in the Set A classes','TEAS total score of 60% or higher, from the last 18 months. Scores must arrive 5 days before the deadline.','A meeting with the nursing advisor'],
 classNote:'These are the Set A classes. C or better in each class, finished before you apply.',
 classes:['BIOL 2227 – Human Anatomy and Physiology 1 with lab, or BIOL 3301, 4 credits','BIOL 2228 – Human Anatomy and Physiology 2 with lab, or BIOL 3302, 4 credits','BIOL 2233 – Principles of Microbiology with lab, 4 credits','CHEM 1101 – Introduction to Chemistry, or CHEM 1111 – General Chemistry I with lab, 3 to 5 credits','PSYC 1101 – Introduction to Psychology, 3 credits','PSYC 2225 – Child Development, 3 credits','One Cultural Diversity class, 3 credits'],
 also:['BIOL 2229 – Introduction to Pathobiology, or BIOL 3306, 3 credits','PPRA 3315 or DHS 3315 – Pharmacology for Nursing, 3 credits','NTD 3340 – Nutrition for Health Professionals, 3 credits','LLIB 1115 – Introduction to Information Research, 3 credits','PHIL 2230 – Medical Ethics, 3 credits','MATH 1153 – Statistical Reasoning, 3 credits','General education classes'],
 alsoNote:'These are the Set B classes. Finish them with C or better before the program starts, and keep a 3.0 GPA.',
 submit:['University application and $50 fee','Nursing application. Your advisor gives you access.','TEAS score'],
 after:['Physical exam and vaccine records','American Heart Association BLS card','Orientation']})
// When an LVN or LPN license is needed, and rules that can rule someone out. From each school's own page, December 2026.
const copy=who=>['Before you apply. The school asks for a copy of your '+who+' license with your application.']
const licensed=(key,license,rules)=>{
 const lists=requirementLists[key]
 requirementLists[key]={...lists,...(license?{license}:{}),...(rules?{rules}:{})}
}
const [lvnCopy,lpnCopy]=[copy('LVN'),copy('LPN')]
licensed('CA|Bridge|Allan Hancock College|Santa Maria',['If you are in Allan Hancock’s own LVN program: you do not need your license to apply. You must have finished the program.','You must pass the NCLEX-PN and turn in your license by the end of your first RN semester. If you do not, you are dismissed from the RN program.','If you are applying from anywhere else: you need a current California LVN license when you apply. It must stay valid the whole program, and probationary licenses are not accepted.','If you finished another LVN program and are waiting for your license, call the department first. The RN page says graduates can apply, but the application asks for a license.'])
for(const k of ['Cerritos College|Norwalk','Citrus College|Glendora','Golden West College|Huntington Beach','Imperial Valley College|Imperial','Long Beach City College|Long Beach','Los Angeles Southwest College|Los Angeles','Modesto Junior College|Modesto','Monterey Peninsula College|Monterey','Moorpark College|Moorpark','Palomar College|San Marcos'])licensed('CA|Bridge|'+k,lvnCopy)
licensed('CA|Bridge|MiraCosta College|Oceanside',null,['No convictions on your background check in the last 7 years','Social Security number or ITIN','If you need a second try at the TEAS, you must wait 6 months'])
licensed('CA|Bridge|College of the Siskiyous|Yreka',null,['Graduate of an approved vocational nursing program','No felony in the last 7 years and no misdemeanor in the last 3 years'])
for(const k of ['Mission College|Santa Clara','College of the Sequoias|Visalia'])licensed('CA|Bridge|'+k,['Before you apply. The page lists it under what you need first.'])
licensed('CA|Bridge|Butte Community College|Oroville',null,['No more than one failure from any nursing program, LVN or RN. With more than one, you cannot apply.'])
licensed('CA|Bridge|Contra Costa College|San Pablo',lvnCopy,['Social Security number or ITIN','The college’s own nursing students get seats first'])
licensed('CA|Bridge|Copper Mountain College|Joshua Tree',['Before you apply. You need your license and a passing NCLEX-PN result.'],['You cannot apply if another health or nursing program dismissed you for failing, unsafe care or conduct','You get two tries at the HESI. A second fail ends your chance to apply.'])
licensed('CA|Bridge|Evergreen Valley College|San Jose',['Before you apply. Your license must be active on the day you apply.'],['If you were already accepted as a regular RN student here, you cannot use the LVN path'])
licensed('CA|Bridge|Gurnick Academy of Medical Arts|Fresno',['You need a current LVN license.','New LVN graduates can apply without work experience, if they finished school in the last year.'])
licensed('CA|Bridge|Mt. San Antonio College|Walnut',['Show your license before the first day of NURS 70, the bridge class.'],['Seats go first come, first served, once you qualify and pass the test'])
licensed('CA|Bridge|Mt. San Jacinto College, MVC|Menifee',['You can apply before you have your license, if you already finished your LVN program. Send proof that you graduated.','If you have your license, send a copy.','The page does not say when a new graduate must have the license. Ask first.'])
licensed('CA|Bridge|Pacific Union College|Napa',lvnCopy,['Up to three tries at the TEAS, at least 60 days apart'])
licensed('CA|Bridge|Pasadena City College|Pasadena',lvnCopy,['Social Security number','If you left or were dismissed from another nursing program, you may need a patient safety letter'])
licensed('CA|Bridge|Riverside City College|Riverside',['For the degree path, before you apply. Send a copy of your active license.','For the 30-unit option, the college may let you in while you wait to take the NCLEX-PN. You must pass it to stay in the program.'],['No grade of C- or lower in a nursing program at another college'])
licensed('CA|Bridge|Sacramento City College|Sacramento',lvnCopy,['Seats are given by lottery. If you qualify, your name goes in the drawing.'])
licensed('CA|Bridge|San Bernardino Valley College|San Bernardino',['Before you apply. The page says you need an active license to apply.'])
licensed('CA|Bridge|Santa Ana College|Santa Ana',lvnCopy,['The page says the LVN to RN waitlist holds 50 people and is closed until further notice. Call before you plan on it.'])
licensed('CA|Bridge|Southwestern College|San Diego',['Before you apply. The page says you need a current license to apply.'],['Proof of COVID-19 vaccination','No saving your seat for later. If you say no, you must apply again.','You may not qualify if you failed out of a nursing program for unsafe care or conduct'])
licensed('CA|Bridge|Ventura College|Ventura',lvnCopy,['No more than two tries at the TEAS'])
for(const k of ['Bellingham Technical College|Bellingham','Clover Park Technical College|Tacoma','Olympic College|Bremerton','Shoreline Community College|Seattle','Tacoma Community College|Tacoma'])licensed('WA|Bridge|'+k,lpnCopy)
licensed('WA|Bridge|Columbia Basin College|Pasco',['New graduates can apply before they have a license.','For the 2026 group, you had to finish your LPN program by April 1 and have your Washington license by June 1. Ask about 2027.'])
licensed('WA|Bridge|Edmonds College|Lynnwood',['For the 2027 group, you needed your license by the start of fall quarter 2026.','If you got it later than that, apply for 2028.'])
licensed('WA|Bridge|Pierce College District|Puyallup',['You need your license before the program starts. The page lists it with the items new students turn in after they are admitted.'])
licensed('NV|Bridge|College of Southern Nevada|Las Vegas',lpnCopy)
licensed('NV|Bridge|Galen College of Nursing|Las Vegas',['If you start within 6 months of finishing Galen’s own practical nursing program, you need your license before you register for NUR 202.','Everyone else needs a practical nursing license.'])
licensed('NV|Bridge|Great Basin College|Elko',null,['You must already be a Great Basin College student','A degree or certificate that qualifies. Ask which ones count.'])
licensed('ID|Bridge|Lewis-Clark State College|Lewiston',['Before you apply. The page lists it as an application requirement.'])
licensed('AK|Bridge|Alaska Pacific University|Anchorage',['You need a current Alaska LPN license.','A license from another state must be moved to Alaska first. That can take 12 to 20 weeks.'])
// Special rules for California associate RN programs. From each school's own page, December 2026.
const special=(key,rules)=>{requirementLists[key]={...requirementLists[key],rules}}
special('CA|ADN|Riverside City College|Riverside',['You cannot get in with a C- or lower from any nursing program','No waitlist. If you are not picked, apply again.'])
special('CA|ADN|Southwestern College|San Diego',['No saving your seat for later. If you say no, you must apply again.','You may not qualify if you failed out of a nursing program for unsafe care or conduct'])
special('CA|ADN|Palomar College|San Marcos',['26 seats go to the highest points. 10 more are picked at random from students with 70 points or more.','No waitlist'])
special('CA|ADN|Grossmont College|El Cajon',['You cannot apply if you were unsuccessful in another nursing program','You cannot get a seat if you already accepted one in another Grossmont health program','COVID-19 and flu vaccines are required. The school does not accept a declination.'])
special('CA|ADN|Saddleback College|Mission Viejo',['You can retake the TEAS any time, and your highest score counts. Starting fall 2028, you must wait 3 months between tries.'])
special('CA|ADN|Antelope Valley College|Lancaster',['You get two tries at the TEAS. If you miss both, you are disqualified.'])
special('CA|ADN|Bakersfield College|Bakersfield',['Some seats are picked at random','No waitlist. If you are not picked, apply again.'])
special('CA|ADN|Butte Community College|Oroville',['You cannot apply if you missed the TEAS score more than once','If you are in an LVN program now, you must finish it before you can start this one'])
special('CA|ADN|Cerritos College|Norwalk',['Applications close early if the college gets 500 of them','No waitlist. If you are not picked, apply again.'])
special('CA|ADN|Chabot College|Hayward',['You must have a Social Security number. The page does not list an ITIN.'])
special('CA|ADN|City College of San Francisco|San Francisco',['Only your first two TEAS tries count'])
special('CA|ADN|College of Marin|Kentfield',['Send only one application. Only the first one is read.'])
special('CA|ADN|College of the Canyons|Santa Clarita',['If your exam remediation is not done by the deadline, you cannot apply'])
special('CA|ADN|College of the Redwoods|Eureka',['No waitlist. If you are not picked, apply again.'])
special('CA|ADN|College of the Sequoias|Visalia',['If you failed or withdrew from another RN program once, you can be admitted here only one time','If it happened twice, you cannot be admitted'])
special('CA|ADN|Contra Costa College|San Pablo',['If you miss the TEAS score on your second try, you cannot apply','Starting fall 2027, seats go by points. A lottery only breaks ties.'])
special('CA|ADN|Copper Mountain College|Joshua Tree',['Only your first two TEAS tries from the last 12 months count','A felony on your background check means you cannot get in. A misdemeanor may.','No waitlist'])
special('CA|ADN|Cypress College|Cypress',['25% of seats go by lottery. To be in it, you must have all your general education classes done with a C or better.','F-1 visa students are not accepted when there are more qualified U.S. citizens than seats'])
special('CA|ADN|De Anza College|Cupertino',['There is usually a waiting list. New applicants go to the end of it.'])
special('CA|ADN|Fresno City College|Fresno',['The college is not taking anyone who already finished nursing classes somewhere else'])
special('CA|ADN|Glendale Community College|Glendale',['You cannot apply if you were ever enrolled in another RN program'])
special('CA|ADN|Golden West College|Huntington Beach',['Clear background check for the last 7 years','No waitlist'])
special('CA|ADN|Imperial Valley College|Imperial',['No waitlist'])
special('CA|ADN|Lassen Community College|Susanville',['Applications open only every other year: August 1 to September 1 of odd years'])
special('CA|ADN|Los Angeles City College|Los Angeles',['If you miss the TEAS score, your next try needs 62% or higher in every section'])
special('CA|ADN|Los Angeles Harbor College|Wilmington',['You must stay for at least 85% of the information session. Late arrivals are not let in.','If you were in another RN program, you need a form from its director'])
special('CA|ADN|Los Angeles Valley College|Valley Glen',['Only your first TEAS score counts','No waitlist. If you are not picked, apply again.'])
special('CA|ADN|Los Medanos College|Pittsburg',['Only your first two TEAS tries count','A positive drug test rules you out for that school year'])
special('CA|ADN|Mendocino College|Ukiah',['You cannot apply if a health license or certificate of yours was ever revoked, including a CNA','You cannot apply if a health program dismissed you for unsafe patient care','Veterans and last year’s alternates may get an extra number in the lottery'])
special('CA|ADN|Merced College|Merced',['Half the seats go by points and half by lottery'])
special('CA|ADN|Modesto Junior College|Modesto',['80% of seats go to the highest points and 20% are picked at random','You cannot apply to both the Modesto and Columbia groups'])
special('CA|ADN|Modesto Junior College|Columbia',['80% of seats go to the highest points and 20% are picked at random','You cannot apply to both the Modesto and Columbia groups'])
special('CA|ADN|Moorpark College|Moorpark',['If you failed another nursing program, you can only get in through random selection, and the college may say no','Only your first TEAS in any 12 months counts','You can move your start date only once, for up to one year','No waitlist'])
special('CA|ADN|Mt. San Antonio College|Walnut',['Each term, 30 seats go to the highest points and 30 go by lottery','150 to 180 people are picked at random to take the exam. A passing score is good for 3 years.'])
special('CA|ADN|Napa Valley College|Napa',['Have your CNA, LVN or psychiatric technician certification when you apply. The school makes no exceptions.','Seats are picked at random, up to 40 students'])
special('CA|ADN|Pasadena City College|Pasadena',['If you left or were dismissed from another nursing program, you may need a patient safety letter','COVID-19 and flu vaccines are required'])
special('CA|ADN|Rio Hondo College|Whittier',['Even if you passed the TEAS, you must wait 365 days to try for a higher score'])
special('CA|ADN|Sacramento City College|Sacramento',['With 70 points or more, your name goes in a random lottery','No waitlist. If you are not picked, apply again.'])
special('CA|ADN|San Diego City College|San Diego',['The checklist asks for a current CNA license, another health license or a medical assistant certificate. The points chart gives it 5 points.','The college is not taking transfers from other nursing programs right now'])
special('CA|ADN|San Joaquin Delta College|Stockton',['90% of seats go to the highest points and 10% are picked at random'])
special('CA|ADN|Santa Ana College|Santa Ana',['75% of seats go to the highest points, 20% are picked at random and 5% go to returning students','No waitlist for the first semester'])
special('CA|ADN|Santa Barbara City College|Santa Barbara',['80% of seats go to the highest points and 20% are picked at random','If you were in another RN program in the past year, you need a letter from its director','No waitlist'])
special('CA|ADN|Santa Rosa Junior College|Santa Rosa',['If more people qualify than there are seats, a lottery decides','If you are not picked, you must apply again each year'])
special('CA|ADN|Solano Community College|Fairfield',['Seats go by lottery. If you qualify and are not picked 3 years in a row, you are offered a seat in the 4th year, as long as you still qualify.'])
special('CA|ADN|Ventura College|Ventura',['Have your CNA, psychiatric technician or LVN license before you apply. If your CNA certificate has not come yet, you can send proof that you passed both state CNA exams.','75% of seats go by points and 25% go by the waitlist','You can move your start date only once'])
special('CA|ADN|Victor Valley College|Victorville',['Only your first two TEAS scores from the last 5 years count','No waitlist. If you are not picked, apply again.'])
special('CA|ADN|Los Angeles Pierce College|Woodland Hills',['Everyone who qualifies goes into a random lottery'])
special('CA|ADN|MiraCosta College|Oceanside',['Everyone who applies goes into a lottery first. Then you need at least 75 points.','You need an active MiraCosta student account to apply'])
// Special rules for California LVN programs, from each school’s own page.
special('CA|LVN|City College of San Francisco|San Francisco',['Seats are picked by lottery','You must qualify for a state license, so some convictions can keep you out'])
special('CA|LVN|Pasadena City College|Pasadena',['You need a Social Security number to start'])
special('CA|LVN|Long Beach City College|Long Beach',['No waitlist. If you are not picked, apply again.','RN program or military training may count instead of the CNA. The director decides.','10% of seats are for military, transfer and returning students'])
special('CA|LVN|Antelope Valley College|Lancaster',['Miss 62% on both TEAS tries and you cannot apply','10% of seats are picked by lottery','Send only one application'])
special('CA|LVN|Bakersfield Adult School|Bakersfield',['You cannot have any convictions, and you must pass a fingerprint check','COVID-19 vaccine proof is required'])
special('CA|LVN|Bakersfield College|Bakersfield',['Not taking applications in February 2027, and no class starts in fall 2027','A random drawing sets your place on the waitlist','To stay on the waitlist, apply again every application period'])
special('CA|LVN|Butte College|Oroville',['You cannot apply if you failed more than once from any LVN or RN program','If too many people qualify, seats are picked by lottery. Your odds go up each time in a row you reapply.'])
special('CA|LVN|Chaffey College|Rancho Cucamonga',['Seats are picked at random'])
special('CA|LVN|Charles A. Jones Career and Education Center|Sacramento',['Your certification must stay active through the whole program','You must pass the drug test and background check before you enroll'])
special('CA|LVN|Citrus College|Glendora',['No saving your seat. Your score only counts for the very next semester.'])
special('CA|LVN|Clovis Adult Education|Clovis',['You need at least 350 hours of work in the past year','Two recommendation letters from the past 18 months. Family members cannot write them.','You need a California ID and a Social Security card'])
special('CA|LVN|College of the Redwoods|Del Norte',['The program opens every other year'])
special('CA|LVN|College of the Redwoods|Eureka',['The program opens every other year'])
special('CA|LVN|College of the Siskiyous|Yreka',['A felony in the past 7 years or a misdemeanor in the past 3 years can keep you out (2025 packet)','30 seats, first come, first served','If you turn down a seat, you must apply again'])
special('CA|LVN|Copper Mountain College|Joshua Tree',['You cannot apply if you were dismissed more than once from any nursing or health program','A felony or a failed drug test keeps you out. A misdemeanor may too.','No waitlist. If you are not picked, apply again.'])
special('CA|LVN|Feather River College|Quincy',['Students who have finished every prerequisite are picked before students still taking them'])
special('CA|LVN|Grossmont Health Occupations Center|Santee',['You must have your CNA certificate before you apply','Other health licenses can earn extra points, but only if you send proof','If you are picked, the welcome meeting is required'])
special('CA|LVN|Hacienda La Puente Adult Education|Willow Campus',['You need a Social Security number or taxpayer ID for the state license'])
special('CA|LVN|Imperial Valley College|Imperial',['Applications open about every year and a half','Seats go to the most points, not by lottery'])
special('CA|LVN|Inland Career Education Center|San Bernardino',['The school lists no felony, misdemeanor or DUI convictions','You need a Social Security card'])
special('CA|LVN|LAUSD-Maxine Waters Employment Preparation Center|Los Angeles',['You get two tries at the TEAS','Military experience earns points'])
special('CA|LVN|LAUSD-North Valley Occupational Center|Los Angeles',['Military experience earns points'])
special('CA|LVN|Los Medanos College|Pittsburg',['A failed drug test keeps you out for that school year','You only need to apply once. Applying before does not improve your odds.','The program takes students once every three semesters'])
special('CA|LVN|Merced College|Merced',['Seats are picked by lottery','No waitlist. If you are not picked, apply again.'])
special('CA|LVN|MiraCosta College|Oceanside',['Convictions in the last 7 years on your background check can keep you from starting','You need a Social Security number or ITIN','Your student account closes after two semesters without classes, so check it before you apply'])
special('CA|LVN|Mission College|Santa Clara',['Passing both state CNA exams only counts if your certificate is delayed'])
special('CA|LVN|Palo Verde College|Blythe',['Only 15 students are accepted into each class','No waitlist. If you are not picked, apply again.'])
special('CA|LVN|Rio Hondo College|Whittier',['You need a Social Security number or ITIN once you are accepted','Alternates can still get a seat up to the first day of class'])
special('CA|LVN|Riverside City College|Riverside',['You cannot get in with a C- or lower from any LVN program','No waitlist. If you are not picked, apply again.'])
special('CA|LVN|Santa Barbara City College|Santa Barbara',['You can take the TEAS more than once, and your highest score counts. Only version 7 is accepted.','After the 40 seats fill, a waitlist starts'])
special('CA|LVN|Shasta College|Redding',['28 seats, first come, first served','An out-of-state CNA must get a California certificate','Office or front desk work does not count as patient care'])
special('CA|LVN|Southwestern College|Otay Mesa',['Other California certificates can count instead of the CNA, such as EMT, medical assistant, home health aide or psychiatric technician','The program takes 30 students every 18 months'])
special('CA|LVN|Madera Community College|Madera',['Turn in your application in person. Email is not accepted.','Alternates are dropped if all 30 students are still enrolled when clinicals start'])
special('CA|LVN|Sacramento City College|Sacramento',['You must upload a current California health care license or certificate','One group is picked this period, for spring 2028'])
special('CA|LVN|Mendocino College|Ukiah',['You cannot apply if you were dismissed from a nursing or health program for putting patients at risk','If you qualify but are not picked three times, you get a conditional seat the fourth time you apply'])
special('CA|LVN|Modesto Junior College|Modesto',['45 people are interviewed for 30 seats','Orientation is required'])
special('CA|LVN|Crafton Hills College|Yucaipa',['Your background check and drug test must be clear, and done in the 6 months before you start','You need a Social Security card or ITIN. Clinical sites ask for a Social Security number.','If you went to Crafton Hills before but took no classes in the last year, reapply to the college first'])
special('CA|LVN|Concorde Career College|Garden Grove',['Miss the lowest score and you must wait 6 months to test again','If there are more people than seats, the waitlist goes from highest to lowest'])
special('CA|LVN|Concorde Career College|North Hollywood',['Miss the lowest score and you must wait 6 months to test again','If there are more people than seats, the waitlist goes from highest to lowest'])
special('CA|LVN|Concorde Career College|San Bernardino',['Miss the lowest score and you must wait 6 months to test again','If there are more people than seats, the waitlist goes from highest to lowest'])
special('CA|LVN|Concorde Career College|San Diego',['Miss the lowest score and you must wait 6 months to test again','If there are more people than seats, the waitlist goes from highest to lowest'])
special('CA|LVN|All Healthcare Institute|Stanton',['First come, first served, by the date you finish every step','You must pass a background check'])
special('CA|LVN|Clement Career College|Los Angeles',['You must wait two weeks before your second try at the exam'])
special('CA|LVN|Dalrada Career Institute|San Diego',['Your HESI score only counts for one year','You must pass a background check and drug test before you start'])
special('CA|LVN|Medical Career College|Fremont',['The school does not accept anyone convicted of a major crime'])
special('CA|LVN|Medical Allied Career Center|Check campus',['You must pass a background check and drug test'])
special('CA|LVN|Northern California Nursing Academy|Daly City',['Some convictions keep you out. They are listed in Appendix A of the school catalog.'])
special('CA|LVN|Project Heartbeat College|Oakland',['A past conviction does not automatically keep you out, but it can affect clinicals'])
special('CA|LVN|Ventura Training Institute|Camarillo',['You need a current California CNA certificate','Only the 30 highest scores get in','The waitlist ends when classes start. After that, you must apply again.'])
special('CA|LVN|Meta Polytechnic|Check campus',['A CNA is not required. A year of nurse assistant work is extra.'])
special('CA|LVN|Xavier College|Stockton',['If you retake the TEAS, you must retake every section'])
special('CA|LVN|Marian College|Los Angeles',['After you pass the exam and interview, you have one year to start. Then you must do both again.'])
special('CA|LVN|Marian College|Van Nuys',['After you pass the exam and interview, you have one year to start. Then you must do both again.'])
special('CA|LVN|Stanbridge University|Irvine',['If you say no to a seat more than two times, you may have to apply again'])
special('CA|LVN|Stanbridge University|Los Angeles',['If you say no to a seat more than two times, you may have to apply again'])
special('CA|LVN|Stanbridge University|Riverside',['If you say no to a seat more than two times, you may have to apply again'])
special('CA|LVN|Stanbridge University|San Marcos (San Diego campus)',['If you say no to a seat more than two times, you may have to apply again'])
special('CA|LVN|High Desert Medical College|Bakersfield',['You can take the TEAS three times per application cycle, at least 2 weeks apart','You need a Social Security number','Some convictions and active probation can keep you out'])
special('CA|LVN|High Desert Medical College|Lancaster',['You can take the TEAS three times per application cycle, at least 2 weeks apart','You need a Social Security number','Some convictions and active probation can keep you out'])
special('CA|LVN|High Desert Medical College|Temecula',['You can take the TEAS three times per application cycle, at least 2 weeks apart','You need a Social Security number','Some convictions and active probation can keep you out'])
special('CA|LVN|Contra Costa Medical Career College|Antioch',['You can take the TEAS three times per application cycle, at least 2 weeks apart','Felonies and some misdemeanors for drugs, violence or theft keep you out','You need a Social Security number'])
special('CA|LVN|Central Coast College|Salinas',['You can take the TEAS three times per application cycle, at least 2 weeks apart','Some convictions can cancel your enrollment','You need a Social Security number'])
special('CA|LVN|Nurses\' Development Center|Cypress',['Some convictions mean an automatic denial, unless a court dismissed the misdemeanor or you have a Certificate of Rehabilitation for a felony'])
special('CA|LVN|Integrity College of Health|Pasadena',['You can take the SLE four times in 12 months, and the TEAS three times a year','You need a Social Security number','Some convictions can cancel your enrollment'])
special('CA|LVN|Blake Austin College|Vacaville',['A felony conviction keeps you out','Your drug test must be clear by the 7th day after you enroll'])
special('CA|LVN|Allied Medical & Health Services|Glendale',['Seats go to the highest Wonderlic scores','You need a Social Security card'])
special('CA|LVN|Annenberg School of Nursing|Reseda',['A failed drug test keeps you out','You need a California ID and a Social Security number'])
special('CA|LVN|Annenberg School of Nursing|Los Angeles',['A failed drug test keeps you out','You need a California ID and a Social Security number'])
special('CA|LVN|Genesis Medical College|Tustin',['No waitlist. If you do not get in, apply for the next start.','A felony conviction keeps you out','You need a Social Security number','If you are picked, you have 7 days to answer'])
special('CA|LVN|Prestige Career College|Huntington Park',['Miss the TEAS twice and you must wait for the next application cycle','An active CNA license earns 2 points, but it is not required','You need a Social Security card'])
special('CA|LVN|St. Raphael Nursing School|Sylmar',['If seats are limited, the highest test scores get in'])
// Special rules for California BSN and entry-level master’s programs, from each school’s own page.
special('CA|BSN|California State University, Sacramento|Sacramento',['If you left another nursing program in poor standing, you cannot apply for 5 years','Only 3 of your 12 class grades can be repeats, and only 1 of those can be a science','You get three tries at the TEAS'])
special('CA|BSN|California State University, Long Beach|Long Beach',['Past criminal activity on your background check can keep you out'])
special('CA|BSN|California State University, East Bay|Hayward',['Half the seats are for full-time Cal State East Bay students with at least two semesters there','Local public college students and veterans also get priority','Repeating more than one science within 7 years lowers your points'])
special('CA|BSN|California State University, Bakersfield|Bakersfield',['You cannot apply if you got below a C twice in the same required class','You can repeat only two prerequisites, one time each'])
special('CA|BSN|California State University, Fresno|Fresno',['Failing two or more prerequisites means you cannot apply for 10 years','You cannot retake a class you already passed','A third TEAS try only counts 5 years after your first','Veterans, active military, Fresno State ROTC and local students get priority'])
special('CA|BSN|San Francisco State University|San Francisco',['California residents only','International students and people on temporary visas cannot apply'])
special('CA|BSN|San José State University|San Jose',['California residents only. People on temporary visas cannot apply.','You get two tries to earn a C in each prerequisite','If you already have a bachelor’s degree, you can apply only for spring, for 6 of 60 seats','Transfer students can apply only for fall'])
special('CA|BSN|California State University, Stanislaus|Turlock',['You can repeat only one science and one other prerequisite','You can take the TEAS three times in all','Living in Calaveras, Mariposa, Merced, San Joaquin, Stanislaus or Tuolumne County earns 15 points'])
special('CA|BSN|Biola University|La Mirada',['The school checks for past substance use, cheating and conduct problems'])
special('CA|BSN|California Baptist University|Riverside',['Wait 30 days between TEAS tries','If you repeated a science, your newest grade counts'])
special('CA|BSN|California State University, Channel Islands|Camarillo',['Students start only in the fall','You must send in every TEAS score, not just your best','You must pass a background check and a drug test. The drug test includes marijuana.'])
special('CA|BSN|California State University, Fullerton|Fullerton',['Family members cannot write your two recommendations. If either one is late, you are denied.'])
special('CA|BSN|California State University, Los Angeles|Los Angeles',['You can apply only once. If your application was incomplete, you may try again the next year.','Students start only in the fall','You must pass a background check and a drug test. The drug test includes marijuana.'])
special('CA|BSN|California State University, Northridge|Northridge',['Students on F-1 visas cannot join','A degree from outside the U.S. must equal a U.S. four-year degree'])
special('CA|BSN|California State University, San Marcos|San Marcos',['The first-year path is only for students coming straight from high school','If you start in another major, you cannot switch into nursing later'])
special('CA|BSN|Charles R. Drew University of Medicine and Science, Mervyn M. Dymally College of Nursing|Los Angeles',['You cannot apply if you already have a bachelor’s degree'])
special('CA|BSN|Concordia University Irvine|Irvine',['You can repeat only two of the four sciences, one time each','International students cannot apply right now'])
special('CA|BSN|Concordia University Irvine|Rancho Cucamonga',['You can repeat only two of the four sciences, one time each','International students cannot apply right now'])
special('CA|BSN|Dominican University of California|San Rafael',['Repeating a class to raise your GPA does not help. The new grade is ignored.','Background checks are not used to decide who gets in'])
special('CA|BSN|Fresno Pacific University|Fresno',['You must pass background, medical and drug checks','If you put off your start, your seat next year is not guaranteed'])
special('CA|BSN|Mount Saint Mary\'s University - Los Angeles|Los Angeles',['You can repeat a class only once, and only if you got a C- or lower','Failing any two prerequisites means you cannot get in','You can apply to only one of the school’s nursing programs each term','The waitlist is only for that term. Being on it before gives you no priority.'])
special('CA|BSN|Mount Saint Mary\'s University - Los Angeles|Los Angeles (Doheny campus)',['You can repeat a class only once, and only if you got a C- or lower','Failing any two prerequisites means you cannot get in','Two prerequisites can be in progress, but only one can be a science','You can apply to only one of the school’s nursing programs each term','The waitlist is only for that term'])
special('CA|BSN|Pepperdine University|Malibu',['First-year applicants must still be in high school when they apply','You cannot apply if you already have a bachelor’s degree'])
special('CA|BSN|Point Loma Nazarene University|San Diego',['You may still be considered if you repeated one prerequisite'])
special('CA|BSN|Samuel Merritt University|Oakland',['If you went to another nursing program, you need a letter from its dean saying you are in good standing'])
special('CA|BSN|Samuel Merritt University|San Francisco Peninsula',['If you went to another nursing program, you need a letter from its dean saying you are in good standing','Classes can be in progress when you apply, but must be done before nursing classes start'])
special('CA|BSN|Samuel Merritt University|Sacramento',['If you went to another nursing program, you need a letter from its dean saying you are in good standing','Classes can be in progress when you apply, but must be done before nursing classes start'])
special('CA|BSN|Samuel Merritt University|Fresno',['If you went to another nursing program, you need a letter from its dean saying you are in good standing','Classes can be in progress when you apply, but must be done before nursing classes start'])
special('CA|BSN|San Diego State University|San Diego',['A second bachelor’s gets no priority. Your first degree must be from a regionally accredited U.S. school.'])
special('CA|BSN|Simpson University|Redding',['No waitlist. If you are not picked, apply again.','Current Simpson students go first'])
special('CA|BSN|University of California, Los Angeles|Los Angeles',['Students start only in the fall'])
special('CA|BSN|University of San Francisco|San Francisco',['If you start in another major, you cannot switch into nursing later'])
special('CA|BSN|University of San Francisco|Sacramento',['Students earning their first bachelor’s degree go first','You must be in good standing at your current school'])
special('CA|BSN|William Jessup University|Rocklin',['If you are denied twice, you cannot apply again','The waitlist ends when the program starts. After that, you must apply again.','Current full-time Jessup students can earn up to 8 points'])
special('CA|BSN|Azusa Pacific University|Monrovia',['Students on F-1 or J-1 visas cannot apply'])
special('CA|BSN|Azusa Pacific University|High Desert',['Students on F-1 or J-1 visas cannot apply'])
special('CA|BSN|Azusa Pacific University|Inland Empire',['Students on F-1 or J-1 visas cannot apply'])
special('CA|MSN|California Baptist University|Riverside',['You can take the TEAS up to three times'])
special('CA|MSN|Charles R. Drew University of Medicine and Science, Mervyn M. Dymally College of Nursing|Los Angeles',['You need a clear background check within a month of being accepted'])
special('CA|MSN|University of California, Davis - Betty Irene Moore School of Nursing|Sacramento',['All your prerequisites must be finished before you apply','Your bachelor’s degree must be finished before classes start in June'])
special('CA|MSN|University of California, Irvine|Irvine',['Your bachelor’s degree cannot be in nursing','Finish your prerequisites by December 31 before you start'])
special('CA|MSN|University of California, Los Angeles|Los Angeles',['For fall 2027, finish every prerequisite except epidemiology by the end of December 2026'])
special('CA|MSN|University of San Francisco|San Francisco',['No saving your seat for later. If you cannot start, you must apply again.'])
special('CA|MSN|University of the Pacific|Sacramento',['Finish your degree and prerequisites at least six weeks before classes start','You need a valid driver’s license','Decisions are final. You cannot appeal.'])
})()
const requirementSections=[['license','When you need your license'],['eligibility','What you need to apply'],['rules','Special rules at this school'],['classes','Classes you need','classNote'],['also','Other classes','alsoNote'],['submit','What to send in'],['after','After you are accepted']]
const requirementsFor=i=>requirementLists[[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')]
// The Prerequisites entry: the school's full lists where we have them, otherwise the short summary.
function prerequisites(i){
 const lists=requirementsFor(i)
 if(!lists)return rows[i][6]
 return requirementSections.filter(([k])=>lists[k]).map(([k,title,note])=>'<div class="req"><b>'+title+'</b>'+(lists[note]?'<p>'+lists[note]+'</p>':'')+'<ul>'+lists[k].map(x=>'<li>'+x+'</li>').join('')+'</ul></div>').join('')
}
// Schools whose published formula ties the exam score you need to your GPA. gpa, exam and repeat are the school's weights.
// pass is the total that reproduces every score in the school's chart. The chart covers GPAs from lowest to 4.0.
const examFormulas={
 'CA|Bridge|Allan Hancock College|Santa Maria':{gpa:1.181,exam:.16,repeat:.568,pass:13.355,lowest:2,repeats:4,note:'Based on the college’s 2015 chart, so confirm your number with the department.'}
}
const formulaFor=i=>examFormulas[[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')]
const examNeeded=(f,gpa,repeats)=>((f.pass-f.gpa*gpa+f.repeat*repeats)/f.exam).toFixed(1)
const repeatOptions=f=>Array.from({length:f.repeats+1},(_,n)=>'<option value="'+n+'">'+n+'</option>').join('')+'<option value="'+(f.repeats+1)+'">'+(f.repeats+1)+' or more</option>'
function gpaTool(i){
 const f=formulaFor(i)
 if(!f)return ''
 return '<div class="gpatool" oninput="showExamNeeded(this,'+i+')"><b>What exam score do I need?</b><div class="gparow"><label>Your GPA<input type="number" inputmode="decimal" min="'+f.lowest+'" max="4" step="0.01" placeholder="Type your GPA"></label><label>Science repeats<select>'+repeatOptions(f)+'</select></label></div><p class="answer" role="status">Type your GPA to see the score.</p><small>Science repeats are the times you retook anatomy, physiology or microbiology. '+f.note+'</small></div>'
}
function examAnswer(f,typed,repeats){
 const gpa=Number(typed)
 if(typed==='')return 'Type your GPA to see the score.'
 if(!(gpa>=0&&gpa<=4))return 'Enter a GPA from '+f.lowest.toFixed(1)+' to 4.0.'
 if(repeats>f.repeats)return 'More than '+f.repeats+' science repeats means you cannot apply.'
 if(gpa<f.lowest)return 'The college’s chart starts at a '+f.lowest.toFixed(1)+' GPA. Ask the department about a lower one.'
 return 'You need '+examNeeded(f,gpa,repeats)+'% or higher on the exam.'
}
function showExamNeeded(box,i){box.querySelector('.answer').textContent=examAnswer(formulaFor(i),box.querySelector('input').value,Number(box.querySelector('select').value));copyToRank(box,i)}
const fieldValue=(i,j)=>j===2?prerequisites(i):rows[i][j+4]+(j===1?gpaTool(i):'')
