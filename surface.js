// Orthographic projection of a sampled surface. Draw ribbons back to front.
function surface(course) {
 const exp=Math.exp, cos=Math.cos
 const height=(x,y)=>[
  126*exp(-4*((x+.18)**2+(y+.13)**2))-73*exp(-5*((x-.5)**2+(y-.27)**2))+52*exp(-6*((x-.88)**2+(y+.75)**2)),
  103*cos(6*x+2*y)*exp(-1.8*(x*x+y*y)),
  140*(x*x-y*y)*exp(-.5*(x*x+y*y)),
  126*cos(8*Math.hypot(x,y))*exp(-2*(x*x+y*y))
 ][course]
 const point=(x,y)=>[318+149*x-112*y,163+45*x+59*y-height(x,y)]
 const pt=(x,y)=>point(x,y).map(v=>v.toFixed(1)).join(',')
 let mesh='',dots=''
 for(let j=-24;j<24;j++){
  const y=j/24
  let a='',b='',edges=''
  for(let i=-28;i<=28;i++){
   const x=i/24, p=pt(x,y), q=pt(x,y+1/24)
   a+=' '+p;b=' '+q+b; edges+='M'+p+'L'+q
  }
  mesh+=`<path d="M${a}L${b}Z" fill="url(#sheet)"/><path d="M${a}${edges}" fill="none" stroke="url(#lines)" stroke-width=".82"/>`
 }
 for(let i=0;i<68;i++){
  const x=i*173%621,y=i*113%285
  dots+=`<circle cx="${x}" cy="${y}" r="${i%4===0?1.5:.8}" opacity=".55"/>`
 }
 for(const [x,y] of [[-.67,-.45],[.16,-.66],[.78,-.45],[-.5,.55],[.66,.79],[0,.25]]){
  const [a,b]=point(x,y)
  dots+=`<circle cx="${a}" cy="${b}" r="4" style="filter:drop-shadow(0 0 5px white)"/>`
 }
 return `<svg class="surface" viewBox="0 0 630 290" aria-hidden="true">
 <defs>
 <linearGradient id="sheet" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="290"><stop stop-color="#c3a0ff"/><stop offset=".45" stop-color="#8350ff"/><stop offset="1" stop-color="#3a15aa"/></linearGradient>
 <linearGradient id="lines" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="290"><stop stop-color="#fff"/><stop offset=".6" stop-color="#dcc6ff"/><stop offset="1" stop-color="#a991ff"/></linearGradient>
 </defs>
 <g fill="none" stroke="#d3beff" stroke-width="1" opacity=".69">
 <path d="M12 70L606 251m-12 -10 12 10-15 2M85 282L554 31l-15 1m15-1-9 12M306 290V12l-6 12m6-12 6 12"/>
 <path stroke-dasharray="4 6" d="M90 107L308 0M92 108V262M494 227V73M0 194L336 28M461 268L630 186"/>
 </g>
 <g opacity=".9">${mesh}</g><g fill="white">${dots}</g>
 <g font-family="Georgia,serif" font-style="italic" font-size="19" fill="#eee5ff"><text x="615" y="253">x</text><text x="561" y="30">y</text><text x="319" y="21">z</text></g></svg>`
}
