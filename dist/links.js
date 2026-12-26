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
// url and name: the button · opens and closes: yearly window as [month,day] · how: the steps · links: other forms, as [name,url]
const applications=(()=>{
 const h='https://www.hancockcollege.edu/pathways/health-sciences/',first='Apply to Allan Hancock College itself first, if you are not already a student.'
 const send='The nursing application is a paper form, not an online one. Print it, then mail or hand in one complete packet.'
 const place='Mail to Health Sciences, 800 S. College Drive, Santa Maria, CA 93454, or drop it off at Building W, Office W-11.'
 const college=['Apply to Allan Hancock College','https://www.hancockcollege.edu/apply/index.php']
 return {
  'CA|Bridge|Allan Hancock College|Santa Maria':{url:h+'rn.php',name:'Get the RN application',opens:[6,1],closes:[7,31],how:[first,'The college posts the form on its RN page only while applications are open.',send,place],links:[college,['See the 2026 form, as a preview only (PDF)',h+'documents/2026%20New%20RN%20Application.pdf']]},
  'CA|LVN|Allan Hancock College|Santa Maria':{url:h+'lvn.php',name:'Get the LVN application',opens:[4,1],closes:[6,30],how:[first,'Get the current form from the college’s LVN page when applications open.',send,place],links:[college,['See the 2026 form, as a preview only (PDF)',h+'documents/2026%20LVN%20Applicantion%20New.pdf']]}
 }
})()
// Whether a yearly window is open on a given day, and the next date that matters
function windowStatus(a,today=new Date()){
 const y=today.getFullYear(),now=(today.getMonth()+1)*100+today.getDate(),from=a.opens[0]*100+a.opens[1],to=a.closes[0]*100+a.closes[1]
 const day=(y,[m,d])=>new Date(y,m-1,d).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})
 const open=from<=to?now>=from&&now<=to:now>=from||now<=to
 const next=now>=from?y+1:y
 return open?'Open now. Closes '+day(from>to&&now>=from?y+1:y,a.closes)+'.':'Closed right now. Opens '+day(next,a.opens)+' and closes '+day(from>to?next+1:next,a.closes)+'.'
}
const applyKind=(i,pdf)=>linksFor(i).find(url=>linkName(url)==='How to apply'+pdf)
function applyBox(i){
 const x=info[i]||{},a=applications[[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')]
 if(x.closed||x.paused||x.listing==='board'||stateLists.has(x.source)||x.ca==='v43')return ''
 const link=(url,name,css)=>'<a class="'+css+'" target="_blank" rel="noopener" href="'+url+'">'+name+'</a>'
 const box=body=>'<div class="apply"><b>Ready to apply?</b>'+body+'</div>'
 if(a)return box('<p><strong>'+windowStatus(a)+'</strong></p>'+link(a.url,a.name,'btn')+'<ul>'+a.how.map(t=>'<li>'+t+'</li>').join('')+'</ul><p>'+a.links.map(([name,url])=>link(url,name,'link')).join(' · ')+'</p>')
 const page=applyKind(i,''),pdf=applyKind(i,' (PDF)'),url=page||pdf||x.source||rows[i][8]
 const name=page?'Go to the school’s application page':pdf?'Open the application instructions (PDF)':/\.pdf/i.test(url)?'Open the school’s requirements (PDF)':/catalog/.test(new URL(url).host)?'Open the school’s catalog page':x.basic?'Go to the school’s website':'Go to the school’s nursing page'
 return box('<p>'+(x.deadline||'Ask the school when applications open and close.')+'</p>'+link(url,name,'btn')+(page||pdf?'':'<p>This is the closest page we have. Look there for a link to apply, or call the nursing department.</p>'))
}
