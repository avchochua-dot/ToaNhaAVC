/* V26.5 · Tab "Hỏi tư vấn TK": danh mục đề nghị cung cấp / làm rõ hồ sơ thiết kế.
   Đọc trên web, theo dõi trạng thái từng mục (lưu trên thiết bị), mở bản vẽ gốc, bay tới vị trí 3D,
   xuất PDF (in / lưu PDF), Word (.doc), Excel (.csv). */
(function(){'use strict';
const KEY='AVC_rfi26';
const ITEMS=[
{id:'TK-01',title:'File gốc bản vẽ thi công các bộ môn',disc:'Toàn bộ Q2.1 – Q2.9',
 why:'Hồ sơ hiện có chỉ là bản PDF scan; tọa độ, kích thước phải đọc từ ảnh nên không đủ chính xác cho phối hợp và kiểm tra va chạm.',
 ask:'File DWG (AutoCAD) của Kiến trúc, Kết cấu, Cấp thoát nước, Điện, Điện nhẹ, PCCC, Điều hòa; file Revit / IFC nếu có.',prio:'Cao',refs:[]},
{id:'TK-02',title:'Phối hợp hộp kỹ thuật – trục gió tăng áp MAKEUP, STAIR1 với ống thoát nước WC nam và cảm biến chênh áp (T1–T12)',disc:'PCCC · Cấp thoát nước · BMS',
 why:'Chồng các bộ môn có 46 vị trí trục MAKEUP 1000×700 / cổ gió F-GR-MAKEUP đè ống thoát SP, thoát xí WC nam; trục STAIR1 900×600 đè cảm biến chênh áp – lặp lại các tầng 1–12.',
 ask:'Mặt bằng + mặt cắt phối hợp hộp kỹ thuật điển hình và các tầng khác biệt (DWG/PDF).',prio:'Cao',refs:[['A-1025','KT1025'],['S-1023','S-1023'],['S-1024','S-1024']],loc:{find:/MAKEUP/,floor:5}},
{id:'TK-03',title:'Mặt cắt phối hợp hành lang: ống gió hút khói F-SMK-BR và máng cáp điện nhẹ',disc:'PCCC · Điện nhẹ · Kiến trúc trần',
 why:'23 vị trí ống gió hút khói chồng lên máng điện nhẹ hành lang L/C/R (sâu trên 10 cm); hồ sơ chưa có mặt cắt hành lang ghi cao độ lắp đặt từng hệ.',
 ask:'Mặt cắt điển hình hành lang các tầng, ghi cao độ đáy ống / máng và trần.',prio:'Cao',refs:[['A-1043','A-1043'],['A-1044','A-1044']],loc:{find:/F-SMK/,floor:6}},
{id:'TK-04',title:'Bố trí phòng kỹ thuật điện: tủ TD-AC1 và thang cáp đứng 500×100, lỗ sàn trục cáp',disc:'Điện · Điều hòa · Kết cấu',
 why:'12 vị trí (T1–T12) tủ điện điều hòa TD-AC1 trùng vị trí thang cáp đứng khi chồng bản vẽ Điện và Điều hòa.',
 ask:'Mặt bằng bố trí thiết bị phòng kỹ thuật điện tỷ lệ 1/50.',prio:'Trung bình',refs:[['S-1024','S-1024']],loc:{find:/TD-AC1/,floor:5}},
{id:'TK-05',title:'Vị trí lắp đặt 35 quạt hút lưu lượng 550 m³/h',disc:'Điều hòa không khí (Q2.9)',
 why:'Hồ sơ có số lượng và thông số nhưng chưa thể hiện vị trí trên mặt bằng.',
 ask:'Mặt bằng định vị quạt hoặc bảng vị trí theo phòng / tầng.',prio:'Trung bình',refs:[]},
{id:'TK-06',title:'Làm rõ thông số PCCC chưa thống nhất',disc:'PCCC (Q2.8)',
 why:'Cột áp bơm JP ghi H80 (bản vẽ) / H85 (bảng khối lượng); quạt PAF03 20.100 / 21.000; thông số quạt PAF06; ký hiệu PAF04 / PAF05 và CBK / CKB chưa thống nhất.',
 ask:'Văn bản xác nhận thông số đúng; bản vẽ sửa đổi nếu có.',prio:'Cao',refs:[],loc:{find:/Bơm bù áp|^JP/,floor:0}},
{id:'TK-07',title:'Thông số busway 1.000 A; mặt cắt máng điện nhẹ sảnh tầng 1',disc:'Điện · Điện nhẹ',
 why:'Busway chỉ ghi dòng định mức 1.000 A, chưa có kích thước; tại sảnh T1 máng điện nhẹ ghi đáy +3,590 trong khi đáy dầm khoảng +3,550.',
 ask:'Catalogue / bảng thông số tham chiếu; mặt cắt máng tại sảnh T1.',prio:'Trung bình',refs:[['A-1041','KT1041']],loc:{find:/[Bb]usway/,floor:1}},
{id:'TK-08',title:'Cốt bệ trạm biến áp trên mái che ramp: +1,600 hay +2,500',disc:'Kết cấu · Kiến trúc cảnh quan',
 why:'KC S-1013 ghi "Bệ máy trạm biến áp" +1,600 trên sàn mái che ramp +1,400; KT L-1005 ghi "Bệ nâng trạm biến áp +2,500".',
 ask:'Xác nhận cốt hoàn thiện bệ trạm và chi tiết bệ (kích thước, cốt thép, chống thấm, thoát nước).',prio:'Cao',refs:[['S-1013','KC · 026'],['L-1005','L-1005']],loc:{at:[11.5,2.5,-3.4],floor:-1,span:22}},
{id:'TK-09',title:'Kích thước kiosk trạm biến áp 800 kVA và bệ đặt máy',disc:'Điện (Q2.6) · Kết cấu',
 why:'Hồ sơ điện ghi kiosk 3,80 × 2,40 × 2,60 m, tờ chi tiết kiosk ghi 3,70 × 2,30 × 2,60 m; bệ máy trên KC S-1013 chỉ rộng 3,10 m – nhỏ hơn kiosk.',
 ask:'Thông số kiosk được chọn và bản vẽ bệ đặt máy phù hợp.',prio:'Cao',refs:[['S-1013','KC · 026'],['E90 Sơ đồ TBA','Sơ đồ trạm biến áp']],loc:{at:[11.5,2.5,-3.4],floor:-1,span:22}},
{id:'TK-10',title:'Số bậc cầu thang bộ 1, 2 tầng điển hình',disc:'Kiến trúc (A-6001 / 6002 / 6004)',
 why:'Mặt bằng CT1 ghi mỗi vế 250 × 8 bậc = 2000 mm (khoảng 18 bậc / tầng, cao bậc ~183 mm); mặt cắt MC 1-1 (A-6002) ghi 150 × 22 bậc = 3300 mm. CT2: mặt bằng 250 × 10 bậc / vế. Hai số liệu không khớp nhau và chiều cao bậc 183 mm vượt mức thường dùng cho thang thoát nạn.',
 ask:'Số bậc, chiều cao bậc và chiều dài vế thang chính xác của CT1, CT2 tầng điển hình; mặt cắt bản thang BTCT tương ứng.',prio:'Trung bình',refs:[['A-6001','Chi tiết cầu thang số 1'],['A-6004','Chi tiết cầu thang số 2']],loc:{find:/Cầu thang bộ 1/,floor:8}}
];
const STATUS=['Chưa gửi','Đã gửi','Đã trả lời','Đã đóng'];
let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};
const S=id=>st[id]||(st[id]={status:'Chưa gửi',sent:'',doc:'',reply:''});
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const refIndex=code=>typeof REFS==='undefined'?-1:REFS.findIndex(r=>(r.pages||'').includes(code)||(r.name||'')===code||(r.name||'').includes(code));

/* ---------- Tab + hộp thoại ---------- */
const tabs=document.querySelector('.workspaceTabs');if(!tabs)return;
const btn=document.createElement('button');btn.id='tabRFI';btn.className='documentsTab rfiTab';btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-controls','rfi26');btn.setAttribute('aria-label','Hỏi tư vấn thiết kế');
btn.innerHTML='<span class="tabIcon" aria-hidden="true">✉</span><span class="navFull">Hỏi tư vấn TK</span><span class="navShort" aria-hidden="true">Hỏi TK</span><span class="tabHint" id="rfiCount"></span>';
const docsTab=document.getElementById('tabDocuments');(docsTab&&docsTab.nextSibling)?tabs.insertBefore(btn,docsTab.nextSibling):tabs.appendChild(btn);
const dlg=document.createElement('dialog');dlg.id='rfi26';dlg.setAttribute('aria-label','Danh mục đề nghị tư vấn thiết kế');
dlg.innerHTML='<div class="dialogTop"><b>Hỏi tư vấn thiết kế · Trụ sở A Vương</b><div class="actions">'+
 '<button id="rfiPdf" title="Mở bản in – chọn Lưu thành PDF">⬇ PDF</button><button id="rfiDoc">⬇ Word</button><button id="rfiCsv">⬇ Excel</button><button id="rfiClose">Đóng ×</button></div></div>'+
 '<div class="rfiBody"><div class="rfiHead"><div><p>Kính gửi: <b>Công ty CP Tư vấn Thiết kế Xây dựng Đà Nẵng (CDC)</b> · Công trình: <b>Trụ sở điều hành SXKD Công ty CP Thủy điện A Vương</b></p>'+
 '<p class="rfiNote">Các nội dung chưa có trong hồ sơ thiết kế bản vẽ thi công đã phát hành hoặc còn chưa thống nhất giữa các bộ môn. Số vị trí xung đột được xác định bằng kiểm tra chồng hình bao trên mô hình dựng từ hồ sơ scan – là vị trí cần đối chiếu, chưa phải kết luận xung đột thi công.</p></div>'+
 '<div class="rfiStats" id="rfiStats"></div></div>'+
 '<div class="rfiFilter"><input id="rfiSearch" placeholder="Tìm nội dung, bộ môn…" aria-label="Tìm mục"><select id="rfiFilterStatus" aria-label="Lọc trạng thái"><option value="">Mọi trạng thái</option>'+STATUS.map(s=>'<option>'+s+'</option>').join('')+'</select>'+
 '<a href="./De_nghi_TVTK_cung_cap_lam_ro_ho_so_Tru_so_A_Vuong.pdf" target="_blank" rel="noopener">PDF đã lập 29/11</a><a href="./AVuong_xung_dot_dang_xem_V26.3.xlsx" download>Danh sách xung đột (Excel)</a></div>'+
 '<div id="rfiList" class="rfiList"></div></div>';
document.body.appendChild(dlg);

function stats(){const c={};STATUS.forEach(s=>c[s]=0);ITEMS.forEach(it=>c[S(it.id).status]++);
 $('rfiStats').innerHTML=STATUS.map(s=>'<span class="rfiStat rfi-'+STATUS.indexOf(s)+'"><b>'+c[s]+'</b>'+s+'</span>').join('');
 const open=ITEMS.length-c['Đã trả lời']-c['Đã đóng'];$('rfiCount').textContent=open?String(open):'';}
function draw(){const q=($('rfiSearch').value||'').toLowerCase(),fs=$('rfiFilterStatus').value;
 $('rfiList').innerHTML=ITEMS.filter(it=>(!fs||S(it.id).status===fs)&&(!q||(it.id+it.title+it.disc+it.why+it.ask).toLowerCase().includes(q))).map(it=>{const s=S(it.id);
  const refs=it.refs.map(([c,q])=>refIndex(q)>=0?'<button class="rfiRef" data-ref="'+esc(q)+'">'+esc(c)+'</button>':'<span class="rfiRef off">'+esc(c)+'</span>').join('');
  return '<article class="rfiItem rfi-'+STATUS.indexOf(s.status)+'" data-id="'+it.id+'"><div class="rfiHd"><span class="rfiId">'+it.id+'</span><span class="rfiPrio p-'+(it.prio==='Cao'?'hi':'md')+'">'+it.prio+'</span><h3>'+esc(it.title)+'</h3></div>'+
  '<dl><dt>Bộ môn / hồ sơ</dt><dd>'+esc(it.disc)+'</dd><dt>Hiện trạng – căn cứ</dt><dd>'+esc(it.why)+'</dd><dt>Đề nghị cung cấp</dt><dd>'+esc(it.ask)+'</dd></dl>'+
  '<div class="rfiTools">'+(refs?'<span class="rfiLbl">Bản vẽ:</span>'+refs:'')+(it.loc?'<button class="rfiGo" data-go="'+it.id+'">◎ Xem trên 3D</button>':'')+'</div>'+
  '<div class="rfiTrack"><label>Trạng thái<select data-f="status">'+STATUS.map(x=>'<option'+(x===s.status?' selected':'')+'>'+x+'</option>').join('')+'</select></label>'+
  '<label>Ngày gửi<input type="date" data-f="sent" value="'+esc(s.sent)+'"></label><label>Số văn bản<input data-f="doc" value="'+esc(s.doc)+'" placeholder="…/AVC-…"></label>'+
  '<label class="wide">Phản hồi của TVTK / ghi chú<textarea data-f="reply" rows="2" placeholder="Ghi nội dung trả lời, số văn bản trả lời…">'+esc(s.reply)+'</textarea></label></div></article>';}).join('')||'<p class="rfiEmpty">Không có mục phù hợp bộ lọc.</p>';
 stats();}
dlg.addEventListener('change',e=>{const f=e.target.dataset.f,art=e.target.closest('[data-id]');if(!f||!art)return;S(art.dataset.id)[f]=e.target.value;save();if(f==='status')draw();else stats();});
dlg.addEventListener('input',e=>{const f=e.target.dataset.f,art=e.target.closest('[data-id]');if(f&&art&&e.target.tagName==='TEXTAREA'){S(art.dataset.id)[f]=e.target.value;save();}});
dlg.addEventListener('click',e=>{const r=e.target.closest('[data-ref]');if(r){const i=refIndex(r.dataset.ref);if(i>=0){dlg.close();openRef(i);}return;}
 const g=e.target.closest('[data-go]');if(g){goTo(ITEMS.find(x=>x.id===g.dataset.go));}});
$('rfiSearch').oninput=draw;$('rfiFilterStatus').onchange=draw;$('rfiClose').onclick=()=>dlg.close();
btn.onclick=()=>{if(window.AVC_DESKTOP&&window.AVC_DESKTOP.workspace&&window.AVC_DESKTOP.workspace!=='model'){const t=$('tabModel');if(t)t.click();}draw();dlg.showModal();};

function goTo(it){if(!it||!it.loc)return;dlg.close();
 if(it.loc.find&&typeof MEP!=='undefined'){const lv=it.loc.floor;const r=MEP.records.find(r=>it.loc.find.test(r.name||'')&&r.level===lv)||MEP.records.find(r=>it.loc.find.test(r.name||''));
  if(r&&typeof mepMode==='function'&&typeof MEP_LAYERS!=='undefined'){try{mepMode(MEP_LAYERS[r.layer][2],false);mepSelect(r,true);toast(it.id+' · '+r.name);return;}catch(e){console.warn('rfi26 goTo',e);}}}
 try{focusFloor(it.loc.floor==null?-1:it.loc.floor);}catch(e){}
 if(it.loc.at){target.set(...it.loc.at);span=it.loc.span||18;pitch=Math.max(pitch,.45);resize();updateCamera();}
 toast(it.id+' · '+it.title);}

/* ---------- Xuất file ---------- */
function rowsText(){return ITEMS.map((it,i)=>{const s=S(it.id);return [i+1,it.id,it.title,it.disc,it.why,it.ask,it.prio,s.status,s.sent,s.doc,s.reply];});}
const HEAD=['TT','Mã','Nội dung đề nghị','Bộ môn / hồ sơ','Hiện trạng – căn cứ','Hình thức đề nghị cung cấp','Ưu tiên','Trạng thái','Ngày gửi','Số văn bản','Phản hồi TVTK'];
function docHtml(forWord){const today=new Date();
 const rows=rowsText().map(r=>'<tr>'+r.map((c,j)=>'<td'+(j<2||j>5?' class="c"':'')+'>'+esc(c)+'</td>').join('')+'</tr>').join('');
 return '<!DOCTYPE html><html'+(forWord?' xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"':'')+'><head><meta charset="utf-8"><title>De nghi TVTK - Tru so A Vuong</title>'+
 '<style>@page{size:A4 landscape;margin:14mm 12mm}body{font-family:"Times New Roman",serif;font-size:12pt;color:#000}table.h{width:100%;margin-bottom:10px}table.h td{text-align:center;vertical-align:top;border:0}h1{font-size:15pt;text-align:center;margin:8px 0 2px}p.s{text-align:center;font-style:italic;margin:0 0 10px}'+
 'table.t{width:100%;border-collapse:collapse;font-size:10.5pt}table.t th,table.t td{border:1px solid #000;padding:4px;vertical-align:top}table.t th{background:#e6ecef}td.c{text-align:center}.sig{width:100%;margin-top:18px}.sig td{text-align:center;border:0;width:50%;vertical-align:top;height:110px}</style></head><body>'+
 '<table class="h"><tr><td><b>CÔNG TY CỔ PHẦN THỦY ĐIỆN A VƯƠNG</b><br>Số: ......../AVC-........</td><td><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập – Tự do – Hạnh phúc</b><br><i>Đà Nẵng, ngày '+today.getDate()+' tháng '+(today.getMonth()+1)+' năm '+today.getFullYear()+'</i></td></tr></table>'+
 '<h1>DANH MỤC ĐỀ NGHỊ CUNG CẤP, LÀM RÕ HỒ SƠ THIẾT KẾ</h1><p class="s">Phục vụ phối hợp kỹ thuật và mô hình 3D quản lý công trình</p>'+
 '<p><b>Kính gửi:</b> Công ty CP Tư vấn Thiết kế Xây dựng Đà Nẵng (CDC) – Đơn vị tư vấn thiết kế<br><b>Công trình:</b> Trụ sở điều hành sản xuất kinh doanh Công ty Cổ phần Thủy điện A Vương<br><b>Địa chỉ:</b> Thửa đất số 212, tờ bản đồ số 13, phường Thanh Khê, thành phố Đà Nẵng<br><b>Hồ sơ đã nhận:</b> Quyển 2.1, 2.2, 2.3, 2.5, 2.6, 2.7, 2.8, 2.9 (bản PDF scan)</p>'+
 '<p>Trong quá trình đối chiếu hồ sơ thiết kế bản vẽ thi công giữa các bộ môn và dựng mô hình 3D phối hợp, Công ty nhận thấy các nội dung dưới đây chưa có trong hồ sơ đã phát hành hoặc còn chưa thống nhất. Đề nghị Quý đơn vị cung cấp, làm rõ:</p>'+
 '<table class="t"><thead><tr>'+HEAD.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>'+
 '<p><i>Ghi chú:</i> Số vị trí xung đột xác định bằng kiểm tra chồng hình bao trên mô hình dựng từ hồ sơ scan; danh sách chi tiết gửi kèm file AVuong_xung_dot_dang_xem_V26.3.xlsx.</p>'+
 '<p>Đề nghị Quý đơn vị phản hồi trước ngày ...... /...... /'+today.getFullYear()+'. Trân trọng cảm ơn.</p>'+
 '<table class="sig"><tr><td><b>NGƯỜI LẬP</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><br><b>Nguyễn Minh Phong</b></td><td><b>ĐẠI DIỆN CÔNG TY CP THỦY ĐIỆN A VƯƠNG</b><br><i>(Ký tên, đóng dấu)</i></td></tr></table></body></html>';}
function download(name,data,type){const blob=new Blob([data],{type}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),8000);}
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate());};
$('rfiDoc').onclick=()=>{download('De_nghi_TVTK_Tru_so_A_Vuong_'+stamp()+'.doc','﻿'+docHtml(true),'application/msword');toast('Đã xuất file Word.');};
$('rfiCsv').onclick=()=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"';download('De_nghi_TVTK_Tru_so_A_Vuong_'+stamp()+'.csv','﻿'+[HEAD,...rowsText()].map(r=>r.map(q).join(',')).join('\r\n'),'text/csv;charset=utf-8');toast('Đã xuất file Excel (CSV).');};
$('rfiPdf').onclick=()=>{const w=window.open('','_blank');if(!w){toast('Trình duyệt chặn cửa sổ in – hãy cho phép pop-up, hoặc dùng nút Word.');return;}w.document.open();w.document.write(docHtml(false).replace('</body>','<script>setTimeout(function(){window.print()},300)<\/script></body>'));w.document.close();};
window.AVC_RFI26={items:ITEMS,state:()=>JSON.parse(JSON.stringify(st)),open:()=>btn.click(),docHtml};
stats();
})();
