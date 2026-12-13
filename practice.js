// A saved set stores stable question IDs, not the text or answer key.
function setId(course, review, id) {
 return (review?'review':'quiz')+'/'+course+'/'+id
}
function orderedReview(unit) {
 const size=unit.lessons.length
 return shuffled(unit.lessons.flatMap((item,i)=>
  shuffled(item.qs).slice(0,Math.floor(10/size)+(i<10%size?1:0))))
}
function start(id, fresh=false) {
 const review=page==='review', unit=c.units[id], key=setId(c.id,review,id)
 const items=review?unit.lessons.flatMap(x=>x.qs):l.qs
 const byKey=new Map(items.map(q=>[q.key,q]))
 let run=state.sets[key]
 if(!run||fresh) {
  const order=(review?orderedReview(unit):items).map(q=>q.key)
  run=state.sets[key]={order,records:{},options:{},fresh}
  for(const k of order){
   const q=byKey.get(k)
   if(q.choices.length)run.options[k]=shuffled(q.choices.map((_,i)=>i))
  }
 }
 // Credit earlier versions and unit-review successes in the first chapter pass.
 if(!review&&!run.fresh){
  for(const k of run.order){
   if(state.right[k]&&!run.records[k])run.records[k]={status:'correct'}
  }
 }
 quiz={run,key,review,id,title:review?unit.title:l.title,questions:run.order.map(k=>byKey.get(k))}
 showQuestion()
}
function number(value){
 const nums=value.trim().replaceAll('−','-').split('/').map(x=>x.trim()?Number(x):NaN)
 return nums.length===1?nums[0]:nums.length===2?nums[0]/nums[1]:NaN
}
function solveText(q) {
 return `<div class="solution"><b>Answer</b> ${rich(q.choices[q.answer]??q.answer)}<p>${rich(q.why)}</p></div>`
}
function historyRow(q,i) {
 const record=quiz.run.records[q.key],correct=record?.status==='correct'
 const caption=correct?'Correct':record?.status==='given'?'Gave up':'Saved for later'
 return `<details class="result"><summary>Question ${i+1}<span class="${correct?'success':''}">${caption}</span>${icon('chevron-down',16)}</summary><p>${rich(q.prompt)}</p>
 ${record?.value!=null?`<p>Your answer · ${q.choices.length?rich(q.choices[record.value]):number(record.value)}</p>`:''}
 ${correct||record?.status==='given'?solveText(q):''}</details>`
}
function questionForm(q,record){
 const attempts=record?.tries||0
 const field=q.choices.length?quiz.run.options[q.key].map(i=>`<label><input type="radio" required name="answer" value="${i}"><span>${rich(q.choices[i])}</span></label>`).join(''):
  `<input type="text" name="answer" aria-label="Your answer" placeholder="Your answer" required autocomplete="off" maxlength="60"><div class="meta">Enter a number or fraction. For decimals, round to 4 places.</div>`
 const message=attempts?`<div class="hint">That answer didn’t work. Try again or save this question for later.</div>`:''
 return `<h3>${c.lessons[q.id].title}</h3><form>
 <div class="prompt">${q.challenge?'<small>CHALLENGE</small>':q.application?'<small>APPLICATION</small>':''}${rich(q.prompt)}</div>
 ${field}<div id="feedback" role="status">${message}</div>
 <div class="controls"><button class="btn" type="submit">${attempts?'Try again':'Check answer'}${icon('arrow-right',17)}</button>
 ${attempts?button('defer','Save for later','secondary'):''}
 ${button('giveup','Give up','text')}</div></form>`
}
function showQuestion(previous) {
 const {run,questions,title,review,id,key}=quiz
 const {records}=run
 const index=questions.findIndex(q=>!records[q.key]?.status)
 const q=questions[index],count=questions.length
 const score=questions.filter(x=>records[x.key]?.status==='correct').length
 quiz.current=q
 // Restoring a completed set shows its results until a new pass is requested.
 if(q)state.active[c.id]=key
 else if(state.active[c.id]===key)delete state.active[c.id]
 save()
 const head=`<div class="heading">${back(review?'practice/'+c.id:'lesson/'+c.id+'/'+id,review?'Practice':'Chapter notes')}<span class="meta">${score} correct · Saved</span></div>`
 let body
 if(!q){
  const next=c.lessons[review?c.units[id].lessons.at(-1).id+1:id+1]
  body=`<div class="empty">${icon(score===count?'trophy':'list-checks',40)}<h1>${score} / ${count} correct</h1><p>${title}</p>
  ${score<count?button('retry','Retry remaining questions','btn'):next?link('lesson/'+c.id+'/'+next.id,'Next chapter '+icon('arrow-right'),'btn'):link('learn/'+c.id,'Course outline','btn')}
  ${button('again','Practice again','secondary')}</div>${questions.map(historyRow).join('')}`
 }else{
  const notice=previous?`<details class="result success"><summary>${icon('circle-check')} Correct · View solution ${icon('chevron-down',16)}</summary><p>${rich(previous.prompt)}</p>${solveText(previous)}</details>`:''
  body=`${notice}<small>${review?'UNIT REVIEW':'PRACTICE'} &nbsp; / &nbsp; ${index+1} OF ${count}</small>
  <progress value="${count-questions.filter(x=>!records[x.key]?.status).length}" max="${count}"></progress>
  ${questionForm(q,records[q.key])}`
 }
 $('main').innerHTML=`<section class="narrow">${head}<div class="card paper">${body}</div></section>`
 const value=q&&records[q.key]?.value
 if(value!=null)$('form').elements.answer.value=value
 window.scrollTo(0,0)
}
function giveUp() {
 const q=quiz.current
 if(!q)return
 const {records}=quiz.run
 records[q.key]={...records[q.key],status:'given'}
 quiz.current=null
 save()
 $('form').innerHTML=`<div class="prompt">${rich(q.prompt)}</div><div class="example"><small>WORKED SOLUTION</small>${solveText(q)}</div>${button('next','Continue '+icon('arrow-right'),'btn')}`
 $('[data-do=next]').focus()
}
function retryRemaining(){
 const {records}=quiz.run
 for(const [key,r] of Object.entries(records)){
  if(r.status!=='correct')delete records[key]
 }
 showQuestion()
}
document.addEventListener('submit',e=>{
 e.preventDefault()
 const q=quiz.current
 if(!q)return
 const form=e.target,v=new FormData(form).get('answer')
 if(!q.choices.length&&!Number.isFinite(number(v))){
  $('#feedback').textContent='Use a number like -2.5 or a fraction like 1/3.'
  return
 }
 const ok=q.choices.length?v===q.answer:Math.abs(number(v)-number(q.answer))<=0.00005001
 const records=quiz.run.records
 records[q.key]={value:v,tries:(records[q.key]?.tries||0)+1,status:ok?'correct':null}
 if(ok){
  state.right[q.key]=true
  if(quiz.review){
   const chapter=state.sets[setId(c.id,false,q.id)]
   if(chapter&&!chapter.fresh&&chapter.records[q.key]?.status!=='correct'){
    chapter.records[q.key]={...records[q.key]}
   }
  }
  showQuestion(q)
 }else{
  showQuestion()
  const input=$('form input:checked')||$('form input')
  input.focus()
  if(input.type==='text')input.select()
 }
})
