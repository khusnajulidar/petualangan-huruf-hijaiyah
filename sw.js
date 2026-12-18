/* P’Nata – service worker: membuat game bisa dimainkan tanpa internet.
   Naikkan VERSION setiap kali ada rilis baru yang mengubah daftar file. */
const VERSION='v1';
const CACHE='pnata-'+VERSION;
const PRECACHE=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "assets/audio/nama/01.mp3",
 "assets/audio/nama/02.mp3",
 "assets/audio/nama/03.mp3",
 "assets/audio/nama/04.mp3",
 "assets/audio/nama/05.mp3",
 "assets/audio/nama/06.mp3",
 "assets/audio/nama/07.mp3",
 "assets/audio/nama/08.mp3",
 "assets/audio/nama/09.mp3",
 "assets/audio/nama/10.mp3",
 "assets/audio/nama/11.mp3",
 "assets/audio/nama/12.mp3",
 "assets/audio/nama/13.mp3",
 "assets/audio/nama/14.mp3",
 "assets/audio/nama/15.mp3",
 "assets/audio/nama/16.mp3",
 "assets/audio/nama/17.mp3",
 "assets/audio/nama/18.mp3",
 "assets/audio/nama/19.mp3",
 "assets/audio/nama/20.mp3",
 "assets/audio/nama/21.mp3",
 "assets/audio/nama/22.mp3",
 "assets/audio/nama/23.mp3",
 "assets/audio/nama/24.mp3",
 "assets/audio/nama/25.mp3",
 "assets/audio/nama/26.mp3",
 "assets/audio/nama/27.mp3",
 "assets/audio/nama/28.mp3",
 "assets/audio/nama/29.mp3",
 "assets/brand/PNata_Logo_800.webp",
 "assets/icons/apple-touch-icon.png",
 "assets/icons/favicon-32.png",
 "assets/icons/icon-192.png",
 "assets/icons/icon-512.png",
 "assets/icons/icon-maskable-512.png",
 "assets/mockup/beranda-landscape.webp",
 "assets/mockup/beranda-portrait.webp",
 "assets/mockup/learn-landscape.webp",
 "assets/mockup/learn-portrait.webp",
 "assets/mockup/m5crown-landscape.webp",
 "assets/mockup/m5crown-portrait.webp",
 "assets/mockup/m5home-landscape.webp",
 "assets/mockup/m5home-portrait.webp",
 "assets/mockup/m5map-landscape.webp",
 "assets/mockup/m5map-portrait.webp",
 "assets/mockup/m5room-landscape.webp",
 "assets/mockup/m5room-portrait.webp",
 "assets/mockup/match-landscape.webp",
 "assets/mockup/match-portrait.webp",
 "assets/mockup/order-landscape.webp",
 "assets/mockup/order-portrait.webp",
 "assets/mockup/peta-landscape.webp",
 "assets/mockup/peta-portrait.webp",
 "assets/mockup/quiz-landscape.webp",
 "assets/mockup/quiz-portrait.webp",
 "assets/mockup/win-landscape.webp",
 "assets/mockup/win-portrait.webp"
];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(PRECACHE.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pnata-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

// Safari meminta audio per potongan (Range); jawab dari berkas lengkap yang tersimpan.
async function rangeFromCache(request,cached){
  const buffer=await cached.arrayBuffer();
  const total=buffer.byteLength;
  const match=/bytes=(\d*)-(\d*)/.exec(request.headers.get('range')||'');
  let start=match&&match[1]!==''?parseInt(match[1],10):0;
  let end=match&&match[2]!==''?parseInt(match[2],10):total-1;
  if(match&&match[1]===''&&match[2]!==''){start=Math.max(0,total-parseInt(match[2],10));end=total-1}
  end=Math.min(end,total-1);
  if(start>end||start>=total)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total}});
  const chunk=buffer.slice(start,end+1);
  return new Response(chunk,{status:206,statusText:'Partial Content',headers:{'Content-Type':cached.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+total,'Content-Length':String(chunk.byteLength),'Accept-Ranges':'bytes'}});
}

async function networkFirst(request){
  try{
    const response=await fetch(request,{cache:'no-cache'});
    if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(request,copy))}
    return response;
  }catch(error){
    return (await caches.match(request,{ignoreSearch:true}))||(await caches.match('index.html'))||(await caches.match('./'))||Response.error();
  }
}

async function staleWhileRevalidate(event,request){
  const cached=await caches.match(request);
  const refresh=fetch(request).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(request,copy))}return response}).catch(()=>null);
  if(cached){event.waitUntil(refresh);return cached}
  return (await refresh)||Response.error();
}

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.headers.has('range')){
    event.respondWith((async()=>{
      const cached=await caches.match(request.url,{ignoreSearch:true});
      return cached?rangeFromCache(request,cached):fetch(request);
    })());
    return;
  }
  if(request.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('manifest.webmanifest')||url.pathname.endsWith('sw.js')){
    event.respondWith(networkFirst(request));
    return;
  }
  if(url.pathname.endsWith('.mp3')){
    event.respondWith((async()=>(await caches.match(request))||fetch(request))());
    return;
  }
  event.respondWith(staleWhileRevalidate(event,request));
});
