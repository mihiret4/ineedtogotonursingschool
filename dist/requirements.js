// Exact entry requirements, shown as lists. Keys are "state|type|school|city" as the profile shows them.
// eligibility: what you must have · classes: the school's own course names and numbers · classNote: grade and lab rules
// submit: what to send · after: what comes after acceptance
const requirementLists={}
;(()=>{
const need=(keys,lists)=>{for(const k of [].concat(keys))requirementLists[k]=lists}
// California
need('CA|Bridge|Allan Hancock College|Santa Maria',{
 eligibility:['U.S. high school diploma or GED','Current, valid and unencumbered California LVN license. Probationary licenses are not accepted.','A passing result under the merit-based admission formula, which uses your GPA, science repeats and exam score','No more than four repeats in total across anatomy, physiology and microbiology'],
 classNote:'C or better in each class, or an approved equivalent. Anatomy, physiology and microbiology must include labs. All must be finished before you apply.',
 classes:['ENGL C1000 Academic Reading and Writing (was English 101 Freshman Composition)','Any Math 100-level class. Statistics is highly recommended, and is the lowest math accepted if you plan to earn a bachelor’s.','PSYC C1000 Introduction to Psychology (was PSY 101 General Psychology)','BIOL 124 Anatomy','BIOL 125 Physiology','BIOL 128 Microbiology'],
 also:['COMM 101 or COMM 102','ANTH 101 or SOC 101'],
 alsoNote:'The state RN board requires these for a license. Finish them before the RN program starts. A bachelor’s degree does not replace them.',
 submit:['The 3-page application','Printout of your current LVN license showing the issue and expiration dates','Official transcripts from every other college, in unopened envelopes','Your Allan Hancock unofficial transcript showing the prerequisites','Official high school transcript, GED or CHSPE, if this is your first application','Mail or drop off everything as one packet. Incomplete applications are not accepted.'],
 after:['Background check. A felony conviction means automatic denial.','Drug screening','Physical exam, TB test, immunizations and flu vaccine','Healthcare provider CPR (BLS) card']})
need('CA|LVN|Allan Hancock College|Santa Maria',{
 eligibility:['High school diploma or equivalent','Current, valid California CNA certificate or psychiatric technician license. Expired or renewing certificates are not accepted.','Age 18 or older'],
 classNote:'C or better in each class. Anatomy and physiology must include labs. All must be finished before you apply.',
 classes:['ENGL C1000 Academic Reading and Writing (was English 101 Freshman Composition)','Any Math 100-level class. Statistics is highly recommended.','PSYC C1000 Introduction to Psychology (was PSY 101 General Psychology)','BIOL 124 Anatomy','BIOL 125 Physiology'],
 also:['NURS 310 Pharmacology, 3 units'],
 alsoNote:'You take this in the fall after you are accepted, before the program starts in January.',
 submit:['The 3-page application','Copy of your current CNA or psychiatric technician credential showing the expiration date','Official transcripts from every other college, in unopened envelopes','Your Allan Hancock unofficial transcript showing the prerequisites','Official high school transcript, GED or CHSPE, unless you hold an associate degree or higher'],
 after:['Background check. A felony conviction means automatic denial.','Drug screening','Physical exam, TB test, immunizations and flu vaccine','CPR (BLS) card from the American Heart Association or Red Cross']})
})()
const requirementSections=[['eligibility','What you need to apply'],['classes','Classes you need','classNote'],['also','Other classes','alsoNote'],['submit','What to send in'],['after','After you are accepted']]
const requirementsFor=i=>requirementLists[[rows[i][0],rows[i][3],rows[i][1],rows[i][2]].join('|')]
// The Prerequisites entry: the school's full lists where we have them, otherwise the short summary.
function prerequisites(i){
 const lists=requirementsFor(i)
 if(!lists)return rows[i][6]
 return requirementSections.filter(([k])=>lists[k]).map(([k,title,note])=>'<div class="req"><b>'+title+'</b>'+(lists[note]?'<p>'+lists[note]+'</p>':'')+'<ul>'+lists[k].map(x=>'<li>'+x+'</li>').join('')+'</ul></div>').join('')
}
const fieldValue=(i,j)=>j===2?prerequisites(i):rows[i][j+4]
