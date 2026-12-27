// What each link under a profile is. Exact names first, then a name worked out from the address.
const linkNames=(()=>{
 const h='https://www.hancockcollege.edu/pathways/health-sciences/'
 return {
  [h+'rn.php']:'Allan Hancock RN program page',
  [h+'lvn.php']:'Allan Hancock LVN program page',
  [h+'documents/Merit%20based%20cut%20score%2003_2015.pdf']:'GPA and exam score chart, 2015 (PDF)',
  [h+'2027%20RN%20REapplicant%20Application.pdf']:'2027 RN application packet for returning applicants (PDF)',
  [h+'documents/2027%20LVN%20Re-Application.pdf']:'2027 LVN application packet for returning applicants (PDF)',
  'https://www.hancockcollege.edu/ie/documents/RN%20Program%20Review_2025-26_innovative%20scheduling%20-%20signed.pdf':'RN program review with seat numbers, 2025–26 (PDF)',
  'https://www.hancockcollege.edu/ie/documents/LVN%20Program%20Review%202025-26_education-industry%20-%20signed.pdf':'LVN program review with seat and waitlist numbers, 2025–26 (PDF)',
  'https://www.chamberlain.edu/programs/prospective-students':'Information for new students'
 }
})()
const linkWords=[
 [/remediation/,'TEAS retake and remediation rules'],
 [/teas|readiness-test|entrance-?exam|hesi/,'Entrance exam information'],
 [/faq|frequently|(^|-)questions/,'Common questions and answers'],
 [/equivalen|articulation|substitution/,'Class equivalency list'],
 [/gpa-?cal/,'GPA calculator'],
 [/schedule/,'Class schedule'],
 [/policy|policies/,'School nursing policies'],
 [/stati?stics|admission-profiles/,'Profile of admitted students'],
 [/infosessions|information-sessions/,'Information sessions'],
 [/announcement/,'Nursing announcements'],
 [/alignment/,'Notice about the move to Carrington College'],
 [/(^|-)documents$/,'School documents'],
 [/multi|(^|-)mc(-|$)|criteri|critera|critieri|points?(-|$)|rubric|matrix|merit|scoring|selection|worksheet|screening/,'Points and selection rules'],
 [/(^|-)(dates|deadlines?|calendar)(-|$)/,'Application dates and deadlines'],
 [/handbook/,'Nursing student handbook'],
 [/catalog|bulletin|catalogue/,'School catalog'],
 [/info(rmation)?-session|information-meeting|advising-slides|power-?point|information-session/,'Information session slides'],
 [/prereq|pre-req|course-requirements|courserequirements/,'Prerequisite class list'],
 [/checklist/,'Application checklist'],
 [/appl(y|ication|icant|ying)|(^|-)app(-|$)|enroll|get-started/,'How to apply'],
 [/requirement|eligib/,'Admission requirements'],
 [/admission|admit/,'Admissions information'],
 [/tuition|cost|fees/,'Program costs'],
 [/advanced-?placement|lvn-?(to-)?rn|career-ladder|career-mobility|bridge|transfer/,'LVN to RN information'],
 [/brochure|flyer|info-?sheet|information-?sheet|fact|program-info|packet|general-info/,'Program information sheet'],
 [/degree|certificate|curriculum|associate|roadmap|pathway|map/,'Degree and class plan'],
 [/news|blog|press/,'School news post']
]
const stateLists=new Set([...Object.values(boardLists).flat(),...Object.values(boardRecords)].filter(Boolean))
function linkName(url){
 if(linkNames[url])return linkNames[url]
 const u=new URL(url),pdf=/\.(pdf|docx?)$/i.test(u.pathname)?' (PDF)':'',clean=s=>{try{s=decodeURIComponent(s)}catch{}return s.toLowerCase().replace(/[^a-z0-9]+/g,'-')}
 if(stateLists.has(url))return (/nclex/i.test(url)||url===boardRecords.FL||/Jurisdiction-Program/.test(url)?'State exam results by school':'State board list of approved programs')+pdf
 if(u.host.endsWith('bvnpt.ca.gov'))return 'State LVN board record'+pdf
 if(u.host.endsWith('rn.ca.gov'))return 'State RN board record'+pdf
 if(u.host.endsWith('bppe.ca.gov'))return 'State private school office record'+pdf
 const parts=u.pathname.split('/').filter(Boolean).map(clean)
 for(const part of [parts.at(-1)||'',parts.slice(-3,-1).join('-')])for(const [words,name] of linkWords)if(words.test(part.replace(/-(pdf|html?|php|aspx?|docx?)$/,'')))return name+pdf
 return (/catalog/.test(u.host)?'School catalog':'Nursing program page')+pdf
}
// Every link under a profile, the school's own page first
const linksFor=i=>[...new Set([info[i]?.source,rows[i][8],info[i]?.extra,info[i]?.third,info[i]?.datesURL].filter(Boolean))]
const sourceNames=i=>linksFor(i).map((url,j)=>j?linkName(url):linkNames[url]||sourceTitle(i))
const sourceLinks=i=>linksFor(i).map((url,j)=>'<a href="'+url+'" target="_blank" rel="noopener">'+sourceNames(i)[j]+'</a>').join(' · ')
// How to apply, for schools we have checked. Keys match requirementLists.
// url and name: the button · how: the steps · links: other forms, as [name,url]
// yearly: windows that repeat every year, as [[month,day],[month,day]] · dates: one-time windows, as ['2026-11-02','2027-02-05']
// Leave both out when the school gives no dates, or when the profile's own deadline text says it better.
const applications=(()=>{
 const h='https://www.hancockcollege.edu/pathways/health-sciences/',first='Apply to Allan Hancock College itself first, if you are not already a student.'
 const send='The nursing application is a paper form, not an online one. Print it, then mail or hand in one complete packet.'
 const place='Mail to Health Sciences, 800 S. College Drive, Santa Maria, CA 93454, or drop it off at Building W, Office W-11.'
 const sw='https://www.swccd.edu/locations/higher-education-center-at-otay-mesa/programs/nursing/associate-degree-nursing-adn/'
 const shasta='https://www.shastacollege.edu/academics/divisions-departments/health-sciences-hsup/health-sciences-programs/associate-degree-in-nursing-adn-program/'
 const college=['Apply to Allan Hancock College','https://www.hancockcollege.edu/apply/index.php']
 const all={
  'CA|Bridge|Allan Hancock College|Santa Maria':{url:h+'rn.php',name:'Get the RN application',yearly:[[[6,1],[7,31]]],how:[first,'The college posts the form on its RN page only while applications are open.',send,place],links:[college,['See the 2026 form, as a preview only (PDF)',h+'documents/2026%20New%20RN%20Application.pdf']]},
  'CA|LVN|Allan Hancock College|Santa Maria':{url:h+'lvn.php',name:'Get the LVN application',yearly:[[[4,1],[6,30]]],how:[first,'Get the current form from the college’s LVN page when applications open.',send,place],links:[college,['See the 2026 form, as a preview only (PDF)',h+'documents/2026%20LVN%20Applicantion%20New.pdf']]},
  'CA|ADN|Southwestern College|San Diego':{url:sw+'index.aspx',name:'Go to the nursing application',dates:[['2026-11-02','2027-02-05']],how:['This is a paper packet, not an online form. Mail it or hand it in. Mailed packets must be postmarked by the last day.'],links:[['Application and checklist (PDF)',sw+'_files/associate-degree-nursing-application.pdf']]},
  'CA|ADN|College of Marin|Kentfield':{url:'https://forms.office.com/Pages/ResponsePage.aspx?id=P9na7FkRbUCbvv5b_dtaWptSEoSRTXBPjjUQlzjeBnNURjNKTzVHRjgzTlVUTkxFWDREMEUwQ1JTMC4u',name:'Apply online',dates:[['2026-11-01','2027-02-01']],how:['Send your class substitution petition by January 9, 2027 if you took classes at another college.','Finish the online application in one sitting. Look at the sample first.'],links:[['How to apply','https://academics.marin.edu/program/ne/application-process'],['Sample application (PDF)','https://academics.marin.edu/sites/default/files/documents/Nursing_Application_Sample_2027_0.pdf']]},
  'CA|ADN|Rio Hondo College|Whittier':{url:'https://www.riohondo.edu/academics/divisions/health-science-nursing/program-applications-deadlines/',name:'Go to the nursing application page',dates:[['2027-03-08','2027-03-26'],['2027-08-09','2027-08-27']],how:['Get a Rio Hondo ID number first. It can take up to two weeks.','Applications close at 4:30 pm on the last day.'],links:[['Apply to Rio Hondo College','https://www.opencccapply.net/gateway/apply?cccMisCode=881'],['Points form (PDF)','https://www.riohondo.edu/wp-content/uploads/2026/08/ADN-Point-System-04_26.pdf']]},
  'CA|ADN|San Bernardino Valley College|San Bernardino':{url:'https://www.valleycollege.edu/academics/pathways/hwa/nursing/application.php',name:'Go to the nursing application page',yearly:[[[3,15],[3,30]],[[9,15],[9,30]]],how:['Apply to the college first. The nursing form needs your student Office 365 login.','March is for fall classes. September is for spring classes.','Attend an application review workshop before you apply.']},
  'CA|ADN|San Diego City College|San Diego':{url:'https://www.sdcity.edu/academics/schools-programs/math-sci-nurse/nursing/index.aspx',name:'Go to the nursing page to apply',how:['Register with City College first to get a student ID.','The nursing application is online. Upload everything as one PDF.'],links:[['Apply to San Diego City College','https://www.opencccapply.net/gateway/apply?cccMisCode=071']]},
  'CA|ADN|Santa Ana College|Santa Ana':{url:'https://sac.edu/division/smhs/nursing/registration',name:'Go to the nursing application page',dates:[['2027-02-01','2027-02-15']],how:['Get a student ID from the college first.','Fill in the online form, upload your documents, then sign through the email from Adobe Sign.','If you get no confirmation email, the college did not receive it.']},
  'CA|ADN|Santa Barbara City College|Santa Barbara':{url:'https://info.sbcc.edu/nursing/adn/application_requirements.php',name:'Go to the nursing application page',how:['Apply to the college first to get your K number.','The nursing application is online, from the link on this page.'],links:[['Apply to Santa Barbara City College','https://info.sbcc.edu/apply/index.php']]},
  'CA|ADN|Shasta College|Redding':{url:shasta+'adn-information-sessions-application-eligibility-requirements/',name:'Go to the nursing application page',dates:[['2027-06-01','2027-06-25']],how:['This is a paper application. Turn it in from 8 am on June 1 to 4 pm on June 25, 2027.'],links:[['June 2027 application (PDF)','https://scmainweb.s3.us-west-1.amazonaws.com/files/resources/adn-application-june-2027.pdf']]},
  'CA|ADN|Solano Community College|Fairfield':{url:'https://www.solano.edu/academic-programs/nursing.php',name:'Go to the nursing page to apply',yearly:[[[9,1],[9,30]]],how:['The application is online and opens each September for classes that start the next August.','See a counselor before you apply. Call 707-864-7101.']},
  'CA|ADN|Ventura College|Ventura':{url:'https://www.venturacollege.edu/departments/academic/nursing-science/nursing-applications',name:'Go to the nursing application page',yearly:[[[2,1],[2,28]],[[8,1],[8,31]]],how:['Get a district student ID number first.','The nursing application is online. The form in the packet is only a sample.','February is for fall classes. August is for spring classes.']},
  'CA|ADN|Mt. San Antonio College|Walnut':{url:'https://prodapx.mtsac.edu/prodapex/f?p=204:1',name:'Apply online',yearly:[[[11,20],[12,20]],[[6,1],[7,1]]],how:['Get a Mt. SAC ID number first. It can take up to two weeks.','November to December is for fall classes. June is for spring classes.'],links:[['How to apply','https://www.mtsac.edu/nursing/application.html']]},
  'CA|ADN|Palo Verde College|Blythe':{url:'https://paloverde.edu/academics/nursing/rn.html',name:'Go to the nursing page to apply',yearly:[[[10,1],[10,31]]],how:['Apply to the college first. Then send in the nursing application.','Questions about sending it in: 760-921-5504.'],links:[['Apply to Palo Verde College','https://www.opencccapply.net/gateway/apply?cccMisCode=951']]},
  'CA|ADN|Pasadena City College|Pasadena':{url:'https://pasadena.edu/academics/divisions/health-sciences/nursing-programs/rn/application.php',name:'Go to the nursing application page',yearly:[[[4,1],[4,15]],[[8,1],[8,15]]],how:['The nursing application is online. Late papers are not accepted.','April is for fall classes. August is for spring classes.'],links:[['Apply to Pasadena City College','https://pasadena.edu/get-started/index.php']]},
  'CA|ADN|Yuba College|Marysville':{url:'https://yc.yccd.edu/nursing/apply/application-dates/',name:'Go to the nursing application page',how:['Fall classes: opens the first business day in February at 8 am and closes the second Friday in February at 3 pm.','Spring classes: opens the fourth Monday in August at 8 am and closes the first Friday in September at 3 pm.','You apply online through your Yuba College login.']},
  'CA|ADN|Los Angeles Trade-Tech College|Los Angeles':{url:'https://www.lattc.edu/academics/aos/nursing-registered',name:'Go to the nursing page to apply',how:['Applications are open all year, first come, first served.','You need the information session and the verification workshop before you can apply.']},
  'CA|ADN|Santa Rosa Junior College|Santa Rosa':{url:'https://adn.santarosa.edu/getting-started',name:'Go to the nursing application page',dates:[['2026-10-02','2027-02-07']],how:['This is a paper packet. It must reach the Health Sciences Department by 5 pm on February 7, 2027.'],links:[['Application form (PDF)','https://adn.santarosa.edu/sites/adn.santarosa.edu/files/documents/ADN%20Program%20App%20Fall%2027-Spring%2028%20v8.20.26_2.pdf'],['Apply to Santa Rosa Junior College','https://admissions.santarosa.edu/apply']]},
  'CA|ADN|Pacific College|Costa Mesa':{url:'https://my.pacific-college.edu/createapp1.cfm',name:'Apply online',how:['The college does not list opening or closing dates. Ask admissions about the next class.']},
  'CA|ADN|United Nursing College|Murrieta':{url:'https://uunursing.jotform.com/240016136895153',name:'Apply online',how:['The first review closed October 1. Later applications are read while seats last.']},
  'CA|ADN|Smith Chason School of Nursing|Los Angeles':{url:'https://smithchason.edu/programs/adn-program/',name:'Go to the nursing page to apply',how:['Classes start three times a year. The next start is April 2027.','Call 888-315-4993 to start with an advisor.']},
  'CA|ADN|Gurnick Academy of Medical Arts|Fresno':{url:'https://www.gurnick.edu/apply/',name:'Apply online',how:['Apply by February 19, 2027 for classes that start May 3, 2027.']},
  'CA|ADN|Monterey Peninsula College|Monterey':{url:'https://www.mpc.edu/academics/career-academic-pathways/allied-health/nursing/',name:'Go to the nursing page to apply',yearly:[[[9,1],[10,31]]],how:['You apply online, once a year. The page says it opens in September and closes at the end of October.','Questions: 831-646-4258.']},
  'CA|ADN|Santa Monica College|Santa Monica':{url:'https://www.smc.edu/academics/academic-departments/health-sciences/nursing/nursing-application.php',name:'Go to the nursing application page',dates:[['2026-12-18','2027-01-15']],how:['Apply to Santa Monica College first. The nursing application uses your college login.','You cannot edit the application after you submit it.']},
  'CA|ADN|Mt. San Jacinto College, MVC|Menifee':{url:'https://www.msjc.edu/nursingandalliedhealth/adn/documents/ADN-Program-Brochure.pdf',name:'See how to apply (PDF)',yearly:[[[2,1],[2,15]],[[9,1],[9,15]]],how:['Ask for your transcript evaluation first: by December 1 for fall, or July 1 for spring.','Email the form to NursingandAh@msjc.edu.']},
  'CA|ADN|De Anza College|Cupertino':{url:'https://www.deanza.edu/nursing/programs.html',name:'Go to the nursing page to apply',yearly:[[[2,15],[4,15]],[[9,1],[9,15]],[[11,15],[1,15]]]},
  'CA|ADN|San Joaquin Delta College|Stockton':{url:'https://hs-app.deltacollege.edu/',name:'Apply online',yearly:[[[3,1],[3,31]],[[8,1],[8,31]]],how:['Apply to Delta College first. You need a student ID and college email.','March is for fall. August is for spring.','Check your status in the application system, because the college may not email you.']},
  'CA|ADN|Los Angeles Harbor College|Wilmington':{url:'https://www.lahc.edu/academics/pathways/hhsps/nursing/prospective-students',name:'Go to the nursing page to apply',dates:[['2027-02-01','2027-02-19']],how:['Attend a nursing information session first. You need the proof of attendance.','It closes at 4:30 pm on the last day.']},
  'CA|ADN|Los Angeles County College of Nursing & Allied Health|Los Angeles':{url:'https://dhs.lacounty.gov/college-of-nursing-and-allied-health/home/school-of-nursing/prospective-students/application-procedure',name:'Go to the application page',yearly:[[[1,15],[2,15]],[[6,15],[7,15]]],how:['January to February is for fall. June to July is for spring.','Questions: 323-409-5911, Monday to Friday, 8:30 to 9:30 am.']},
  'CA|ADN|Sacramento City College|Sacramento':{url:'https://scc.losrios.edu/academics/nursing-program-details/rn-program-details-and-application-requirements/rn-program-online-application',name:'Go to the RN application',dates:[['2027-02-01','2027-02-28']],how:['Apply to Sacramento City College first.','Attend an information session.']},
  'CA|ADN|Victor Valley College|Victorville':{url:'https://www.vvc.edu/application-dates-meetings',name:'Go to the application dates page',dates:[['2027-02-01','2027-02-26']],how:['It closes at 5 pm on the last day.']},
  'CA|ADN|Pacific Union College|Angwin':{url:'https://www.puc.edu/__data/assets/pdf_file/0006/209598/AS-Nursing-Application-Packet-Angwin.pdf?v=0.1.4',name:'Get the nursing application (PDF)',how:['Due April 15 for fall, September 15 for winter and January 15 for spring.','Email it to klgaines@puc.edu, or bring it to Davidian Hall 116.']},
  'CA|ADN|Pacific Union College|Napa':{url:'https://www.puc.edu/_media/pdf/academics/departments/nursing/LVN-to-RN-Nursing-Application.pdf',name:'Get the nursing application (PDF)',how:['Due May 15 for fall.','Email it to klgaines@puc.edu.']},
  'CA|ADN|Lemoore College|Lemoore':{url:'https://westhillscollege.com/forms?id=b9d42487-8f3c-4b6a-91bc-b0424f7e20be',name:'Apply online',dates:[['2027-01-13','2027-02-12']],how:['Apply to Lemoore College first to get a student ID and email.','It opens at 9 am and closes at 5 pm on the last day.','Send your TEAS score through ATI before it closes.']},
  'CA|ADN|California Career College|Canoga Park':{url:'https://californiacareercollege.edu/apply-2/',name:'Apply online',how:['Questions: 818-710-1310.']},
  'CA|ADN|Weimar University|Weimar':{url:'https://weimar.edu/admissions/apply/',name:'Apply online',how:['Apply to the university first, then to nursing.','The nursing page does not list a deadline.']},
  'CA|Bridge|Antelope Valley College|Lancaster':{url:'https://www.avc.edu/program/registered-nursing',name:'Apply online',dates:[['2027-01-02','2027-01-31']],how:['This is for the summer transition class.']},
  'CA|Bridge|Cerritos College|Norwalk':{url:'https://www.cerritos.edu/registered-nurse/option-c.htm',name:'Get the Option C application',dates:[['2027-01-25','2027-02-19']],how:['It opens at 8 am and closes at 4 pm on the last day.','Eligible applicants join a waitlist.']},
  'CA|Bridge|College of the Canyons|Santa Clarita':{url:'https://www.canyons.edu/academics/nursing/admissions/rn/application.php',name:'Go to the nursing application',dates:[['2026-10-01','2026-10-30']]},
  'CA|Bridge|College of the Redwoods|Eureka':{url:'https://www.redwoods.edu/academics/ho/career-mobility/index.php',name:'Go to the LVN to RN page to apply',yearly:[[[9,1],[9,15]]]},
  'CA|Bridge|Contra Costa College|San Pablo':{url:'https://www.contracosta.edu/academics/departments/nursing/nursing-applicant-bulletin-2026-2027/',name:'Go to the nursing application steps',yearly:[[[9,1],[10,1]]]},
  'CA|Bridge|De Anza College|Cupertino':{url:'https://www.deanza.edu/nursing/programs.html',name:'Go to the nursing page to apply',yearly:[[[2,15],[4,15]],[[9,1],[9,15]],[[11,15],[1,15]]],how:['These are the nursing department’s dates. Ask if LVNs use the same ones.']},
  'CA|Bridge|Evergreen Valley College|San Jose':{url:'https://www.evc.edu/academics/nursing/lvn-rn.html',name:'Go to the LVN to RN page to apply',yearly:[[[1,15],[2,28]]],how:['Apply to the college first to get a student ID.']},
  'CA|Bridge|Gurnick Academy of Medical Arts|Fresno':{url:'https://www.gurnick.edu/programs/lvn-rn/',name:'Go to the LVN to RN page to apply',how:['Apply by September 3, 2027 for the class that starts in January 2028.']},
  'CA|Bridge|Long Beach City College|Long Beach':{url:'https://apps.lbcc.edu/LVNRN/',name:'Apply online',dates:[['2026-06-08','2026-06-11']],how:['Attend an in-person information session first.']},
  'CA|Bridge|Los Angeles County College of Nursing & Allied Health|Los Angeles':{url:'https://dhs.lacounty.gov/college-of-nursing-and-allied-health/home/school-of-nursing/prospective-students/application-procedure',name:'Go to the application page',yearly:[[[11,1],[12,1]]],how:['Classes start in the summer.']},
  'CA|Bridge|Mt. San Jacinto College, MVC|Menifee':{url:'https://msjc.edu/nursingandalliedhealth/adn/LVN-to-RN.html',name:'Go to the LVN to RN page to apply',how:['Send the evaluation request form first. The page does not give LVN dates, so ask the nursing office.']},
  'CA|Bridge|Pacific Union College|Napa':{url:'https://www.puc.edu/_media/pdf/academics/departments/nursing/LVN-to-RN-Nursing-Application.pdf',name:'Get the nursing application (PDF)',how:['Due May 15 for fall.','Email it to klgaines@puc.edu.']},
  'CA|Bridge|Palomar College|San Marcos':{url:'https://www.palomar.edu/nursing/lvn-rn-application/',name:'Go to the LVN to RN application',how:['There will be one application period a year starting in 2027. The dates are not posted yet.','Register with Palomar first to get a student ID.']},
  'CA|Bridge|Palo Verde College|Blythe':{url:'https://paloverde.edu/academics/nursing/lvntoadn.html',name:'Go to the LVN to ADN page to apply',yearly:[[[5,1],[5,30]]]},
  'CA|Bridge|Pasadena City College|Pasadena':{url:'https://www.pasadena.edu/academics/divisions/health-sciences/nursing-programs/career-ladder/application.php',name:'Apply online',yearly:[[[1,1],[1,31]],[[7,5],[7,20]]],how:['January is for a summer start. July is for a winter start.']},
  'CA|Bridge|Sacramento City College|Sacramento':{url:'https://scc.losrios.edu/academics/nursing-program-details/lvn-to-rn-program-and-application-information/lvn-to-rn-program-online-application',name:'Go to the LVN to RN application',dates:[['2027-02-01','2027-02-28']],how:['Apply to Sacramento City College first.']},
  'CA|Bridge|San Bernardino Valley College|San Bernardino':{url:'https://webdev.valleycollege.edu/academics/pathways/hwa/nursing/application.php',name:'Go to the nursing application page',yearly:[[[3,15],[3,30]],[[9,15],[9,30]]],how:['These are the RN program’s dates. Ask if LVNs use the same ones.']},
  'CA|Bridge|Southwestern College|San Diego':{url:'https://www.swccd.edu/locations/higher-education-center-at-otay-mesa/programs/nursing/step-up-vn-to-adn/index.aspx',name:'Get the application form',dates:[['2027-07-12','2027-09-03']],how:['For classes that start in spring 2028. Hand it in or mail it.']},
  'CA|Bridge|Ventura College|Ventura':{url:'https://www.venturacollege.edu/departments/academic/nursing-science/nursing-applications',name:'Go to the nursing application page',yearly:[[[2,1],[2,28]],[[8,1],[8,31]]],how:['February is for fall. August is for spring.','Questions: 805-289-6448.']},
  'CA|Bridge|Copper Mountain College|Joshua Tree':{url:'https://www.cmccd.edu/wp-content/uploads/2024/07/RN-AP-ADMISSION-POLICY-VER-06.2024-FINAL.pdf',name:'Read the LVN application rules (PDF)',yearly:[[[8,1],[8,31]]],how:['Turn in a sealed envelope marked for the RN Admissions Committee.']},
  'CA|Bridge|Shasta College|Redding':{url:'https://www.shastacollege.edu/academics/divisions-departments/health-sciences-hsup/health-sciences-programs/associate-degree-in-nursing-adn-program/adn-advanced-placement/',name:'Go to the LVN to RN page to apply',dates:[['2027-06-01','2027-06-23'],['2028-06-01','2028-06-25']]},
  'CA|LVN|Pasadena City College|Pasadena':{url:'https://pasadena.edu/academics/divisions/health-sciences/nursing-programs/lvn/application.php',name:'Apply online',yearly:[[[3,1],[4,1]]],how:['Classes start in the fall. Everything must arrive by April 1.']},
  'CA|LVN|Long Beach City College|Long Beach':{url:'https://apps.lbcc.edu/vn',name:'Apply online',dates:[['2026-05-11','2026-05-14'],['2026-11-09','2026-11-12']],how:['The college usually opens for four days in May and in November.']},
  'CA|LVN|Antelope Valley College|Lancaster':{url:'https://forms.cloud.microsoft/r/eAccC0HZms',name:'Apply online',dates:[['2027-01-01','2027-02-12']]},
  'CA|LVN|Butte College|Oroville':{url:'https://www.butte.edu/academic-programs/coi-hps/dept-nursing/licensed-vocational-nurse-onboarding/',name:'Go to the LVN page to apply',how:['Due by 5 pm on March 31 for fall, or August 31 for spring. A postmark does not count.','Apply to Butte College first.']},
  'CA|LVN|Chaffey College|Rancho Cucamonga':{url:'https://www.chaffey.edu/acc/hwa/hwa-academics/vn.php/',name:'Go to the LVN page to apply',yearly:[[[3,1],[3,31]],[[10,1],[10,31]]],how:['March is for fall. October is for spring.']},
  'CA|LVN|College of the Redwoods|Eureka':{url:'https://eforms.redwoods.edu/#/form/224',name:'Apply online',dates:[['2027-02-01','2027-02-14']],how:['It opens only in odd years, for the first two weeks of February.']},
  'CA|LVN|Copper Mountain College|Joshua Tree':{url:'https://www.cmccd.edu/wp-content/uploads/2026/09/VN-Admission-Policy-9-17-26.pdf',name:'Read the application rules (PDF)',yearly:[[[2,1],[2,28]]],how:['Questions: nursing@cmccd.edu.']},
  'CA|LVN|Feather River College|Quincy':{url:'https://www.frc.edu/alliedhealth/nursingapply',name:'Go to the application page',dates:[['2026-01-02','2026-03-27']]},
  'CA|LVN|Gavilan College|Gilroy':{url:'https://www.gavilan.edu/academic/nursing/lvn/lvn_application_info.php',name:'Go to the LVN application page',dates:[['2026-09-01','2026-09-15']]},
  'CA|LVN|Imperial Valley College|Imperial':{url:'https://www.imperial.edu/courses-and-programs/divisions/health-and-public-safety/allied-health-department/lvn.html',name:'Go to the LVN page to apply',dates:[['2026-09-01','2026-09-30']]},
  'CA|LVN|MiraCosta College|Oceanside':{url:'https://miracosta.edu/academics/degree-and-certificate-programs/health-sciences/nursing/lvn-program.html',name:'Go to the LVN page to apply',how:['It opens in the first week of February.','You need a MiraCosta student account first.']},
  'CA|LVN|Mission College|Santa Clara':{url:'https://missioncollege.edu/academics/health-occupations-nursing/vocational-nursing/index.html',name:'Go to the LVN page to apply',how:['The last application closed October 31, 2026. Ask for the next dates.']},
  'CA|LVN|Rio Hondo College|Whittier':{url:'https://www.riohondo.edu/academics/divisions/health-science-nursing/program-applications-deadlines',name:'Go to the nursing application page',dates:[['2027-08-09','2027-08-27']],how:['For spring 2028. It closes at 4:30 pm on the last day.']},
  'CA|LVN|Santa Barbara City College|Santa Barbara':{url:'https://it.sbcc.edu/nursing/vn/applicationprocedure.php',name:'Go to the application steps',how:['It opens March 1, 2027 for the January 2028 class.','Apply early. Seats go in the order complete applications arrive.']},
  'CA|LVN|Southwestern College|Otay Mesa':{url:'https://www.swccd.edu/locations/higher-education-center-at-otay-mesa/programs/nursing/vocational-nursing-vn/_files/vocational-nursing-prerequisites.pdf',name:'See the application details (PDF)',dates:[['2027-03-01','2027-04-23']],how:['For classes that start in fall 2027.']},
  'CA|LVN|Sacramento City College|Sacramento':{url:'https://scc.losrios.edu/academics/nursing-program-details/vn-program-and-application-information/vn-program-online-application',name:'Go to the VN application',dates:[['2027-02-01','2027-02-28']]},
  'CA|LVN|Mt. San Antonio College|Walnut':{url:'https://www.mtsac.edu/sce/stv/health/vn/',name:'Go to the VN page to apply',how:['The application opens in April 2027.','Information sessions are January 11, 2027 at 10 am and 6 pm.']},
  'CA|LVN|Crafton Hills College|Yucaipa':{url:'https://www.opencccapply.net/gateway/apply?cccMisCode=981',name:'Apply to Crafton Hills College first',yearly:[[[1,15],[2,15]]],how:['Then send the separate VN application from the program page.']},
  'CA|LVN|Bakersfield Adult School|Bakersfield':{url:'https://bas.jotform.com/260265969946879',name:'Apply online',dates:[['2026-12-14','2027-01-15']]},
  'CA|LVN|Riverside City College|Riverside':{url:'https://www.rcc.edu/assets/documents/academic/nursing/2026-2027/VN_InfoSheet.pdf',name:'Read the information sheet (PDF)',how:['Applications open on the first business day of February and close on the first business day of March.','You apply through a link on the nursing website.']},
  'CA|BSN|California State University, Sacramento|Sacramento':{url:'https://www.csus.edu/college/health-human-services/nursing/traditional.html',name:'Go to the nursing application page',yearly:[[[2,1],[3,1]],[[9,1],[10,1]]],how:['Apply to the university first: October 1 to November 30 for fall, or July 1 to September 15 for spring.']},
  'CA|BSN|California State University, Long Beach|Long Beach':{url:'https://www.csulb.edu/nursing',name:'Go to the nursing page to apply',how:['For fall, the nursing application and Casper are due February 1. For spring, September 21.','Also file Cal State Apply by November 30 for fall, or August 31 for spring.']},
  'CA|BSN|California State University, Fresno|Fresno':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',yearly:[[[2,1],[2,28]],[[7,1],[7,31]]],how:['February is for fall. July is for spring, and new transfer students cannot use it.']},
  'CA|BSN|San Francisco State University|San Francisco':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',dates:[['2026-12-01','2027-01-19']],how:['Also file Cal State Apply by January 19, 2027.','NursingCAS closes at 8:59 pm.']},
  'CA|BSN|San José State University|San Jose':{url:'https://www.sjsu.edu/nursing/how-to-apply-admissions/undergraduate.php',name:'Go to the How to Apply page',dates:[['2027-01-15','2027-02-15']]},
  'CA|BSN|California State University, Stanislaus|Turlock':{url:'https://nursingcas.org/',name:'Apply on NursingCAS',yearly:[[[1,1],[1,31]],[[8,1],[8,31]]],how:['January is for fall. August is for spring.','Also send the supplemental application on the nursing page.']},
  'CA|BSN|California State University, Stanislaus|Stockton':{url:'https://cape.csustan.edu/asbsn-how-apply',name:'Go to the How to Apply page',dates:[['2027-06-01','2027-08-01']]},
  'CA|BSN|California State University, Los Angeles|Los Angeles':{url:'https://nursingcas.liaisoncas.com/',name:'Apply on NursingCAS',yearly:[[[4,1],[5,31]]]},
  'CA|BSN|California State University, Northridge|Northridge':{url:'https://tsengcollege.csun.edu/programs/ABSN/apply',name:'Go to the application page',dates:[['2027-01-12','2027-03-02']],how:['It may close early if the class fills.']},
  'CA|BSN|California State University, San Bernardino|San Bernardino':{url:'https://www.csusb.edu/nursing/prospective-students/don-bsn-admissions',name:'Go to the BSN application page',dates:[['2027-01-04','2027-02-05'],['2027-06-10','2027-07-19']],how:['The first dates are for fall 2027. The second are for spring 2028.']},
  'CA|BSN|California State University, San Bernardino|Palm Desert':{url:'https://www.csusb.edu/nursing/prospective-students/don-bsn-admissions',name:'Go to the BSN application page',dates:[['2027-01-04','2027-02-05'],['2027-06-10','2027-07-19']],how:['The first dates are for fall 2027. The second are for spring 2028.']},
  'CA|BSN|Arizona College of Nursing|Ontario':{url:'https://apply.arizonacollege.edu/',name:'Apply online',how:['Meet with an admissions representative to start.']},
  'CA|BSN|Concordia University Irvine|Irvine':{url:'https://cui.my.site.com/OnlineApp/TX_CommunitiesSelfReg?startURL=%2FOnlineApp%2FTargetX_Portal__PB',name:'Apply online',how:['Summer 2027 is due March 1, 2027. Fall 2027 is due June 1, 2027.']},
  'CA|BSN|Concordia University Irvine|Rancho Cucamonga':{url:'https://cui.my.site.com/OnlineApp/TX_CommunitiesSelfReg?startURL=%2FOnlineApp%2FTargetX_Portal__PB',name:'Apply online',how:['Summer 2027 is due March 15, 2027. Fall 2027 is due July 9, 2027.']},
  'CA|BSN|Dominican University of California|San Rafael':{url:'https://www.dominican.edu/admissions/transfer-admissions',name:'Go to the transfer application page',how:['Transfer students: March 1 for fall, September 1 for spring.','First-year students: February 1, or November 1 for early decision.']},
  'CA|BSN|Gurnick Academy of Medical Arts|Concord':{url:'https://www.gurnick.edu/apply/',name:'Apply online',how:['Due April 2, 2027 for the May 3, 2027 start.']},
  'CA|BSN|Loma Linda University|Loma Linda':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Fall is due February 1, winter July 1 and spring October 1.']},
  'CA|BSN|Mount Saint Mary\'s University - Los Angeles|Los Angeles':{url:'https://admissions.msmu.edu/apply/',name:'Apply online',yearly:[[[9,1],[2,1]]]},
  'CA|BSN|Mount Saint Mary\'s University - Los Angeles|Los Angeles (Doheny campus)':{url:'https://admissions.msmu.edu/apply/',name:'Apply online',yearly:[[[8,1],[11,1]],[[12,1],[3,1]]],how:['August to November is for summer. December to March is for fall.']},
  'CA|BSN|University of San Francisco|Sacramento':{url:'https://apply.usfca.edu/apply/',name:'Apply online',how:['Fall is due March 1.']},
  'CA|BSN|National University|San Diego':{url:'https://apply.nu.edu/?prefill=1&degree_type_id=4&aos_id=5&program_id=111',name:'Apply online',how:['New students can start in most months.']},
  'CA|BSN|National University|Los Angeles':{url:'https://apply.nu.edu/?prefill=1&degree_type_id=4&aos_id=5&program_id=111',name:'Apply online',how:['New students can start in most months.']},
  'CA|BSN|National University|Fresno':{url:'https://apply.nu.edu/?prefill=1&degree_type_id=4&aos_id=5&program_id=111',name:'Apply online',how:['New students can start in most months.']},
  'CA|BSN|Samuel Merritt University|San Francisco Peninsula':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Summer 2027 is due April 1, 2027.','Fall 2027 is due March 1, 2027 for priority, or July 1, 2027.']},
  'CA|BSN|Samuel Merritt University|Sacramento':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Summer 2027 is due April 1, 2027.','Fall 2027 is due March 1, 2027 for priority, or July 1, 2027.']},
  'CA|BSN|Samuel Merritt University|Fresno':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Summer 2027 is due April 1, 2027.','Fall 2027 is due March 1, 2027 for priority, or July 1, 2027.']},
  'CA|BSN|Azusa Pacific University|Monrovia':{url:'https://www.apu.edu/graduateprofessional/apply/',name:'Apply online',how:['October 1 for spring, February 1 for summer and June 1 for fall.']},
  'CA|BSN|Azusa Pacific University|High Desert':{url:'https://www.apu.edu/graduateprofessional/apply/',name:'Apply online',how:['October 1 for spring, February 1 for summer and June 1 for fall.']},
  'CA|BSN|Azusa Pacific University|Inland Empire':{url:'https://www.apu.edu/graduateprofessional/apply/',name:'Apply online',how:['October 1 for spring, February 1 for summer and June 1 for fall.']},
  'CA|BSN|Pepperdine University|Malibu':{url:'https://apply.commonapp.org/Login?ma=410',name:'Apply on the Common App',yearly:[[[8,1],[1,15]]]},
  'CA|BSN|Saint Mary\'s College of California|Moraga':{url:'https://nursingcas2027.cas.myliaison.com/applicant/login',name:'Apply on NursingCAS',how:['Spring 2028 is due May 15, 2027.']},
  'CA|BSN|Samuel Merritt University|Oakland':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['February 1, 2027 is the first priority deadline for fall 2027.']},
  'CA|BSN|University of California, Los Angeles|Los Angeles':{url:'https://www.universityofcalifornia.edu/admissions/',name:'Go to the UC application',yearly:[[[11,1],[11,30]]],how:['Then send the nursing supplement at apply.nursing.ucla.edu by January 15.','Recommendation forms are due January 25.']},
  'CA|BSN|University of San Francisco|San Francisco':{url:'https://www.usfca.edu/apply-direct',name:'Go to the application page',how:['It opens in August. The last deadline is January 15.']},
  'CA|BSN|Westcliff University|Corona':{url:'https://www.westcliff.edu/admissions/apply/',name:'Apply online',how:['Ask the school for the next start date.']},
  'CA|BSN|Westmont College|Santa Barbara':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',yearly:[[[10,1],[2,15]],[[4,1],[8,15]],[[8,15],[11,15]]],how:['October to February is for fall, April to August for spring, and August to November for summer.']},
  'CA|MSN|Azusa Pacific University|Azusa':{url:'https://engage.apu.edu/portal/app',name:'Apply online',how:['September 15 for spring, January 15 for summer and May 15 for fall.']},
  'CA|MSN|California Baptist University|Riverside':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Summer 2027 is due January 15, 2027.','Pick EL MSN as the program.']},
  'CA|MSN|Charles R. Drew University of Medicine and Science, Mervyn M. Dymally College of Nursing|Los Angeles':{url:'https://nursingcas.org/',name:'Apply on NursingCAS',how:['Ask the school for the deadline. The page does not list one.']},
  'CA|MSN|Loma Linda University|Loma Linda':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Due July 1.']},
  'CA|MSN|Pepperdine University|Malibu':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',dates:[['2027-01-01','2027-05-01']]},
  'CA|MSN|Samuel Merritt University|Oakland':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Fall 2027 is due March 1, 2027 for priority, or July 1, 2027.']},
  'CA|MSN|Samuel Merritt University|Sacramento':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['August 1, 2027 is the priority deadline for spring 2028.']},
  'CA|MSN|San Francisco State University|San Francisco':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',yearly:[[[12,15],[1,17]]],how:['Also file Cal State Apply between October 1 and January 15.']},
  'CA|MSN|University of California, Davis - Betty Irene Moore School of Nursing|Sacramento':{url:'https://nursingcas2027.cas.myliaison.com/applicant/deeplink/programSearch/organization/8049691721796569088',name:'Apply on NursingCAS',dates:[['2026-08-06','2026-11-01']]},
  'CA|MSN|University of California, Irvine|Irvine':{url:'https://apply.grad.uci.edu/apply/',name:'Apply online',dates:[['2026-10-01','2026-11-30']]},
  'CA|MSN|University of California, Los Angeles|Los Angeles':{url:'https://nursing.ucla.edu/programs-admissions/academic-programs/master-of-science-entry/apply',name:'Go to the How to Apply page',dates:[['2026-10-01','2026-11-01']]},
  'CA|MSN|University of San Diego-Hahn School of Nursing & Beyster Institute for Nursing Research|San Diego':{url:'https://www.sandiego.edu/nursing/programs/masters/mepn/admissions.php',name:'Go to the application page',dates:[['2027-01-05','2027-03-04'],['2027-08-06','2027-10-01']],how:['The first dates are for spring 2028. The second are for fall 2028.']},
  'CA|MSN|University of San Francisco|San Francisco':{url:'https://nursingcas.org/',name:'Apply on NursingCAS',how:['February 1 for fall, September 1 for spring.']},
  'CA|MSN|University of the Pacific|Sacramento':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',dates:[['2026-11-01','2027-03-01'],['2027-05-01','2027-09-01']],how:['The first dates are for fall 2027, with a priority deadline of January 5. The second are for spring 2028.']},
  'CA|MSN|Westcliff University|Corona':{url:'https://www.westcliff.edu/admissions/apply/',name:'Apply online',how:['Ask the school for the next start date.']},
  'CA|MSN|Western University of Health Sciences|Pomona':{url:'https://apply.westernu.edu/portal/apply-now',name:'Apply online',dates:[['2026-07-01','2027-01-05']],how:['Pick Nursing (Entry Level).']},
  'CA|MSN|Westmont College|Santa Barbara':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',yearly:[[[10,1],[2,15]],[[4,1],[8,15]],[[8,15],[11,15]]]},
  'CA|BSN|West Coast University|North Hollywood':{url:'https://webapps.srm-app.net/OAC4/Studentportal',name:'Apply online',how:['New terms start about every 10 weeks.']},
  'CA|BSN|West Coast University|Los Angeles':{url:'https://webapps.srm-app.net/OAC4/Studentportal',name:'Apply online',how:['New terms start about every 10 weeks.']},
  'CA|BSN|West Coast University|Anaheim (Orange County)':{url:'https://webapps.srm-app.net/OAC4/Studentportal',name:'Apply online',how:['New terms start about every 10 weeks.']},
  'CA|BSN|West Coast University|Ontario (Inland Empire)':{url:'https://webapps.srm-app.net/OAC4/Studentportal',name:'Apply online',how:['New terms start about every 10 weeks.']},
  'CA|BSN|Unitek College|Fremont':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'CA|BSN|Unitek College|Concord':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'CA|BSN|Unitek College|Bakersfield':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'CA|BSN|Unitek College|Sacramento':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'CA|BSN|Unitek College|San Jose':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'CA|BSN|Unitek College|Fresno':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'NV|ADN|Truckee Meadows Community College|Reno':{url:'https://www.tmcc.edu/nursing/adn/application',name:'Go to the application page',how:['Ask the school for the next dates.']},
  'NV|LVN|College of Southern Nevada|Las Vegas':{url:'https://www.csn.edu/practical-nursing-program',name:'Go to the program page to apply',how:['Due March 1, 2027 for fall 2027.','Finish the Limited Entry Workshop first.']},
  'NV|ADN|College of Southern Nevada|Las Vegas':{url:'https://www.csn.edu/nursing-associate-of-applied-science',name:'Go to the program page to apply',how:['Due March 1, 2027 for fall 2027. Late applications are not accepted.','Finish the Limited Entry Workshop first.']},
  'NV|Bridge|College of Southern Nevada|Las Vegas':{url:'https://www.csn.edu/lpn-rn-bridge-aas',name:'Go to the program page to apply',how:['Due November 1 for spring, or June 1 for fall.']},
  'NV|BSN|Nevada State University|Henderson':{url:'https://nsc.smartcatalogiq.com/en/2026-2027/undergraduate-catalog/son/admissions-requirements-to-the-nursing-program',name:'Go to the nursing admission page',dates:[['2027-02-01','2027-03-01'],['2027-06-01','2027-07-01']],how:['The first dates are for summer 2027. The second are for fall 2027.']},
  'NV|BSN|University of Nevada-Las Vegas|Las Vegas':{url:'https://www.unlv.edu/nursing/undergraduate-studies',name:'Go to the nursing page to apply',how:['Due March 1 for summer, July 1 for fall and November 1 for spring.']},
  'NV|MSN|University of Nevada-Las Vegas|Las Vegas':{url:'https://www.unlv.edu/graduatecollege/apply',name:'Go to the graduate application',how:['Ask the school for the deadline.']},
  'NV|BSN|University of Nevada-Reno|Reno':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',dates:[['2027-01-01','2027-02-08'],['2027-08-01','2027-09-07']],how:['The first dates are for fall 2027. The second are for spring 2028.','For fall 2027, take the TEAS by December 31, 2026.','Also apply to UNR.']},
  'NV|BSN|Roseman University of Health Sciences|Henderson':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Fall 2027 on campus closes May 28, 2027.','Hybrid closes March 26, 2027 for summer, or July 30, 2027 for fall.']},
  'NV|BSN|Arizona College of Nursing|Las Vegas':{url:'https://apply.arizonacollege.edu/',name:'Apply online',how:['Meet with an admissions representative to start.']},
  'NV|BSN|Unitek College|Reno':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'NV|LVN|Unitek College|Reno':{url:'https://www.unitekcollege.edu/application/',name:'Apply online',how:['Pick your campus on the form.']},
  'NV|ADN|Western Nevada College|Carson City':{url:'https://catalog.wnc.edu/programs/RN-AAS',name:'Go to the nursing program page',yearly:[[[1,2],[4,1]]],how:['Apply to WNC first.']},
  'AZ|LVN|Pima Community College|Tucson':{url:'https://pima.edu/academics-programs/degrees-certificates/health-sciences/nursing/lpn/application.pdf',name:'Open the application (PDF)',how:['Ask the school for the fall 2027 deadline.']},
  'AZ|ADN|Pima Community College|Tucson':{url:'https://pima.edu/academics-programs/degrees-certificates/health-sciences/nursing/aas/admission',name:'Go to the admission page',yearly:[[[12,1],[2,1]],[[7,1],[9,1]]],how:['December to February is for fall. July to September is for spring.','You apply in the MyPima portal.']},
  'AZ|MSN|Alliant International University|Mesa':{url:'https://alliant.my.site.com/ERx_Forms__PageMaker?pageId=Registration',name:'Apply online',how:['Classes start in January, May and September.']},
  'AZ|MSN|Alverno College|Mesa':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Ask the school for the next start date.']},
  'AZ|BSN|Arizona State University|Phoenix':{url:'https://admission.asu.edu/apply',name:'Apply to ASU',how:['The nursing application is due February 1 for summer and fall, or September 1 for spring.']},
  'AZ|ADN|Arizona Western College|Yuma':{url:'https://www.azwestern.edu/sites/default/files/programs/nursing/301%20Nursing%20Program%20Admission%20Application.pdf',name:'Open the application (PDF)',how:['Due March 1 for fall, or September 1 for spring.']},
  'AZ|ADN|Coconino Community College|Flagstaff':{url:'https://coconino.jotform.com/263185810817966',name:'Apply online',how:['Fall 2027 is due March 22, 2027 at noon.','Spring 2028 is due September 17, 2027 at noon.']},
  'AZ|BSN|Creighton University|Phoenix':{url:'https://nursingcas2027.cas.myliaison.com/applicant/deeplink/programSearch/organization/3252388267122586624',name:'Apply on NursingCAS',how:['August start: apply by May 1, or by April 1 for scholarships.','January start: apply by October 1, or by September 1 for scholarships.']},
  'AZ|ADN|Eastern Arizona College|Thatcher':{url:'https://eac.edu/wp-content/uploads/2026/03/nursing-faq-25-26-Final.pdf',name:'Read the nursing guide (PDF)',how:['Usually due April 1 for fall, or November 1 for spring.']},
  'AZ|BSN|Grand Canyon University|Phoenix':{url:'https://www.gcu.edu/rmi/apply-now',name:'Apply online',how:['There is no application fee.']},
  'AZ|BSN|Northern Arizona University|Flagstaff':{url:'https://programapplication.nau.edu/?tag=nursing',name:'Apply online',yearly:[[[2,1],[3,25]],[[7,1],[9,10]]],how:['February is for fall. July is for spring.']},
  'AZ|ADN|Northland Pioneer College|Show Low':{url:'https://www.npc.edu/sites/default/files/Nursing-Program-Admission-Packet_2027-2028.pdf',name:'Open the application packet (PDF)',how:['The deadline is in the packet. Ask the school if you are not sure.']},
  'AZ|MSN|University of Arizona|Tucson':{url:'https://nursing.arizona.edu/mepn-admissions',name:'Go to the admission page',how:['You apply on NursingCAS. Ask the school for the deadline.']},
  'AZ|ADN|Yavapai College|Prescott':{url:'https://www.yc.edu/v6/schools/hewe/nursing.html',name:'Go to the nursing page to apply',dates:[['2027-01-19','2027-04-22']],how:['Take the TEAS by April 16.']},
  'AZ|LVN|Yavapai College|Prescott':{url:'https://www.yc.edu/v6/schools/hewe/docs/allied-health/practical-nurse/pn-app-fa27.pdf',name:'Open the application (PDF)',dates:[['2027-01-19','2027-05-07']],how:['Take the TEAS by April 16.']},
  'AZ|BSN|Arizona College of Nursing|Phoenix':{url:'https://apply.arizonacollege.edu/',name:'Apply online',how:['Meet with an admissions representative to start.']},
  'AZ|BSN|Arizona College of Nursing|Tempe':{url:'https://apply.arizonacollege.edu/',name:'Apply online',how:['Meet with an admissions representative to start.']},
  'AZ|BSN|Arizona College of Nursing|Tucson':{url:'https://apply.arizonacollege.edu/',name:'Apply online',how:['Meet with an admissions representative to start.']},
  'AZ|ADN|Jersey College|Tempe':{url:'https://www.jerseycollege.edu/admissions',name:'Go to the admissions page',how:['Ask the school for the next start date.']},
  'AZ|ADN|Jersey College|Tucson':{url:'https://www.jerseycollege.edu/admissions',name:'Go to the admissions page',how:['Ask the school for the next start date.']},
  'OR|ADN|Blue Mountain Community College|Pendleton':{url:'https://bluecc.edu/pathways-programs/nursing/',name:'Go to the nursing page to apply',dates:[['2027-01-04','2027-02-16']],how:['Pay the $50 fee when you apply.']},
  'OR|BSN|Bushnell University|Eugene':{url:'https://bushnelluniversity.my.site.com/TX_CommunitiesSelfReg?startURL=%2FTargetX_Portal__PB',name:'Apply online',how:['August start: apply December 15 to April 1.','January start: apply December 15 to September 1.','Seats can fill early.']},
  'OR|ADN|Chemeketa Community College|Salem':{url:'https://www.chemeketa.edu/programs-classes/program-finder/nursing/',name:'Go to the nursing page to apply',dates:[['2027-02-01','2027-02-05']],how:['The window is only five days long.']},
  'OR|ADN|Clackamas Community College|Milwaukie':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',dates:[['2026-09-01','2027-02-16']],how:['Send transcripts to NursingCAS, not to the college.']},
  'OR|ADN|Clatsop Community College|Astoria':{url:'https://www.clatsopcc.edu/learning-communities/nursing/',name:'Go to the nursing page to apply',dates:[['2027-01-04','2027-02-16']],how:['You can email your packet to the college.']},
  'OR|ADN|Columbia Gorge Community College|The Dalles':{url:'https://www.cgcc.edu/nursing-admissions',name:'Go to the admission page to apply',how:['Due February 25, 2027 at 5:30 p.m.','Apply by January 28 for 2 extra points.']},
  'OR|BSN|Concordia University-Saint Paul|Portland':{url:'https://absn.csp.edu/apply-now/',name:'Apply online',how:['Ask the school for the next deadline.']},
  'OR|BSN|George Fox University|Newberg':{url:'https://slate.georgefox.edu/apply/status',name:'Go to the application',yearly:[[[12,15],[4,1]],[[7,1],[9,15]]],how:['December to April is for fall. July to September is for spring.','Send the George Fox application first.']},
  'OR|ADN|Linn-Benton Community College|Lebanon':{url:'https://apply.linnbenton.edu/',name:'Apply online',dates:[['2027-03-15','2027-03-26']],how:['Choose “Nursing Application.”']},
  'OR|MSN|Linfield University|Portland':{url:'https://www.linfield.edu/admission/index.html',name:'Go to the admission page',how:['Classes start in January. Ask the school for the deadline.']},
  'OR|BSN|Linfield University|Portland':{url:'https://www.linfield.edu/admission/index.html',name:'Go to the admission page',how:['Ask the school for the next deadline.']},
  'OR|ADN|Southwestern Oregon Community College|Coos Bay':{url:'https://www.socc.edu/nursing/how-to-apply-nursing/',name:'Go to the page to apply',dates:[['2027-01-02','2027-02-15']],how:['Due by 5 p.m. on the last day.']},
  'OR|ADN|Tillamook Bay Community College|Tillamook':{url:'https://tillamookbaycc.edu/wp-content/uploads/2026/10/Application_Packet_RN_Fa28.pdf',name:'Open the application packet (PDF)',how:['Due April 30, 2027 at 5 p.m.']},
  'OR|ADN|Treasure Valley Community College|Ontario':{url:'https://www.tvcc.cc/admissions/apply.cfm',name:'Apply to the college',how:['Ask the college for the nursing application dates.']},
  'OR|BSN|University of Portland|Portland':{url:'https://admissions.up.edu/portal/application',name:'Apply online',how:['Fall 2027 closes January 15, 2027.']},
  'OR|BSN|Warner Pacific University|Portland':{url:'https://www.warnerpacific.edu/academics/degrees-and-majors-minors/bsn-degree-program-application-process/',name:'Go to the application page',how:['Ask the school for the deadline.']},
  'OR|LVN|Sumner College|Portland':{url:'https://sumnercollege.edu/apply-online/',name:'Apply online',how:['Book your test and interview with the school.']},
  'OR|BSN|Oregon Health & Science University|Bend':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Apply by January 5.']},
  'OR|BSN|Oregon Health & Science University|Ashland':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['For fall, apply by February 15.','The final deadline is April 15.']},
  'OR|BSN|Oregon Health & Science University|Klamath Falls':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['For fall, apply by February 15.','The final deadline is April 15.']},
  'OR|BSN|Oregon Health & Science University|La Grande':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['For fall, apply by February 15.','The final deadline is April 15.']},
  'OR|BSN|Oregon Health & Science University|Monmouth':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['For fall, apply by February 15.','The final deadline is April 15.']},
  'OR|BSN|Oregon Health & Science University|Portland':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['For fall, apply by February 15.']},
  'OR|BSN|Sumner College|Bend':{url:'https://sumnercollege.edu/apply-online/',name:'Apply online',how:['New groups start about every 10 weeks.']},
  'OR|BSN|Sumner College|Portland':{url:'https://sumnercollege.edu/apply-online/',name:'Apply online',how:['New groups start about every 10 weeks.']},
  'WA|LVN|Bates Technical College|Tacoma':{url:'https://apply.ctc.edu/user',name:'Apply online',dates:[['2026-12-29','2027-02-22']],how:['Classes start March 29, 2027.']},
  'WA|ADN|Clark College|Vancouver':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Usual deadlines are April 8, July 8 and November 8.']},
  'WA|Bridge|Clover Park Technical College|Tacoma':{url:'https://cptc-8406.app451.sites.451.io/',name:'Apply online',dates:[['2027-03-15','2027-04-12']],how:['Finish the form in one sitting.']},
  'WA|LVN|Clover Park Technical College|Tacoma':{url:'https://cptc-8406.app451.sites.451.io/',name:'Apply online',dates:[['2027-03-15','2027-04-12']],how:['Finish the form in one sitting.']},
  'WA|ADN|Columbia Basin College|Pasco':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',dates:[['2027-01-04','2027-03-01']],how:['Transcripts are due April 23, 2027.']},
  'WA|BSN|Eastern Washington University|Spokane':{url:'https://apply.ewu.edu/apply/',name:'Apply online',dates:[['2026-12-16','2027-01-31']],how:['This window is for fall 2027 and spring 2028.']},
  'WA|LVN|Edmonds College|Lynnwood':{url:'https://www.edmonds.edu/programs-and-degrees/areas-of-study/healthcare-and-health-sciences/nursing/application.html',name:'Go to the application page',how:['Apply in winter quarter for a fall start.']},
  'WA|Bridge|Edmonds College|Lynnwood':{url:'https://www.edmonds.edu/programs-and-degrees/areas-of-study/healthcare-and-health-sciences/lpn-to-rn/application.html',name:'Go to the application page',dates:[['2027-02-01','2027-03-31']],how:['You apply through the college’s online course.']},
  'WA|ADN|Everett Community College|Everett':{url:'https://www.everettcc.edu/associate-in-nursing-dta-mrp-application-process/',name:'Go to the page to apply',how:['Due July 12 for fall, September 12 for winter and January 12 for spring.','Ask to join the online course at least two weeks earlier.']},
  'WA|LVN|Green River College|Auburn':{url:'https://www.greenriver.edu/students/academics/areas-of-interest/nursing/practical-nursing/application/index.html',name:'Go to the page to apply',yearly:[[[4,15],[6,1]],[[9,15],[11,1]],[[12,1],[1,15]]],how:['April to June is full time. The other two are part time.']},
  'WA|BSN|Heritage University|Toppenish':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Apply and finish the HESI A2 by March 15, 2027.']},
  'WA|ADN|Highline College|Des Moines':{url:'https://www.highline.edu/apply-enroll/admissions/selective/nursing.html',name:'Go to the page to apply',dates:[['2026-12-01','2026-12-29']],how:['This window is for spring 2027.']},
  'WA|ADN|Lake Washington Institute of Technology|Kirkland':{url:'https://lwtech.my.site.com/selective/login/',name:'Apply online',dates:[['2026-12-01','2027-01-27'],['2027-04-01','2027-07-06']],how:['January is for spring. July is for fall.']},
  'WA|ADN|Lower Columbia College|Longview':{url:'https://lowercolumbia.edu/programs/health/nursing/',name:'Go to the nursing page to apply',dates:[['2027-04-15','2027-06-30']],how:['Take the TEAS by July 14.']},
  'WA|Bridge|Lower Columbia College|Longview':{url:'https://lowercolumbia.edu/programs/health/nursing/',name:'Go to the nursing page to apply',dates:[['2027-04-15','2027-06-30']],how:['Choose the LPN2RN form.']},
  'WA|BSN|Northwest University|Kirkland':{url:'https://northwestu.my.site.com/TX_SiteLogin?startURL=%2FTargetX_Portal__PB',name:'Apply online',how:['Priority deadline: January 15.','Final deadline: January 31.']},
  'WA|BSN|Pacific Lutheran University|Lynnwood':{url:'https://absn.plu.edu/apply-now/',name:'Apply online',how:['Classes start in February, June and September.']},
  'WA|BSN|Pacific Lutheran University|Tacoma':{url:'https://www.plu.edu/admission-transfer/apply/#transfer-nursing',name:'Transfer application',how:['High school seniors use the first-year application, due December 1.']},
  'WA|ADN|Pierce College District|Puyallup':{url:'https://www.pierce.ctc.edu/programs/pathway/nursing/online-application.html',name:'Apply online',how:['The next daytime group applies in spring 2027.']},
  'WA|Bridge|Pierce College District|Puyallup':{url:'https://www.pierce.ctc.edu/programs/pathway/nursing/online-application.html',name:'Apply online',how:['Full time: apply in September and October.','Evening and weekend: apply in January and February.']},
  'WA|BSN|Seattle University|Seattle':{url:'https://www.seattleu.edu/apply/',name:'Apply online',how:['Due December 1 for fall.']},
  'WA|ADN|Shoreline Community College|Seattle':{url:'https://shoreline.formstack.com/forms/nursing_application',name:'Apply online',how:['Spring 2027 closes January 11, 2027. One part of the page says January 10.','Fall 2027 opens February 15 and closes in early April.']},
  'WA|Bridge|Shoreline Community College|Seattle':{url:'https://shoreline.formstack.com/forms/nursing_application',name:'Apply online',how:['Fall 2027 opens February 15 and closes in early April.']},
  'WA|ADN|Walla Walla Community College|Walla Walla':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Due April 15, 2027.']},
  'WA|Bridge|Walla Walla Community College|Walla Walla':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',how:['Due the second Monday of October at 5 p.m.']},
  'WA|ADN|Yakima Valley College|Yakima':{url:'https://yvcc.edu/academics/healthcare/nursing/nursing-3.php',name:'Go to the page to apply',how:['Due June 30 for fall, September 15 for winter and December 20 for spring.']},
  'WA|ADN|Bellingham Technical College|Bellingham':{url:'https://www.btc.edu/Academics/DegreesAndCertificates/Nursing/index.html',name:'Go to the nursing page to apply',how:['Opens January 15, 2027 at 9 a.m.','Closed March 19 to April 1.','Apply by April 15 to be considered first.']},
  'WA|Bridge|Bellingham Technical College|Bellingham':{url:'https://www.btc.edu/Academics/DegreesAndCertificates/Nursing/index.html',name:'Go to the nursing page to apply',how:['Opens January 15, 2027 at 9 a.m.','Closed March 19 to April 1.','Apply by April 15 to be considered first.']},
  'WA|LVN|Bellingham Technical College|Bellingham':{url:'https://www.btc.edu/Academics/DegreesAndCertificates/Nursing/index.html',name:'Go to the nursing page to apply',how:['Opens January 15, 2027 at 9 a.m.','Closed March 19 to April 1.','Apply by April 15 to be considered first.']},
  'WA|BSN|Washington State University|Richland':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',yearly:[[[11,10],[1,10]],[[5,10],[7,10]]],how:['November to January is for fall. May to July is for spring.']},
  'WA|BSN|Washington State University|Spokane':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',yearly:[[[11,10],[1,10]],[[5,10],[7,10]]],how:['November to January is for fall. May to July is for spring.']},
  'WA|BSN|Washington State University|Yakima':{url:'https://nursingcas.liaisoncas.org/apply/',name:'Apply on NursingCAS',yearly:[[[11,10],[1,10]],[[5,10],[7,10]]],how:['November to January is for fall. May to July is for spring.']}
 }
 for(const city of ['Glendale','San Diego','Bakersfield','Riverside','West Covina'])all['CA|ADN|Marsha Fuerst School of Nursing|'+city]={url:'https://marshafuerst.com/nursing-application/',name:'Apply online',how:['The school does not list opening or closing dates. Call 1-888-740-9449 to ask about the next class.','After you apply, you attend an information session, an interview and a campus tour.']}
 return all
})()
// Whether applications are open on a given day, and the next dates that matter
function windowStatus(a,today=new Date()){
 const y=today.getFullYear(),now=new Date(y,today.getMonth(),today.getDate())
 const date=text=>{const [year,month,day]=text.split('-').map(Number);return new Date(year,month-1,day)}
 const windows=(a.dates||[]).map(([from,to])=>[date(from),date(to)])
 for(const [[m1,d1],[m2,d2]] of a.yearly||[])for(const year of [y-1,y,y+1])windows.push([new Date(year,m1-1,d1),new Date(m2*100+d2<m1*100+d1?year+1:year,m2-1,d2)])
 windows.sort((p,q)=>p[0]-q[0])
 const day=d=>d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}),open=windows.find(([from,to])=>from<=now&&now<=to),next=windows.find(([from])=>from>now)
 if(open)return 'Open now. Closes '+day(open[1])+'.'
 if(next)return 'Closed right now. Opens '+day(next[0])+' and closes '+day(next[1])+'.'
 return windows.length?'The last dates we have ended '+day(windows.at(-1)[1])+'. Check the school’s page for new dates.':''
}
const applyKind=(i,pdf)=>linksFor(i).find(url=>linkName(url)==='How to apply'+pdf)
function applyBox(i){
 const x=info[i]||{},a=applications[[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')]
 if(x.closed||x.paused||x.listing==='board'||stateLists.has(x.source)||x.ca==='v43')return ''
 const link=(url,name,css)=>'<a class="'+css+'" target="_blank" rel="noopener" href="'+url+'">'+name+'</a>'
 const box=body=>'<div class="apply"><b>Ready to apply?</b>'+body+'</div>'
 if(a){
  const status=windowStatus(a)
  return box('<p>'+(status?'<strong>'+status+'</strong>':x.deadline||'Ask the school when applications open and close.')+'</p>'+link(a.url,a.name,'btn')+(a.how?'<ul>'+a.how.map(t=>'<li>'+t+'</li>').join('')+'</ul>':'')+(a.links?'<p>'+a.links.map(([name,url])=>link(url,name,'link')).join(' · ')+'</p>':''))
 }
 const page=applyKind(i,''),pdf=applyKind(i,' (PDF)'),url=page||pdf||x.source||rows[i][8]
 const name=page?'Go to the school’s application page':pdf?'Open the application instructions (PDF)':/\.pdf/i.test(url)?'Open the school’s requirements (PDF)':/catalog/.test(new URL(url).host)?'Open the school’s catalog page':x.basic?'Go to the school’s website':'Go to the school’s nursing page'
 return box('<p>'+(x.deadline||'Ask the school when applications open and close.')+'</p>'+link(url,name,'btn')+(page||pdf?'':'<p>This is the closest page we have. Look there for a link to apply, or call the nursing department.</p>'))
}
