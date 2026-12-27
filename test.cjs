const fs=require('fs'),assert=require('node:assert')
const localStorage={getItem:k=>k=='compare'?'[4,6,51]':'[]'}
eval(['data','listings','details','requirements','links','articles','codes','match','sac','california','ranking','app'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join(';\n')+`;
assert.equal(articles.length,10)
assert.equal(Object.keys(states).length,51)
limit=60
params=new URLSearchParams()
assert.equal((directory().match(/class="card"/g)||[]).length,60)
assert(directory().includes('Show more programs'))
limit=Infinity
for(let k in states){
assert(fs.existsSync('dist'+stateLink(k)+'.html'))
for(let type of ['',...Object.keys(types)]){
params=new URLSearchParams({state:k,type})
assert.equal((directory().match(/class="card"/g)||[]).length,rows.filter((r,i)=>r[0]===k&&matches(r,type)&&!info[i]?.closed).length)
}
}
const cardCount=()=>(directory().match(/class="card"/g)||[]).length
const inStates=(...k)=>ids.filter(i=>k.includes(rows[i][0]))
params=new URLSearchParams('state=OR&state=WA')
assert.equal(cardCount(),inStates('OR','WA').length)
assert(directory().includes('Nursing schools in Oregon and Washington'))
assert.equal((directory().match(/name="state" value="\\w+" checked/g)||[]).length,2)
params=new URLSearchParams('state=OR&state=WA&type=LVN')
assert.equal(cardCount(),inStates('OR','WA').filter(i=>rows[i][3]==='LVN').length)
params=new URLSearchParams('state=&type=')
assert.equal(cardCount(),ids.length)
limit=60
params=new URLSearchParams('state=CA&state=OR')
assert(directory().includes('Show more in California'))
assert(cards(inStates('OR').slice(0,30)).split('<h3>').slice(1).every(c=>directory().includes(c.split('</h3>')[0])))
limit=Infinity
for(let i of [4,6,51])assert(comparison().includes(prerequisites(i)))
for(let i of ids){assert.equal(rows[i].length,9);new URL(rows[i][8]);assert(types[rows[i][3]])}
for(const file of fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))){
const contents=fs.readFileSync('dist/'+file,'utf8')
for(let [,href] of contents.matchAll(/href="(\\/[^"]*)"/g)){
let p=href.split('?')[0]
assert(p=='/'||fs.existsSync('dist'+p+'.html')||fs.existsSync('dist'+p),p)
}}
console.log('Passed data, filters, comparison and link checks')`)
eval(['data','listings','details','requirements','links','articles','codes','match','sac','california','ranking','app'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join(';\n')+`
assert.equal(codes.length,5234)
assert.equal(new Set(codes.map(x=>x[0])).size,51)
for(let [i,x] of Object.entries(info)){
 for(let k in x.rules){assert(metrics[k]);assert(Number.isFinite(x.rules[k]))}
 for(let k in x.courses){assert(subjects[k]);if(x.courses[k].grade)assert(grades.includes(x.courses[k].grade))}
 for(let u of [x.source,x.extra,x.third,x.datesURL].filter(Boolean))assert(new URL(u).protocol.startsWith('http'))
}
assert.equal(findFits({}).length,0)
assert(findFits({state:'CA',type:'BSN',teas:'95'}).some(r=>r.i===4))
const fitStates=state=>new Set(findFits({state,teas:'95',overall:'4'}).map(r=>rows[r.i][0]))
assert.deepEqual([...fitStates(['CA','OR'])].sort(),['CA','OR'])
assert.deepEqual([...fitStates(['OR'])],['OR'])
assert.deepEqual([...fitStates('OR')],['OR'])
assert(fitStates([]).size>2)
assert.equal(fitStates('').size,fitStates([]).size)
assert.equal(assess(4,{teas:'74'}).gap.length,1)
assert.equal(assess(4,{teas:'75'}).pass.length,1)
assert.equal(assess(10,{ap1:'C',ap1Date:'2018-01-01',target:'2027-01-01'}).gap.length,2)
assert.equal(assess(10,{ap1:'C+',ap1Date:'2025-01-01',target:'2027-01-01'}).pass.length,2)
assert.equal(assess(23,{overall:'3.5'}).points,1)
assert.equal(rubricPoints(52,{ap1:5,ap2:5,microbiology:5,teas:100,reading:90,bio:90,prereq:4,deduct:0,military:true}),27)
assert.equal(rubricPoints(52,{teas:85,reading:49,bio:80,prereq:4}),null)
assert.equal(rubricPoints(79,{reading:100,vocab:100,grammar:100,math:100}),120)
assert.equal(rubricPoints(79,{reading:69,vocab:100,grammar:100,math:100}),null)
assert.equal(rubricPoints(112,{teas:90,credential:4}),94)
assert.equal(rubricPoints(125,{credits:2,b0:1,b5:1}),5)
let p={ap:'2',life:'1',teas:100,optional:10};for(let c of sacCourses(p))p[c.k]='A'
assert.equal(sacCalc(p).points,84)
assert.equal(sacCalc(p).issues.length,0)
assert.equal(sacCalc({...p,teas:75}).tp,1)
assert.equal(sacCalc({...p,teas:98.2}).tp,30)
assert.equal(sacCalc({...p,a0:'B-'}).sci,3.75)
assert.equal(sacCalc({...p,a0lab:'B+'}).sci,3.9375)
assert.equal(sacCalc({...p,a0:'C',a0omit:true}).adjusted,4)
assert.equal(sacCalc({...p,a0omit:true,a1omit:true,c0omit:true}).issues.length,1)
assert.equal(sacCalc({...p,a0repeat:true,a1repeat:true}).issues.length,1)
assert.equal(sacCalc({...p,ap:'3',a2:'A',life:'3',c10:'A',c11:'A'}).points,84)
assert.equal(sacCalc({...p,c9:'',c8:'',c7:'',c6:''}).max,0)
console.log('Profile, evidence, science dates, grade weights, bonuses and five scoring worksheets passed')
`)
eval(['data','listings','details','requirements','links','articles','codes','match','sac','california','ranking','app'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join(';\n')+`
let caIds=ids.filter(i=>rows[i][0]==='CA')
assert.equal(caIds.length,422)
assert.equal(new Set(caIds.map(i=>info[i].ca)).size,422)
assert.equal(new Set(caIds.map(i=>rows[i].slice(1,4).join('|'))).size,422)
for(let i of caIds){
 assert(cards([i]).includes(escapeText(info[i].source)))
 assert(!/["<>]/.test(info[i].source))
}
for(let r of caRubrics){
 assert(caIds.some(i=>info[i].ca===r.key&&caLink(i)))
 new URL(r.url)
 let top=r.fields.map(([name,f])=>Array.isArray(f)?Math.max(...f.map(x=>x[0])):f)
 assert.equal(caScore(r,top).points,r.max,r.key)
 assert.equal(caScore(r,[]).missing,r.fields.length)
 if(r.fields.length)assert(caScore(r,[9999]).error)
 params=new URLSearchParams({program:r.key})
 const main={},form={querySelectorAll:()=>[]},output={}
 globalThis.document={querySelector:()=>main,getElementById:k=>k==='ca-form'?form:output}
 initCalifornia()
 assert(main.innerHTML.includes(r.url))
 assert(output.textContent)
 delete globalThis.document
}
assert.equal(caScore(caLookup.get('b51'),[,,,,,,]).points,0)
assert(caMerit('3.0','61.3','0').includes('meets chart'))
assert(caMerit('3.0','61.2','0').includes('below chart'))
assert(caMerit('3.0','90','5').includes('limit'))
assert(caMerit('3.05','90','2').includes('No exact row'))
assert.equal(caIds.filter(i=>calcLink(i)).length,28)
console.log('California sources, unique profiles, worksheet pages, maxima, invalid entries and merit thresholds passed')
`)
eval(['data','listings','details','requirements','links','articles','codes','match','sac','california','ranking','app'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join(';\n')+`
for(let i of Object.keys(rows).map(Number))if(info[i]?.closed){
 assert(!ids.includes(i))
 assert(official(i).includes(info[i].closed))
}
for(let i of ids.filter(i=>info[i]?.listing)){
 assert(['school','board'].includes(info[i].listing))
 assert(info[i].limited)
 assert(rows[i][7].includes('Confirm requirements'))
}
assert(Object.keys(rows).filter(i=>i<firstListing).every((k,j)=>+k===j))
assert.equal(new Set(ids.filter(i=>info[i]?.basic).map(i=>rows[i].slice(0,4).join('|'))).size,ids.filter(i=>info[i]?.basic).length)
for(let j in listings){
 const i=firstListing+ +j,parts=listings[j].split('|')
 assert([5,6].includes(parts.length),listings[j])
 assert(states[rows[i][0]]&&rows[i][1]&&rows[i][2]&&types[rows[i][3]],listings[j])
 assert(!/["<>\\\\]/.test(listings[j]),listings[j])
 assert(new URL(info[i].source).protocol.startsWith('http'))
}
for(let s in boardLists)for(let u of boardLists[s].filter(Boolean)){new URL(u);assert(boardNote(s).includes(u))}
for(let k in boardStatus){
 const i=ids.find(i=>[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')===k)
 assert(official(i).includes(boardStatus[k]+' state approval'),k)
}
for(let k in listingDetails){
 const d=listingDetails[k],found=listings.findIndex(l=>l.split('|').slice(0,4).join('|')===k)
 assert(found>=0,k)
 const i=firstListing+found
 assert(rows[i].every(Boolean)&&!info[i].basic&&!info[i].listing,k)
 assert(!/[<>"]/.test([d.gpa,d.exam,d.prereq,d.note,d.deadline,d.ranking].join(' ')),k)
 assert(d.source.startsWith('https://'),k)
}
for(let k in examFormulas){
 const i=ids.find(i=>formulaFor(i)===examFormulas[k])
 assert(i!==undefined&&fieldValue(i,1).includes('gpatool')&&!fieldValue(i,0).includes('gpatool'),k)
}
const hancock=examFormulas['CA|Bridge|Allan Hancock College|Santa Maria']
for(let gpa in meritTable)meritTable[gpa].forEach((score,n)=>{if(score!=null)assert.equal(Number(examNeeded(hancock,gpa,n)),score,gpa+' '+n)})
assert.equal(examAnswer(hancock,'3.0',0),'You need 61.3% or higher on the exam.')
assert(examAnswer(hancock,'3',5).includes('cannot apply'))
assert(examAnswer(hancock,'1.9',0).includes('starts at'))
assert(examAnswer(hancock,'34',0).includes('Enter a GPA'))
for(let k in requirementLists){
 const lists=requirementLists[k],found=ids.filter(i=>requirementsFor(i)===lists&&[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')===k)
 assert.equal(found.length,1,k)
 assert(lists.classes?.length&&lists.classNote,k)
 const names=requirementSections.flat()
 for(let part in lists){assert(names.includes(part),k+' '+part);for(let text of [].concat(lists[part]))assert(text&&!/[<>"]/.test(text),k+' '+text)}
 for(let text of [...lists.classes,...lists.also||[]])assert(!/\\b[A-Z&]{2,} [A-Z]?\\d+[A-Z]* [A-Z][a-z]/.test(text),k+' needs a dash: '+text)
 assert(prerequisites(found[0]).includes(lists.classes[0]),k)
}
const page={showModal(){}}
globalThis.document={querySelector:()=>page}
for(let i of [hancock&&ids.find(i=>formulaFor(i)),ids.find(i=>info[i]?.basic),ids.find(i=>rubricFor(i))]){
 detail(i)
 for(let title of [...fields,...ruleLabels,'Personal comparison'])assert(page.innerHTML.includes('<summary>'+title+'</summary>'),label(i)+' '+title)
 assert(!/<details[^>]* open/.test(page.innerHTML),label(i)+' starts closed')
}
delete globalThis.document
for(let i of ids){
 const names=sourceNames(i),k=label(i)
 assert.equal(new Set(names).size,names.length,k+' has two links with one name: '+names)
 assert(names.every(Boolean)&&!sourceLinks(i).includes('Supporting source'),k)
 assert(!info[i]?.closed||applyBox(i)==='',k)
}
for(let k in applications){
 const a=applications[k],i=ids.find(i=>[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')===k)
 assert(i!==undefined&&applyBox(i).includes(a.name),k)
 for(let url of [a.url,...(a.links||[]).map(l=>l[1])])assert(url.startsWith('https://'),k)
}
const rn=ids.find(i=>admissionToolFor(i)?.groups),lvn=ids.find(i=>admissionToolFor(i)?.seats)
assert.equal(ids.filter(admissionToolFor).length,Object.keys(admissionTools).length)
assert(admissionResult(rn,['3.0','61.3','0','1']).includes('You qualify')&&admissionResult(rn,['3.0','61.3','0','1']).includes('lottery'))
assert(admissionResult(rn,['3.0','61.2','0','0']).includes('qualify yet'))
assert(admissionResult(rn,['3.0','90','5','0']).includes('cannot apply'))
assert(admissionResult(rn,['3','','0','0'])===rankStart&&admissionResult(rn,['3','101','0','0']).includes('0 to 100'))
assert(admissionResult(lvn,['']).includes('the lottery')&&admissionResult(lvn,['35']).includes('next class')&&admissionResult(lvn,['36']).includes('about 2 classes')&&admissionResult(lvn,['0']).includes('whole number'))
for(let i of ids){
 const box=rankTool(i)
 assert.equal(box.includes('ranktool'),hasRankTool(i))
 if(rubricFor(i))assert.equal((box.match(/<label>/g)||[]).length,rubricFor(i).fields.length,label(i))
}
assert(admissionTools['CA|Bridge|Allan Hancock College|Santa Maria'].how.includes(hancock.pass))
for(let k in pastScores)assert(caLookup.has(k)&&pastScores[k].at(-1)[0]===0,k)
assert(scoreChance('b133',71).startsWith('Good')&&scoreChance('b133',67).startsWith('Fair')&&scoreChance('b133',66).startsWith('Low'))
const pickedAt=(school,type)=>howPicked(ids.find(i=>rows[i][1]===school&&rows[i][3]===type&&rows[i][0]==='CA'))
assert(pickedAt('Butte Community College','ADN').includes('<b>Lottery'))
assert(pickedAt('Merced College','ADN').includes('Merit and lottery'))
assert(pickedAt('Citrus College','ADN').includes('<b>Merit.'))
assert(pickedAt('Los Angeles Trade-Tech College','ADN').includes('In order'))
assert(pickedAt('Los Medanos College','ADN').includes('<b>Merit.'))
const yearly={yearly:[[[6,1],[7,31]]]},winter={yearly:[[[11,1],[1,15]]]},once={dates:[['2027-02-01','2027-02-15']]}
assert.equal(windowStatus(yearly,new Date(2026,11,26)),'Closed right now. Opens June 1, 2027 and closes July 31, 2027.')
assert.equal(windowStatus(yearly,new Date(2027,6,31)),'Open now. Closes July 31, 2027.')
assert.equal(windowStatus(yearly,new Date(2027,2,1)),'Closed right now. Opens June 1, 2027 and closes July 31, 2027.')
assert.equal(windowStatus(winter,new Date(2026,11,26)),'Open now. Closes January 15, 2027.')
assert.equal(windowStatus(winter,new Date(2027,0,3)),'Open now. Closes January 15, 2027.')
assert.equal(windowStatus(once,new Date(2027,1,15)),'Open now. Closes February 15, 2027.')
assert(windowStatus(once,new Date(2027,1,16)).startsWith('The last dates we have ended February 15, 2027'))
assert.equal(windowStatus({}),'')
console.log('National listings complete and unique')
console.log('Closed programs hidden and basic listings labeled')
`)
