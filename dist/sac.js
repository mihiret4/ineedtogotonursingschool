const sacURL='https://www.csus.edu/college/health-human-services/nursing/traditional.html'
const sacLink='<a class="link" href="/sacramento-state">Sacramento State GPA &amp; points calculator</a>'
const gpaSteps=[3300,3318,3335,3353,3370,3388,3405,3423,3440,3458,3475,3493,3510,3528,3545,3563,3580,3598,3615,3633,3650,3668,3685,3703,3720,3738,3755,3773,3790,3808,3825,3843,3860,3878,3895,3913,3930,3948,3965,3983]
function sacCourses(p){
let group=+p.ap===3?['A&P I','A&P II','A&P III']:['Anatomy or A&P I','Physiology or A&P II']
let life=Number(p.life)||1
return [...group,'Chemistry','Microbiology','Oral communication','Written communication','Critical thinking','Statistics','Introductory psychology','Nutrition','Societal-cultural patterns',...Array.from({length:life},(_,i)=>'Life span development '+(i+1))].map((name,j)=>{
let i=j-group.length,k=i<0?'a'+j:'c'+i
return {name,k,sci:i<2,core:i>=6,units:i<0&&group.length==3?2.666:i<2?4:i>=9?3/life:3,cluster:i<0?'ap':i>=9?'life':k}
})
}
function sacCalc(p){
let a=sacCourses(p),issues=[],review=[],units=0,total=0,su=0,st=0,au=0,at=0,repeat=0,sr=0,used=0,sc=0,non=0,omitted=0,kept=0
for(let c of a){
let {k,units:w,sci,core}=c,g=p[k],lab=p[k+'lab'],omit=p[k+'omit'],r=p[k+'repeat']
if(!g){if(omit||lab||r)issues.push('Enter a grade for '+c.name+' or remove its special selections.');continue}
if(g==='CR/P'){review.push('CR/P needs manual review. The exception covers spring 2020 through spring 2021.');continue}
if(sci)sc++;else if(!core)non++
used++
if(r){repeat++;if(sci)sr++}
if(omit)omitted++;else if(sci)kept++
if(g==='AP/IB'){if(omit||lab||sci)review.push('Confirm AP/IB equivalency and omissions with admissions.');continue}
if([g,lab].some(x=>x&&['D','F'].includes(x[0])))issues.push(c.name+' has a grade below C−.')
let value=x=>({A:4,B:3,C:2,D:1,F:0})[x[0]]
let pts=lab?3*value(g)+value(lab):value(g)*w
units+=w;total+=pts
if(sci){su+=w;st+=pts}
if(!omit){au+=w;at+=pts}
}
if(p.ap=='3'){
let entries=a.filter(c=>c.cluster=='ap'&&p[c.k]).length
if(entries===3){sc--;used--;kept--}else if(entries)review.push('Confirm how partial three-course A&P is counted.')
if(a.some(c=>c.cluster=='ap'&&(p[c.k+'omit']||p[c.k+'repeat'])))review.push('Confirm repeats and omissions across a three-course sequence.')
}
let dev=a.filter(c=>c.cluster=='life'&&p[c.k])
if(dev.length>1)used-=dev.length-1
if(dev.length&&p.life>1&&(dev.length!=p.life||dev.some(c=>p[c.k+'omit']||p[c.k+'repeat'])))review.push('Confirm life span sequence treatment.')
let max=used>=10?2:used==9?1:0
if(sc<3||non<3)issues.push('Complete at least three science and three other prerequisites.')
if(omitted>max||kept<2)issues.push('Keep two science grades and use at most '+max+' omission(s) for this course count.')
if(repeat>3||sr>1)issues.push('Repeat limit exceeded. Review qualifying attempts and dates.')
let sci=su?st/su:null,raw=units?total/units:null,adjusted=au?at/au:null
if(sci!=null&&sci<3)issues.push('Below the program page’s 3.0 science GPA minimum.')
else if(sci!=null&&sci<3.3)review.push('Science GPA below the catalog’s 3.3. Confirm the conflicting threshold.')
if(raw!=null&&raw<3.3)issues.push('Nursing GPA below 3.3 before omissions.')
if(!p.teas||+p.teas<75)issues.push('A TEAS score of at least 75% is required.')
let gp=gpaSteps.filter(x=>x<=Math.round(adjusted*1000)).length,tp=Math.max(0,Math.min(30,Math.floor((Math.round(p.teas*10)-750)/8)+1))||0
let bonus=(used>8&&!omitted?2:0)+(!repeat&&!p.old?2:0),points=gp+tp+bonus+Number(p.optional||0)
return {sci,raw,adjusted,gp,tp,bonus,points,issues:[...new Set(issues)],review:[...new Set(review)],max}
}
function sacPage(){return `<div class="reading"><span class="tag">California · Traditional BSN</span><h1>Sacramento State GPA &amp; points calculator</h1><p>Estimate your science, nursing and adjusted GPAs using Sacramento State’s published weights. This worksheet is independent and stays on this page.</p>
<div class="box"><h3>Application windows</h3><p>${info[4].deadline}</p><p>Confirm the dates for your intended cycle. Decisions are typically sent in late April or late November.</p></div><details class="box"><summary>Course and lab requirements</summary><p>Finish six of eight prerequisites before applying. At most one science and one other prerequisite can remain underway. Finish by spring for fall entry or fall for spring entry. Summer work cannot finish a fall application. Corequisites can remain open. There is no course age limit.</p><p>Anatomy, physiology and microbiology require labs, including approved virtual labs. College chemistry needs a lab if the original institution requires it. Preparatory chemistry doesn’t qualify. Life span coursework must cover adulthood.</p><p>C− is the minimum per course. The nursing GPA must reach 3.3. The <a href="${sacURL}">program</a> lists 3.0 for science while the <a href="${rows[4][8]}">catalog</a> lists 3.3. Confirm with admissions.</p></details>
<details class="box"><summary>How grades, repeats and omissions work</summary><p>Each science uses four units even if your transcript shows five. A separate lab counts for one of the four. A three-part A&P sequence uses 2.666 each. Other subjects use three units each, split evenly for life span sequences. Plus and minus signs drop out of the calculation.</p><p>Use the first or second attempt. A third cannot replace them. Mark a repeat when using a second grade, up to three repeats including one science. Withdrawals are excluded. Courses over seven years old at the start of instruction are exempt from the repeat count but can still cost the bonus.</p><p>With eight or fewer completed grades, omit none. With nine, omit one. With ten to twelve, omit up to two. Leave at least two science grades in the adjusted GPA. Omissions never change the unadjusted or science GPA.</p><p>Approved AP/IB earns no GPA units or points. Confirm equivalencies. The school lists AP scores of 3+ for writing, statistics and introductory psychology. For spring 2020 through spring 2021 pass grades, use the official calculator with units. This estimate flags those cases for review.</p></details>
<details class="box"><summary>TEAS, deadlines and competition</summary><p>Three attempts. Minimum 75%. Use an in-person proctored test for new sittings. Complete the exam by March 1 for fall or October 1 for spring. For outside tests, send official scores by March 15 or October 15 respectively. Confirm dates for your cycle.</p><p>Spring 2026 selections averaged 3.925 unadjusted, 3.992 adjusted and 92.44% TEAS. Their 71-point cutoff used an 88-point scale. Today’s posted scale tops out at 84, with 60 needed to apply. Ties go to higher unadjusted GPA, then fewer repeats, then higher TEAS.</p></details></div>
<form id="sac"><div class="box"><h3>Your transcript</h3><p>Leave unfinished courses blank. Use a separate lab grade only when your transcript shows one.</p><div class="inputs"><label>A&amp;P format<select name="ap"><option value="2">Two courses</option><option value="3">Three courses</option></select></label><label>Life span development<select name="life"><option value="1">One course</option><option value="2">Two courses</option><option value="3">Three courses</option></select></label></div><div id="transcript"></div>
<label class="tick"><input type="checkbox" name="old"> I have an older repeat excluded from the limit. No repeat bonus applies.</label></div>
<div class="box"><h3>Test and additional points</h3><div class="inputs"><label>TEAS total %<input name="teas" type="number" min="0" max="100" step="0.1" required></label><label>Documented optional points<input name="optional" type="number" min="0" max="10" value="0"></label></div><p>Use only points supported by your documents. The school lists health work (1–3), bilingual proficiency (1), local priority (4) or a qualifying Sac State second degree (2), service (1) and foster youth (1). Its optional criteria text conflicts with the 10-point summary cap. Confirm your total. Bonuses are calculated separately.</p></div>
<div class="flex"><button class="btn">Calculate GPA &amp; points</button><button type="reset" class="link">Reset</button></div></form><div id="output" aria-live="polite"></div><p><a class="link" href="${sacURL}">Official program rules</a> · <a class="link" href="https://onbaseform.csus.edu/obforms/eforms/hhs/nursing_public/NursingCalculator.aspx">Official calculator</a> · <a class="link" href="/match">Find other programs</a></p>`}
function initSac(){
let f=document.querySelector('#sac'),out=document.querySelector('#output'),area=document.querySelector('#transcript')
let vals=()=>Object.fromEntries(new FormData(f))
function draw(clear){
let p=vals()
function select(key,lab=false){return '<select name="'+key+'"><option value="">'+(lab?'Combined':'Grade')+'</option>'+[...grades].reverse().concat(lab?[]:['AP/IB','CR/P']).map(g=>'<option '+(p[key]==g&&!key.startsWith(clear)&&!(clear=='c9'&&/^c1[01]/.test(key))?'selected':'')+'>'+g+'</option>').join('')+'</select>'}
area.innerHTML=sacCourses(p).map(({k,name,units,sci,core})=>`<div class="unit"><div><strong>${name}</strong><br><small>${core?'Corequisite':'Prerequisite'} · ${units} units</small></div><label>Grade${select(k)}</label>${sci&&units==4?'<label>Lab'+select(k+'lab',true)+'</label>':'<span></span>'}${['repeat','omit'].map(m=>`<label><input name="${k+m}" type="checkbox" ${p[k+m]&&!k.startsWith(clear)?'checked':''}> ${m}</label>`).join('')}</div>`).join('')
}
draw()
f.onchange=e=>{if(['ap','life'].includes(e.target.name))draw(e.target.name=='ap'?'a':'c9')}
f.oninput=()=>out.innerHTML=''
f.onreset=()=>setTimeout(()=>{draw();out.innerHTML=''},0)
f.onsubmit=e=>{e.preventDefault();let p=vals(),r=sacCalc(p);let fmt=n=>n==null?'—':n.toFixed(3)
out.innerHTML=`<div class="box"><h3>Estimated GPAs</h3><div class="grid cards">${[['Science',r.sci],['Nursing',r.raw],['Adjusted',r.adjusted]].map(([k,n])=>'<div class="card">'+k+'<h2>'+fmt(n)+'</h2></div>').join('')}</div><br>${r.issues.length||r.review.length?'<h3>Review before relying on these estimates</h3><ul>'+[...r.issues,...r.review].map(t=>'<li>'+t+'</li>').join('')+'</ul>':'<h3>'+r.points+' of 84 estimated points</h3><p>'+r.gp+' adjusted GPA + '+r.tp+' TEAS + '+r.bonus+' bonus + '+p.optional+' optional. '+(r.points>=60?'Reaches':'Below')+' the 60-point application threshold.</p>'}<p>Spring 2026 admitted averages were 3.925 nursing GPA, 3.992 adjusted and 92.44% TEAS. The past point cutoff used a different scale.</p><p>GPA bands use three decimal places. Confirm rounding, exceptions and optional points with the school. This is not an acceptance prediction.</p></div>`;out.scrollIntoView()}
}
