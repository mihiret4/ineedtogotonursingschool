// Exact entry requirements, shown as lists. Keys are "state|type|school|city" as the profile shows them.
// eligibility: what you must have · classes: the school's own course names and numbers · classNote: grade and lab rules
// Write a dash between a class number and its name, as in BIOL 124 – Anatomy
// submit: what to send · after: what comes after acceptance
const requirementLists={}
;(()=>{
const need=(keys,lists)=>{for(const k of [].concat(keys))requirementLists[k]=lists}
// California
need('CA|Bridge|Allan Hancock College|Santa Maria',{
 eligibility:['U.S. high school diploma or GED','Current, valid and unencumbered California LVN license. Probationary licenses are not accepted.','Merit exam score of 53.9% or above with a 4.0 GPA, 61.3% or above with a 3.0, or 68.7% or above with a 2.0, with no science repeats. Use the box in the GPA section for your exact number.','Each science repeat raises the score you need by about 3.5 points','No more than four repeats in total across anatomy, physiology and microbiology'],
 classNote:'C or better in each class, or an approved equivalent. Anatomy, physiology and microbiology must include labs. All must be finished before you apply.',
 classes:['ENGL C1000 – Academic Reading and Writing (was ENGL 101 – Freshman Composition)','Any 100-level math class. STAT C1000 – Introduction to Statistics (was MATH 123) is highly recommended, and statistics is the lowest math accepted if you plan to earn a bachelor’s.','PSYC C1000 – Introduction to Psychology (was PSY 101 – General Psychology)','BIOL 124 – Anatomy','BIOL 125 – Physiology','BIOL 128 – Microbiology'],
 also:['One communication class: COMM C1000 – Introduction to Public Speaking (was COMM 101), or COMM 102 – Small Group Communication','One social science class: SOCI C1000 – Introduction to Sociology (was SOC 101), or ANTH C1001 – Introduction to Biological Anthropology (was ANTH 101)'],
 alsoNote:'The state RN board requires these for a license. Finish them before the RN program starts. A bachelor’s degree does not replace them.',
 submit:['The 3-page application','Printout of your current LVN license showing the issue and expiration dates','Official transcripts from every other college, in unopened envelopes','Your Allan Hancock unofficial transcript showing the prerequisites','Official high school transcript, GED or CHSPE, if this is your first application','Mail or drop off everything as one packet. Incomplete applications are not accepted.'],
 after:['Background check with no pending cases or probation. Misdemeanors from the past 7 years are reviewed. A felony conviction means automatic denial.','Drug screening, with a negative result. You get one screen a year and two in total.','Physical exam','Yearly TB test and flu vaccine','DPT, MMR, hepatitis B series and varicella vaccines, or blood tests showing immunity','Healthcare provider CPR (BLS) card']})
need('CA|LVN|Allan Hancock College|Santa Maria',{
 eligibility:['High school diploma or equivalent','Current, valid California CNA certificate or psychiatric technician license. Expired or renewing certificates are not accepted.','Age 18 or older'],
 classNote:'C or better in each class. Anatomy and physiology must include labs. All must be finished before you apply.',
 classes:['ENGL C1000 – Academic Reading and Writing (was ENGL 101 – Freshman Composition)','Any 100-level math class. STAT C1000 – Introduction to Statistics (was MATH 123) is highly recommended.','PSYC C1000 – Introduction to Psychology (was PSY 101 – General Psychology)','BIOL 124 – Anatomy','BIOL 125 – Physiology'],
 also:['NURS 310 – Pharmacology, 3 units'],
 alsoNote:'You take this in the fall after you are accepted, before the program starts in January.',
 submit:['The 3-page application','Copy of your current CNA or psychiatric technician credential showing the expiration date','Official transcripts from every other college, in unopened envelopes','Your Allan Hancock unofficial transcript showing the prerequisites','Official high school transcript, GED or CHSPE, unless you hold an associate degree or higher'],
 after:['Background check with no pending cases or probation. Misdemeanors from the past 7 years are reviewed. A felony conviction means automatic denial.','Drug screening, with a negative result. You get one screen a year and two in total.','Physical exam','Yearly TB test and flu vaccine','DPT, MMR, hepatitis B series and varicella vaccines, or blood tests showing immunity','CPR (BLS) card from the American Heart Association or Red Cross']})
})()
const requirementSections=[['eligibility','What you need to apply'],['classes','Classes you need','classNote'],['also','Other classes','alsoNote'],['submit','What to send in'],['after','After you are accepted']]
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
 'CA|Bridge|Allan Hancock College|Santa Maria':{gpa:1.181,exam:.16,repeat:.568,pass:13.355,lowest:2,repeats:4,note:'Uses the college’s formula and its 2015 chart. Confirm the current passing score with the department.'}
}
const formulaFor=i=>examFormulas[[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')]
const examNeeded=(f,gpa,repeats)=>((f.pass-f.gpa*gpa+f.repeat*repeats)/f.exam).toFixed(1)
function gpaTool(i){
 const f=formulaFor(i)
 if(!f)return ''
 return '<div class="gpatool" oninput="showExamNeeded(this,'+i+')"><b>What exam score do I need?</b><div class="gparow"><label>Your GPA<input type="number" inputmode="decimal" min="'+f.lowest+'" max="4" step="0.01" placeholder="Type your GPA"></label><label>Science repeats<select>'+Array.from({length:f.repeats+1},(_,n)=>'<option value="'+n+'">'+n+'</option>').join('')+'<option value="'+(f.repeats+1)+'">'+(f.repeats+1)+' or more</option></select></label></div><p class="answer" role="status">Type your GPA to see the score.</p><small>Science repeats are the times you retook anatomy, physiology or microbiology. '+f.note+'</small></div>'
}
function examAnswer(f,typed,repeats){
 const gpa=Number(typed)
 if(typed==='')return 'Type your GPA to see the score.'
 if(!(gpa>=0&&gpa<=4))return 'Enter a GPA from '+f.lowest.toFixed(1)+' to 4.0.'
 if(repeats>f.repeats)return 'More than '+f.repeats+' science repeats means you cannot apply.'
 if(gpa<f.lowest)return 'The college’s chart starts at a '+f.lowest.toFixed(1)+' GPA. Ask the department about a lower one.'
 return 'You need '+examNeeded(f,gpa,repeats)+'% or higher on the exam.'
}
function showExamNeeded(box,i){box.querySelector('.answer').textContent=examAnswer(formulaFor(i),box.querySelector('input').value,Number(box.querySelector('select').value))}
const fieldValue=(i,j)=>j===2?prerequisites(i):rows[i][j+4]+(j===0?gpaTool(i):'')
