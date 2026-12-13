


const $=id=>document.getElementById(id);let currentFile=null,currentBlob=null;
// Tema siang/malam, pilihan disimpan pada perangkat pengguna
function applyTheme(theme){document.body.dataset.theme=theme;$('themeIcon').textContent=theme==='dark'?'☀':'☾';$('themeLabel').textContent=theme==='dark'?'Mode siang':'Mode malam';document.querySelector('meta[name=theme-color]').setAttribute('content',theme==='dark'?'#101d2b':'#168bd2');try{localStorage.setItem('dsp-fieldbreak-theme',theme)}catch(e){}}
let savedTheme='light';try{savedTheme=localStorage.getItem('dsp-fieldbreak-theme')||'light'}catch(e){}applyTheme(savedTheme);$('themeToggle').addEventListener('click',()=>applyTheme(document.body.dataset.theme==='dark'?'light':'dark'));
const ids=['nik','nama','jabatan','departemen','jabatanAtasan','namaAtasan','waAtasan','cutiLalu','jadwalLalu','pelaksanaanLalu','cutiSekarang','jadwalSekarang','mulai','selesai','kembali','fasilitas','alamat','telepon','penjelasan','pengganti','keterangan'];const val=id=>($(id)?.value||'').trim();
function updateReturn(){if(!val('selesai')){$('kembali').value='';return}const d=new Date(val('selesai')+'T12:00:00');d.setDate(d.getDate()+1);$('kembali').value=d.toISOString().slice(0,10)}$('mulai').addEventListener('change',()=>{if(val('selesai')&&val('mulai')>val('selesai'))$('selesai').value='';updateReturn()});$('selesai').addEventListener('change',updateReturn);
const canvas=$('signature'),ctx=canvas.getContext('2d');let drawing=false,hasSig=false;function fitCanvas(){const r=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;canvas.width=r.width*dpr;canvas.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineWidth=2.2;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#132a24'}fitCanvas();window.addEventListener('resize',fitCanvas);function point(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}canvas.addEventListener('pointerdown',e=>{drawing=true;hasSig=true;canvas.setPointerCapture(e.pointerId);const [x,y]=point(e);ctx.beginPath();ctx.moveTo(x,y)});canvas.addEventListener('pointermove',e=>{if(!drawing)return;const [x,y]=point(e);ctx.lineTo(x,y);ctx.stroke()});['pointerup','pointercancel'].forEach(n=>canvas.addEventListener(n,()=>drawing=false));$('clearSig').onclick=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);hasSig=false};
function getData(){const o={};ids.forEach(id=>o[id]=val(id));o.alasan=document.querySelector('input[name="alasan"]:checked')?.value||'';o.timestamp=new Date().toISOString();return o}
function fmtDate(s){if(!s)return '';const d=new Date(s+'T12:00:00');return d.toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'})}
function fmtDateNumeric(s){if(!s)return '';const d=new Date(s+'T12:00:00');const dd=String(d.getDate()).padStart(2,'0');const mm=String(d.getMonth()+1).padStart(2,'0');return `${dd}/${mm}/${d.getFullYear()}`}
function applicantShortName(fullName){const parts=String(fullName||'').trim().split(/\s+/).filter(Boolean);return parts.length?parts[parts.length-1]:''}
// Teks PDF dijaga tetap satu baris dan otomatis diperkecil hanya bila melewati ruang isian.
function put(page,font,text,x,y,size=9,maxWidth=285){if(text===undefined||text===null||String(text).trim()==='')return;let t=String(text).replace(/[\r\n]+/g,' ').replace(/\s+/g,' ').trim();let fs=size;while(fs>7.6&&font.widthOfTextAtSize(t,fs)>maxWidth)fs-=0.2;if(font.widthOfTextAtSize(t,fs)>maxWidth){while(t.length>3&&font.widthOfTextAtSize(t+'…',fs)>maxWidth)t=t.slice(0,-1);t+='…'}page.drawText(t,{x,y,size:fs,font});}
async function makePDF(data){
 const bytes=await fetch('FORM FIELD BREAK.pdf').then(r=>{if(!r.ok)throw Error('Template PDF DSP/F/HR/011 tidak ditemukan');return r.arrayBuffer()});
 const pdf=await PDFLib.PDFDocument.load(bytes);
 const page=pdf.getPages()[0],font=await pdf.embedFont(PDFLib.StandardFonts.Helvetica),bold=await pdf.embedFont(PDFLib.StandardFonts.HelveticaBold);
 const P=PDFLib.rgb;
 // Template resmi baru: ukuran Letter 612 x 792 pt.
 // Koordinat telah disesuaikan dengan garis isian pada PDF unggahan terbaru.
 function field(text,y,size=9.4,maxWidth=292){put(page,font,text,251,y,size,maxWidth)}
 // Identitas karyawan (baris 1–6)
 field(data.nik,614,9.6); field(data.nama,597,9.6); field(data.jabatan,580,9.5);
 field(data.departemen,563,9.5); field(data.jabatanAtasan,546,9.5); field(data.namaAtasan,529,9.5);
 // Alasan tidak hadir: gambar centang vektor agar aman untuk WinAnsi.
 const boxes={'Field Break':[263,498],'Cuti Tahunan':[434,498],'Ijin Dispensasi':[263,482],'Ijin Potong Cuti':[434,482]};
 if(data.alasan&&boxes[data.alasan]){const [bx,by]=boxes[data.alasan],ink=P(0,0,0);page.drawLine({start:{x:bx+2,y:by+6},end:{x:bx+5,y:by+2},thickness:1.7,color:ink});page.drawLine({start:{x:bx+5,y:by+2},end:{x:bx+12,y:by+12},thickness:1.7,color:ink})}
 // Rincian cuti/izin: setiap nilai ditempatkan pada baris formulir yang tepat.
 field(data.cutiLalu,470,9.3); field(data.jadwalLalu,453,9.3); field(data.pelaksanaanLalu,436,9.3);
 field(data.cutiSekarang,418,9.3); field(data.jadwalSekarang,401,9.3);
 field(data.mulai&&data.selesai?fmtDate(data.mulai)+' s/d '+fmtDate(data.selesai):data.mulai?fmtDate(data.mulai):data.selesai?fmtDate(data.selesai):'',384,9.3);
 field(data.kembali?fmtDate(data.kembali):'',367,9.3);
 field(data.fasilitas,349,9.3); field([data.alamat,data.telepon].filter(Boolean).join(' | '),332,9.0);
 field(data.penjelasan,314,9.0); field(data.pengganti,297,9.3); field(data.keterangan,280,9.3);
 // Hanya area pemohon yang diisi; kotak persetujuan atasan/HR tetap kosong.
 if(hasSig){const png=await pdf.embedPng(canvas.toDataURL('image/png'));page.drawImage(png,{x:39,y:130,width:123,height:34,opacity:0.95})}
 // Kolom identitas di bawah tanda tangan: gunakan nama belakang/panggilan agar tidak bertumpuk.
 put(page,font,applicantShortName(data.nama),96,115,8.8,62);
 // Tanggal tanda tangan memakai format angka DD/MM/YYYY.
 put(page,font,fmtDateNumeric(new Date().toISOString().slice(0,10)),96,97,8.8,62);
 const out=await pdf.save();return new Blob([out],{type:'application/pdf'});
}
async function postData(data){if(!window.FIELD_BREAK_CONFIG?.endpoint)return {configured:false};const payload={token:window.FIELD_BREAK_CONFIG.token,form:data};try{await fetch(window.FIELD_BREAK_CONFIG.endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});return {configured:true,confirmed:false}}catch(e){return {configured:true,confirmed:false,error:e.message}}}
$('submitBtn').onclick=async()=>{const dept=val('departemen');if(!dept){alert('Pilih departemen terlebih dahulu agar data masuk ke sheet yang benar.');return}if(val('mulai')&&val('selesai')&&val('mulai')>val('selesai')){alert('Tanggal mulai tidak boleh melewati tanggal selesai.');return}$('submitBtn').disabled=true;$('submitBtn').textContent='Memproses...';try{const data=getData();currentBlob=await makePDF(data);const safe=(data.nama||data.nik||'Pemohon').replace(/[^a-z0-9_-]/gi,'_');currentFile=new File([currentBlob],`DSP_FIELD_BREAK_${safe}_${data.mulai||'tanpa-tanggal'}.pdf`,{type:'application/pdf'});const res=await postData(data);$('status').textContent=res.configured?'Permintaan rekap dikirim. Periksa sheet departemen untuk memastikan data masuk.':'PDF berhasil dibuat. Integrasi Spreadsheet belum diatur; ikuti README untuk menghubungkan Apps Script.';$('modalText').textContent=res.configured?'PDF berhasil dibuat dan permintaan data dikirim. Browser belum dapat membaca konfirmasi dari Google Apps Script; pastikan data tercatat di sheet departemen.':'PDF berhasil dibuat. Hubungkan Apps Script agar rekap otomatis aktif.';$('modal').classList.add('show')}catch(e){console.error(e);alert('Gagal memproses PDF: '+e.message)}finally{$('submitBtn').disabled=false;$('submitBtn').textContent='Ajukan & Buat PDF'}};
$('downloadBtn').onclick=()=>{if(!currentFile)return;const u=URL.createObjectURL(currentFile),a=document.createElement('a');a.href=u;a.download=currentFile.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),20000)};$('sendBtn').onclick=async()=>{if(!currentFile)return;const phone=val('waAtasan').replace(/\D/g,'');const text=`Mohon persetujuan Field Break / Meninggalkan Pekerjaan atas nama ${val('nama')||'-'} (${val('departemen')}). Mohon diperiksa dan ditandatangani.`;if(navigator.canShare?.({files:[currentFile]})&&navigator.share){try{await navigator.share({files:[currentFile],title:'Pengajuan Field Break DSP',text})}catch(e){}}else{if(phone)window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(text),'_blank');else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');alert('PDF sudah diunduh. Lampirkan file PDF pada chat WhatsApp atasan.') }};$('closeModal').onclick=()=>$('modal').classList.remove('show');
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
