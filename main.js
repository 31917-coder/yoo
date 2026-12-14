// ===== Navbar / Footer / Modal / Lightbox / Filter ใช้ร่วมกันทุกหน้า =====
const PAGES=[['index.html','หน้าแรก'],['about.html','เกี่ยวกับฉัน'],['projects.html','ผลงาน'],['activities.html','กิจกรรมและเกียรติบัตร'],['contact.html','ติดต่อ']];
const cur=location.pathname.split('/').pop()||'index.html';
const links=PAGES.map(([h,t])=>`<a href="${h}" class="px-3 py-2 rounded-md text-sm ${h===cur?'bg-white text-navy font-semibold':'text-white/85 hover:bg-white/10'}">${t}</a>`).join('');
document.getElementById('nav').innerHTML=`<header class="sticky top-0 z-40 bg-navy shadow"><div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-2"><a href="index.html" class="text-white font-bold text-lg">ภีมขวัญ สีคำถา <span class="text-gold font-normal text-sm">| Portfolio</span></a><nav class="flex flex-wrap gap-1">${links}</nav></div></header>`;
document.getElementById('footer').innerHTML=`<footer class="bg-navy text-white/80 mt-16"><div class="max-w-6xl mx-auto px-4 py-8 flex flex-wrap justify-between gap-4 text-sm"><div><p class="font-semibold text-white">ภีมขวัญ สีคำถา</p><p>นักเรียนชั้น ม.6 โรงเรียนสาธิตตัวอย่างวิทยา</p></div><div class="flex flex-wrap gap-4">${PAGES.map(([h,t])=>`<a class="hover:text-gold" href="${h}">${t}</a>`).join('')}</div><p class="w-full text-white/50">© 2026 Portfolio เพื่อยื่นสมัคร TCAS รอบ 1</p></div></footer>`;
// รูปที่โหลดไม่ขึ้นจะแสดงกรอบสีเทาแทน (ไม่แตก)
const PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" fill="#64748b" font-size="28" text-anchor="middle">รูปภาพ</text></svg>');
document.querySelectorAll('img').forEach(i=>i.addEventListener('error',()=>{if(i.src!==PH)i.src=PH}));
// Overlay ใช้ทั้ง Modal และ Lightbox
const ov=document.createElement('div');
ov.className='fixed inset-0 z-50 hidden items-center justify-center bg-black/80 p-4';
ov.innerHTML='<div class="relative bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-auto"><button id="ovx" aria-label="ปิด" class="absolute top-2 right-3 text-3xl leading-none text-white drop-shadow z-10">&times;</button><img id="ovi" class="w-full max-h-[70vh] object-contain bg-slate-900" alt=""><div id="ovt" class="p-5"></div></div>';
document.body.appendChild(ov);
const closeOv=()=>{ov.classList.add('hidden');ov.classList.remove('flex')};
function openOv(src,title,desc){ov.querySelector('#ovi').src=src;ov.querySelector('#ovt').innerHTML=title?`<h3 class="text-xl font-bold text-navy mb-2">${title}</h3><p class="text-slate-600">${desc||''}</p>`:'';ov.classList.remove('hidden');ov.classList.add('flex')}
ov.addEventListener('click',e=>{if(e.target===ov||e.target.id==='ovx')closeOv()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOv()});
// Lightbox: คลิกรูปที่มี data-zoom
document.querySelectorAll('[data-zoom]').forEach(el=>el.addEventListener('click',()=>openOv(el.src.replace('w=800','w=1600'),'',''))); 
// Modal: ปุ่มดูรายละเอียดในการ์ดผลงาน
document.querySelectorAll('[data-detail]').forEach(b=>b.addEventListener('click',()=>{const c=b.closest('[data-cat]');openOv(c.querySelector('img').src.replace('w=800','w=1600'),c.dataset.title,c.dataset.desc)}));
// ตัวกรองหมวดหมู่
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('bg-navy','text-white'));b.classList.add('bg-navy','text-white');
 document.querySelectorAll('[data-cat]').forEach(c=>c.classList.toggle('hidden',b.dataset.filter!=='all'&&c.dataset.cat!==b.dataset.filter))}));
// ฟอร์มติดต่อ
const f=document.getElementById('cform');if(f)f.addEventListener('submit',e=>{e.preventDefault();f.innerHTML='<p class="text-center text-navy font-semibold py-10">ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อ</p>'});
