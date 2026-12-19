/* ---------------- icon set ---------------- */
const ICONS = {
  cap:'<path d="M2 8l10-5 10 5-10 5-10-5z"/><path d="M6 10.5v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/><path d="M22 8v6"/>',
  building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/><path d="M9 21v-3h6v3"/>',
  clipboard:'<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4V3a1 1 0 011-1h4a1 1 0 011 1v1"/><path d="M8.5 10.5l2 2 3-4"/><path d="M8 15h6"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="1.5"/><path d="M3 10h18"/><circle cx="16" cy="14" r="1" fill="currentColor" stroke="none"/>',
  shield:'<path d="M12 2l8 3.5v6c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-6L12 2z"/><path d="M12 8v5"/><circle cx="12" cy="16" r="0.7" fill="currentColor" stroke="none"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  chevron:'<path d="M6 9l6 6 6-6"/>',
  copy:'<rect x="9" y="9" width="12" height="12" rx="1.5"/><path d="M5 15V5a1 1 0 011-1h10"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  mark:'<path d="M4 14c3-6 6-8 8-8s5 2 8 8"/><path d="M4 14c3 5 6 6 8 6s5-1 8-6"/>',
};
function svgIcon(name, size, strokeW){
  size = size || 18; strokeW = strokeW || 1.7;
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+strokeW+'" stroke-linecap="round" stroke-linejoin="round">'+ICONS[name]+'</svg>';
}
document.getElementById('navToggle').innerHTML = svgIcon('menu',18,1.8);
document.getElementById('arrowSlot1').innerHTML = svgIcon('arrow',15,1.8);
document.getElementById('arrowSlot2').innerHTML = svgIcon('arrow',14,1.8);
document.getElementById('arrowSlot3').innerHTML = svgIcon('arrow',14,1.8);
document.getElementById('arrowBackSlot').innerHTML = '<span style="display:inline-block;transform:scaleX(-1);">'+svgIcon('arrow',13,1.8)+'</span>';
document.getElementById('copyIconSlot').innerHTML = svgIcon('copy',12,1.8);
document.getElementById('searchIconSlot').innerHTML = svgIcon('search',15,1.8);

/* ---------------- data ---------------- */
const CATEGORIES = [
  {id:'akademik', icon:'cap', name:'Akademik', divisi:'Divisi Akademik & Kurikulum', desc:'Pengaduan terkait dosen, jadwal perkuliahan, nilai, praktik klinik, atau proses belajar mengajar.', color:'#1a8a8a', tint:'#daf0ee'},
  {id:'fasilitas', icon:'building', name:'Fasilitas Kampus', divisi:'Divisi Sarana & Prasarana', desc:'Keluhan tentang ruang kelas, skills lab, alat praktikum, toilet, WiFi, atau sarana prasarana lain.', color:'#1c548a', tint:'#e1ebf3'},
  {id:'administrasi', icon:'clipboard', name:'Pelayanan Administrasi', divisi:'Divisi Pelayanan Mahasiswa', desc:'Masalah terkait pelayanan birokrasi, pendaftaran, surat-menyurat, atau pelayanan staf.', color:'#179bc2', tint:'#d8f0f6'},
  {id:'keuangan', icon:'wallet', name:'Keuangan', divisi:'Divisi Kesejahteraan Mahasiswa', desc:'Pertanyaan atau keluhan seputar pembayaran, denda, beasiswa, atau transaksi kampus lain.', color:'#a48424', tint:'#f4ecd3'},
  {id:'pelecehan', icon:'shield', name:'Pelecehan / Kekerasan', divisi:'Satgas PPKS', desc:'Laporan rahasia mengenai tindak pelecehan atau kekerasan seksual di lingkungan kampus.', sensitive:true, color:'#243c9c', tint:'#e7e9f8'},
  {id:'lainnya', icon:'spark', name:'Lainnya', divisi:'Sekretariat BEM', desc:'Aspirasi, kritik, atau saran yang tidak termasuk dalam kategori-kategori di atas.', color:'#3f7a3a', tint:'#e3efdf'},
];

const FAQS = [
  {q:'Apakah pengaduan saya bisa dilihat mahasiswa lain?', a:'Tidak. Hanya Anda (lewat nomor berkas) dan divisi terkait yang bisa melihat detail laporan. Yang ditampilkan terbuka di beranda cuma jumlah total dan status; isi laporannya tetap privat.'},
  {q:'Berapa lama laporan biasanya direspons?', a:'Rata-rata dalam hari kerja setelah laporan masuk, tergantung kategori. Laporan PPKS diprioritaskan dan ditangani lebih cepat.'},
  {q:'Saya lupa nomor berkas, bagaimana?', a:'Cek bagian "Berkas saya di perangkat ini" pada halaman Cek Pengaduan. Kalau berbeda perangkat, hubungi sekretariat lewat email yang terdaftar saat verifikasi.'},
  {q:'Apakah wajib pakai email kampus (.ac.id)?', a:'Disarankan, tapi tidak wajib. Email pribadi tetap bisa diverifikasi lewat kode OTP.'},
  {q:'Apa bedanya melapor anonim dan tidak anonim?', a:'Anonim berarti nama dan email tidak ditampilkan ke pihak manapun selain untuk verifikasi internal mencegah spam. Non-anonim memudahkan divisi terkait menghubungi Anda langsung bila perlu klarifikasi.'},
  {q:'Untuk kasus Pelecehan Seksual, siapa yang menangani?', a:'Ditangani langsung oleh Satgas PPKS (Pencegahan dan Penanganan Kekerasan Seksual) dengan kerahasiaan sebagai prioritas utama, terpisah dari alur divisi umum.'},
];

let currentCategory = null;
let generatedOtp = null;
let emailVerified = false;
let verifiedEmail = '';

/* ---------------- storage helpers ----------------
   Published pages don't have window.storage (that's chat-preview only),
   so this uses localStorage instead — same per-browser behavior, just
   without the chat sandbox wrapper. Kept async so the rest of the code
   that awaits these didn't need to change. */
function loadSubmissions(){
  return Promise.resolve().then(()=>{
    try{ const v = localStorage.getItem('pulse-keperawatan-submissions'); return v ? JSON.parse(v) : []; }
    catch(e){ return []; }
  });
}
async function saveSubmissions(list){
  try{ localStorage.setItem('pulse-keperawatan-submissions', JSON.stringify(list)); }
  catch(e){ console.error('Gagal menyimpan', e); }
}
function loadMyCodes(){
  return Promise.resolve().then(()=>{
    try{ const v = localStorage.getItem('pulse-keperawatan-mycodes'); return v ? JSON.parse(v) : []; }
    catch(e){ return []; }
  });
}
async function saveMyCodes(list){
  try{ localStorage.setItem('pulse-keperawatan-mycodes', JSON.stringify(list)); }
  catch(e){ console.error('Gagal menyimpan', e); }
}

function daysAgoISO(d){ const dt = new Date(); dt.setDate(dt.getDate()-d); return dt.toISOString(); }

async function seedIfEmpty(){
  const list = await loadSubmissions();
  if(list.length === 0){
    const seed = [
      {code:'PLS-7QK21F', category:'Fasilitas Kampus', judul:'Lampu koridor gedung B mati', anon:false, status:'diproses', createdAt: daysAgoISO(2)},
      {code:'PLS-3M9TZ0', category:'Akademik', judul:'Jadwal praktik klinik bentrok', anon:false, status:'selesai', createdAt: daysAgoISO(9)},
      {code:'PLS-5RB88C', category:'Pelayanan Administrasi', judul:'Surat aktif kuliah terlambat terbit', anon:true, status:'selesai', createdAt: daysAgoISO(14)},
      {code:'PLS-1YV42H', category:'Keuangan', judul:'Kesalahan tagihan UKT', anon:false, status:'masuk', createdAt: daysAgoISO(1)},
      {code:'PLS-9CQ04T', category:'Fasilitas Kampus', judul:'Alat skills lab kurang lengkap', anon:false, status:'diproses', createdAt: daysAgoISO(4)},
      {code:'PLS-2XW77L', category:'Akademik', judul:'Nilai belum keluar di sistem', anon:false, status:'selesai', createdAt: daysAgoISO(20)},
      {code:'PLS-6DK31P', category:'Pelecehan / Kekerasan', judul:'Laporan rahasia (ditangani Satgas PPKS)', anon:true, status:'diproses', createdAt: daysAgoISO(3)},
    ];
    await saveSubmissions(seed);
    return seed;
  }
  return list;
}

async function refreshStats(){
  const list = await seedIfEmpty();
  const total = list.length;
  const done = list.filter(s => s.status === 'selesai').length;
  document.getElementById('statMasuk').textContent = total + '+';
  document.getElementById('statSelesai').textContent = total ? Math.round(done/total*100)+'%' : '0%';

  const counts = {};
  CATEGORIES.forEach(c => counts[c.name] = 0);
  list.forEach(s => { counts[s.category] = (counts[s.category]||0) + 1; });
  const max = Math.max(1, ...Object.values(counts));
  const bar = document.getElementById('catbarList');
  bar.innerHTML = CATEGORIES.map(c => {
    const n = counts[c.name] || 0;
    const pct = Math.round((n/max)*100);
    return '<div class="catbar-row">'
      + '<div class="name" style="color:'+c.color+'">'+svgIcon(c.icon,16,1.7)+' '+c.name+'</div>'
      + '<div class="catbar-track"><div class="catbar-fill" style="width:'+pct+'%;background:'+c.color+'"></div></div>'
      + '<div class="count mono">'+n+'</div>'
      + '</div>';
  }).join('');
}

/* ---------------- toast ---------------- */
function toast(msg, type){
  type = type || 'ok';
  const host = document.getElementById('toastHost');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(()=>{ el.remove(); }, 3200);
}
function copyText(text, btn){
  const done = ()=>{
    toast('Kode berkas disalin: '+text);
    if(btn){ const orig = btn.innerHTML; btn.innerHTML = svgIcon('copy',12,1.8)+' Tersalin'; setTimeout(()=>btn.innerHTML=orig, 1500); }
  };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(()=>toast('Gagal menyalin','err'));
  } else { done(); }
}

/* ---------------- nav ---------------- */
function goPage(page){
  ['home','buat','cek'].forEach(p=>{ document.getElementById('page-'+p).classList.toggle('hidden', p!==page); });
  document.querySelectorAll('#tabs button').forEach(b=>{ b.classList.toggle('active', b.dataset.page===page); });
  document.getElementById('tabs').classList.remove('open');
  window.scrollTo({top:0, behavior:'auto'});
  if(page==='buat') resetBuatFlow();
  if(page==='cek') renderMyChips();
}
document.querySelectorAll('#tabs button').forEach(b=>{ b.addEventListener('click', ()=>goPage(b.dataset.page)); });
document.getElementById('navToggle').addEventListener('click', ()=>{
  const t = document.getElementById('tabs');
  t.classList.toggle('open');
  document.getElementById('navToggle').innerHTML = svgIcon(t.classList.contains('open') ? 'close' : 'menu', 18, 1.8);
});

/* ---------------- FAQ ---------------- */
function renderFaq(){
  const wrap = document.getElementById('faqList');
  wrap.innerHTML = FAQS.map((f,i)=>(
    '<div class="faq-item" id="faq'+i+'">'
    + '<button class="faq-q" onclick="toggleFaq('+i+')"><span>'+f.q+'</span><span class="chev">'+svgIcon('chevron',18,1.8)+'</span></button>'
    + '<div class="faq-a"><p>'+f.a+'</p></div>'
    + '</div>'
  )).join('');
}
function toggleFaq(i){
  const el = document.getElementById('faq'+i);
  const wasOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(e=>e.classList.remove('open'));
  if(!wasOpen) el.classList.add('open');
}
renderFaq();

/* ---------------- divisions ---------------- */
function renderDivisions(){
  const grid = document.getElementById('divGrid');
  grid.innerHTML = CATEGORIES.map(c=>(
    '<div class="div-card"><div class="div-avatar" style="background:'+c.tint+';color:'+c.color+'">'+svgIcon(c.icon,18,1.7)+'</div><div><h4>'+c.name+'</h4><p>'+c.divisi+'</p></div></div>'
  )).join('');
}
renderDivisions();

/* ---------------- buat pengaduan flow ---------------- */
function renderCategories(){
  const grid = document.getElementById('catGrid');
  grid.innerHTML = '';
  CATEGORIES.forEach(cat=>{
    const el = document.createElement('button');
    el.className = 'cat-card' + (cat.sensitive ? ' sensitive' : '');
    el.innerHTML = '<div class="icon-wrap" style="background:'+cat.tint+';color:'+cat.color+'">'+svgIcon(cat.icon,19,1.7)+'</div><h3>'+cat.name+'</h3><p>'+cat.desc+'</p><div class="pick" style="border-color:'+cat.color+';color:'+cat.color+'">Pilih kategori '+svgIcon('arrow',13,1.8)+'</div>';
    el.onclick = ()=> selectCategory(cat.id);
    grid.appendChild(el);
  });
}
renderCategories();

function resetBuatFlow(){
  document.getElementById('buat-categories').classList.remove('hidden');
  document.getElementById('buat-form').classList.add('hidden');
  document.getElementById('buat-confirm').classList.add('hidden');
  document.getElementById('stepVerify').classList.remove('hidden');
  document.getElementById('stepForm').classList.add('hidden');
  document.getElementById('otpSentBox').classList.add('hidden');
  document.getElementById('btnSendOtp').classList.remove('hidden');
  document.getElementById('btnSendOtp').disabled = false;
  document.getElementById('btnSendOtp').innerHTML = 'Kirim Kode OTP';
  document.getElementById('btnVerifyOtp').classList.add('hidden');
  document.getElementById('emailInput').value = '';
  document.getElementById('otpInput').value = '';
  document.getElementById('judulInput').value = '';
  document.getElementById('deskInput').value = '';
  document.getElementById('anonInput').checked = false;
  document.getElementById('charCount').textContent = '0/600';
  emailVerified = false; generatedOtp = null; verifiedEmail='';
}

function selectCategory(id){
  currentCategory = CATEGORIES.find(c=>c.id===id);
  document.getElementById('buat-categories').classList.add('hidden');
  document.getElementById('buat-form').classList.remove('hidden');
  document.getElementById('verifyTitle').textContent = 'Verifikasi Email untuk ' + currentCategory.name;
  document.getElementById('formSub').textContent = 'Kategori: ' + currentCategory.name + ' · ditangani ' + currentCategory.divisi + (currentCategory.sensitive ? '. Laporan pada kategori ini otomatis dianjurkan anonim.' : '.');
  if(currentCategory.sensitive){ document.getElementById('anonInput').checked = true; }
}
function backToCategories(){ resetBuatFlow(); }

document.getElementById('deskInput').addEventListener('input', e=>{
  document.getElementById('charCount').textContent = e.target.value.length + '/600';
});

function withLoading(btn, labelDuring, fn){
  const orig = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> ' + labelDuring;
  return Promise.resolve().then(()=> new Promise(res=>setTimeout(res, 550))).then(fn).finally(()=>{
    btn.disabled = false; btn.innerHTML = orig;
  });
}

function sendOtp(){
  const email = document.getElementById('emailInput').value.trim();
  const errEl = document.getElementById('emailErr');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ errEl.style.display='block'; return; }
  errEl.style.display='none';
  const btn = document.getElementById('btnSendOtp');
  withLoading(btn, 'Mengirim...', ()=>{
    verifiedEmail = email;
    generatedOtp = String(Math.floor(100000 + Math.random()*900000));
    document.getElementById('otpShown').textContent = generatedOtp;
    document.getElementById('otpSentBox').classList.remove('hidden');
    document.getElementById('btnSendOtp').classList.add('hidden');
    document.getElementById('btnVerifyOtp').classList.remove('hidden');
    toast('Kode OTP terkirim (simulasi) ke '+email);
  });
}
function verifyOtp(){
  const val = document.getElementById('otpInput').value.trim();
  const errEl = document.getElementById('otpErr');
  if(val !== generatedOtp){ errEl.style.display='block'; toast('Kode OTP salah','err'); return; }
  errEl.style.display='none';
  emailVerified = true;
  document.getElementById('stepVerify').classList.add('hidden');
  document.getElementById('stepForm').classList.remove('hidden');
}

function genTrackingCode(){
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  let s='';
  for(let i=0;i<6;i++) s += chars[Math.floor(Math.random()*chars.length)];
  return 'PLS-'+s;
}

function submitPengaduan(){
  const judul = document.getElementById('judulInput').value.trim();
  const desk = document.getElementById('deskInput').value.trim();
  const errEl = document.getElementById('formErr');
  if(!judul || !desk){ errEl.style.display='block'; return; }
  errEl.style.display='none';
  const anon = document.getElementById('anonInput').checked;
  const btn = document.getElementById('btnSubmit');

  withLoading(btn, 'Mengirim...', async ()=>{
    const list = await loadSubmissions();
    const code = genTrackingCode();
    list.unshift({
      code, category: currentCategory.name, judul,
      deskripsi: desk, anon, email: anon ? null : verifiedEmail,
      status:'masuk', createdAt: new Date().toISOString()
    });
    await saveSubmissions(list);
    const mine = await loadMyCodes();
    mine.unshift(code);
    await saveMyCodes(mine);
    await refreshStats();

    document.getElementById('buat-form').classList.add('hidden');
    document.getElementById('buat-confirm').classList.remove('hidden');
    document.getElementById('confirmCode').textContent = code;
    document.getElementById('confirmCat').textContent = currentCategory.name;
    toast('Pengaduan berhasil dikirim');
  });
}

/* ---------------- cek pengaduan ---------------- */
function statusMeta(status){
  if(status==='selesai') return {label:'Selesai', cls:'status-selesai'};
  if(status==='diproses') return {label:'Diproses', cls:'status-diproses'};
  return {label:'Masuk', cls:'status-masuk'};
}
function fmtDate(iso){
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', {day:'numeric', month:'long', year:'numeric'});
}

async function renderMyChips(){
  const mine = await loadMyCodes();
  const box = document.getElementById('mineBox');
  const chips = document.getElementById('mineChips');
  if(mine.length === 0){ box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  chips.innerHTML = mine.slice(0,8).map(c => '<button class="chip" onclick="quickLookup(\''+c+'\')">'+c+'</button>').join('');
}
function quickLookup(code){
  document.getElementById('trackInput').value = code;
  lookupTracking();
}

async function lookupTracking(){
  const input = document.getElementById('trackInput').value.trim().toUpperCase();
  const errEl = document.getElementById('trackErr');
  const resultWrap = document.getElementById('resultWrap');
  const list = await loadSubmissions();
  const found = list.find(s => s.code === input);
  if(!found){ errEl.style.display='block'; resultWrap.innerHTML = ''; return; }
  errEl.style.display='none';
  const meta = statusMeta(found.status);
  const cat = CATEGORIES.find(c => c.name === found.category);
  const steps = [
    {label:'Masuk', date: fmtDate(found.createdAt)},
    {label:'Diproses', date: found.status!=='masuk' ? 'Sedang ditinjau '+(cat?cat.divisi:'divisi terkait') : ''},
    {label:'Selesai', date: found.status==='selesai' ? 'Tindak lanjut telah diberikan' : ''},
  ];
  const order = ['masuk','diproses','selesai'];
  const currentIdx = order.indexOf(found.status);

  resultWrap.innerHTML =
    '<div class="result-card">'
    + '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">'
    +   '<div>'
    +     '<div style="font-size:11px;text-transform:uppercase;color:'+(cat?cat.color:'var(--slate)')+';letter-spacing:.08em;display:flex;align-items:center;gap:6px;">'+svgIcon(cat?cat.icon:'spark',14,1.7)+' Nomor berkas</div>'
    +     '<div class="code mono" style="font-size:21px;margin-top:3px;display:flex;align-items:center;gap:10px;">'+found.code+' <button class="copy-btn" onclick="copyText(\''+found.code+'\',this)">'+svgIcon('copy',12,1.8)+' Salin</button></div>'
    +   '</div>'
    +   '<span class="status-pill '+meta.cls+'">'+meta.label+'</span>'
    + '</div>'
    + '<div class="ticket-perf">'
    +   '<div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:8px;"><span style="color:var(--slate);">Kategori</span><span style="font-weight:600;">'+found.category+'</span></div>'
    +   '<div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:8px;"><span style="color:var(--slate);">Judul</span><span style="font-weight:600;text-align:right;max-width:60%;">'+found.judul+'</span></div>'
    +   '<div style="display:flex;justify-content:space-between;font-size:13.5px;"><span style="color:var(--slate);">Pelapor</span><span style="font-weight:600;">'+(found.anon ? 'Anonim' : (found.email || 'Tidak dicantumkan'))+'</span></div>'
    + '</div>'
    + '<div class="timeline">'
    +   steps.map((s,i)=>(
          '<div class="tl-step '+(i<currentIdx?'done':i===currentIdx?'current':'')+'">'
          + '<div class="tl-dot"></div>'
          + '<div><div class="tl-title">'+s.label+'</div><div class="tl-date">'+(s.date || 'Menunggu')+'</div></div>'
          + '</div>'
        )).join('')
    + '</div>'
    + '</div>';
}
document.getElementById('trackInput').addEventListener('keydown', e=>{ if(e.key==='Enter') lookupTracking(); });

/* ---------------- init ---------------- */
refreshStats();
