'use strict';
/* =========================================================
   MATERI PELATIHAN (dimuat sebelum app.js; fungsi di sini
   baru dipanggil setelah app.js selesai dimuat)
   ========================================================= */
const MAT_MAX_BYTES=10_000_000;
const MAT_ACCEPT='.pdf,.docx,.pptx,.xlsx,.xls,.jpg,.jpeg,.png';

const matsOf=sid=>((DB.tr.mats||{})[sid]||[]);
const matById=id=>Object.values(DB.tr.mats||{}).flat().find(m=>m.id===id);
const matExt=m=>m.kind==='text'?'BACA':String(m.fileName.split('.').pop()||'FILE').toUpperCase();
const matSize=n=>n<1e6?Math.max(1,Math.round(n/1000))+' KB':(n/1e6).toFixed(1).replace('.',',')+' MB';
const matInfo=m=>m.kind==='text'?'Materi bacaan':matExt(m)+' · '+matSize(m.size);
const matFileUrl=m=>'/api/training/file/'+encodeURIComponent(m.id);
/* semua materi dibuka di dalam website, tidak ada yang langsung diunduh */
const matLink=(m,cls,inner)=>`<a class="${cls}" href="#mt-${esc(m.id)}">${inner}</a>`;

/* ---------- kartu materi pada halaman metode ---------- */
/* Peserta: seluruh kartu bisa diklik. Pengelola: ditambah tombol ubah & hapus. */
function materialCards(sid){
  return matsOf(sid).map(m=>{
    const inner=`<span class="mat-ic">${esc(matExt(m))}</span><span class="mat-tx"><small>MATERI</small><b>${esc(m.title)}</b><span>${esc(matInfo(m))}</span></span><span class="mat-go">Lihat →</span>`;
    if(!isMgr())return matLink(m,'mat-card',inner);
    return `<div class="mat-card mgr">${matLink(m,'mat-open',inner)}${m.kind==='text'?`<a class="ib" href="#me-${esc(m.id)}" title="Ubah materi">✎</a>`:''}<button class="ib dng" data-delm="${esc(m.id)}" title="Hapus materi">✕</button></div>`;
  }).join('');
}
function bindMaterialList(){
  document.querySelectorAll('[data-delm]').forEach(b=>b.onclick=async()=>{
    if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Hapus?';setTimeout(()=>{b.dataset.arm='0';b.textContent='✕'},2500);return}
    b.disabled=true;
    try{await api('DELETE','/api/training/material/'+b.dataset.delm);await loadTraining();toast('Materi dihapus');render()}
    catch(e){authFail(e)||toast(e.message);b.disabled=false}
  });
}

/* ---------- format tulisan menjadi materi ---------- */
/* Teks selalu di-escape dulu, sehingga tidak ada HTML dari penulis yang dijalankan. */
function formatMaterial(src){
  const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
  let out='',list='',para=[];
  const flushP=()=>{if(para.length){out+=`<p>${para.map(inline).join('<br>')}</p>`;para=[]}};
  const closeL=()=>{if(list){out+=`</${list}>`;list=''}};
  const item=(tag,text,num)=>{flushP();if(list!==tag){closeL();out+=`<${tag}>`;list=tag}out+=`<li${num?` value="${num}"`:''}>${inline(text)}</li>`};
  String(src||'').split('\n').forEach(raw=>{
    const l=raw.trim();let m;
    if(!l){flushP();closeL()}
    else if(m=l.match(/^#{1,4}\s+(.*)/)){flushP();closeL();out+=`<h3>${inline(m[1])}</h3>`}
    else if(m=l.match(/^[-•*]\s+(.*)/))item('ul',m[1]);
    else if(m=l.match(/^(\d{1,3})[.)]\s+(.*)/))item('ol',m[2],+m[1]);
    else if(l.length<=60&&/[A-Z]{3}/.test(l)&&l===l.toUpperCase()){flushP();closeL();out+=`<h3>${inline(l)}</h3>`}
    else if(l.length<=60&&l.endsWith(':')){flushP();closeL();out+=`<h4>${inline(l.slice(0,-1))}</h4>`}
    else{closeL();para.push(l)}
  });
  flushP();closeL();return out;
}

/* ---------- halaman tambah / ubah materi ---------- */
function viewMaterialForm(st,m){
  return shell(`<div class="welcome"><h2>${m?'Ubah Materi':'Tambah Materi'}</h2><p>Untuk metode <b>${esc(st.label)}</b>. Materi akan tampil sebagai kartu tersendiri di halaman peserta.</p></div>
  ${m?'':`<div class="mat-modes"><button type="button" data-mode="file" class="on"><b>⇪ Upload File</b><span>Sudah punya PDF, Word, atau PowerPoint</span></button><button type="button" data-mode="text"><b>✎ Tulis Materi</b><span>Ketik di sini, lalu generate</span></button></div>`}
  <div class="panel"><label class="f">Judul materi</label><input class="i" id="mat-title" maxlength="120" placeholder="Mis. Sejarah Resimen Mahasiswa" value="${esc(m?m.title:'')}">
    ${m?'':`<div id="pane-file">
      <label class="mat-drop" id="mat-drop"><input type="file" id="mat-file" accept="${MAT_ACCEPT}"><b>Klik untuk memilih file</b><span>atau seret file ke kotak ini</span><span>PDF, Word (.docx), PowerPoint (.pptx), Excel, JPG, PNG · maksimal 10 MB</span><em id="mat-picked"></em></label>
      <p class="sub">Peserta melihat file langsung di website. Untuk PowerPoint, hasil paling persis didapat bila disimpan dulu sebagai PDF.</p>
      <button class="btn beret" id="mat-upload">Terbitkan Materi</button></div>`}
    <div id="pane-text" ${m?'':'hidden'}>
      <label class="f">Isi materi (boleh berupa catatan poin-poin)</label>
      <textarea class="i" id="mat-body" maxlength="30000" placeholder="## Pengertian&#10;Tulis penjelasan di sini.&#10;&#10;## Tugas pokok&#10;- poin pertama&#10;- poin kedua">${esc(m?m.body:'')}</textarea>
      <p class="sub">Format: <code>## Subjudul</code> · <code>- poin</code> · <code>1. urutan</code> · <code>**tebal**</code></p>
      <div class="mat-acts"><button class="btn" id="mat-gen">⚙ Generate Materi</button>${AIOK?'<button class="btn ghost" id="mat-ai">✨ Kembangkan dengan AI</button>':''}</div>
      ${AIOK?'':'<p class="sub">Penyusunan otomatis dengan AI belum aktif (perlu OPENAI_API_KEY). Tombol Generate tetap merapikan tulisan Anda.</p>'}
      <div id="mat-preview" hidden><label class="f">Hasil materi</label><div class="mat-doc" id="mat-doc"></div>
        <button class="btn beret" id="mat-save">${m?'Simpan Perubahan':'Terbitkan Materi'}</button></div>
    </div>
  </div>`,{back:'m-'+st.id});
}
function bindMaterialForm(st,m){
  const title=$('#mat-title'),body=$('#mat-body');
  const done=async msg=>{try{await loadTraining()}catch{}toast(msg);location.hash='m-'+st.id};
  const needTitle=()=>{if(title.value.trim())return false;toast('Isi judul materi dulu');title.focus();return true};
  /* tombol dikunci selama proses agar tidak terkirim dua kali */
  const busy=async(btn,label,fn)=>{const old=btn.textContent;btn.disabled=true;btn.textContent=label;
    try{await pushChain;await fn()}catch(e){authFail(e)||toast(e.message)}finally{btn.disabled=false;btn.textContent=old}};

  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('on',x===b));
    $('#pane-file').hidden=b.dataset.mode!=='file';$('#pane-text').hidden=b.dataset.mode!=='text'});

  if(!m){
    const input=$('#mat-file'),drop=$('#mat-drop');let file=null;
    const pick=f=>{if(!f)return;
      if(f.size>MAT_MAX_BYTES){toast('Ukuran file maksimal 10 MB');return}
      if(/\.(doc|ppt)$/i.test(f.name)){toast('Format lama .doc/.ppt: simpan dulu sebagai PDF, .docx, atau .pptx');return}
      if(!MAT_ACCEPT.split(',').some(x=>f.name.toLowerCase().endsWith(x))){toast('Jenis file tidak didukung');return}
      file=f;$('#mat-picked').textContent='✔ '+f.name+' ('+matSize(f.size)+')';
      if(!title.value.trim())title.value=f.name.replace(/\.[^.]+$/,'').slice(0,120)};
    input.onchange=()=>pick(input.files[0]);
    drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};
    drop.ondragleave=()=>drop.classList.remove('over');
    drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');pick(e.dataTransfer.files[0])};
    $('#mat-upload').onclick=e=>{if(!file){toast('Pilih file dulu');return}if(needTitle())return;
      busy(e.target,'Mengunggah…',async()=>{
        const q=new URLSearchParams({stageId:st.id,title:title.value,name:file.name});
        const r=await fetch('/api/training/material-file?'+q,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/octet-stream'},body:file});
        const d=await r.json().catch(()=>({}));
        if(!r.ok){const err=new Error(d.error||'Unggah gagal ('+r.status+')');err.status=r.status;throw err}
        await done('Materi diterbitkan')})};
  }

  const preview=()=>{$('#mat-doc').innerHTML=`<h2>${esc(title.value.trim())}</h2>`+formatMaterial(body.value);$('#mat-preview').hidden=false};
  /* setelah diubah, hasil harus di-generate ulang sebelum diterbitkan */
  const stale=()=>{$('#mat-preview').hidden=true};
  title.addEventListener('input',stale);body.addEventListener('input',stale);
  $('#mat-gen').onclick=()=>{if(needTitle())return;if(!body.value.trim()){toast('Isi materi masih kosong');body.focus();return}
    preview();$('#mat-preview').scrollIntoView({behavior:'smooth',block:'start'})};
  const ai=$('#mat-ai');if(ai)ai.onclick=()=>{if(needTitle())return;
    busy(ai,'AI sedang menyusun…',async()=>{const d=await api('POST','/api/training/material-ai',{stageId:st.id,title:title.value,body:body.value});
      body.value=d.text;preview();toast('Selesai. Periksa isinya sebelum diterbitkan.')})};
  $('#mat-save').onclick=e=>{if(needTitle())return;
    busy(e.target,'Menyimpan…',async()=>{const data={stageId:st.id,title:title.value,body:body.value};
      if(m)await api('PUT','/api/training/material/'+m.id,data);else await api('POST','/api/training/material',data);
      await done(m?'Materi diperbarui':'Materi diterbitkan')})};
}

/* ---------- halaman lihat file ---------- */
function viewFile(st,m){
  return shell(`<div class="mat-head"><div><small>MATERI · ${esc(st.label)}</small><h2>${esc(m.title)}</h2></div>${isMgr()?`<a class="ib" href="${matFileUrl(m)}" download="${esc(m.fileName)}" title="Hanya terlihat oleh pengelola">⇩ File asli</a>`:''}</div>
  <p class="mat-wait" id="mat-wait" role="status">Membuka materi…</p><div id="mat-view"></div>
  <a class="btn" href="#m-${esc(st.id)}" style="margin:8px 0 40px">Selesai Membaca</a>`,{back:'m-'+st.id});
}
async function bindFile(m){
  const here=location.hash,host=$('#mat-view'),wait=$('#mat-wait'),ext=matExt(m).toLowerCase();
  const cant=()=>{host.hidden=true;wait.className='note';wait.textContent=isMgr()?'File ini tidak bisa ditampilkan di website. Simpan sebagai PDF, lalu unggah ulang.':'Materi ini belum bisa ditampilkan. Beri tahu pengelola agar mengunggah ulang sebagai PDF.'};
  try{
    const v=await import('/penampil/lihat.js');
    if(!v.bisaDilihat(ext))return cant();
    const close=await v.tampilkan(host,matFileUrl(m),ext,m.title);
    wait.remove();
    if(location.hash!==here)close();else window.addEventListener('hashchange',close,{once:true});
  }catch(e){console.error(e);if(!authFail(e))cant()}
}

/* ---------- router: #mn-<metode> (baru), #me-<materi> (ubah), #mt-<materi> (baca) ---------- */
function routeMaterial(h,set){
  const kind=h.slice(0,2),id=h.slice(3);
  const meta=kind==='mn'?null:matById(id);
  const sid=kind==='mn'?id:meta&&meta.stageId,st=DB.tr.stages.find(x=>x.id===sid);
  if(!st||(kind!=='mt'&&!isMgr())){location.hash='dashboard';return false}
  setProg(st.program);
  if(kind==='mn'){set(viewMaterialForm(st,null),()=>bindMaterialForm(st,null));return true}
  set('<div class="boot">Memuat…</div>');
  api('GET','/api/training/material/'+encodeURIComponent(id)).then(d=>{
    if((location.hash||'').slice(1)!==h)return;
    const m=d.material;
    if(kind==='me')set(viewMaterialForm(st,m),()=>bindMaterialForm(st,m));
    else if(m.kind==='file')set(viewFile(st,m),()=>bindFile(m));
    else set(shell(`<article class="mat-doc page"><small>MATERI · ${esc(st.label)}</small><h2>${esc(m.title)}</h2>${formatMaterial(m.body)}</article><a class="btn" href="#m-${esc(st.id)}" style="margin-bottom:40px">Selesai Membaca</a>`,{back:'m-'+st.id}));
  },e=>{if(!authFail(e)){toast(e.message);location.hash='m-'+st.id}});
  return true;
}
