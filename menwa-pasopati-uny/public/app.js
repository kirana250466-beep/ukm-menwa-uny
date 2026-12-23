'use strict';
/* ---------- helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeImg = u => (/^img\/[\w.\-]+$/.test(u||'') || /^\/api\/img\/[a-f0-9]{32}$/.test(u||'') || /^data:image\/(png|jpe?g|webp|gif|svg\+xml)[;,]/.test(u||'') || /^https:\/\//.test(u||'')) ? u : '';
const safeUrl = u => /^https:\/\//.test(u||'') ? u : '#';
const uid = () => Math.random().toString(36).slice(2,9);
const fmtDate = iso => { try { return new Date(iso).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}); } catch { return iso; } };
const fmtDT = iso => { try { return new Date(iso).toLocaleString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}).replace(/\./g,':').replace('pukul','-'); } catch { return iso; } };
const today = () => new Date().toISOString().slice(0,10);

/* ---------- generated art (no external images) ---------- */
function camoSVG(a='#3d4f2c',b='#566b3f',c='#2b381f',d='#8a9a62'){
  const blobs=[[b,'M-20 60C40 10 90 50 140 20s80 20 60 70-90 40-130 80S-30 130-20 60z'],[c,'M120 150c40-30 110-10 130 40s-30 80-90 70-70-80-40-110z'],[d,'M10 220c30-30 70-10 80 30s-40 60-70 40-30-50-10-70z'],[c,'M200 20c30-20 70 0 70 40s-50 50-70 20-10-40 0-60z'],[b,'M60 130c20-10 50 0 50 25s-30 35-50 20-10-35 0-45z']];
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300' preserveAspectRatio='xMidYMid slice'><rect width='300' height='300' fill='${a}'/>${blobs.map(x=>`<path d='${x[1]}' fill='${x[0]}'/>`).join('')}</svg>`;
}
const svgURI = s => 'data:image/svg+xml;utf8,' + encodeURIComponent(s);
function mapSVG(){
  let lines='';
  for(let i=0;i<14;i++){const r=40+i*34;lines+=`<ellipse cx='${520+i*6}' cy='${300-i*3}' rx='${r*1.5}' ry='${r}' fill='none' stroke='#cbbd8c' stroke-opacity='${.14+(i%3)*.05}' stroke-width='${i%4==0?2.2:1}' transform='rotate(${-12+i*2} 600 300)'/>`;}
  for(let i=0;i<9;i++){lines+=`<ellipse cx='${1020-i*5}' cy='${520+i*4}' rx='${30+i*26}' ry='${20+i*18}' fill='none' stroke='#cbbd8c' stroke-opacity='.16' transform='rotate(${20-i*3} 1000 520)'/>`;}
  let grid='';for(let x=0;x<=1600;x+=100)grid+=`<line x1='${x}' y1='0' x2='${x}' y2='900' stroke='#fff' stroke-opacity='.05'/>`;for(let y=0;y<=900;y+=100)grid+=`<line x1='0' y1='${y}' x2='1600' y2='${y}' stroke='#fff' stroke-opacity='.05'/>`;
  const cx=1240,cy=250,R=130;let ticks='';for(let a=0;a<360;a+=10){const rad=a*Math.PI/180,l=a%30==0?16:8;ticks+=`<line x1='${cx+Math.sin(rad)*(R-l)}' y1='${cy-Math.cos(rad)*(R-l)}' x2='${cx+Math.sin(rad)*R}' y2='${cy-Math.cos(rad)*R}' stroke='#e8dfae' stroke-width='${a%30==0?2.5:1.2}'/>`}
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900' preserveAspectRatio='xMidYMid slice'>
  <defs><radialGradient id='g' cx='.5' cy='.45' r='.8'><stop offset='0' stop-color='#47602f'/><stop offset='1' stop-color='#1a2314'/></radialGradient></defs>
  <rect width='1600' height='900' fill='url(#g)'/>${grid}${lines}
  <path d='M0 700C300 640 500 760 800 690S1300 620 1600 700' stroke='#7ab0c8' stroke-opacity='.55' stroke-width='6' fill='none'/>
  <path d='M120 120L380 260L520 190L700 340' stroke='#b04a3a' stroke-opacity='.8' stroke-width='3' stroke-dasharray='10 8' fill='none'/>
  <circle cx='120' cy='120' r='8' fill='#b04a3a'/><circle cx='700' cy='340' r='8' fill='#9a58c7'/>
  <g><circle cx='${cx}' cy='${cy}' r='${R+14}' fill='#14190f' stroke='#b8a45a' stroke-width='8'/><circle cx='${cx}' cy='${cy}' r='${R}' fill='#e9e2c3'/>${ticks}
  <polygon points='${cx},${cy-R+24} ${cx+13},${cy} ${cx-13},${cy}' fill='#a33a2c'/><polygon points='${cx},${cy+R-24} ${cx+13},${cy} ${cx-13},${cy}' fill='#2b381f'/>
  <circle cx='${cx}' cy='${cy}' r='9' fill='#b8a45a'/><text x='${cx}' y='${cy-R+46}' text-anchor='middle' font-family='Oswald,sans-serif' font-size='24' fill='#a33a2c' font-weight='700'>U</text></g></svg>`;
}
function personSVG(){return svgURI(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'><rect width='300' height='300' fill='#3d4f2c'/><path d='M0 300c0-70 60-100 150-100s150 30 150 100z' fill='#2b381f'/><circle cx='150' cy='120' r='52' fill='#c9a483'/><path d='M96 108c0-40 25-62 54-62s54 22 54 62c-20-14-40-18-54-18s-34 4-54 18z' fill='#7a3fa3'/><circle cx='214' cy='86' r='8' fill='#cbbd8c'/></svg>`)}

/* logo resmi Batalyon 2 / Pasopati */
function emblem(extra=''){return `<img src="img/logo.png" alt="Logo Menwa Pasopati" class="logo" ${extra}>`}

/* ---------- API (server Cloudflare Worker) ---------- */
let DB={site:{social:{},socialNames:{},commander:{}},news:[],ann:[],events:[],users:[],tr:{stages:[],tests:[],qs:{},st:{},rev:{},programs:[],sc:[]}};
let TRPROGS=[],AIOK=false;
let me=null, USERS=[], usersLoaded=false, ready=false;
async function api(method,path,body){
  const opt={method,credentials:'same-origin',headers:{}};
  if(method!=='GET')opt.headers['Content-Type']='application/json';
  if(body!==undefined)opt.body=JSON.stringify(body);
  const r=await fetch(path,opt);
  let d=null;try{d=await r.json()}catch{}
  if(!r.ok){const e=new Error((d&&d.error)||('Permintaan gagal ('+r.status+')'));e.status=r.status;throw e}
  return d;
}
async function loadData(){
  const d=await api('GET','/api/data');
  DB.site=d.site||{};DB.news=d.news||[];DB.ann=d.ann||[];DB.events=d.events||[];
  DB.site.social=DB.site.social||{};DB.site.socialNames=DB.site.socialNames||{};DB.site.commander=DB.site.commander||{};
}
async function loadMe(){try{me=(await api('GET','/api/me')).user||null}catch{me=null}}
async function loadUsers(){USERS=(await api('GET','/api/manage/users')).users||[];usersLoaded=true}
async function loadTraining(){
  if(!me||me.role==='admin'){DB.users=[];DB.tr={stages:[],tests:[],qs:{},st:{},rev:{},programs:[],sc:[]};TRPROGS=[];return}
  const d=await api('GET','/api/training');
  DB.tr={stages:d.stages,tests:d.tests,qs:d.qs,st:d.st,rev:d.rev||{},programs:[],sc:d.attempts,mats:d.mats||{}};
  DB.users=(d.people||[]).map(p=>({username:p.username,program:p.program,role:'participant'}));
  TRPROGS=d.programs||[];AIOK=!!d.aiAvailable;lastTrLoad=Date.now();
}
const setMe=u=>{me=u;if(!u){USERS=[];usersLoaded=false;DB.users=[];DB.tr={stages:[],tests:[],qs:{},st:{},rev:{},programs:[],sc:[]};TRPROGS=[]}};
async function saveKeys(keys){for(const k of keys)await api('PUT','/api/admin/content/'+k,DB[k])}
function authFail(e){if(e&&e.status===401){setMe(null);toast('Sesi berakhir, silakan login lagi');location.hash='login';return true}return false}

const PROGRAMS={
  'Dasar Kemiliteran':['Baris-berbaris & Tata Upacara','Peraturan Dasar Militer','Kesamaptaan Jasmani','Latihan Lapangan Gabungan'],
  'Navigasi Darat':['Pengenalan Peta Topografi','Kompas & Azimuth','Orientasi Medan','Praktik Rute Malam'],
  'Bela Negara':['Wawasan Kebangsaan','Hukum Humaniter','Penanggulangan Bencana']
};

/* ---------- icons ---------- */
const IC={
  facebook:'<svg viewBox="0 0 24 24"><path d="M13.5 22v-8.2h2.8l.5-3.4h-3.3V8.3c0-1 .4-1.7 1.8-1.7h1.6V3.5c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2.8H7.5v3.4h2.9V22z"/></svg>',
  twitter:'<svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24"><path d="M16.6 2h-3.2v12.7a2.8 2.8 0 1 1-2-2.7V8.7a6 6 0 1 0 5.2 5.9V8.4a7.4 7.4 0 0 0 4.3 1.4V6.6A4.3 4.3 0 0 1 16.6 2z"/></svg>',
  email:'<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.6 2L12 12.6 19.4 7zM4 8.9V17h16V8.9l-8 6z"/></svg>'
};

/* ---------- toast & modal ---------- */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)}
function openModal(h){const m=$('#modal');m.innerHTML=h;m.classList.add('on');m.onclick=e=>{if(e.target===m||e.target.closest('[data-close]'))closeModal()}}
function closeModal(){$('#modal').classList.remove('on');$('#modal').innerHTML=''}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* ---------- image helpers ---------- */
function coverOf(n){ if(n.cover&&n.cover!=='MAP'&&safeImg(n.cover))return n.cover; return n.cover==='MAP'?svgURI(mapSVG()):svgURI(camoSVG()); }
function compressImage(file,max){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file),img=new Image();
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('Gambar tidak bisa dibaca'))};
    img.onload=()=>{URL.revokeObjectURL(url);
      const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');
      c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      c.toBlob(b=>b?res(b):rej(new Error('Gagal memproses gambar')),'image/jpeg',.82)};
    img.src=url;
  });
}
async function uploadImage(file,max=1400){
  const blob=await compressImage(file,max);
  const r=await fetch('/api/admin/image',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'image/jpeg'},body:blob});
  const d=await r.json().catch(()=>({}));
  if(!r.ok){const e=new Error(d.error||'Unggah gambar gagal');e.status=r.status;throw e}
  return d.url;
}

/* =========================================================
   PUBLIC HOME
   ========================================================= */
function pubHead(){
  const s=DB.site, so=s.social||{};
  const nm=s.socialNames||{};const socials=[['facebook','Facebook'],['twitter','X / Twitter'],['instagram','Instagram'],['tiktok','TikTok']]
    .filter(([k])=>so[k]).map(([k,l])=>`<a href="${esc(safeUrl(so[k]))}" target="_blank" rel="noopener" title="${l}${nm[k]?': '+esc(nm[k]):''}" aria-label="${l}"${nm[k]?' class="has-n"':''}>${IC[k]}${nm[k]?`<span>${esc(nm[k])}</span>`:''}</a>`).join('')
    + (so.email?`<a href="#home" title="${esc(so.email)}" aria-label="Email" data-mail="${esc(s.emailSso?s.emailSso+' | ':'')}${esc(so.email)}">${IC.email}</a>`:'');
  return `  <div class="topbar"><div class="wrap">
    <div class="info">${s.phone?`<span><b>Telepon</b> : ${esc(s.phone)}</span>`:''}${s.wa?`<span><b>WhatsApp</b> : ${esc(s.wa)}</span>`:''}${s.emailSso?`<span><b>Email SSO</b> : ${esc(s.emailSso)}</span>`:''}${s.email?`<span><b>Email</b> : ${esc(s.email)}</span>`:''}${s.infoLabel?`<span>${s.infoLink?`<a href="${esc(safeUrl(s.infoLink))}" target="_blank" rel="noopener">${esc(s.infoLabel)}</a>`:esc(s.infoLabel)}</span>`:''}</div>
    <div class="social">${socials}</div>
  </div></div>

  <header class="main"><div class="wrap">
    <a class="brand" href="#home">${emblem()}<div><div class="t1">MENWA PASOPATI</div><div class="t2">UNIVERSITAS NEGERI YOGYAKARTA</div><div class="t3">Resimen Mahasiswa · Baret Ungu</div></div></a>
    <a class="btn" href="#login">⮕ Login</a>
  </div></header>`;
}
function pubFoot(){
  const s=DB.site;
  return `  <footer><div class="wrap">
    <div class="emb">${emblem()}</div>
    <h4>Resimen Mahasiswa Pasopati · Universitas Negeri Yogyakarta</h4>
    <p>${esc(s.address)}</p>
    ${(s.phone||s.wa)?`<p>Telp : ${[s.phone,s.wa].filter(Boolean).map(esc).join(' | ')}</p>`:''}
    ${(s.emailSso||s.email)?`<p>${[s.emailSso&&'Email SSO : '+esc(s.emailSso),s.email&&'Email : '+esc(s.email)].filter(Boolean).join(' | ')}</p>`:''}
    ${(()=>{const n=s.socialNames||{};const p=[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['twitter','X']].filter(([k])=>n[k]).map(([k,l])=>l+' : '+esc(n[k]));return p.length?`<p>${p.join(' | ')}</p>`:''})()}
    ${s.hours?`<p style="margin-top:10px">${esc(s.hours)}</p>`:''}
    <p class="copy">© ${new Date().getFullYear()} Menwa Pasopati UNY.</p>
  </div></footer>`;
}
let showAllNews=false;
function viewHome(){
  const s=DB.site, so=s.social||{};
  const socials=[['facebook','Facebook'],['twitter','X / Twitter'],['instagram','Instagram'],['tiktok','TikTok']]
    .filter(([k])=>so[k]).map(([k,l])=>`<a href="${esc(safeUrl(so[k]))}" target="_blank" rel="noopener" title="${l}" aria-label="${l}">${IC[k]}</a>`).join('')
    + (so.email?`<a href="#home" title="${esc(so.email)}" aria-label="Email" data-mail="${esc(so.email)}">${IC.email}</a>`:'');
  const hero=safeImg(s.heroImage)||svgURI(mapSVG());
  const news=[...DB.news].sort((a,b)=>b.date.localeCompare(a.date));
  const shown=showAllNews?news:news.slice(0,6);
  const ann=[...DB.ann].sort((a,b)=>b.dt.localeCompare(a.dt));
  const evs=[...DB.events].sort((a,b)=>b.date.localeCompare(a.date));
  const c=s.commander||{};
  return `
  ${pubHead()}

  <div class="hero" role="img" aria-label="${esc(s.heroLoc)}" style="background-image:url('${hero.replace(/'/g,"%27")}')">
    <div class="cap"><div class="wrap capin"><div><h1>${esc(s.heroTitle)} <span>UNY</span></h1><p>${esc(s.heroSub)}</p></div><div class="loc">◉ ${esc(s.heroLoc)}</div></div></div>
  </div>
  </div></div>

  <div class="reg"><div class="wrap">
    <div><h3>${esc(s.regTitle)}</h3><p>${esc(s.regText)}</p></div>
    ${s.regBtn?`<a class="btn beret" ${s.regLink?`href="${esc(safeUrl(s.regLink))}" target="_blank" rel="noopener"`:'href="#login"'}>${esc(s.regBtn)}</a>`:''}
  </div></div>

  <section class="sec"><div class="wrap">
    <div class="sec-title"><span class="dot"></span><h2>Berita Terbaru</h2></div>
    <div class="news-grid">
      ${shown.map(n=>`<button class="card" data-news="${n.id}"><div class="img" style="background-image:url('${coverOf(n).replace(/'/g,'%27')}')"></div><div class="body"><h3>${esc(n.title)}</h3><div class="meta"><span>by ${esc(n.author||'humas')}</span><i></i><span>${esc(fmtDate(n.date))}</span></div></div></button>`).join('')||'<p class="empty">Belum ada berita.</p>'}
    </div>
    ${news.length>6?`<div class="more"><button class="btn ghost" id="moreNews">${showAllNews?'Tampilkan Lebih Sedikit':'Berita Lainnya'}</button></div>`:''}
  </div></section>

  <section class="sec dark"><div class="wrap two">
    <div><div class="sec-title"><h2>Pengumuman</h2></div>
      <ul class="ann">${ann.map(a=>`<li><b>${esc(a.title)}</b><small>${esc(fmtDT(a.dt))}</small></li>`).join('')||'<li class="empty">Belum ada pengumuman.</li>'}</ul></div>
    <div><div class="sec-title"><h2>Event / Kegiatan</h2></div>
      ${evs.length?`<table class="events">${evs.map(e=>{const dd=new Date(e.date+'T00:00');return `<tr><td class="d">${dd.getDate()} ${dd.toLocaleDateString('en-GB',{month:'short'})}<small>${dd.getFullYear()}</small></td><td class="t">${esc(e.title)}</td></tr>`}).join('')}</table>`:'<p class="empty">Belum ada kegiatan terjadwal.</p>'}
    </div>
  </div></section>

  ${(c.name||c.quote||safeImg(c.photo))?`  <section class="sec cmd"><div class="wrap">
    <div class="sec-title"><span class="dot"></span><h2>Komandan Satuan</h2></div>
    <div class="cmd-box">
      <div class="cmd-photo" style="background-image:url('${(safeImg(c.photo)||personSVG()).replace(/'/g,'%27')}')"></div>
      <div><div class="cmd-q">“</div><blockquote>${esc(c.quote)}</blockquote>
        <h3 class="nm">${esc(c.topic)}</h3><div class="rk">${esc(c.name)} · ${esc(c.rank)}</div></div>
    </div>
  </div></section>`:''}

  ${pubFoot()}`;
}
function bindHome(){
  document.querySelectorAll('[data-news]').forEach(b=>b.onclick=()=>{location.hash='berita-'+b.dataset.news});
  const m=$('#moreNews');if(m)m.onclick=()=>{showAllNews=!showAllNews;render();if(!showAllNews)document.querySelector('.news-grid').scrollIntoView()};
  document.querySelectorAll('[data-mail]').forEach(a=>a.onclick=e=>{e.preventDefault();toast('Email: '+a.dataset.mail)});
}


/* =========================================================
   HALAMAN ARTIKEL BERITA
   ========================================================= */
let scrollFn=null;
function viewArticle(n){
  const d=new Date(n.date+'T00:00');
  const mon=d.toLocaleDateString('en-GB',{month:'short'}).toUpperCase();
  const paras=String(n.body||'').split(/\n{2,}/).map(p=>p.trim()).filter(Boolean);
  const photos=(n.photos||[]).map(safeImg).filter(Boolean);
  const others=[...DB.news].filter(x=>x.id!==n.id).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const ann=[...DB.ann].sort((a,b)=>b.dt.localeCompare(a.dt)).slice(0,4);
  const url=encodeURIComponent(location.href.split('#')[0]+'#berita-'+n.id);
  return `${pubHead()}
  <main class="art"><div class="wrap">
    <nav class="crumbs"><a href="#home">Beranda</a> <span>›</span> <a href="#home" data-tonews>Berita</a> <span>›</span> <span class="cur">${esc(n.title)}</span></nav>
    <h1 class="art-title">${esc(n.title)}</h1>
    <div class="art-grid">
      <aside class="rail">
        <div class="datebox"><b>${mon}</b><strong>${String(d.getDate()).padStart(2,'0')}</strong><span>${d.getFullYear()}</span></div>
        <div class="readp"><span id="rp">0%</span> read<div class="bar"><i id="rpb" style="width:0%"></i></div></div>
        <div class="share">
          <a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener" title="Bagikan ke Facebook">${IC.facebook}</a>
          <a href="https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(n.title)}" target="_blank" rel="noopener" title="Bagikan ke X">${IC.twitter}</a>
          <button id="copyLink" title="Salin tautan">⧉</button>
        </div>
      </aside>
      <article class="art-main">
        <div class="by">By ${esc(n.author||'humas')}</div>
        <img class="art-cover" src="${esc(coverOf(n))}" alt="${esc(n.title)}">
        <div class="art-body">${paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
        ${photos.length?`<div class="art-gal">${photos.map(p=>`<img src="${esc(p)}" alt="Dokumentasi kegiatan" loading="lazy">`).join('')}</div>`:''}
        <div class="art-credit"><b>Penulis</b><p>${esc(n.author||'humas')} Satmenwa Pasopati UNY</p></div>
        <div class="tags"><span>#MENWAPASOPATI</span><span>KEGIATAN SATMENWA</span><span>UNY</span></div>
        <a class="btn ghost" href="#home" style="margin-top:28px" data-tonews>← Kembali ke Berita</a>
      </article>
      <aside class="side">
        <h3 class="side-t">Pengumuman</h3>
        ${ann.map(a=>`<div class="side-i"><b>${esc(a.title)}</b><small>${esc(fmtDT(a.dt))}</small></div>`).join('')||'<p class="empty" style="color:#667058">Belum ada pengumuman.</p>'}
        <h3 class="side-t" style="margin-top:36px">Berita Lainnya</h3>
        ${others.map(o=>`<a class="side-n" href="#berita-${esc(o.id)}"><div class="th" style="background-image:url('${coverOf(o).replace(/'/g,'%27')}')"></div><div><b>${esc(o.title)}</b><small>${esc(fmtDate(o.date))}</small></div></a>`).join('')||'<p class="empty" style="color:#667058">Belum ada berita lain.</p>'}
      </aside>
    </div>
  </div></main>
  ${pubFoot()}`;
}
function bindArticle(){
  document.querySelectorAll('[data-tonews]').forEach(a=>a.onclick=e=>{e.preventDefault();location.hash='home';setTimeout(()=>{const g=document.querySelector('.news-grid');if(g)g.scrollIntoView()},60)});
  const cl=$('#copyLink');if(cl)cl.onclick=()=>{const u=location.href;try{navigator.clipboard.writeText(u).then(()=>toast('Tautan disalin'),()=>toast(u))}catch{toast(u)}};
  document.querySelectorAll('[data-mail]').forEach(a=>a.onclick=e=>{e.preventDefault();toast('Email: '+a.dataset.mail)});
  const body=$('.art-main');
  scrollFn=()=>{if(!body)return;const r=body.getBoundingClientRect(),vh=window.innerHeight;const tot=r.height-vh*0.6;const p=Math.max(0,Math.min(100,Math.round((-r.top+vh*0.2)/Math.max(tot,1)*100)));const a=$('#rp'),b=$('#rpb');if(a)a.textContent=p+'%';if(b)b.style.width=p+'%'};
  window.addEventListener('scroll',scrollFn,{passive:true});scrollFn();
}

/* =========================================================
   LOGIN
   ========================================================= */
let loginTab='member', loginErr='';
function viewLogin(){
  const adm=loginTab==='admin';
  return `<div class="login-page">
    <div class="login-side">
      <div class="camo" style="background:url('${svgURI(camoSVG())}') center/420px"></div>
      <div style="background:linear-gradient(180deg,rgba(20,27,16,.2),rgba(20,27,16,.75));position:absolute;inset:0"></div>
      <div style="display:flex;gap:14px;align-items:center"><div style="width:64px">${emblem()}</div><div class="hd" style="letter-spacing:.14em;font-size:15px">Universitas Negeri Yogyakarta</div></div>
      <div><div class="hd big">Menwa<br><span>Pasopati</span></div><div class="hd" style="letter-spacing:.3em;font-size:14px;margin:8px 0 28px;color:#cbbd8c">Resimen Mahasiswa</div>
      <div class="quote"><b class="hd" style="font-size:19px">Sistem Pelatihan Anggota</b><p style="margin-top:6px;font-size:14.5px">Pantau capaian latihan, kerjakan asesmen, dan kelola konten beranda satuan.</p></div></div>
    </div>
    <div class="login-form"><div class="lf">
      <h1>${adm?'Login Admin':'Login Anggota'}</h1>
      <p class="sub">${adm?'Khusus pengelola website satuan.':'Masuk dengan username dan access code dari pengurus.'}</p>
      <div class="seg"><button data-tab="member" class="${adm?'':'on'}">Anggota Menwa</button><button data-tab="admin" class="${adm?'on':''}">Admin</button></div>
      ${loginErr?`<div class="err">${esc(loginErr)}</div>`:''}
      <form id="lf">
        <label class="f">Username</label><input class="i" name="u" autocomplete="username" required placeholder="Masukkan username">
        <label class="f">Access Code</label><input class="i" name="c" type="password" autocomplete="current-password" required placeholder="Masukkan access code">
        <button class="btn beret" style="width:100%;justify-content:center" type="submit">${adm?'MASUK SEBAGAI ADMIN':'MULAI LATIHAN'}</button>
      </form>
      <a class="back" href="#home">← Kembali ke beranda</a>
    </div></div>
  </div>`;
}
function bindLogin(){
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{loginTab=b.dataset.tab;loginErr='';render()});
  $('#lf').onsubmit=async e=>{
    e.preventDefault();const f=new FormData(e.target),btn=e.target.querySelector('button[type=submit]');btn.disabled=true;
    try{const d=await api('POST','/api/login',{username:String(f.get('u')).trim(),code:String(f.get('c')),tab:loginTab});
      setMe(d.user);await loadTraining();loginErr='';location.hash=me.role==='admin'?'admin':'dashboard';
    }catch(err){loginErr=err.message;render()}
  };
}

/* =========================================================
   APP SHELL
   ========================================================= */
function shell(inner,{back}={}){
  return `<div class="app"><div class="apptop"><div class="wrap">
    <div class="l"><div style="width:34px">${emblem()}</div><span>Menwa Pasopati</span></div>
    <div class="r"><span style="display:none" class="show-md"></span><span>${esc(me.username)}</span><span class="role ${esc(me.role)}">${esc(me.role)}</span>
      <a class="btn" href="#home" style="text-decoration:none">Beranda</a><button class="btn" id="lo">Keluar</button></div></div></div>
    <div class="wrap">${back?`<a class="crumb" href="#${back}">← Kembali</a>`:''}${inner}</div></div>`;
}
function guard(role){
  if(!me){location.hash='login';return false}
  if(role==='admin'&&me.role!=='admin'&&me.role!=='komandan'){location.hash='dashboard';return false}
  return true;
}
function bindShell(){const l=$('#lo');if(l)l.onclick=async()=>{try{await fetch('/api/logout',{method:'POST',credentials:'same-origin'})}catch{}setMe(null);location.hash='home'}}

/* ---------- dashboard program ---------- */
function viewDashboard(){
  const progs=myPrograms();const mgr=isMgr();
  return shell(`
  <div class="welcome"><h2>Selamat datang, ${esc(me.username)}!</h2><p>${mgr?'Kelola metode, soal, dan nilai peserta tiap program latihan.':'Lanjutkan program latihan Anda.'}</p></div>
  <h3 class="rib">Program Latihan Anda</h3>
  <div class="tiles">${progs.map(p=>`<a class="tile" href="#program" data-prog="${esc(p)}"><div class="ic">✪</div><h4>${esc(p)}</h4><p>${participantsOf(p).length} peserta · ${testsOf(p).length} tes</p><span class="go">Masuk Program →</span></a>`).join('')||'<p class="empty" style="color:#667058">Belum ada program yang ditugaskan.</p>'}</div>
  ${(me.role==='komandan'||me.role==='kaur')?`<form id="f-prog" class="panel" style="margin-top:18px;display:flex;gap:10px;align-items:end;flex-wrap:wrap"><div style="flex:1;min-width:220px"><label class="f">Buat program baru</label><input class="i" name="n" maxlength="60" required placeholder="Mis. Pendidikan Dasar Angkatan 2027" style="margin-bottom:0"></div><button class="btn beret" type="submit">+ Buat Program</button></form>`:''}
  ${canUsers()?`<h3 class="rib" style="margin-top:34px">Menu Pengelolaan</h3><div class="tiles">${me.role==='komandan'?`<a class="tile" href="#admin-edit" data-sec="site"><div class="ic">✎</div><h4>Edit Beranda</h4><p>Kontak, media sosial, foto lokasi, pendaftaran, komandan &amp; visi</p><span class="go">Buka →</span></a><a class="tile" href="#admin-edit" data-sec="news"><div class="ic">▤</div><h4>Kelola Berita</h4><p>Unggah dan ubah berita beranda</p><span class="go">Buka →</span></a><a class="tile" href="#admin-edit" data-sec="ann"><div class="ic">⚑</div><h4>Pengumuman &amp; Event</h4><p>Isi daftar pengumuman dan jadwal kegiatan</p><span class="go">Buka →</span></a>`:''}<a class="tile" href="#admin-users"><div class="ic">☰</div><h4>Kelola User</h4><p>${(CAN[me.role]||[]).map(roleName).join(', ')}</p><span class="go">Buka →</span></a></div>`:''}`,{});
}
function bindDashboard(){
  document.querySelectorAll('[data-sec]').forEach(a=>a.onclick=()=>{editSec=a.dataset.sec});
  const fp=$('#f-prog');if(fp)fp.onsubmit=async e=>{e.preventDefault();const n=val(fp,'n');if(!n)return;try{await api('POST','/api/training/programs',{name:n});await loadMe();await loadTraining();toast('Program dibuat');render()}catch(err){authFail(err)||toast(err.message)}};
document.querySelectorAll('[data-prog]').forEach(a=>a.onclick=()=>{setProg(a.dataset.prog)})}
/* =========================================================
   MODUL PELATIHAN: program, metode, soal, nilai, kerjakan
   ========================================================= */
/* ---------- helper ---------- */
const DEFAULT_INSTR='1. Bacalah baik-baik petunjuk pengerjaan yang diberikan\n2. Kerjakan dengan mengisi jawaban dengan jelas sesuai dengan pertanyaan\n3. Jawab pertanyaan uraian dengan diketik yang rapi\n4. Selamat mengerjakan dengan jujur';
const isMgr=()=>!!me&&['developer','kaur','komandan'].includes(me.role);
const progsOf=u=>String(u.program||'').split(',').map(s=>s.trim()).filter(Boolean);
function allPrograms(){const s=new Set(DB.tr.programs||[]);DB.tr.stages.forEach(x=>s.add(x.program));DB.users.forEach(u=>progsOf(u).forEach(p=>s.add(p)));return [...s].sort()}
const myPrograms=()=>TRPROGS;
const _unusedMyPrograms=()=>{const set=new Set(progsOf(me));DB.users.filter(u=>u.username.trim().toLowerCase()===me.username.trim().toLowerCase()).forEach(u=>progsOf(u).forEach(x=>set.add(x)));return [...set]};
function participantsOf(p){const seen=new Set();return DB.users.filter(u=>u.role==='participant'&&progsOf(u).includes(p)&&!seen.has(u.username.toLowerCase())&&seen.add(u.username.toLowerCase()))}
const testsOf=p=>DB.tr.tests.filter(t=>t.program===p);
const testById=id=>DB.tr.tests.find(t=>t.id===id);
const qsOf=id=>DB.tr.qs[id]||(DB.tr.qs[id]=[]);
const stOf=id=>DB.tr.st[id]||(DB.tr.st[id]={access:false,instruction:'',timerOn:true,minutes:60,pass:700,maxAttempts:3,criteria:''});
const attemptsOf=(tid,u)=>DB.tr.sc.filter(a=>a.testId===tid&&a.username===u).sort((a,b)=>a.at.localeCompare(b.at));
const initials=n=>String(n).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'?';
const LET='abcdefgh';

function computeResult(tid,answers,grades){
  const qs=qsOf(tid);let total=0,earned=0,pending=0,mcOk=0,mcN=0,skipped=0;const byQ={};
  qs.forEach(q=>{
    if(q.type==='mc'){
      if(q.correct==null||q.correct<0){skipped++;return}
      total+=q.points;mcN++;const ok=answers[q.id]===q.correct;if(ok){earned+=q.points;mcOk++}
      byQ[q.id]={max:q.points,earned:ok?q.points:0,ok};
    }else{
      total+=q.points;const ans=String(answers[q.id]||'').trim();const g=grades&&grades[q.id];
      if(!ans){byQ[q.id]={max:q.points,earned:0,empty:true}}
      else if(g&&typeof g.earned==='number'){earned+=Math.min(q.points,Math.max(0,g.earned));byQ[q.id]={max:q.points,earned:g.earned,feedback:g.feedback,by:g.by}}
      else{pending++;byQ[q.id]={max:q.points,earned:0,pending:true}}
    }
  });
  return {score:total?Math.round(earned/total*1000):0,pending,mcOk,mcN,skipped,byQ,total,earned};
}
const resOf=a=>isMgr()?computeResult(a.testId,a.answers,a.grades):(a.r||{score:0,pending:0,mcOk:0,mcN:0,skipped:0});
function bestOf(tid,u){let best=null;attemptsOf(tid,u).forEach(a=>{const r=resOf(a);if(!best||r.score>best.r.score)best={a,r}});return best}
function statusOf(tid,u){const b=bestOf(tid,u);if(!b)return {k:'none',t:'Belum mengerjakan'};if(b.r.pending)return {k:'pend',t:'Menunggu nilai uraian',b};return b.r.score>=stOf(tid).pass?{k:'pass',t:'Lulus',b}:{k:'fail',t:'Belum Lulus',b}}
const progressOf=(prog,u)=>{const ts=testsOf(prog);if(!ts.length)return 0;return Math.round(ts.filter(t=>statusOf(t.id,u).k==='pass').length/ts.length*100)};
let curProg='';
function setProg(p){curProg=p}
let pushChain=Promise.resolve(),lastPushOk=true;
async function pushProgram(prog){
  if(!prog)return;
  const body={program:prog,rev:DB.tr.rev[prog]||0,stages:DB.tr.stages.filter(s=>s.program===prog),tests:DB.tr.tests.filter(t=>t.program===prog),qs:{},st:{}};
  body.tests.forEach(t=>{body.qs[t.id]=DB.tr.qs[t.id]||[];body.st[t.id]=stOf(t.id)});
  const d=await api('PUT','/api/training/program',body);DB.tr.rev[prog]=d.rev;
}
function persistTr(){const prog=curProg;
  pushChain=pushChain.then(()=>pushProgram(prog)).then(()=>{lastPushOk=true;return true},async e=>{lastPushOk=false;if(!authFail(e)){toast(e.message);if(e.status===409||e.status===403){try{await loadTraining();render()}catch{}}}return false});
  return pushChain}
let saveTimer=null;
function autosave(){const el=$('#savest');if(el){el.textContent='Menyimpan…';el.className='savest'}clearTimeout(saveTimer);saveTimer=setTimeout(async()=>{await persistTr();const e=$('#savest');if(e){e.textContent=lastPushOk?'✓ Tersimpan':'Gagal menyimpan';e.className=lastPushOk?'savest ok':'savest'}},450)}

/* ---------- sidebar metode ---------- */
function trSidebar(prog,activeId){
  const stages=DB.tr.stages.filter(s=>s.program===prog);
  return `<aside class="tr-side"><a class="tr-tab ${activeId?'':'on'}" href="#program">⌂ Capaian</a>
  ${isMgr()?`<form class="tr-add" id="f-stage"><input name="label" placeholder="Metode kelas (mis. Teori)" maxlength="40" required><button class="btn sm beret" title="Tambah metode">+</button></form>`:''}
  ${stages.map(s=>`<div class="tr-st"><a class="tr-tab ${activeId===s.id?'on':''}" href="#m-${s.id}">${esc(s.label)}</a>${isMgr()?`<button class="ib" data-ren="${s.id}" title="Ubah nama">✎</button><button class="ib dng" data-dels="${s.id}" title="Hapus">✕</button>`:''}</div>`).join('')}</aside>`;
}
function bindSidebar(prog){
  const f=$('#f-stage');if(f)f.onsubmit=e=>{e.preventDefault();const l=val(f,'label');if(!l)return;
    if(DB.tr.stages.some(s=>s.program===prog&&s.label.toLowerCase()===l.toLowerCase())){toast('Metode sudah ada');return}
    const id='s'+uid();DB.tr.stages.push({id,program:prog,label:l});persistTr();toast('Metode ditambahkan');location.hash='m-'+id};
  document.querySelectorAll('[data-ren]').forEach(b=>b.onclick=()=>{const s=DB.tr.stages.find(x=>x.id===b.dataset.ren);if(!s)return;
    openModal(`<div class="box"><button class="x" data-close>✕</button><div class="in"><h2 style="font-size:22px">Ubah Nama Metode</h2><form id="f-rn" style="margin-top:14px"><input class="i" name="l" value="${esc(s.label)}" required maxlength="40"><button class="btn beret" type="submit">Simpan</button></form></div></div>`);
    $('#f-rn').onsubmit=e=>{e.preventDefault();const v=val(e.target,'l');if(v){s.label=v;persistTr();closeModal();render()}}});
  document.querySelectorAll('[data-dels]').forEach(b=>b.onclick=()=>{
    if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='?';b.title='Klik lagi untuk menghapus';setTimeout(()=>{b.dataset.arm='0';b.textContent='✕'},2500);return}
    const id=b.dataset.dels;DB.tr.tests.filter(t=>t.stageId===id).forEach(t=>{delete DB.tr.qs[t.id];delete DB.tr.st[t.id];DB.tr.sc=DB.tr.sc.filter(a=>a.testId!==t.id)});
    if(DB.tr.mats)delete DB.tr.mats[id];DB.tr.tests=DB.tr.tests.filter(t=>t.stageId!==id);DB.tr.stages=DB.tr.stages.filter(s=>s.id!==id);persistTr();toast('Metode dihapus');
    if((location.hash||'').slice(1)==='m-'+id)location.hash='program';else render()});
}

/* ---------- Capaian ---------- */
function viewProgram(){
  const prog=curProg;const tests=testsOf(prog);
  const people=isMgr()?participantsOf(prog):[{username:me.username}];
  return shell(`<div class="tr-grid">${trSidebar(prog,null)}
   <section class="tr-main"><div class="tr-head light"><small>CAPAIAN</small><h2>Capaian Peserta — ${esc(prog)}</h2></div>
   <div class="tr-body">${people.length?people.map(p=>{const pct=progressOf(prog,p);return `<div class="tr-prow"><button class="tr-prow-h" data-tog="${esc(p.username)}"><span class="tr-av">${esc(initials(p.username))}</span><span class="nm">${esc(p.username)}</span><span class="pc">${pct}%</span><span class="tr-bar"><i style="width:${pct}%"></i></span><span class="chev">⌄</span></button>
      <div class="tr-prow-d" id="d-${esc(p.username)}" hidden>${tests.length?tests.map(t=>{const s=statusOf(t.id,p.username);return `<div class="tr-trow"><span>${esc(t.name)}</span><span class="badge ${s.k}">${s.b?(s.k==='pend'?s.t:Math.round(s.b.r.score)+' · '+s.t):s.t}</span></div>`}).join(''):'<p class="empty" style="color:#667058">Belum ada tes di program ini.</p>'}</div></div>`}).join(''):`<p class="empty" style="color:#667058">${isMgr()?'Belum ada peserta di program ini. Tambahkan lewat menu Kelola User (role Peserta, program "'+esc(prog)+'").':''}</p>`}</div></section></div>`,{back:me.role==='admin'?'admin':'dashboard'});
}
function bindProgram(){
  bindSidebar(curProg);
  document.querySelectorAll('[data-tog]').forEach(b=>b.onclick=()=>{const d=document.getElementById('d-'+b.dataset.tog);if(d){d.hidden=!d.hidden;b.classList.toggle('open',!d.hidden)}});
}

/* ---------- Metode ---------- */
function viewMethod(sid){
  const s=DB.tr.stages.find(x=>x.id===sid);if(!s){location.hash='program';return null}
  setProg(s.program);const tests=DB.tr.tests.filter(t=>t.stageId===sid);
  const card=t=>{
    const n=new Set(DB.tr.sc.filter(a=>a.testId===t.id).map(a=>a.username)).size;
    if(isMgr())return `<div class="tr-test"><div class="top"><div><h3>${esc(t.name)}</h3><small>👥 ${n} peserta mengerjakan · ${qsOf(t.id).length} soal</small></div>
      <label class="sw"><span>AI Grading</span><input type="checkbox" data-ai="${t.id}" ${t.ai?'checked':''}><i></i><b>${t.ai?'ON':'OFF'}</b></label></div>
      <div class="acts"><a class="btn sm" href="#tb-${t.id}">✎ Buat Soal</a><a class="btn sm ghost" href="#ts-${t.id}">👥 Lihat Peserta</a><a class="btn sm ghost" href="#tq-${t.id}">👁 Preview</a>
      <span class="sp"></span><button class="ib" data-rnt="${t.id}" title="Ubah nama tes">✎</button><button class="ib dng" data-delt="${t.id}" title="Hapus tes">✕</button></div></div>`;
    const st=stOf(t.id),a=attemptsOf(t.id,me.username),s2=statusOf(t.id,me.username),left=st.maxAttempts-a.length;
    return `<div class="tr-test"><div class="top"><div><h3>${esc(t.name)}</h3><small>${qsOf(t.id).length} soal${st.timerOn?' · '+st.minutes+' menit':''} · batas lulus ${st.pass}/1000</small></div><span class="badge ${s2.k}">${s2.b?(s2.k==='pend'?s2.t:Math.round(s2.b.r.score)+' · '+s2.t):s2.t}</span></div>
      <div class="acts">${!st.access?'<span class="muted">Tes belum dibuka oleh pengelola.</span>':left>0?`<a class="btn sm beret" href="#tq-${t.id}">▶ ${a.length?'Kerjakan lagi':'Kerjakan'}</a><span class="muted">Sisa percobaan: ${left}</span>`:'<span class="muted">Percobaan sudah habis.</span>'}</div></div>`;
  };
  return shell(`<div class="tr-grid">${trSidebar(s.program,sid)}<section class="tr-main"><div class="tr-head"><div><small>${esc(s.program)}</small><h2>${esc(s.label)}</h2></div>${isMgr()?`<div class="tr-head-acts"><a class="btn sm light" href="#mn-${sid}">+ Tambah Materi</a><button class="btn sm light" id="addTest">+ Tambah Test</button></div>`:''}</div>
    <div class="tr-body">${materialCards(sid)+tests.map(card).join('')||'<p class="empty" style="color:#667058">Belum ada materi atau tes pada metode ini.</p>'}</div></section></div>`,{back:'program'});
}
function bindMethod(sid){
  const s=DB.tr.stages.find(x=>x.id===sid);bindSidebar(s.program);bindMaterialList();
  const add=$('#addTest');if(add)add.onclick=()=>{
    openModal(`<div class="box"><button class="x" data-close>✕</button><div class="in"><h2 style="font-size:22px">Tambah Test</h2><form id="f-nt" style="margin-top:14px"><label class="f">Nama tes</label><input class="i" name="n" required maxlength="100" placeholder="Mis. Post Test Pendidikan Dasar"><button class="btn beret" type="submit">Tambah</button></form></div></div>`);
    $('#f-nt').onsubmit=e=>{e.preventDefault();const n=val(e.target,'n');if(!n)return;const id='t'+uid();DB.tr.tests.push({id,program:s.program,stageId:sid,name:n,ai:false});stOf(id).instruction=DEFAULT_INSTR;persistTr();closeModal();location.hash='tb-'+id}};
  document.querySelectorAll('[data-ai]').forEach(c=>c.onchange=()=>{const t=testById(c.dataset.ai);t.ai=c.checked;persistTr();render()});
  document.querySelectorAll('[data-rnt]').forEach(b=>b.onclick=()=>{const t=testById(b.dataset.rnt);
    openModal(`<div class="box"><button class="x" data-close>✕</button><div class="in"><h2 style="font-size:22px">Ubah Nama Tes</h2><form id="f-rt" style="margin-top:14px"><input class="i" name="n" value="${esc(t.name)}" required maxlength="100"><button class="btn beret" type="submit">Simpan</button></form></div></div>`);
    $('#f-rt').onsubmit=e=>{e.preventDefault();const n=val(e.target,'n');if(n){t.name=n;persistTr();closeModal();render()}}});
  document.querySelectorAll('[data-delt]').forEach(b=>b.onclick=()=>{
    if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Hapus?';setTimeout(()=>{b.dataset.arm='0';b.textContent='✕'},2500);return}
    const id=b.dataset.delt;DB.tr.tests=DB.tr.tests.filter(t=>t.id!==id);delete DB.tr.qs[id];delete DB.tr.st[id];DB.tr.sc=DB.tr.sc.filter(a=>a.testId!==id);persistTr();toast('Tes dihapus');render()});
}

/* ---------- Pembuat soal ---------- */
function qCard(q,i,n){
  const warn=q.type==='mc'&&(q.correct==null||q.correct<0);
  return `<div class="qcard" data-q="${esc(q.id)}"><div class="qh"><span class="qn">${i+1}</span><span class="badge ${q.type==='mc'?'pass':'pend'}">${q.type==='mc'?'Pilihan Ganda':'Uraian'}</span>${warn?'<span class="badge fail">Kunci belum dipilih</span>':''}<span class="sp"></span>
    <button class="ib" data-act="up" ${i===0?'disabled':''} title="Naik">↑</button><button class="ib" data-act="down" ${i===n-1?'disabled':''} title="Turun">↓</button><button class="ib dng" data-act="del" title="Hapus soal">✕</button></div>
    <textarea class="i" data-f="text" placeholder="Tulis pertanyaan…" style="min-height:90px">${esc(q.text)}</textarea>
    ${q.type==='mc'?`<div class="opts">${q.options.map((o,k)=>`<div class="opt"><label class="rd" title="Tandai sebagai kunci jawaban"><input type="radio" name="k-${esc(q.id)}" data-f="correct" value="${k}" ${q.correct===k?'checked':''}><i></i></label><b>${LET[k]}.</b><input class="i" data-f="opt" data-k="${k}" value="${esc(o)}" placeholder="Pilihan ${LET[k]}"><button class="ib dng" data-act="delopt" data-k="${k}" title="Hapus pilihan" ${q.options.length<=2?'disabled':''}>✕</button></div>`).join('')}
      <div class="optf"><button class="btn sm ghost" data-act="addopt" ${q.options.length>=6?'disabled':''}>+ Pilihan</button><span class="muted">Pilih lingkaran di kiri untuk menandai kunci jawaban.</span></div></div>`
    :`<label class="f">Kriteria / kunci penilaian (dipakai AI saat menilai)</label><textarea class="i" data-f="rubric" placeholder="Poin-poin yang harus ada dalam jawaban yang baik…" style="min-height:70px">${esc(q.rubric||'')}</textarea>`}
    <div class="qf"><label class="f" style="margin:0">Poin</label><input class="i pts" type="number" min="1" max="1000" data-f="points" value="${q.points}"></div></div>`;
}
function viewBuilder(tid){
  const t=testById(tid);if(!t){location.hash='program';return null}setProg(t.program);const st=stOf(tid);
  return shell(`<div class="bbar"><a class="btn sm ghost" href="#m-${t.stageId}">← Kembali</a><b class="hd">Pembuat Soal · ${esc(t.name)}</b><span class="sp"></span><span id="savest" class="savest ok">✓ Tersimpan</span><a class="btn sm" href="#tq-${tid}">👁 Preview</a></div>
  <div class="panel pg"><h3>Passing Grade &amp; Percobaan</h3><p class="sub">Nilai minimum (skala 1000) agar peserta dinyatakan lulus.</p>
    <div class="grid2"><div><label class="f">Passing grade</label><div class="inl"><input class="i pts" type="number" min="0" max="1000" data-s="pass" value="${st.pass}"><span>/ 1000</span></div></div>
    <div><label class="f">Maksimal percobaan per peserta</label><input class="i pts" type="number" min="1" max="10" data-s="maxAttempts" value="${st.maxAttempts}"></div></div></div>
  <div class="panel pg"><h3>ⓘ Petunjuk Pengerjaan</h3><textarea class="i" data-s="instruction" style="min-height:130px">${esc(st.instruction)}</textarea><p class="sub" style="margin:0">Otomatis tersimpan setiap kali Anda mengetik.</p></div>
  <div class="panel pg"><h3>⏳ Waktu Pengerjaan</h3><div class="inl"><label class="sw"><span>Aktifkan timer</span><input type="checkbox" data-s="timerOn" ${st.timerOn?'checked':''}><i></i></label><input class="i pts" type="number" min="1" max="600" data-s="minutes" value="${st.minutes}" ${st.timerOn?'':'disabled'}><span>menit</span></div></div>
  <div class="panel pg"><h3>🤖 Kriteria Umum Penilaian AI</h3><p class="sub">Dipakai bila soal uraian tidak punya kriteria sendiri.</p><textarea class="i" data-s="criteria" style="min-height:70px" placeholder="Mis. nilai ketepatan konsep, kelengkapan, dan kejelasan bahasa">${esc(st.criteria)}</textarea></div>
  <div class="panel pg"><div class="qtop"><div><h3>Pertanyaan</h3><p class="sub" id="qsum" style="margin:0"></p></div><div><button class="btn sm beret" id="addMc">+ Pilihan Ganda</button> <button class="btn sm" id="addEs">+ Uraian</button></div></div><div id="qlist"></div></div>`,{});
}
function bindBuilder(tid){
  const t=testById(tid),st=stOf(tid);
  const sum=()=>{const q=qsOf(tid);const mc=q.filter(x=>x.type==='mc').length;const miss=q.filter(x=>x.type==='mc'&&x.correct<0).length;
    $('#qsum').textContent=`${mc} pilihan ganda · ${q.length-mc} uraian · total ${q.reduce((a,b)=>a+(+b.points||0),0)} poin${miss?` · ${miss} soal belum punya kunci (tidak ikut dinilai)`:''}`};
  const list=()=>{const q=qsOf(tid);$('#qlist').innerHTML=q.map((x,i)=>qCard(x,i,q.length)).join('')||'<p class="empty" style="color:#667058">Belum ada soal. Tambahkan pilihan ganda atau uraian.</p>';sum()};
  list();
  document.querySelectorAll('[data-s]').forEach(el=>{const h=()=>{const k=el.dataset.s;
    if(el.type==='checkbox'){st[k]=el.checked;const m=document.querySelector('[data-s=minutes]');if(m)m.disabled=!el.checked}
    else if(el.type==='number'){let v=Number(el.value);if(!isFinite(v))return;st[k]=Math.round(v)}else st[k]=el.value;autosave()};el.oninput=h;el.onchange=h});
  $('#addMc').onclick=()=>{qsOf(tid).push({id:'q'+uid(),type:'mc',text:'',options:['','','',''],correct:-1,points:4,rubric:''});persistTr();list();$('#qlist').lastElementChild?.scrollIntoView({block:'center'})};
  $('#addEs').onclick=()=>{qsOf(tid).push({id:'e'+uid(),type:'essay',text:'',options:[],correct:-1,points:10,rubric:''});persistTr();list();$('#qlist').lastElementChild?.scrollIntoView({block:'center'})};
  const ql=$('#qlist');
  const find=el=>{const c=el.closest('.qcard');return c?qsOf(tid).find(x=>x.id===c.dataset.q):null};
  ql.addEventListener('input',e=>{const q=find(e.target);if(!q)return;const f=e.target.dataset.f;
    if(f==='text')q.text=e.target.value;else if(f==='rubric')q.rubric=e.target.value;else if(f==='opt')q.options[+e.target.dataset.k]=e.target.value;else if(f==='points'){q.points=Math.max(1,Math.round(Number(e.target.value))||1);sum()}else return;autosave()});
  ql.addEventListener('change',e=>{const q=find(e.target);if(q&&e.target.dataset.f==='correct'){q.correct=+e.target.value;autosave();const c=e.target.closest('.qcard');const w=c.querySelector('.badge.fail');if(w)w.remove();sum()}});
  ql.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const q=find(b);if(!q)return;const arr=qsOf(tid),i=arr.indexOf(q),a=b.dataset.act;
    if(a==='up'&&i>0)[arr[i-1],arr[i]]=[arr[i],arr[i-1]];
    else if(a==='down'&&i<arr.length-1)[arr[i+1],arr[i]]=[arr[i],arr[i+1]];
    else if(a==='del'){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Hapus?';setTimeout(()=>{if(b.isConnected){b.dataset.arm='0';b.textContent='✕'}},2500);return}arr.splice(i,1)}
    else if(a==='addopt'&&q.options.length<6)q.options.push('');
    else if(a==='delopt'&&q.options.length>2){const k=+b.dataset.k;q.options.splice(k,1);if(q.correct===k)q.correct=-1;else if(q.correct>k)q.correct--}
    else return;persistTr();list()});
}

/* ---------- Lihat peserta & nilai ---------- */
function viewScores(tid){
  const t=testById(tid);if(!t){location.hash='program';return null}setProg(t.program);const st=stOf(tid);
  const people=participantsOf(t.program);const qs=qsOf(tid);const hasEs=qs.some(q=>q.type==='essay');
  const rows=people.map(p=>{
    const s=statusOf(tid,p.username),at=attemptsOf(tid,p.username);
    if(!s.b)return `<div class="tr-sc"><div class="circ none">–</div><div class="who"><b>${esc(p.username)}</b><small>Belum mengerjakan</small></div></div>`;
    const a=s.b.a,r=s.b.r;
    return `<div class="tr-sc" data-u="${esc(p.username)}"><div class="circ ${s.k}">${Math.round(r.score)}</div>
     <div class="who"><b>${esc(p.username)}</b><small>Disubmit: ${esc(new Date(a.at).toLocaleString('id-ID'))} <span class="chip">Percobaan ${at.length} dari ${st.maxAttempts}</span></small></div>
     <span class="badge ${s.k}">${esc(s.t)}</span><button class="btn sm ghost" data-xp="ans" data-u="${esc(p.username)}">Jawaban ⌄</button><button class="btn sm ghost" data-xp="his" data-u="${esc(p.username)}">Riwayat ⌄</button>
     <div class="xp" id="xp-${esc(p.username)}" hidden></div></div>`}).join('');
  return shell(`<div class="tr-banner"><h2>${esc(t.name)}</h2><p>${people.length} peserta · ${qs.length} soal · batas lulus ${st.pass}/1000</p>
    <div class="acts"><button class="btn sm light" id="csv">⇩ Salin CSV</button><button class="btn sm light" id="acc">${st.access?'✔ Akses Peserta: ON':'✖ Akses Peserta: OFF'}</button>${hasEs&&t.ai?'<button class="btn sm light" id="aiAll">🤖 Nilai semua uraian dengan AI</button>':''}</div></div>
    ${hasEs?`<div class="note" style="background:#efe9f7;border-color:#cdb8e3;color:#4f2470">Pilihan ganda dinilai otomatis. Soal uraian dinilai dengan AI${t.ai?'':' (AI Grading sedang OFF pada metode ini)'} atau diisi manual per jawaban.</div>`:''}
    ${qs.some(q=>q.type==='mc'&&q.correct<0)?'<div class="note">Ada soal pilihan ganda yang belum punya kunci jawaban, sehingga belum ikut dinilai. Atur di menu Buat Soal.</div>':''}
    <div id="srows">${rows||'<p class="empty" style="color:#667058">Belum ada peserta di program ini.</p>'}</div>`,{back:'m-'+t.stageId});
}
function answerDetail(t,u,a){
  const qs=qsOf(t.id),r=computeResult(t.id,a.answers,a.grades);
  return qs.map((q,i)=>{const b=r.byQ[q.id],ans=a.answers[q.id];
    if(q.type==='mc'){const nokey=q.correct<0;return `<div class="ad"><b>${i+1}. ${esc(q.text).replace(/\n/g,'<br>')}</b><div>Jawaban: ${ans==null?'<i>kosong</i>':LET[ans]+'. '+esc(q.options[ans]||'')} ${nokey?'<span class="badge pend">tanpa kunci</span>':b.ok?'<span class="badge pass">benar</span>':`<span class="badge fail">salah</span> <small>kunci: ${LET[q.correct]}. ${esc(q.options[q.correct]||'')}</small>`}</div></div>`}
    const g=a.grades&&a.grades[q.id];
    return `<div class="ad es" data-qid="${esc(q.id)}" data-aid="${esc(a.id)}"><b>${i+1}. ${esc(q.text)}</b><div class="ans">${ans?esc(ans):'<i>Tidak dijawab</i>'}</div>
      ${ans?`<div class="gr"><input class="i pts" type="number" step="0.5" min="0" max="${q.points}" placeholder="0–${q.points}" value="${g&&typeof g.earned==='number'?g.earned:''}" data-gs><span>/ ${q.points}</span><input class="i" placeholder="Catatan (opsional)" data-gf value="${esc(g?g.feedback||'':'')}"><button class="btn sm" data-save>Simpan</button>${t.ai?'<button class="btn sm beret" data-ai1>🤖 Nilai AI</button>':''}</div>
      ${g?`<small class="muted">${g.by==='ai'?'Dinilai AI':'Dinilai manual'}${g.feedback?': '+esc(g.feedback):''}</small>`:'<small class="muted">Belum dinilai.</small>'}`:''}</div>`}).join('');
}
function bindScores(tid){
  const t=testById(tid),st=stOf(tid);
  $('#acc').onclick=()=>{st.access=!st.access;persistTr();render()};
  $('#csv').onclick=()=>{const qs=qsOf(tid);const head=['Username','Skor (0-1000)','Status','Percobaan','Waktu submit'];
    const lines=[head.join(',')];participantsOf(t.program).forEach(p=>{const s=statusOf(tid,p.username);lines.push([p.username,s.b?Math.round(s.b.r.score):'',s.t,attemptsOf(tid,p.username).length,s.b?s.b.a.at:''].map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(','))});
    openModal(`<div class="box"><button class="x" data-close>✕</button><div class="in"><h2 style="font-size:22px">Data nilai (CSV)</h2><p class="sub">Salin lalu tempel ke Excel/Spreadsheet.</p><textarea class="i" id="csvt" readonly style="min-height:200px;font-family:monospace">${esc(lines.join('\n'))}</textarea><button class="btn beret" id="cpy">Salin</button></div></div>`);
    $('#csvt').select();$('#cpy').onclick=()=>{try{navigator.clipboard.writeText($('#csvt').value).then(()=>toast('Tersalin'),()=>toast('Pilih teks lalu salin manual'))}catch{toast('Pilih teks lalu salin manual')}}};
  const gradeOne=async(a,q)=>{const d=await api('POST','/api/training/ai-grade',{attemptId:a.id,qid:q.id});a.grades=a.grades||{};a.grades[q.id]=d.grade};
  const aa=$('#aiAll');if(aa)aa.onclick=async()=>{aa.disabled=true;let n=0,err='';
    for(const p of participantsOf(t.program)){const s=statusOf(tid,p.username);if(!s.b)continue;const a=s.b.a;
      for(const q of qsOf(tid).filter(x=>x.type==='essay')){const ans=String(a.answers[q.id]||'').trim();if(!ans||(a.grades&&a.grades[q.id]))continue;
        try{toast('Menilai '+p.username+' (uraian)…');await gradeOne(a,q);n++}catch(e){if(authFail(e))return;err=e.message;break}}
      if(err)break}
    toast(err?('Berhenti: '+err):n?`${n} jawaban uraian dinilai`:'Tidak ada jawaban uraian yang perlu dinilai');render()};
  const openX=(btn)=>{const u=btn.dataset.u,box=document.getElementById('xp-'+u),kind=btn.dataset.xp;
    if(!box.hidden&&box.dataset.k===kind){box.hidden=true;return}
    box.dataset.k=kind;box.hidden=false;
    if(kind==='ans'){const b=bestOf(tid,u);box.innerHTML=answerDetail(t,u,b.a);bindDetail(box,b.a)}
    else box.innerHTML=attemptsOf(tid,u).map((a,i)=>{const r=resOf(a);return `<div class="ad"><b>Percobaan ${i+1}</b> · ${esc(new Date(a.at).toLocaleString('id-ID'))} · skor <b>${Math.round(r.score)}</b>${r.pending?' <span class="badge pend">uraian menunggu nilai</span>':''}</div>`}).join('')};
  document.querySelectorAll('[data-xp]').forEach(b=>b.onclick=()=>openX(b));
  function bindDetail(box,a){box.querySelectorAll('.es').forEach(el=>{const q=qsOf(tid).find(x=>x.id===el.dataset.qid);
    const sv=el.querySelector('[data-save]');if(sv)sv.onclick=async()=>{const v=Number(el.querySelector('[data-gs]').value);if(!isFinite(v)||el.querySelector('[data-gs]').value===''){toast('Isi skor 0–'+q.points);return}
      const fb=el.querySelector('[data-gf]').value.trim();try{await api('PUT','/api/training/grade',{attemptId:a.id,qid:q.id,earned:v,feedback:fb});a.grades=a.grades||{};a.grades[q.id]={earned:Math.min(q.points,Math.max(0,v)),feedback:fb,by:'manual'};toast('Nilai disimpan');keep(a)}catch(e){authFail(e)||toast(e.message)}};
    const ai=el.querySelector('[data-ai1]');if(ai)ai.onclick=async()=>{ai.disabled=true;ai.textContent='Menilai…';try{await gradeOne(a,q);toast('Dinilai AI');keep(a)}catch(e){if(authFail(e))return;toast(e.message);ai.disabled=false;ai.textContent='🤖 Nilai AI'}}})}
  function keep(a){const u=a.username;render();setTimeout(()=>{const b=document.querySelector(`[data-xp=ans][data-u="${CSS.escape(u)}"]`);if(b)openX(b)},0)}
}

/* ---------- Kerjakan / preview ---------- */
const qz={tid:null,answers:{},endAt:0,timerId:null,done:null,preview:false};
function viewQuiz(tid){
  const t=testById(tid);if(!t){location.hash='program';return null}setProg(t.program);const st=stOf(tid),qs=qsOf(tid),mgr=isMgr();
  const back='m-'+t.stageId;
  if(!mgr){const a=attemptsOf(tid,me.username);
    if(!st.access)return shell(`<div class="welcome"><h2>${esc(t.name)}</h2><p>Tes ini belum dibuka oleh pengelola.</p></div>`,{back});
    if(a.length>=st.maxAttempts&&!(qz.done&&qz.tid===tid))return shell(`<div class="welcome"><h2>${esc(t.name)}</h2><p>Percobaan Anda sudah habis.</p></div>`,{back})}
  if(qz.done&&qz.tid===tid){const r=qz.done;return shell(`<div class="welcome"><h2>${qz.preview?'Hasil Preview':'Jawaban terkirim'}</h2><p>${esc(t.name)}</p></div>
    <div class="tr-res"><div class="circ ${r.pending?'pend':r.score>=st.pass?'pass':'fail'} big">${Math.round(r.score)}</div><div><b>Skor sementara: ${Math.round(r.score)} / 1000</b><p>Pilihan ganda benar: ${r.mcOk} dari ${r.mcN}${r.skipped?` (${r.skipped} soal belum punya kunci, tidak dihitung)`:''}.</p>
    ${r.pending?`<p>${r.pending} jawaban uraian menunggu penilaian.</p>`:''}${qz.preview?'<p class="muted">Mode preview: jawaban tidak disimpan.</p>':''}</div></div>
    <a class="btn" href="#${back}" style="margin-top:18px">Selesai</a>`,{});}
  if(qz.tid!==tid){qz.tid=tid;qz.answers={};qz.done=null;qz.preview=mgr;qz.started=true;qz.endAt=st.timerOn?Date.now()+st.minutes*60000:0}
  return shell(`${mgr?'<div class="prevbar">Mode Preview — jawaban tidak akan disimpan</div>':''}
  <div class="welcome" style="margin-top:20px"><h2>${esc(t.name)}</h2></div>
  <div class="panel pg" style="border-left:5px solid var(--beret)"><h3>ⓘ Petunjuk Pengerjaan</h3><div style="white-space:pre-wrap">${esc(st.instruction)}</div></div>
  ${qs.map((q,i)=>`<div class="qcard qz" data-q="${esc(q.id)}"><div class="qh"><span class="qn">${i+1}</span><span class="badge ${q.type==='mc'?'pass':'pend'}">${q.type==='mc'?'Pilihan Ganda':'Uraian'}</span></div>
    <div class="qt">${esc(q.text).replace(/\n/g,'<br>')}</div>
    ${q.type==='mc'?q.options.map((o,k)=>`<label class="qo"><input type="radio" name="a-${esc(q.id)}" value="${k}"><i></i><b>${LET[k]}.</b><span>${esc(o)}</span></label>`).join(''):`<textarea class="i" data-es placeholder="Tulis jawaban Anda di sini…" style="min-height:130px"></textarea>`}</div>`).join('')||'<p class="empty" style="color:#667058">Belum ada soal.</p>'}
  <div class="qbar"><div><b id="qcount">0 dari ${qs.length} soal dijawab</b>${st.timerOn?'<div id="qtimer" class="tm">⏱ Waktu tersisa: --:--</div>':''}</div><button class="btn beret" id="sub">${mgr?'Selesai Preview':'Kirim Jawaban'}</button></div>`,{back});
}
function bindQuiz(tid){
  if(qz.done&&qz.tid===tid)return;
  const t=testById(tid),st=stOf(tid),qs=qsOf(tid),mgr=isMgr();if(!$('#sub'))return;
  const count=()=>{const n=qs.filter(q=>String(qz.answers[q.id]??'').trim()!=='').length;$('#qcount').textContent=`${n} dari ${qs.length} soal dijawab`;return n};
  document.querySelectorAll('.qz').forEach(c=>{const q=qs.find(x=>x.id===c.dataset.q);
    c.querySelectorAll('input[type=radio]').forEach(r=>r.onchange=()=>{qz.answers[q.id]=+r.value;count()});
    const ta=c.querySelector('[data-es]');if(ta)ta.oninput=()=>{qz.answers[q.id]=ta.value;count()}});
  let sending=false;
  const finish=async(auto)=>{if(sending)return;sending=true;let r;
    if(mgr){r=computeResult(tid,qz.answers,{})}
    else{try{const d=await api('POST','/api/training/attempts',{testId:tid,answers:qz.answers});r=d.r;try{await loadTraining()}catch{}}
      catch(e){sending=false;if(authFail(e))return;toast(e.message);if(auto){clearInterval(qz.timerId);qz.timerId=null}return}}
    clearInterval(qz.timerId);qz.timerId=null;
    qz.done=r;qz.started=false;if(auto)toast('Waktu habis. Jawaban dikirim otomatis.');render()};
  $('#sub').onclick=()=>{const n=count();
    if(n<qs.length&&!mgr){openModal(`<div class="box"><button class="x" data-close>✕</button><div class="in"><h2 style="font-size:22px">Kirim jawaban?</h2><p style="margin:10px 0 16px">Masih ada ${qs.length-n} soal yang belum dijawab. Jawaban yang sudah dikirim tidak dapat diubah.</p><button class="btn beret" id="yes">Ya, kirim</button> <button class="btn ghost" data-close>Periksa lagi</button></div></div>`);$('#yes').onclick=()=>{closeModal();finish(false)}}
    else finish(false)};
  const runTimer=()=>{const tick=()=>{const ms=qz.endAt-Date.now();if(ms<=0){finish(true);return}const s=Math.ceil(ms/1000);const el=$('#qtimer');if(el)el.textContent='⏱ Waktu tersisa: '+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};tick();clearInterval(qz.timerId);qz.timerId=setInterval(tick,1000)};
  if(mgr){if(st.timerOn)runTimer()}
  else api('POST','/api/training/start',{testId:tid}).then(d=>{if(d.remaining!=null)qz.endAt=Date.now()+d.remaining*1000;if(st.timerOn)runTimer()}).catch(e=>{authFail(e)||toast(e.message)});
}

/* ---------- admin dashboard ---------- */
function viewAdmin(){
  return shell(`
  <div class="welcome"><h2>Selamat datang, ${esc(me.username)}!</h2><p>Kelola isi beranda website dan akses anggota Menwa Pasopati.</p></div>
  <h3 class="rib">Menu Admin</h3>
  <div class="tiles">
    <a class="tile" href="#admin-edit" data-sec="site"><div class="ic">✎</div><h4>Edit Beranda</h4><p>Kontak, media sosial, foto lokasi, pendaftaran, komandan & visi</p><span class="go">Buka →</span></a>
    <a class="tile" href="#admin-edit" data-sec="news"><div class="ic">▤</div><h4>Kelola Berita</h4><p>Unggah berita; sampulnya otomatis tampil sebagai kartu di beranda</p><span class="go">Buka →</span></a>
    <a class="tile" href="#admin-edit" data-sec="ann"><div class="ic">⚑</div><h4>Pengumuman & Event</h4><p>Isi daftar pengumuman dan jadwal kegiatan</p><span class="go">Buka →</span></a>
    <a class="tile" href="#admin-users"><div class="ic">☰</div><h4>Kelola User</h4><p>Tambah, ubah, atau hapus akses anggota dan developer</p><span class="go">Buka →</span></a>
  </div>`);
}
let editSec='site';
function bindAdmin(){document.querySelectorAll('[data-sec]').forEach(a=>a.onclick=()=>{editSec=a.dataset.sec})}

/* ---------- admin: edit konten ---------- */
const val=(root,n)=>{const e=root.querySelector(`[name="${n}"]`);return e?e.value.trim():''};
function uploader(id,url,round){return `<div class="upl"><div class="pv ${round?'round':''}" id="pv-${id}" style="background-image:url('${(url||'').replace(/'/g,'%27')}')"></div><div><input type="file" accept="image/*" id="file-${id}"><div style="font-size:12.5px;color:#667058;margin-top:4px">JPG/PNG. Otomatis dikecilkan.</div>${url?`<button type="button" class="btn sm danger" id="clr-${id}" style="margin-top:8px">Hapus foto</button>`:''}</div></div>`}

function extraInput(id,n){return `<label class="f">Foto dokumentasi tambahan (opsional, bisa lebih dari satu)</label><input type="file" accept="image/*" multiple id="${id}" style="margin-bottom:6px">${n?`<div style="font-size:13px;color:#667058;margin-bottom:8px">${n} foto tambahan tersimpan. Pilih file baru untuk menggantinya. <button type="button" class="btn sm danger" id="${id}-clr">Hapus semua</button></div>`:''}<div style="margin-bottom:16px"></div>`}
function viewEdit(){
  const tabs=[['site','Kontak & Sosmed'],['hero','Foto Lokasi'],['reg','Pendaftaran'],['news','Berita'],['ann','Pengumuman'],['ev','Event'],['cmd','Komandan & Visi']];
  const s=DB.site;let body='';
  if(editSec==='site'||!tabs.find(t=>t[0]===editSec)){
    editSec=editSec==='site'?'site':editSec;
  }
  if(editSec==='site') body=`<div class="panel"><h3>Kontak</h3><p class="sub">Tampil di bilah atas dan footer beranda.</p><form id="f-site">
    <div class="grid2"><div><label class="f">Telepon</label><input class="i" name="phone" value="${esc(s.phone)}"></div><div><label class="f">WhatsApp Humas</label><input class="i" name="wa" value="${esc(s.wa)}"></div>
    <div><label class="f">Email</label><input class="i" name="email" value="${esc(s.email)}"></div><div><label class="f">Email SSO</label><input class="i" name="emailSso" value="${esc(s.emailSso)}"></div><div><label class="f">Alamat</label><input class="i" name="address" value="${esc(s.address)}"></div>
    <div><label class="f">Teks tautan informasi</label><input class="i" name="infoLabel" value="${esc(s.infoLabel)}"></div><div><label class="f">URL tautan informasi (https://)</label><input class="i" name="infoLink" value="${esc(s.infoLink)}"></div></div>
    <label class="f">Jam kerja / jadwal latihan</label><input class="i" name="hours" value="${esc(s.hours)}">
    <h3 style="margin:8px 0 12px">Media Sosial</h3><p class="sub">Isi URL lengkap (https://…). Ikon hanya tampil bila diisi.</p>
    <div class="grid2"><div><label class="f">Facebook</label><input class="i" name="facebook" value="${esc(s.social.facebook)}" placeholder="https://facebook.com/…"></div><div><label class="f">Instagram</label><input class="i" name="instagram" value="${esc(s.social.instagram)}" placeholder="https://instagram.com/…"></div>
    <div><label class="f">TikTok</label><input class="i" name="tiktok" value="${esc(s.social.tiktok)}" placeholder="https://tiktok.com/@…"></div><div><label class="f">Twitter / X</label><input class="i" name="twitter" value="${esc(s.social.twitter)}" placeholder="https://x.com/…"></div>
    <div><label class="f">Email (ikon surat)</label><input class="i" name="semail" value="${esc(s.social.email)}"></div></div>
    <h3 style="margin:8px 0 12px">Nama Akun (ditampilkan di footer)</h3><div class="grid2">${[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['twitter','Twitter / X']].map(([k,l])=>`<div><label class="f">${l}</label><input class="i" name="n_${k}" value="${esc((s.socialNames||{})[k])}"></div>`).join('')}</div>
    <button class="btn beret" type="submit">Simpan</button></form></div>`;
  if(editSec==='hero') body=`<div class="panel"><h3>Foto Lokasi Menwa (Hero Beranda)</h3><p class="sub">Foto besar di bagian paling atas beranda. Kosongkan untuk memakai ilustrasi peta & kompas.</p><form id="f-hero">
    ${uploader('hero',safeImg(s.heroImage))}
    <label class="f">Judul</label><input class="i" name="heroTitle" value="${esc(s.heroTitle)}">
    <label class="f">Sub judul</label><textarea class="i" name="heroSub">${esc(s.heroSub)}</textarea>
    <label class="f">Keterangan lokasi</label><input class="i" name="heroLoc" value="${esc(s.heroLoc)}">
    <button class="btn beret" type="submit">Simpan</button></form></div>`;
  if(editSec==='reg') body=`<div class="panel"><h3>Informasi Pendaftaran Anggota Baru</h3><form id="f-reg">
    <label class="f">Judul</label><input class="i" name="regTitle" value="${esc(s.regTitle)}">
    <label class="f">Keterangan</label><textarea class="i" name="regText">${esc(s.regText)}</textarea>
    <div class="grid2"><div><label class="f">Teks tombol (kosongkan untuk menyembunyikan)</label><input class="i" name="regBtn" value="${esc(s.regBtn)}"></div><div><label class="f">URL tombol (https://)</label><input class="i" name="regLink" value="${esc(s.regLink)}"></div></div>
    <button class="btn beret" type="submit">Simpan</button></form></div>`;
  if(editSec==='news') body=`<div class="panel"><h3>Tambah Berita</h3><p class="sub">Gambar sampul akan menjadi kartu di beranda. Kartu baru muncul otomatis.</p><form id="f-news">
    <label class="f">Judul berita</label><input class="i" name="title" required>
    <div class="grid2"><div><label class="f">Tanggal</label><input class="i" type="date" name="date" value="${today()}"></div><div><label class="f">Penulis</label><input class="i" name="author" value="humas"></div></div>
    ${uploader('newscover','')}${extraInput('extra-new',0)}
    <label class="f">Isi berita</label><textarea class="i" name="body" style="min-height:140px"></textarea>
    <button class="btn beret" type="submit">Terbitkan</button></form></div>
    <div class="panel"><h3>Daftar Berita (${DB.news.length})</h3>${[...DB.news].sort((a,b)=>b.date.localeCompare(a.date)).map(n=>`<div class="row"><div class="th" style="background-image:url('${coverOf(n).replace(/'/g,'%27')}')"></div><div class="tx"><b>${esc(n.title)}</b><small>${esc(fmtDate(n.date))} · ${esc(n.author)}</small></div><button class="btn sm ghost" data-editnews="${n.id}">Ubah</button><button class="btn sm danger" data-delnews="${n.id}">Hapus</button></div>`).join('')||'<p class="empty" style="color:#667058">Belum ada berita.</p>'}</div>`;
  if(editSec==='ann') body=`<div class="panel"><h3>Tambah Pengumuman</h3><form id="f-ann"><label class="f">Judul pengumuman</label><input class="i" name="title" required>
    <label class="f">Tanggal & jam</label><input class="i" type="datetime-local" name="dt" value="${new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16)}"><button class="btn beret" type="submit">Tambah</button></form></div>
    <div class="panel"><h3>Daftar Pengumuman</h3>${[...DB.ann].sort((a,b)=>b.dt.localeCompare(a.dt)).map(a=>`<div class="row"><div class="tx"><b>${esc(a.title)}</b><small>${esc(fmtDT(a.dt))}</small></div><button class="btn sm danger" data-delann="${a.id}">Hapus</button></div>`).join('')||'<p class="empty" style="color:#667058">Kosong.</p>'}</div>`;
  if(editSec==='ev') body=`<div class="panel"><h3>Tambah Event / Kegiatan</h3><form id="f-ev"><div class="grid2"><div><label class="f">Tanggal</label><input class="i" type="date" name="date" required></div><div><label class="f">Nama kegiatan</label><input class="i" name="title" required></div></div><button class="btn beret" type="submit">Tambah</button></form></div>
    <div class="panel"><h3>Daftar Event</h3>${[...DB.events].sort((a,b)=>b.date.localeCompare(a.date)).map(a=>`<div class="row"><div class="tx"><b>${esc(a.title)}</b><small>${esc(fmtDate(a.date))}</small></div><button class="btn sm danger" data-delev="${a.id}">Hapus</button></div>`).join('')||'<p class="empty" style="color:#667058">Kosong.</p>'}</div>`;
  if(editSec==='cmd'){const c=s.commander;body=`<div class="panel"><h3>Komandan & Visi</h3><p class="sub">Tampil di bagian paling bawah beranda.</p><form id="f-cmd">
    ${uploader('cmd',safeImg(c.photo),true)}
    <div class="grid2"><div><label class="f">Nama komandan</label><input class="i" name="name" value="${esc(c.name)}"></div><div><label class="f">Jabatan</label><input class="i" name="rank" value="${esc(c.rank)}"></div></div>
    <label class="f">Judul visi</label><input class="i" name="topic" value="${esc(c.topic)}">
    <label class="f">Kutipan visi</label><textarea class="i" name="quote" style="min-height:130px">${esc(c.quote)}</textarea>
    <button class="btn beret" type="submit">Simpan</button></form></div>`}
  return shell(`<div class="welcome"><h2>Edit Beranda</h2><p>Perubahan langsung tampil di beranda. <a href="#home" style="color:var(--beret)">Lihat beranda →</a></p></div>
    <div class="tabs">${tabs.map(([k,l])=>`<button data-et="${k}" class="${editSec===k?'on':''}">${l}</button>`).join('')}</div>${body}`,{back:(me.role==='admin'?'admin':'dashboard')});
}
function bindEdit(){
  document.querySelectorAll('[data-et]').forEach(b=>b.onclick=()=>{editSec=b.dataset.et;render()});
  const pending={};
  const hookUp=(id,onset)=>{const f=$('#file-'+id);if(!f)return;
    f.onchange=async()=>{if(!f.files[0])return;toast('Mengunggah foto…');try{const u=await uploadImage(f.files[0],id==='cmd'?700:1600);pending[id]=u;$('#pv-'+id).style.backgroundImage=`url('${u}')`;onset&&onset(u)}catch(err){authFail(err)||toast(err.message)}};
    const c=$('#clr-'+id);if(c)c.onclick=()=>{pending[id]='';$('#pv-'+id).style.backgroundImage='';toast('Foto akan dihapus saat disimpan')};};
  const persist=async(m,keys)=>{try{await saveKeys(keys||['site']);toast(m||'Tersimpan');return true}catch(e){if(!authFail(e))toast(e.message);try{await loadData()}catch{}return false}};
  const s=DB.site;
  let f;
  if(f=$('#f-site'))f.onsubmit=async e=>{e.preventDefault();const f=e.target;['phone','wa','email','emailSso','address','infoLabel','infoLink','hours'].forEach(k=>s[k]=val(f,k));s.socialNames=s.socialNames||{};['instagram','facebook','tiktok','twitter'].forEach(k=>s.socialNames[k]=val(f,'n_'+k));
    const l=val(f,'infoLink');if(l&&!/^https:\/\//.test(l)){toast('URL harus diawali https://');return}
    for(const k of['facebook','instagram','tiktok','twitter']){const v=val(f,k);if(v&&!/^https:\/\//.test(v)){toast(k+': URL harus diawali https://');return}s.social[k]=v}
    s.social.email=val(f,'semail');await persist('Tersimpan',['site'])};
  if(f=$('#f-hero')){hookUp('hero');f.onsubmit=async e=>{e.preventDefault();const f=e.target;['heroTitle','heroSub','heroLoc'].forEach(k=>s[k]=val(f,k));if('hero' in pending)s.heroImage=pending.hero;if(await persist('Tersimpan',['site']))render()}}
  if(f=$('#f-reg'))f.onsubmit=async e=>{e.preventDefault();const f=e.target;['regTitle','regText','regBtn','regLink'].forEach(k=>s[k]=val(f,k));if(s.regLink&&!/^https:\/\//.test(s.regLink)){toast('URL harus diawali https://');return}await persist('Tersimpan',['site'])};
  if(f=$('#f-cmd')){hookUp('cmd');f.onsubmit=async e=>{e.preventDefault();const f=e.target;['name','rank','topic','quote'].forEach(k=>s.commander[k]=val(f,k));if('cmd' in pending)s.commander.photo=pending.cmd;if(await persist('Tersimpan',['site']))render()}}
  if(f=$('#f-news')){hookUp('newscover');f.onsubmit=async e=>{e.preventDefault();const f=e.target;const ex=$('#extra-new');const photos=[];for(const fl of [...(ex.files||[])].slice(0,6)){try{photos.push(await uploadImage(fl,1200))}catch{}}
    DB.news.push({id:uid(),title:val(f,'title'),date:val(f,'date')||today(),author:val(f,'author')||'humas',cover:pending.newscover||'',photos,body:val(f,'body')});if(await persist('Berita diterbitkan',['news']))render()}}
  document.querySelectorAll('[data-delnews]').forEach(b=>b.onclick=async()=>{DB.news=DB.news.filter(n=>n.id!==b.dataset.delnews);if(await persist('Berita dihapus',['news']))render()});
  document.querySelectorAll('[data-editnews]').forEach(b=>b.onclick=()=>{
    const n=DB.news.find(x=>x.id===b.dataset.editnews);if(!n)return;
    openModal(`<div class="box"><button class="x" data-close>✕</button><div class="in"><h2 style="font-size:22px">Ubah Berita</h2><form id="f-en" style="margin-top:16px"><label class="f">Judul</label><input class="i" name="title" value="${esc(n.title)}" required>
      <div class="grid2"><div><label class="f">Tanggal</label><input class="i" type="date" name="date" value="${esc(n.date)}"></div><div><label class="f">Penulis</label><input class="i" name="author" value="${esc(n.author)}"></div></div>
      ${uploader('editcover',n.cover&&n.cover!=='MAP'?safeImg(n.cover):'')}${extraInput('extra-edit',(n.photos||[]).length)}<label class="f">Isi</label><textarea class="i" name="body" style="min-height:140px">${esc(n.body)}</textarea><button class="btn beret" type="submit">Simpan perubahan</button></form></div></div>`);
    let nc;const ff=$('#file-editcover');if(ff)ff.onchange=async()=>{if(ff.files[0]){toast('Mengunggah foto…');try{nc=await uploadImage(ff.files[0],1600)}catch(err){authFail(err)||toast(err.message);return}$('#pv-editcover').style.backgroundImage=`url('${nc}')`}};
    const cl=$('#clr-editcover');if(cl)cl.onclick=()=>{nc='';$('#pv-editcover').style.backgroundImage=''};
    let clrEx=false;const ce=$('#extra-edit-clr');if(ce)ce.onclick=()=>{clrEx=true;ce.textContent='Akan dihapus';};
    $('#f-en').onsubmit=async e=>{e.preventDefault();const g=e.target;n.title=val(g,'title');n.date=val(g,'date')||n.date;n.author=val(g,'author');n.body=val(g,'body');if(nc!==undefined)n.cover=nc;
      const exf=[...($('#extra-edit').files||[])].slice(0,6);if(exf.length){const ph=[];for(const fl of exf){try{ph.push(await uploadImage(fl,1200))}catch{}}n.photos=ph}else if(clrEx)n.photos=[];
      if(await persist('Berita diperbarui',['news'])){closeModal();render()}};
  });
  if(f=$('#f-ann'))f.onsubmit=async e=>{e.preventDefault();const f=e.target;DB.ann.push({id:uid(),title:val(f,'title'),dt:val(f,'dt')});if(await persist('Pengumuman ditambahkan',['ann']))render()};
  document.querySelectorAll('[data-delann]').forEach(b=>b.onclick=async()=>{DB.ann=DB.ann.filter(a=>a.id!==b.dataset.delann);if(await persist('Dihapus',['ann']))render()});
  if(f=$('#f-ev'))f.onsubmit=async e=>{e.preventDefault();const f=e.target;DB.events.push({id:uid(),date:val(f,'date'),title:val(f,'title')});if(await persist('Event ditambahkan',['events']))render()};
  document.querySelectorAll('[data-delev]').forEach(b=>b.onclick=async()=>{DB.events=DB.events.filter(a=>a.id!==b.dataset.delev);if(await persist('Dihapus',['events']))render()});
}

/* ---------- admin: kelola user ---------- */
const ROLES=[['participant','Peserta'],['developer','Developer'],['admin','Admin'],['komandan','Komandan'],['kaur','Kaur']];
const CAN={admin:['participant','developer','admin'],komandan:['participant','developer','admin','kaur','komandan'],kaur:['participant','developer']};
const canManage=r=>!!me&&(CAN[me.role]||[]).includes(r);
const canUsers=()=>!!me&&!!CAN[me.role];
const roleName=r=>(ROLES.find(x=>x[0]===r)||[r,r])[1];
function viewUsers(){
  return shell(`<div class="welcome"><h2>Kelola User</h2><p>Anda dapat mengelola role: ${(CAN[me.role]||[]).map(roleName).join(', ')}. Access Code disimpan terenkripsi (tidak bisa dilihat kembali); isi kolom "Kode baru" bila ingin menggantinya.</p></div>
  <div class="panel"><h3>Tambah User Baru</h3><form id="f-u" class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));align-items:end;gap:0 12px">
    <div><label class="f">Username</label><input class="i" name="u" required minlength="3"></div><div><label class="f">Access Code (min. 6 karakter)</label><input class="i" name="c" required minlength="6"></div>
    <div><label class="f">Program (pisah koma)</label><input class="i" name="p" placeholder="Dasar Kemiliteran"></div>
    <div><label class="f">Role</label><select class="i" name="r">${ROLES.filter(r=>canManage(r[0])).map(r=>`<option value="${r[0]}">${r[1]}</option>`).join('')}</select></div>
    <div><button class="btn beret" type="submit" style="margin-bottom:16px">+ Tambah</button></div></form></div>
  <div class="tablewrap"><table class="t"><thead><tr><th>Username</th><th>Kode baru</th><th>Program</th><th>Role</th><th></th></tr></thead><tbody>
  ${USERS.map(u=>`<tr data-uid="${u.id}"><td><input name="u" value="${esc(u.username)}"></td><td><input name="c" type="password" autocomplete="new-password" placeholder="(tidak diubah)"></td><td><input name="p" value="${esc(u.program)}"></td>
    <td><select name="r">${ROLES.filter(r=>canManage(r[0])).map(r=>`<option value="${r[0]}" ${u.role===r[0]?'selected':''}>${r[1]}</option>`).join('')}</select></td>
    <td style="white-space:nowrap"><button class="btn sm" data-save="${u.id}">Simpan</button> <button class="btn sm danger" data-del="${u.id}">Hapus</button></td></tr>`).join('')}
  </tbody></table></div>`,{back:me.role==='admin'?'admin':'dashboard'});
}
function bindUsers(){
  const done=async m=>{try{await loadUsers();if(me.role!=='admin')await loadTraining();toast(m);render()}catch(e){authFail(e)||toast(e.message)}};
  const oops=e=>{authFail(e)||toast(e.message)};
  $('#f-u').onsubmit=async e=>{e.preventDefault();const f=e.target;
    try{await api('POST','/api/manage/users',{username:val(f,'u'),code:f.querySelector('[name=c]').value,program:val(f,'p'),role:val(f,'r')});await done('User ditambahkan')}catch(err){oops(err)}};
  document.querySelectorAll('[data-save]').forEach(b=>b.onclick=async()=>{const tr=b.closest('tr');
    try{await api('PUT','/api/manage/users/'+b.dataset.save,{username:val(tr,'u'),code:tr.querySelector('[name=c]').value,program:val(tr,'p'),role:val(tr,'r')});await done('Perubahan disimpan')}catch(err){oops(err)}});
  document.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{
    if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Yakin?';setTimeout(()=>{b.dataset.arm='0';b.textContent='Hapus'},2500);return}
    try{await api('DELETE','/api/manage/users/'+b.dataset.del);await done('User dihapus')}catch(err){oops(err)}});
}

/* =========================================================
   ROUTER
   ========================================================= */
let lastTrLoad=Date.now(),trLoading=false;
function render(){
  if(!ready)return;
  const h=(location.hash||'#home').slice(1);
  if(!h.startsWith('tq-')){clearInterval(qz.timerId);qz.timerId=null;qz.tid=null;qz.done=null;qz.started=false}
  if(me&&me.role!=='admin'&&/^(program|m-|ts-)/.test(h)&&!trLoading&&Date.now()-lastTrLoad>4000){trLoading=true;loadTraining().then(()=>{lastTrLoad=Date.now();trLoading=false;render()},()=>{lastTrLoad=Date.now();trLoading=false})}
  const app=$('#app');closeModal();if(scrollFn){window.removeEventListener('scroll',scrollFn);scrollFn=null}
  const set=(html,bind)=>{app.innerHTML=html;bind&&bind();bindShell()};
  switch(h){
    case 'login': if(me){location.hash=me.role==='admin'?'admin':'dashboard';return} set(viewLogin(),bindLogin);break;
    case 'dashboard': if(!guard())return; if(me.role==='admin'){location.hash='admin';return} set(viewDashboard(),bindDashboard);break;
    case 'program': if(!guard())return; if(!curProg||!myPrograms().includes(curProg)){location.hash='dashboard';return} set(viewProgram(),bindProgram);break;
    case 'admin': if(!guard('admin'))return; if(me.role==='komandan'){location.hash='dashboard';return} set(viewAdmin(),bindAdmin);break;
    case 'admin-edit': if(!guard('admin'))return; set(viewEdit(),bindEdit);break;
    case 'admin-users': if(!guard())return; if(!canUsers()){location.hash='dashboard';return}
      if(!usersLoaded){set('<div class="boot">Memuat…</div>');loadUsers().then(()=>render(),e=>{if(!authFail(e)){toast(e.message);usersLoaded=true;render()}});break}
      set(viewUsers(),bindUsers);break;
    default:
      {const m=h.match(/^(m|tb|ts|tq)-(.+)$/);
       if(m){if(!guard())return;const id=m[2],k=m[1];if((k==='tb'||k==='ts')&&!isMgr()){location.hash='dashboard';return}
         const v=k==='m'?viewMethod(id):k==='tb'?viewBuilder(id):k==='ts'?viewScores(id):viewQuiz(id);if(v==null)return;
         set(v,()=>k==='m'?bindMethod(id):k==='tb'?bindBuilder(id):k==='ts'?bindScores(id):bindQuiz(id));break}}
      if(/^(mn|me|mt)-/.test(h)){if(!guard())return;if(routeMaterial(h,set))break;return}
      if(h.startsWith('berita-')){const n=DB.news.find(x=>x.id===h.slice(7));if(n){set(viewArticle(n),bindArticle);break}}
      set(viewHome(),bindHome);
  }
  if(h!==lastHash)window.scrollTo(0,0);
  lastHash=h;
}
let lastHash='';
window.addEventListener('hashchange',render);
(async()=>{
  $('#app').innerHTML='<div class="boot">Memuat…</div>';
  try{await Promise.all([loadData(),loadMe()]);if(me)await loadTraining()}
  catch(e){$('#app').innerHTML='<div class="boot">Tidak bisa terhubung ke server. Muat ulang halaman ini.</div>';return}
  ready=true;render();
})();
