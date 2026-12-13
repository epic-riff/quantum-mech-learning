const $=s=>document.querySelector(s)
const icon=(id,size=19)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`
const link=(to,body,cl='')=>`<a class="${cl}" href="#${to}">${body}</a>`
const button=(action,body,cl='',label='')=>`<button type="button" data-do="${action}" class="${cl}" ${label?`aria-label="${label}" title="${label}"`:''}>${body}</button>`
const tex=(s,displayMode=false)=>katex.renderToString(s,{displayMode})
const rich=s=>s.split('$').map((x,i)=>i%2?tex(x):x.replaceAll('&','&amp;').replaceAll('<','&lt;')).join('')
// Field separators outside inline TeX (which can contain kets and absolute values).
const delimiter=/\|(?=(?:[^$]*\$[^$]*\$)*[^$]*$)/
function parse(text){
 const courses=[]
 let course,unit
 for(const block of text.trim().split(/\n\s*\n/)){
  const lines=block.split('\n')
  if(lines[0].startsWith('@')){
   const [title,code,term,url,author,summary]=lines.shift().slice(1).split(delimiter)
   course={title,code,term,url:'https://ocw.mit.edu/courses/'+url+'/',author,summary,id:courses.length,units:[],lessons:[]}
   courses.push(course)
  }
  if(lines[0].startsWith('#')){
   unit={title:lines.shift().slice(1),id:course.units.length,lessons:[]}
   course.units.push(unit)
  }
  const [head,a,eq,b,ex,...rows]=lines
  const [title,ref]=head.split(delimiter),[example,worked]=ex.split(delimiter)
  const id=course.lessons.length,key=course.id+'-'+id
  const walk=workbook.get(key)
  const qs=[...rows,walk.exercise].map((row,i)=>{
   const [body,answer,why]=row.split(delimiter),[prompt,...choices]=body.split('~')
   return {challenge:i===5,application:i===6,prompt,choices,answer,why,key:key+'-'+i,id}
  })
  const lesson={walk,title,ref,id,key,a,eq,b,example,worked,qs,unit:unit.id,course:course.id}
  unit.lessons.push(lesson)
  course.lessons.push(lesson)
 }
 return courses
}
const state=JSON.parse(localStorage.eigen1||'null')||{cid:0,marks:{},read:{},right:{},last:{}}
state.sets??={}
state.active??={}
function save(){localStorage.eigen1=JSON.stringify(state)}
const dark=matchMedia('(prefers-color-scheme: dark)')
function theme(){document.documentElement.dataset.theme=state.theme||(dark.matches?'dark':'light')}
theme()
dark.onchange=()=>{theme();header()}
let courses=[],c,page,l,quiz,installer
const nav=[['learn','book-open','Learn'],['practice','pencil-line','Practice'],['saved','bookmark','Bookmarks']]
const done=item=>state.read[item.key]&&correct(item)===item.qs.length
const correct=item=>item.qs.filter(q=>state.right[q.key]).length
const isDark=()=>document.documentElement.dataset.theme==='dark'
function header(){
 const active=['lesson','guide'].includes(page)?'learn':page==='quiz'||page==='review'?'practice':page
 $('header').innerHTML=`<div class="shell bar">
 ${link('learn/'+state.cid,`<svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor"><path d="M1 24l17 9 17-9-4-2-13 7-13-7Z" opacity=".55"/><path d="M1 17.5l17 9 17-9-4-2-13 7-13-7Z" opacity=".8"/><path d="M1 11 18 2l17 9-17 9Z"/></svg>Eigen`,'brand')}
 <nav>${nav.map(([id,ic,t])=>link(id+'/'+state.cid,icon(ic)+t,active===id?'on':'')).join('')}</nav>
 <div class="actions">${button('theme',icon(isDark()?'sun':'moon',21),'round','Switch to '+(isDark()?'light':'dark')+' mode')}
 ${button('install',icon('download',17)+'<span>Install app</span>','install','Install app')}</div></div>`
}
const source=course=>`<a href="${course.url}" target="_blank" rel="noopener">MIT OpenCourseWare ${course.code} ${icon('arrow-up-right',14)}</a>`
function tabs(){
 return `<div class="courses">${courses.map((v,i)=>link(page+'/'+i,`<span class="tile">${icon(['grid-2x2','waves','atom','orbit'][i],24)}</span><span>${v.title}<small>MIT ${v.code}</small></span>`,c===v?'selected':'')).join('')}</div>`
}
const total=items=>items.reduce((s,item)=>s+item.qs.length,0)
function progress(){
 const n=c.lessons.length,d=c.lessons.filter(done).length,p=Math.round(100*d/n)
 return `<aside class="card"><h3>Your progress</h3>
 <div class="meter"><div class="ring" style="--pct:${p}%"><b>${p}%</b></div><div><strong>${d} of ${n}</strong><small>Chapters complete</small></div></div>
 <div class="stat">${icon('book-open')} Notes read <b>${c.lessons.filter(x=>state.read[x.key]).length} / ${n}</b></div>
 <div class="stat">${icon('target')} Questions solved <b>${c.lessons.reduce((s,x)=>s+correct(x),0)} / ${total(c.lessons)}</b></div>
 ${button('progress','How progress works','text')}</aside>`
}
function row(item,mode){
 const v=courses[item.course],n=correct(item),practice=mode==='practice'
 return link((practice?'quiz':'lesson')+'/'+v.id+'/'+item.id,`<span class="status ${done(item)?'done':state.read[item.key]||n?'partial':''}">${done(item)?icon('check',13):''}</span>
 <span class="rowTitle">${item.title}${mode==='saved'?`<small>${v.title} · ${item.ref}</small>`:''}</span>
 <span class="meta">${practice||n?icon('target',16)+' '+n+'/'+item.qs.length:icon('book-open',15)+' Notes'} </span>${icon('chevron-right',17)}`,'row')
}
function home(){
 const practice=page==='practice', n=total(c.lessons)
 const active=state.active[c.id]
 const last=c.lessons[state.last[c.id]], next=(last&&!done(last)?last:c.lessons.find(x=>!done(x)))||c.lessons[0]
 const started=!!last||c.lessons.some(x=>correct(x))
 const to=(practice&&active)||(practice||state.read[next.key]&&!done(next)?'quiz':'lesson')+'/'+c.id+'/'+next.id
 return tabs()+`<section class="hero">
 ${surface(c.id)}
 <div class="intro"><div class="eyebrow"><span>MIT ${c.code}</span> <i></i> ${c.term}</div>
 <h1>${practice?'Practice':c.title}</h1><p>${practice?c.title+' · '+n+' questions with worked solutions.':c.summary}</p>
 ${link(to,(practice?(active?'Resume practice':'Start practice'):c.lessons.every(done)?'Review course':started?'Continue learning':'Start learning')+icon('arrow-right'),'btn light')}</div></section>
 <div class="layout">
 <section><div class="heading"><h2>${practice?'Practice sets':'Course outline'}</h2>${button('expand',icon('chevrons-up-down',16)+' Expand all','text')}</div>
 ${c.units.map((u,i)=>`<details class="card" ${i===next.unit?'open':''}><summary>
 <div class="unit"><small>UNIT ${i+1}</small><h3>${u.title}</h3><div class="meta">${u.lessons.length} chapters <i></i> ${total(u.lessons)} questions</div></div>
 ${icon('chevron-down',21)}</summary>
 ${practice?'':link('guide/'+c.id+'/'+i,icon('book-text',18)+' Unit notes <span class="meta">Overview</span>'+icon('chevron-right',17),'row review')}
 ${u.lessons.map(x=>row(x,page)).join('')}
 ${link('review/'+c.id+'/'+i,icon('list-checks')+' Unit review <span class="meta">10 questions</span>'+icon('chevron-right',17),'row review')}</details>`).join('')}
 </section><div>${progress()}<section class="card credit"><h3>Course material</h3>${source(c)}<p>${c.author} · ${c.term}</p></section></div></div>`
}
function saved(){
 const items=courses.flatMap(v=>v.lessons).filter(x=>state.marks[x.key])
 return `<section class="narrow"><h2>Bookmarks</h2><div class="card">${items.length?items.map(x=>row(x,'saved')).join(''):`<div class="empty">${icon('bookmark',34)}<h3>No bookmarks yet</h3><p>Use the bookmark in a chapter to save it here.</p>${link('learn/'+c.id,'Explore courses','btn')}</div>`}</div></section>`
}
function mark(){
 const marked=state.marks[l.key]
 return button('mark',icon('bookmark',22),'round '+(marked?'marked':''),marked?'Remove bookmark':'Bookmark chapter')
}
const back=(to,title)=>link(to,icon('arrow-left',17)+title,'text')
const formula=eq=>`<div class="formula">${eq.split(/,\\q+uad /).map(x=>tex(x,true)).join('')}</div>`
function guide(id){
 const unit=c.units[id]
 const [title,a,first,b,second,end]=guides[c.id][id]
 return `<article class="narrow"><div class="heading">${back('learn/'+c.id,c.title)}</div>
 <div class="card paper"><small>UNIT ${id+1} · OVERVIEW</small>
 <h1>${title}</h1><p>${rich(a)}</p>${formula(first)}<p>${rich(b)}</p>${formula(second)}
 <p>${rich(end)}</p>
 <div class="bottom">${link('lesson/'+c.id+'/'+unit.lessons[0].id,'First chapter','secondary')}
 ${link('review/'+c.id+'/'+id,'Unit review '+icon('arrow-right'),'btn')}</div></div>
 <div class="card">${unit.lessons.map(x=>row(x,'learn')).join('')}</div></article>`
}
function walkthrough(w){
 return `<section class="walk"><small>STEP BY STEP</small><h2>${w.title}</h2>
 <p>${rich(w.intro)}</p>${formula(w.first)}
 <p>${rich(w.reason)}</p>${formula(w.second)}
 <p>${rich(w.check)}</p>
 <div class="ref">Further reading · ${w.reference}</div></section>`
}
function lesson(){
 state.last[c.id]=l.id;save()
 return `<article class="narrow">
 <div class="heading">${back('learn/'+c.id,c.title)}${mark()}</div>
 <div class="card paper"><small>UNIT ${l.unit+1} &nbsp; / &nbsp; CHAPTER ${c.units[l.unit].lessons.indexOf(l)+1}</small>
 <h1>${l.title}</h1>
 <p>${rich(l.a)}</p>${formula(l.eq)}
 <p>${rich(l.b)}</p>
 <section class="example"><small>WORKED EXAMPLE</small><h3>${l.example}</h3><p>${rich(l.worked)}</p></section>
 ${walkthrough(l.walk)}
 <div class="ref">${source(c)} · ${l.ref}</div>
 <div class="bottom">${button('read',state.read[l.key]?icon('check')+' Notes read':'Mark as read','secondary')}
 ${button('start','Practice · '+l.qs.length+' questions '+icon('arrow-right'),'btn')}</div></div></article>`
}
const shuffled=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function render(){
 const [view,cid,id]=location.hash.slice(1).split('/')
 c=courses[+cid]||courses[state.cid]||courses[0];state.cid=c.id;save()
 l=c.lessons[+id]
 page=['saved','practice','learn'].includes(view)||(['quiz','lesson'].includes(view)&&l)||(['review','guide'].includes(view)&&c.units[+id])?view:'learn'
 header()
 document.title='Eigen · '+(l?.title||c.title)
 if(page==='quiz'||page==='review')start(+id)
 else $('main').innerHTML=page==='guide'?guide(+id):page==='lesson'?lesson():page==='saved'?saved():home()
 $('footer').innerHTML=`<span>Adapted from ${source(c)} · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a></span>${button('about','Sources & credits','text')}`
 window.scrollTo(0,0)
}
function modal(title,body){
 $('dialog').innerHTML=`<div class="heading"><h2>${title}</h2>${button('close',icon('x'),'round','Close')}</div>${body}`
 $('dialog').showModal()
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e})
addEventListener('appinstalled',()=>{installer=null})
document.addEventListener('click',async e=>{
 const btn=e.target.closest('button[data-do]')
 if(!btn)return
 switch(btn.dataset.do){
 case 'close':$('dialog').close();break
 case 'theme':state.theme=isDark()?'light':'dark';save();theme();header();break
 case 'expand':{
 const all=[...document.querySelectorAll('details')],open=all.some(x=>!x.open)
 all.forEach(x=>x.open=open);break}
 case 'mark':state.marks[l.key]=!state.marks[l.key];save();btn.outerHTML=mark();break
 case 'read':state.read[l.key]=!state.read[l.key];save();btn.innerHTML=state.read[l.key]?icon('check')+' Notes read':'Mark as read';break
 case 'start':state.read[l.key]=true;save();location.hash='quiz/'+c.id+'/'+l.id;break
 case 'retry':retryRemaining();break
 case 'giveup':giveUp();break
 case 'defer':quiz.run.records[quiz.current.key].status='deferred';showQuestion();break
 case 'next':showQuestion();break
 case 'again':start(quiz.id,true);break
 case 'progress':modal('Your progress','<p>Mark the notes as read and solve all seven chapter questions to complete a chapter. Correct answers from unit reviews count too. Practice resumes at the first unfinished question. Giving up shows a worked solution without awarding credit. Retry remaining questions from the results page.</p><p>Bookmarks and progress stay in this browser on this device. Clearing site data erases them.</p>');break
 case 'install':
 if(installer){await installer.prompt();installer=null}
 else modal('Install Eigen',matchMedia('(display-mode: standalone)').matches||navigator.standalone?'<p>Eigen is running as an installed app.</p>':'<p><b>iPhone or iPad</b><br>Open in Safari, tap Share, then Add to Home Screen. Enable Open as Web App if shown and tap Add.</p><p><b>Android or desktop</b><br>Open the site in Chrome or Edge. Choose Install app or Add to Home screen from the browser menu.</p><p>Use the HTTPS site in a full browser. Let it load online once to download all lessons for offline use.</p>')
 break
 case 'about':modal('Sources & credits',`<p>Eigen is an independent study aid. The notes condense and reorganize lecture material. Worked examples and auto-graded problems adapt or extend the course exercises.</p>${courses.map(v=>`<p>${source(v)}<br>${v.author} · ${v.term}</p>`).join('')}<p><b>Textbook reading</b></p><p>Gilbert Strang, <i>Linear Algebra and Its Applications</i>, 4th edition.</p><p>Waldron, Cherney and Denton, <a href="https://math.libretexts.org/Bookshelves/Linear_Algebra/Map%3A_Linear_Algebra_(Waldron_Cherney_and_Denton)" target="_blank" rel="noopener">Linear Algebra on LibreTexts</a>.</p><p>David J. Griffiths, <i>Introduction to Quantum Mechanics</i>, 1st edition.</p><p>James Binney and David Skinner, <i>The Physics of Quantum Mechanics</i>.</p><p>Course adaptations licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>. MIT does not endorse this app.</p>`)
 }
})
document.addEventListener('toggle',e=>{
 if(e.target.tagName!=='DETAILS'||!$('[data-do=expand]'))return
 $('[data-do=expand]').innerHTML=$('details:not([open])')?icon('chevrons-up-down',16)+' Expand all':icon('chevrons-down-up',16)+' Collapse all'
},true)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
fetch('courses.txt').then(r=>r.text()).then(text=>{
 courses=parse(text);render()
 addEventListener('hashchange',render)
}).catch(err=>{console.error(err);$('main').textContent='Could not load the courses. Reconnect and reload this page.'})
