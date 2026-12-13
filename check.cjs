const fs=require("node:fs"),assert=require("node:assert/strict"),vm=require("node:vm")
const read=f=>fs.readFileSync(f,'utf8')
const context={katex:require('./vendor/katex.min.js')}
const {parse,rich,tex,number,guides,files}=vm.runInNewContext([
 read('app.js').split('const state=')[0],
 read('practice.js').split("document.addEventListener('submit'")[0],
 read('workbook.js'),
 read('units.js'),read('sw.js').split('self.addEventListener')[0],
 ';({parse,rich,tex,number,guides,files})'
].join('\n'),context)
for(const f of files)assert(fs.existsSync(f),f)
for(const icon of JSON.parse(read('manifest.webmanifest')).icons)assert(files.includes(icon.src))
const data=parse(read('courses.txt'))
let count=0
for(const c of data){
 assert.equal(c.units.length,guides[c.id].length)
 for(const [title,a,f,b,g,end] of guides[c.id]){
  assert(title);[a,b,end].forEach(s=>rich(s));tex(f);tex(g)
 }
 for(const l of c.lessons){
  assert(l.title&&l.ref&&l.example)
  ;[l.a,l.b,l.worked].forEach(s=>rich(s))
  tex(l.eq)
  const w=l.walk
  assert(w.title&&w.reference&&w.check)
  for(const text of [w.intro,w.reason,w.check])rich(text)
  tex(w.first);tex(w.second)
  assert.equal(l.qs.length,7)
  for(const q of l.qs){
   assert(q.prompt&&q.answer&&q.why,q.key)
   ;[q.prompt,q.why,...q.choices].forEach(s=>rich(s))
   if(q.choices.length)assert(q.choices[q.answer])
   else assert(Number.isFinite(number(q.answer)))
   count++
  }
 }
}
assert.equal(count,266)
console.log(count,'questions checked. Course math and offline file list passed.')
