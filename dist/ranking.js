// The Ranking & points box in a profile. Two kinds:
// admissionTools: schools whose own rules decide who gets a seat, written out as a result for each kind of applicant.
// Every other school with a points worksheet (caRubrics) gets that worksheet in the box.
// Give a chance of acceptance only when the school publishes the numbers behind it. Otherwise say what is missing.
const admissionTools={
 'CA|Bridge|Allan Hancock College|Santa Maria':{
  picks:'<b>Merit, then lottery.</b> Your score decides if you qualify. A random draw decides your place in line.',
  groups:[
   ['Current Allan Hancock LVN student','You go first if you finish everything by June 30.'],
   ['LVN from another school, first time applying','You go into the lottery. At least 15 of the 50 seats are open to LVNs from other schools.'],
   ['LVN from another school, reapplying','You keep your waitlist number, and it drops each year you reapply.'],
   ['Military nursing training, with a DD-214','Two seats are held each year for military applicants.']
  ],
  chance:'The college does not publish how many people apply, so we can’t give a percentage.',
  how:'GPA × 1.181 + exam × 0.160 − repeats × 0.568. The college’s chart works out to 13.355 or above. Seat numbers come from the college’s 2025–26 program review.'
 },
 'CA|LVN|Allan Hancock College|Santa Maria':{
  picks:'<b>Lottery.</b> If you qualify, a random draw gives you a waitlist number. There is no points score.',
  seats:35,
  chance:'About 35 students start each year, and about 100 people are on the waitlist. The college does not publish how many new people apply, so we can’t give a percentage.',
  how:'We divide your waitlist number by about 35 seats a year. Numbers come from the college’s 2025–26 program review.'
 }
}
// Schools with a points worksheet that publish past scores or a passing total: [at least this many points, what it means], highest first
const pastScores={
 b68:[[85,'Good chance. Students picked by points for fall 2026 had 85 to 97.'],[70,'Possible, through the lottery. Students picked that way for fall 2026 had 70 to 85.'],[0,'Low chance. No one admitted for fall 2026 had fewer than 70 points.']],
 b133:[[71,'Good chance. Students offered a seat for fall 2024 averaged 71.'],[67,'Fair chance. The lowest score offered a seat for fall 2024 was 67, and the average was 71.'],[0,'Low chance. The lowest score offered a seat for fall 2024 was 67.']],
 b115:[[50.2,'Good chance. Transfer students admitted for 2026–27 averaged 50.2.'],[0,'Lower chance. Transfer students admitted for 2026–27 averaged 50.2.']],
 b77:[[75,'You qualify for the lottery. After that it is a random draw, so more points do not help.'],[0,'You don’t qualify yet. You need 75 points to enter the lottery.']],
 b63:[[75,'You qualify. Most seats go to the highest points, and 1 in 5 goes by lottery. The college does not say what past cutoffs were.'],[0,'You don’t qualify yet. You need at least 75 points.']]
}
const scoreChance=(key,points)=>pastScores[key]?.find(([least])=>points>=least)[1]||'We found no past cutoffs from this school, so we can’t say if this is a good or low chance.'
// One line on whether a school picks by lottery, merit, both, or in order. Read from its ranking text. Tie-breaker draws do not count.
function howPicked(i){
 const own=admissionToolFor(i)
 if(own)return own.picks
 const text=(info[i]?.ranking||'').replace(/no wait(list|ing list)/gi,'').split(/(?<=\.) /).filter(t=>!/\bties?\b|No points or lottery|No points system|does not publish a points/i.test(t)).join(' ')
 const lottery=/lottery|random/i.test(text),merit=/\bGPA|grade|points?\b|criteria|rubric|rank|scor|highest|merit|competitive|TEAS|HESI|review|interview|committee|considers?\b/i.test(text)
 if(lottery&&merit)return '<b>Merit and lottery.</b> Scores or points count, and a random draw fills some or all of the seats.'
 if(lottery)return '<b>Lottery.</b> If you qualify, it is a random draw.'
 if(/waitlist|waiting list|first come|in the order|application date|available space|open space|open seats|space opens|seats fill/i.test(text))return merit?'<b>Merit and open seats.</b> The school reviews you, and you wait for a seat.':'<b>In order.</b> If you qualify, you get a seat when one opens.'
 return merit?'<b>Merit.</b> The school picks the strongest applicants.':''
}
const admissionToolFor=i=>admissionTools[[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')]
const rubricFor=i=>{const r=caLookup.get(info[i]?.ca);return r?.fields.length?r:undefined}
const hasRankTool=i=>Boolean(admissionToolFor(i)||rubricFor(i))
function rankTool(i){
 const a=admissionToolFor(i),r=rubricFor(i)
 const picks=howPicked(i)?'<p>'+howPicked(i)+'</p>':''
 if(!a&&!r)return picks&&picks+info[i].ranking
 const box=(title,inputs,start,how)=>picks+'<div class="gpatool ranktool" oninput="showRank(this,'+i+')"><b>'+title+'</b><div class="gparow">'+inputs+'</div><div class="answer" role="status">'+start+'</div><p><b>How it was calculated</b><br>'+how+'</p></div>'
 if(r)return box('Estimate my points',rubricFields(r),rankStart,escapeText(r.note)+(info[i].ranking?' '+info[i].ranking:'')+' <a class="link" target="_blank" rel="noopener" href="'+r.url+'">Read the scoring rules</a>')
 if(a.seats)return box('Where would I be in line?','<label>Your waitlist number<input type="number" inputmode="numeric" min="1" step="1" placeholder="Leave blank if new"></label>',admissionResult(i,['']),a.how)
 const f=formulaFor(i)
 return box('Do I qualify?','<label>Your GPA<input type="number" inputmode="decimal" min="'+f.lowest+'" max="4" step="0.01" placeholder="Type your GPA"></label><label>Your exam score (%)<input type="number" inputmode="decimal" min="0" max="100" step="0.1" placeholder="Type your score"></label><label>Science repeats<select>'+repeatOptions(f)+'</select></label><label class="wide">Which one are you?<select>'+a.groups.map(([name],n)=>'<option value="'+n+'">'+name+'</option>').join('')+'</select></label>',rankStart,a.how)
}
const rankStart='<p>Fill in the box to see your result.</p>'
// values: what the visitor entered, in the order of the box
function admissionResult(i,values){
 const a=admissionToolFor(i),lines=(first,...rest)=>'<p>'+first+'</p>'+rest.filter(Boolean).map(t=>'<small>'+t+'</small>').join('')
 if(a.seats){
  if(values[0]==='')return lines('If you qualify, you go into the lottery.',a.chance)
  const n=Number(values[0])
  if(!Number.isInteger(n)||n<1)return lines('Enter your waitlist number as a whole number.')
  const classes=Math.ceil(n/a.seats)
  return lines(classes===1?'You could get a seat in the next class.':'You could get a seat in about '+classes+' classes from now.','This is our estimate. Reapply every year to keep your place.')
 }
 const f=formulaFor(i),[typedGpa,typedExam,typedRepeats,group]=values,gpa=Number(typedGpa),exam=Number(typedExam),repeats=Number(typedRepeats)
 if(typedGpa===''||typedExam==='')return rankStart
 if(!(gpa>=0&&gpa<=4))return lines('Enter a GPA from '+f.lowest.toFixed(1)+' to 4.0.')
 if(!(exam>=0&&exam<=100))return lines('Enter an exam score from 0 to 100.')
 if(repeats>f.repeats||gpa<f.lowest)return lines(examAnswer(f,typedGpa,repeats))
 const needed=Number(examNeeded(f,gpa,repeats)),compare='You need '+needed.toFixed(1)+'% or higher on the exam, and you have '+exam+'%.'
 if(exam<needed)return lines('You don’t qualify yet.',compare,'You get two tries.')
 return lines('You qualify on GPA and exam score.',compare,'<b>Your place in line:</b> '+a.groups[group][1],'<b>Your chance:</b> '+a.chance)
}
function rubricChance(r,values){
 const score=caScore(r,values)
 return score.error?'':'<small>'+(score.missing?'Fill in every line to see your chance.':scoreChance(r.key,score.points))+'</small>'
}
function showRank(box,i){
 const inputs=[...box.querySelectorAll('input,select')],values=inputs.map(x=>x.value),r=rubricFor(i),out=box.querySelector('.answer')
 if(inputs.some(x=>x.validity.badInput)){out.innerHTML='<p>Check your entries.</p>';return}
 out.innerHTML=!r?admissionResult(i,values):values.every(v=>v==='')?rankStart:'<p>'+escapeText(rubricResult(r,values))+'</p>'+rubricChance(r,values)
}
// Carry the GPA and repeats typed in the exam box down to this one
function copyToRank(from,i){
 const box=from.closest('dialog')?.querySelector('.ranktool'),a=admissionToolFor(i)
 if(!box||!a?.groups)return
 const [gpa]=box.querySelectorAll('input'),[repeats]=box.querySelectorAll('select')
 gpa.value=from.querySelector('input').value;repeats.value=from.querySelector('select').value
 showRank(box,i)
}
