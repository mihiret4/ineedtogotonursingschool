let currentProfile=null;
const metrics={overall:'Cumulative GPA',science:'Science GPA',prereq:'Prerequisite GPA',teas:'TEAS total',reading:'TEAS reading',math:'TEAS math',bio:'TEAS science',english:'TEAS English'}
const subjects={anatomy:'Anatomy',physiology:'Physiology',ap1:'A&P I',ap2:'A&P II',ap3:'A&P III',microbiology:'Microbiology',chemistry:'Chemistry'}
const grades=['F','D-','D','D+','C-','C','C+','B-','B','B+','A-','A','A+']
const ruleLabels=['Science grades','Science recency','Competitive context','Applications & deadlines','In-progress coursework','Ranking & points']
function context(i){
let share={7:[80,401,'admitted'],12:[140,408,'invited'],130:[88,414,'accepted'],142:[150,445,'accepted']}[i]
return (info[i]?.competitive||'No verified competitive figures in this profile.')+(share?' That cohort’s '+share[2]+' share was '+(100*share[0]/share[1]).toFixed(1)+'% of the cited applicant pool. This is a group statistic only.':'')
}
const ruleValues=i=>[info[i]?.grade||'Confirm the minimum for each science with admissions.',info[i]?.age||'Recency not verified. Ask before registering or repeating a class.',context(i),info[i]?.deadline||'Dates not yet verified. Check the current intake.',info[i]?.progress||'Confirm whether grades must post before applying.',info[i]?.ranking||'Selection method not verified.']
function extraDetail(i){return (calcLink(i)&&!hasRankTool(i)?'<dt>'+calcLink(i)+'</dt>':'')+ruleLabels.map((l,j)=>'<dt>'+l+'</dt><dd>'+(j===5&&rankTool(i)||ruleValues(i)[j])+'</dd>').join('')+'<dd>'+applyBox(i)+'</dd><dt>Personal comparison</dt><dd>'+singleFit(i)+'</dd>'}
function singleFit(i){
let p=typeof currentProfile!=="undefined"&&currentProfile?currentProfile:typeof localStorage==='undefined'?null:JSON.parse(localStorage.getItem('myMatch')||'null')
return (p?fitText(assess(i,p)):'')+'<a class="link" href="/match">Check my profile</a>'
}
function assess(i,p){
let d=info[i]||{},pass=[],gap=[],missing=[],history=[],points=0
function check(name,mine,min,ok){if(mine==null||mine===''){missing.push(name);return}
let text=name+' · '+mine+' vs '+min+' minimum'
if(ok)pass.push(text);else gap.push(text)}
for(let [key,min] of Object.entries(d.rules||{}))check(metrics[key],p[key],min,Number(p[key])>=min)
for(let [k,v] of Object.entries(d.courses||{})){
let g=p[k],when=p[k+'Date']
if(v.grade)check(subjects[k],g,v.grade,grades.indexOf(g)>=grades.indexOf(v.grade))
if(v.years){
if(!when||!p.target){missing.push(subjects[k]+' timing');continue}
let ago=(Date.parse(p.target)-Date.parse(when))/86400000,cut=new Date(when);cut.setUTCFullYear(cut.getUTCFullYear()+v.years)
let line=subjects[k]+' · '+(ago/365.25).toFixed(1)+' years vs '+v.years+'-year window'
if(ago<0)missing.push(subjects[k]+' date after target')
else if(Math.abs(Date.parse(p.target)-cut)<86400000*32)missing.push(subjects[k]+' near cutoff')
else if(Date.parse(p.target)>cut)gap.push(line)
else pass.push(line)
}}
for(let [k,v] of Object.entries(d.averages||{})){
if(p[k]==null||p[k]==='')continue
let [lo,hi]=Array.isArray(v)?v:[v,v],n=Number(p[k])
history.push(metrics[k]+' '+n+' is '+(n<lo?'below':n>hi?'above':lo===hi?'at':'within')+' the published average'+(lo===hi?' of '+lo+'':' range of '+lo+'–'+hi))
points+=n>=lo?1:0
}
return {i,pass,gap,missing,history,points}
}
function fitText(a){let assessment=a.gap.length?'Check requirements':a.history.length&&a.points===a.history.length?'At or above compared averages':a.history.length?'Below at least one past average':a.pass.length?'Minimum checks only':'More information needed'
return '<div class="fit"><div class="assessment">'+assessment+'</div>'+(a.gap.length?'<strong>Possible gaps</strong><p>'+a.gap.join('<br>')+'</p>':'')+(a.pass.length?'<strong>Meets these checks</strong><p>'+a.pass.join('<br>')+'</p>':'')+(a.history.length?'<strong>Compared with prior admissions</strong><p>'+a.history.join('<br>')+'</p>':'')+(a.missing.length?'<p>Still to check · '+a.missing.join(', ')+'</p>':'')+(!(a.pass.length+a.gap.length+a.history.length)?'<p>No comparable scores or grades available.</p>':'')+'</div>'}
function findFits(p){
// Profiles saved before several states were allowed hold one state as text.
const wanted=[].concat(p.state||[])
return ids.filter(i=>!info[i]?.paused&&!info[i]?.limited&&(rows[i][3]!=="MSN"||p.type==="MSN")&&(!wanted.length||wanted.includes(rows[i][0]))&&matches(rows[i],p.type)&&(!p.city||rows[i][2].toLowerCase().includes(p.city.trim().toLowerCase()))&&(p.licensed=='yes'||rows[i][3]!='Bridge')&&(!p.evidence||info[i]?.competitive)&&(!p.averages||Object.keys(info[i]?.averages||{}).length)&&(!p.dates||info[i]?.deadline)).map(i=>assess(i,p)).filter(a=>a.pass.length+a.gap.length+a.history.length).sort((a,b)=>a.gap.length-b.gap.length||b.points-a.points||b.pass.length-a.pass.length||a.missing.length-b.missing.length)
}
function matchForm(){
return `<div class="line"><h1>Find my matches</h1><a class="link" href="/schools">Browse all schools</a></div>
<p>Compare your grades with published requirements and see how your scores line up with past classes. Leave anything you don’t know blank.</p>
<div class="flex">${caIndexLink} ${sacLink} <a class="link" href="/deadlines">View deadlines and rubrics</a></div><form id="profile">
<div class="box"><h3>What are you looking for?</h3><div class="inputs">${statePicker([],'Any state')}<label>Program<select name="type"><option value="">Any pathway</option>${opts(types)}</select></label><label>City<input name="city" placeholder="Any city" maxlength="60"></label><label>LVN or LPN license<select name="licensed"><option value="no">No · skip bridges</option><option value="yes">Yes · include bridges</option></select></label></div><label class="tick"><input type="checkbox" name="evidence"> Only programs with competitive context</label><label class="tick"><input type="checkbox" name="averages"> Only programs with comparable admission averages</label><label class="tick"><input type="checkbox" name="dates"> Only programs with application date information</label></div>
<div class="box"><h3>Grades &amp; TEAS scores</h3><p>Use a 4.0 GPA scale and percentages from one test. Schools calculate science and prerequisite GPAs differently. Adjust these values to match each school’s course list.</p><div class="inputs">${Object.entries(metrics).map(([k,v],j)=>`<label>${v}<input name="${k}" placeholder="${j<3?'0–4.00':'0–100%'}" inputmode="decimal" type="number" min="0" max="${j<3?4:100}" step="0.01"></label>`).join('')}</div></div>
<details class="box" open><summary>Science grades &amp; course dates</summary>
<p>Use the date a school measures from, such as its deadline or first day of class. The same target applies across results. Timing is approximate. Check exceptions and courses near their cutoff directly.</p>
<label>Target date<input type="date" min="2020-01-01" max="2100-12-31" name="target"></label><p>Enter separate anatomy and physiology courses or the combined A&amp;P sequence as shown on your transcript. Course equivalencies require school review.</p>
<div class="inputs courses">${Object.entries(subjects).map(([k,v])=>`<div><label>${v}<select name="${k}"><option value="">Grade</option>${grades.slice().reverse().map(g=>'<option>'+g+'</option>').join('')}</select></label><label>Completed<input aria-label="${v} completed" type="date" min="1950-01-01" max="2100-12-31" name="${k}Date"></label></div>`).join('')}</div></details>
<p class="tiny">Your entries stay in this tab unless you choose to save them. Anyone using this browser can see saved details.</p><label class="tick"><input type="checkbox" name="remember"> Remember my profile in this browser</label>
<div class="flex"><button class="btn">Show my matches</button><button class="link" type="button" id="clearProfile">Clear profile</button></div></form><div id="results" aria-live="polite"></div>`
}
function runProfile(){
let f=document.querySelector('#profile'),out=document.querySelector('#results')
function show(p){currentProfile=p;
let a=findFits(p),top=a.filter(x=>!x.gap.length&&x.pass.length),rest=a.filter(x=>!top.includes(x))
const render=x=>`<div class="card"><div class="line"><span class="tag">${types[rows[x.i][3]]} · ${rows[x.i][0]}</span>${heart(x.i)}</div><h3>${rows[x.i][1]}</h3>${fitText(x)}${official(x.i)}${calcLink(x.i)}<p class="tiny">${ruleValues(x.i)[2]}</p>${info[x.i]?.progress?`<p class="tiny"><strong>Course timing</strong> · ${info[x.i].progress}</p>`:""}<div class="line"><button class="link" onclick="detail(${x.i})">Requirements</button>${compareButton(x.i)}</div></div>`
out.innerHTML=`<div class="section line"><h2>Your matches</h2><a class="link" href="/compare">View comparison</a></div><p>Only schools with at least one comparable entry appear. A single passing check can put a school on this list. Course completion, deadlines and point totals need separate review. Results prioritize no detected gaps, then averages reached, more minimums checked and fewer missing inputs. This favors schools with more published data.</p><div class="box"><strong>What are my chances?</strong><p>These checks show academic fit only. We can’t estimate a personal acceptance percentage from minimums or class averages. Seats, ranking rules, application quality and the applicant pool also matter. Check the full course list, test validity, deadlines and license rules.</p></div>${top.length?'<h3>Top suggestions</h3><div class="grid cards">'+top.slice(0,6).map(render).join('')+'</div>':'<p>No suggestions cleared the available checks. Add grades or scores, or try broader preferences.</p>'}${top.length>6?'<details class="box"><summary>More matching programs ('+(top.length-6)+')</summary><div class="grid cards">'+top.slice(6).map(render).join('')+'</div></details>':''}${rest.length?'<details class="box" open><summary>Possible gaps or limited data ('+rest.length+')</summary><div class="grid cards">'+rest.map(render).join('')+'</div></details>':''}<p><a class="link" href="/schools">Explore the full directory</a></p>`
}
let old=JSON.parse(localStorage.getItem('myMatch')||'null')
if(old){for(let [k,v] of Object.entries(old)){if(k=='state'){for(let el of f.querySelectorAll('[name=state]'))el.checked=[].concat(v).includes(el.value);continue}let el=f.elements.namedItem(k);if(!el)continue;if(el.type=='checkbox')el.checked=true;else el.value=v}show(old)}
f.onsubmit=e=>{e.preventDefault();let data=new FormData(f),p={...Object.fromEntries(data),state:data.getAll('state')};if(p.remember)localStorage.setItem('myMatch',JSON.stringify(p));else localStorage.removeItem('myMatch');show(p);out.scrollIntoView()}
f.oninput=()=>{out.innerHTML=''}
document.querySelector('#clearProfile').onclick=()=>{localStorage.removeItem('myMatch');currentProfile=null;HTMLFormElement.prototype.reset.call(f);f.querySelector('[name=state]').dispatchEvent(new Event('change',{bubbles:true}));out.innerHTML='';f.scrollIntoView()}
}
function registry(q='',s='',p=''){
let list=codes.filter(([state,city,code,type,name])=>(!s.length||s.includes(state))&&(!p||p=='RN'&&type.startsWith('RN')||p=='LVN'&&type=='PN'||p=='MSN'&&type=='RN-MSN'||p=='ADN'&&type=='RN-ADN'||p=='BSN'&&['RN-BSN','RN_BSN','RN-BS'].includes(type))&&[city,code,name,state,states[state]||(state=='DC'?'District of Columbia':'')].some(v=>v?.toLowerCase().includes(q.trim().toLowerCase())))
if(p=='Bridge')return '<p>NCLEX codes do not identify bridge tracks separately.</p>'
if(typeof window!=="undefined")window.schoolIndex=list;return `<section class="box" id="registry"><h3>National program index</h3><p>${list.length.toLocaleString('en-US')} matching entries from the <a class="link" href="https://www.nclex.com/files/NCSBN%20NCLEX%20Education%20Codes_November%202026.pdf">November 2026 NCLEX code list</a>. Includes D.C. and may overlap profiles above. Codes can persist for closed or renamed programs. Confirm current status with the school. Index entries alone have no verified admissions rules.</p><details ${q||s.length?'open':''}><summary>Browse matching codes</summary><div id="codesList">${list.slice(0,30).map(([state,city,code,type,name],i)=>`<div class="code" ${i>=30?'hidden':''}><div><strong>${escapeText(name)}</strong><br>${escapeText(city)}, ${state} · ${type} · ${code}</div><a class="link" target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent(name+' '+city+' '+state+' nursing admissions requirements official')}">Find school website</a></div>`).join('')}</div>${list.length>30?'<button class="outline" onclick="moreCodes(this)">Show more</button>':''}</details></section>`
}
function moreCodes(btn){let el=document.querySelector('#codesList'),start=el.children.length
for(let [state,city,code,type,name] of window.schoolIndex.slice(start,start+50))el.insertAdjacentHTML('beforeend',`<div class="code"><div><strong>${escapeText(name)}</strong><br>${escapeText(city)}, ${state} · ${type} · ${code}</div><a class="link" target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent(name+' '+city+' '+state+' nursing admissions requirements official')}">Find school website</a></div>`)
if(el.children.length>=window.schoolIndex.length)btn.remove()}
function datesPage(){return `<h1>Deadlines &amp; selection rules</h1><p>Application dates, grades due at submission and how programs choose a class. Dates without years are recurring windows published by the school. Confirm your intake on the linked page. An unknown policy never means a requirement is waived.</p><div class="flex">${caIndexLink}<a class="link" href="/points">Points calculators</a>${sacLink}<a class="link" href="/match">Match my grades</a></div><div class="box inputs" id="dateFilters">${statePicker([])}<label>Pathway<select id="dType"><option value="">All programs</option>${opts(types)}</select></label><label>School or city<input id="dName" type="search"></label><label>Show<select id="dMode"><option value="deadline">Application dates</option><option value="progress">Course timing</option><option value="ranking">Selection criteria</option><option value="">All profiles</option></select></label></div><div id="dates"></div>`}
function runDates(){
const by=k=>document.getElementById(k)
function update(){let picked=[...document.querySelectorAll('#dateFilters [name=state]:checked')].map(x=>x.value),list=ids.filter(i=>!info[i]?.basic&&(!picked.length||picked.includes(rows[i][0]))&&matches(rows[i],by('dType').value)&&(!by('dMode').value||info[i]?.[by('dMode').value])&&rows[i].slice(1,3).join(' ').toLowerCase().includes(by('dName').value.toLowerCase()))
// With several states, each gets a heading, and links at the top jump to it.
let heads={};if(picked.length>1)for(let i of list)heads[rows[i][0]]??=i
const count=k=>list.filter(i=>rows[i][0]==k).length
by('dates').innerHTML='<strong>'+list.length+' programs</strong>'+(picked.length>1?'<div class="flex shortcuts">'+picked.map(k=>heads[k]===undefined?'<span>'+states[k]+' (0)</span>':`<a class="link" href="#dates-${k}">${states[k]} (${count(k)})</a>`).join('')+'</div>':'')+(list.length?list.map(i=>`${heads[rows[i][0]]===i?`<h2 id="dates-${rows[i][0]}">${states[rows[i][0]]}</h2>`:''}<section class="box"><div class="line"><h3>${label(i)}</h3>${compareButton(i)}</div><div class="trio">${ruleValues(i).slice(3).map((v,k)=>'<div><strong>'+ruleLabels[k+3]+'</strong><p>'+v+'</p></div>').join('')}</div><div class="flex"><button class="link" onclick="detail(${i})">Full profile</button>${sourceLinks(i)}${calcLink(i)}</div></section>`).join(''):'<p>No verified entries for this filter. Select All profiles to check the school sources.</p>')}
by('dateFilters').oninput=update;update()}
const calculators=[52,79,112,125]
function calcLink(i){if(caLink(i))return caLink(i);return i===4?sacLink:calculators.includes(i)?'<a class="link" href="/points?school='+i+'">Estimate my points</a>':''}
const tacomaFactors=['3.5+ combined GPA in BIOL& 241, 242 and 260','Documented qualifying military service','Documented low-income household','Documented healthcare license','Service or work with underrepresented populations','Family caregiver','Bilingual or multilingual','First-generation college student','Complete application in the past year']
function rubricPoints(i,p){
if(i===112)return +p.teas<60?null:+p.teas+Number(p.credential)
if(i===79){let values=['reading','vocab','grammar','math'].map(k=>+p[k]),mean=values.reduce((a,b)=>a+b,0)/4
return mean<75||Math.min(...values)<70?null:mean+values.reduce((a,b)=>a+(b>=90?5:b>=80?3:0),0)}
if(i===52)return +p.teas<65||+p.reading<50||+p.bio<50||+p.prereq<2.5?null:+p.ap1 + +p.ap2 + +p.microbiology+1+Number(!!p.military)+p.teas/10-p.deduct
if(i===125)return tacomaFactors.reduce((a,k,j)=>a+(p['b'+j]?j<4?2:1:0),0)+Number(p.credits)
}
function initPoints(){
let i=calculators.includes(+params.get('school'))?+params.get('school'):52
let num=(k,l,max=100,step=0.01)=>`<label>${l}<input type="number" name="${k}" required min="0" max="${max}" step="${step}"></label>`
let choose=(k,l,options)=>`<label>${l}<select name="${k}">${opts(options)}</select></label>`
let tick=(k,l)=>'<label class="tick"><input type="checkbox" name="'+k+'"> '+l+'</label>'
let fieldsById={
52:['ap1','ap2','microbiology'].map(k=>choose(k,subjects[k],{3:'C',4:'B',5:'A'})).join('')+num('prereq','Prerequisite GPA',4)+num('teas','TEAS total')+num('reading','TEAS reading')+num('bio','TEAS science')+num('deduct','Repeat / withdrawal deductions',3,1)+tick('military','Qualifying service with DD214'),
79:['reading','vocab','grammar','math'].map(k=>num(k,'HESI '+k)).join(''),
112:num('teas','Highest valid TEAS 7')+choose('credential','Highest eligible credential',['None','PA CNA, PA EMT or qualifying medical assistant','PA paramedic','Associate','Bachelor’s','Master’s or above']),
125:choose('credits','TCC credits, level 100+',['Under 15','15–29','30 or more'])+tacomaFactors.map((l,j)=>tick('b'+j,l+' (+'+(j<4?2:1)+')')).join('')}
let title=label(i)
document.querySelector('main').innerHTML=`<h1>Estimate my points</h1>${caIndexLink}<div class="box"><label>School<select id="schoolCalc">${[4,...calculators].map(j=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+label(j)+'</option>').join('')}</select></label><h3>${title}</h3><p>${info[i].deadline}</p><p>${info[i].progress}</p><p>${info[i].ranking}</p><p>${sourceLinks(i)}</p></div><form class="box" id="score"><h3>Scoring worksheet</h3><p>${i==52?'Use completed classes only. Enter 0 if no deductions apply. Confirm the count for multiple attempts.':i==125?'Check only documented factors. Confirm the bridge application of the shared rubric.':i==112?'Use documented credentials only. An official transcript is required for degree points.':'Use one complete sitting including all nine required sections.'}</p><div class="inputs">${fieldsById[i]}</div><button class="btn">Calculate points</button><div id="estimate" role="status"></div></form><p>A point total reflects the published factors only. It cannot reveal your place in a pool of applicants. School review determines eligibility and award of points.</p><div class="flex"><button class="link" onclick="detail(${i})">Review requirements</button><a href="/deadlines">All selection rules</a></div>`
document.querySelector('#schoolCalc').onchange=e=>location.href=e.target.value=='4'?'/sacramento-state':'/points?school='+e.target.value
let f=document.querySelector('#score'),out=document.querySelector('#estimate')
f.oninput=()=>out.innerHTML=''
f.onsubmit=e=>{e.preventDefault();let n=rubricPoints(i,Object.fromEntries(new FormData(f)));out.innerHTML='<h3 style="margin-top:20px">'+(n===null?'Below a listed score or GPA minimum. Review the school requirements.':Number(n.toFixed(3))+' of '+({52:27,79:120,112:105,125:15})[i]+' estimated points')+'</h3>'}
}
