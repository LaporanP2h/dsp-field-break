const SPREADSHEET_ID = '1RBa6dDtvZ0ckngaG0t_w-7wx9G22Ke0fSjjGD0R3ad4';
const API_TOKEN = 'DSP-FIELDBREAK-2026-RAHASIA-01';
const DEPARTMENTS = ['GENERAL AFFAIR','HR','SHE','LOGISTIK','OPERATIONAL','MOBILE PLANT','FIXED PLANT','POWER PLANT','INFRASTRUKTUR'];
const HEADERS = ['Timestamp','Nomor Induk Karyawan','Nama Karyawan','Jabatan','Departemen/Section','Jabatan Atasan','Nama Atasan','Alasan Tidak Hadir','Cuti/Izin Sebelumnya','Jadwal/Jatuh Tempo Sebelumnya','Pelaksanaan Sebelumnya','Cuti/Izin Sekarang','Jadwal/Jatuh Tempo Sekarang','Rencana Pelaksanaan Mulai','Rencana Pelaksanaan Selesai','Bekerja Kembali','Fasilitas','Alamat Selama Cuti','Telepon Selama Cuti','Penjelasan Jika Tidak Diberikan','Pengganti Selama Tidak Hadir','Keterangan','Status Persetujuan','Link PDF'];

// Membuat sheet bila belum ada. Tidak menghapus riwayat pengajuan yang sudah tersimpan.
function setupFieldBreak() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let dash = ss.getSheetByName('DASHBOARD') || ss.insertSheet('DASHBOARD');
  dash.getRange(1,1,1,3).setValues([['DEPARTEMEN','JUMLAH PENGAJUAN','TERAKHIR DIAJUKAN']]);
  DEPARTMENTS.forEach((d,i) => {
    const sh = ss.getSheetByName(d) || ss.insertSheet(d);
    sh.getRange(1,1,1,HEADERS.length).setValues([HEADERS]);
    sh.setFrozenRows(1);
    sh.getRange(1,1,1,HEADERS.length).setFontWeight('bold').setBackground('#168bd2').setFontColor('#ffffff');
    dash.getRange(i+2,1).setValue(d);
    dash.getRange(i+2,2).setFormula(`=COUNTA('${d}'!A2:A)`);
    dash.getRange(i+2,3).setFormula(`=IFERROR(MAX('${d}'!A2:A),"")`);
  });
  dash.setFrozenRows(1);
  dash.getRange(1,1,1,3).setFontWeight('bold').setBackground('#168bd2').setFontColor('#ffffff');
  dash.autoResizeColumns(1,3);
  SpreadsheetApp.flush();
  return 'Setup DSP Field Break berhasil tanpa menghapus riwayat.';
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({success:true,message:'DSP Field Break API aktif'})).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (!e || !e.postData || !e.postData.contents) throw new Error('Data pengajuan kosong.');
    const body = JSON.parse(e.postData.contents);
    if (body.token !== API_TOKEN) throw new Error('Token tidak valid.');
    const f = body.form || {};
    if (!DEPARTMENTS.includes(f.departemen)) throw new Error('Departemen tidak valid.');
    let kembali = f.kembali || '';
    if (!kembali && f.selesai) {
      const d = new Date(f.selesai + 'T12:00:00');
      d.setDate(d.getDate()+1);
      kembali = Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd');
    }
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sh = ss.getSheetByName(f.departemen);
    if (!sh) throw new Error('Sheet departemen tidak ditemukan: ' + f.departemen);
    const row = [new Date(),f.nik||'',f.nama||'',f.jabatan||'',f.departemen,f.jabatanAtasan||'',f.namaAtasan||'',f.alasan||'',f.cutiLalu||'',f.jadwalLalu||'',f.pelaksanaanLalu||'',f.cutiSekarang||'',f.jadwalSekarang||'',f.mulai||'',f.selesai||'',kembali,f.fasilitas||'',f.alamat||'',f.telepon||'',f.penjelasan||'',f.pengganti||'',f.keterangan||'','Menunggu Persetujuan',f.linkPDF||''];
    sh.appendRow(row);
    SpreadsheetApp.flush();
    return ContentService.createTextOutput(JSON.stringify({success:true,message:'Pengajuan berhasil disimpan.',department:f.departemen,tanggalKembali:kembali})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({success:false,message:err.message})).setMimeType(ContentService.MimeType.JSON);
  } finally { try { lock.releaseLock(); } catch (e) {} }
}
