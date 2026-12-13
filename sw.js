const version='eigen-v2'
const files=[
  "./",
  "icon180.png",
  "icon512.png",
  "index.html",
  "icons.js",
  "courses.txt",
  "surface.js",
  "app.js",
  "practice.js",
  "workbook.js",
  "units.js",
  "icon192.png",
  "sw.js",
  "style.css",
  "manifest.webmanifest",
  "vendor/inter-license.txt",
  "vendor/katex.min.js",
  "vendor/LICENSE",
  "vendor/inter.woff2",
  "vendor/lucide-license.txt",
  "vendor/katex.min.css",
  "vendor/fonts/KaTeX_SansSerif-Regular.woff2",
  "vendor/fonts/KaTeX_Script-Regular.woff2",
  "vendor/fonts/KaTeX_AMS-Regular.woff2",
  "vendor/fonts/KaTeX_SansSerif-Bold.woff2",
  "vendor/fonts/KaTeX_Caligraphic-Bold.woff2",
  "vendor/fonts/KaTeX_Main-Bold.woff2",
  "vendor/fonts/KaTeX_Size2-Regular.woff2",
  "vendor/fonts/KaTeX_Size1-Regular.woff2",
  "vendor/fonts/KaTeX_Typewriter-Regular.woff2",
  "vendor/fonts/KaTeX_SansSerif-Italic.woff2",
  "vendor/fonts/KaTeX_Main-BoldItalic.woff2",
  "vendor/fonts/KaTeX_Size4-Regular.woff2",
  "vendor/fonts/KaTeX_Caligraphic-Regular.woff2",
  "vendor/fonts/KaTeX_Fraktur-Regular.woff2",
  "vendor/fonts/KaTeX_Size3-Regular.woff2",
  "vendor/fonts/KaTeX_Fraktur-Bold.woff2",
  "vendor/fonts/KaTeX_Math-Italic.woff2",
  "vendor/fonts/KaTeX_Math-BoldItalic.woff2",
  "vendor/fonts/KaTeX_Main-Italic.woff2",
  "vendor/fonts/KaTeX_Main-Regular.woff2"
]
self.addEventListener('install',event=>event.waitUntil(
 caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('eigen-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET'&&event.request.url.startsWith(self.registration.scope))
 event.respondWith(caches.open(version).then(async cache=>
  await cache.match(event.request,{ignoreSearch:true})||fetch(event.request)))
})
