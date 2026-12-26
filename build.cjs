const fs=require('fs')
const files=['data','listings','details','requirements','links','articles','codes','match','sac','california','ranking','app'].map(x=>fs.readFileSync('dist/'+x+'.js','utf8')).join(';\n')
eval(files+';('+build.toString()+')()')
function build(){
let urls=[]
// Google Analytics. Search terms and other text after "?" are left out of what is sent.
const gaId='G-QTE7G2KX5Z'
const analytics=`<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}',{page_location:location.origin+location.pathname,page_referrer:document.referrer.split('?')[0]})</script>`
function page(url,title,desc,html,wide=false){
let name=url||'index'
urls.push('/'+url)
fs.mkdirSync('dist/blog',{recursive:true})
fs.writeFileSync('dist/'+name+'.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | I Need to Go to Nursing School</title><meta name="description" content="${escapeText(desc)}"><link rel="stylesheet" href="/style.css"><link rel="icon" href="/icon.svg">${analytics}</head><body>${header}<main class="${wide?'':'wrap page'}">${html}</main>${footer}<script src="/data.js"></script><script src="/listings.js"></script><script src="/details.js"></script><script src="/requirements.js"></script><script src="/links.js"></script><script src="/articles.js"></script><script src="/codes.js"></script><script src="/match.js"></script><script src="/sac.js"></script><script src="/california.js"></script><script src="/ranking.js"></script><script src="/app.js"></script></body></html>`)
}
fs.writeFileSync('dist/icon.svg',brand.match(/<svg.*?<\/svg>/)[0].replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" fill="none"'))
page('','Compare Nursing School Admission Requirements by State','Find nursing schools by state, city and pathway. Compare prerequisites, GPA and entrance exams for LVN, LPN, ADN, BSN and bridge programs.',home(),true)
page('california-points','California nursing points calculators','Calculate admissions points for California nursing programs using school scoring guides.',caPage())
page('points','Nursing admissions point calculators','Calculate estimated points from published program rubrics.','<h1>Estimate my points</h1>')
page('match','Nursing school match by GPA and TEAS','Find programs that match your transcript and compare reported admission averages.',matchForm())
page('sacramento-state','Sacramento State nursing points and GPA calculator','Estimate adjusted GPA, science GPA, TEAS points and bonuses for Sacramento State’s traditional BSN.',sacPage())
page('deadlines','Nursing school application deadlines and scoring','Check application windows, outstanding course rules and selection rubrics.',datesPage())
page('schools','Find nursing schools',coverage,search())
page('states','Nursing schools by state',coverage,'<h1>Browse by state</h1><p>'+coverage+'</p><a class="link" href="/compare">Compare two states</a>'+allStates())
page('compare','Compare nursing schools and states',coverage,'<h1>Compare programs</h1>')
page('saved','Saved nursing schools','Revisit your saved nursing programs.','<h1>Saved schools</h1>')
fs.mkdirSync('dist/states',{recursive:true})
for(const [k,v] of Object.entries(states)){
const list=ids.filter(i=>rows[i][0]==k)
page(stateLink(k).slice(1),v+' Nursing Schools and Admission Requirements','Compare nursing school entrance exams, prerequisites and GPA requirements in '+v+'. Explore '+list.slice(0,4).map(i=>rows[i][1]).join(', ')+'.','<h1>'+v+' nursing schools</h1>'+search('',[k])+list.map(i=>'<section class="box"><h2>'+label(i)+'</h2><p>'+rows[i][2]+'</p><dl>'+fields.map((f,j)=>'<dt>'+f+'</dt><dd>'+fieldValue(i,j)+'</dd>').join('')+'</dl>'+official(i)+calcLink(i)+'</section>').join(''))
}
page('about','About us','A nursing student’s project to make admissions requirements easier to compare.',`<article class="reading"><span class="tag">About us</span><h1>Why I started this directory</h1><p>I’m a nursing student, and I wanted a simple answer to a question I kept asking myself. Which schools can I apply to with the classes I’ve already taken?</p><p>One school wanted a science GPA. Another counted a different set of classes. By the time I found the exam rules for the next school, I needed to go back and check the first one again.</p><p>I started I Need to Go to Nursing School so we could put those requirements next to each other. I hope it helps you figure out which class to take next, which exam to book and where to apply.</p><h2>How the directory works</h2><p>${coverage} Each profile links to school materials so you can check the intake year, full course list and application deadlines. A request to confirm a detail means we couldn’t establish a clear answer from the listed materials.</p><p>We’re independent of the schools listed here. Your saved schools and comparisons stay in this browser. We use Google Analytics to count visits and see which pages people use. Our matcher uses a subset of published requirements. Unknown rules are left out. The national NCLEX code index includes historical records and does not establish current approval or admissions status.</p><a href="/schools">Explore the directory</a></article>`)
page('blog','Nursing school admissions blog','Student guides to nursing school requirements, entrance exams and pathways.','<h1>The nursing school blog</h1><p>Practical answers for planning your next application.</p>'+posts())
articles.forEach(([slug,cat,title,lead,refs,...parts],i)=>page('blog/'+slug,title,lead,`<article class="reading"><a href="/blog">All articles</a> · ${cat}<h1>${title}</h1><p><b>${lead}</b></p>${parts.map(s=>{let [h,p]=s.split('|');return '<h2>'+h+'</h2><p>'+p+'</p>'}).join('')}<h2>Check the current requirements</h2><ul>${refs.map(i=>'<li><a href="'+rows[i][8]+'">'+label(i)+'</a></li>').join('')}${i==2?'<li><a href="https://help.atitesting.com/how-soon-can-i-retake-the-ati-teas-exam/">ATI retake policies</a></li>':''}</ul><p><a href="/compare">Compare schools</a> · <a href="/blog/${articles[(i+1)%10][0]}">${articles[(i+1)%10][2]}</a></p></article>`))
for(let n of urls.filter(u=>u!='/')){fs.mkdirSync('dist'+n,{recursive:true});fs.copyFileSync('dist'+n+'.html','dist'+n+'/index.html')}
fs.writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>https://ineedtogotonursingschool.com'+u+'</loc></url>').join('')+'</urlset>')
}
