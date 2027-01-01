import{a as L}from"./chunk-GB63VRJY.js";import{a as I}from"./chunk-FEP5BJKT.js";import{a as D,b as j}from"./chunk-PDXNSKAB.js";import{a as W}from"./chunk-76BD7HLH.js";import{d as T,h as v,j as h,q as C,s as R}from"./chunk-V5WIHC6M.js";import"./chunk-UPL5UUVP.js";import{b as m}from"./chunk-D6P3SSPZ.js";import{c as t}from"./chunk-P77JTFNU.js";import"./chunk-QF6GJJEU.js";import{g as A}from"./chunk-HPQ5C4FM.js";A();var U=new Set(["registrasi","diagnosis","estimasi","menunggu_dp","dikerjakan","qc","batal"]),$={registrasi:new Set(["registrasi","diagnosis","batal"]),diagnosis:new Set(["registrasi","diagnosis","estimasi","menunggu_dp","batal"]),estimasi:new Set(["diagnosis","estimasi","menunggu_dp","dikerjakan","batal"]),menunggu_dp:new Set(["diagnosis","estimasi","menunggu_dp","dikerjakan","batal"]),dikerjakan:new Set(["estimasi","menunggu_dp","dikerjakan","qc","batal"]),qc:new Set(["dikerjakan","qc"])};async function aa(b,k){let n=await R(["owner","admin","resepsionis","mekanik","akuntan"]);if(!n.ok)return n.response;let{id:l}=await k.params,a=Number(l);if(!Number.isInteger(a)||a<=0)return t.json({error:"ID Work Order tidak valid."},{status:400});let e=h(),r=e.prepare(`SELECT
         wo.*,
         sv.nomor_polisi, sv.merek_tipe, sv.tahun,
         c.nama AS nama_pelanggan, c.telepon AS telepon_pelanggan,
         u.nama AS dibuat_oleh_nama,
         ud.nama AS diserahkan_oleh_nama
       FROM work_orders wo
       JOIN service_vehicles sv ON sv.id = wo.service_vehicle_id
       LEFT JOIN customers c ON c.id = wo.customer_id
       JOIN users u ON u.id = wo.dibuat_oleh
       LEFT JOIN users ud ON ud.id = wo.diserahkan_oleh
       WHERE wo.id = ?`).get(a);if(!r)return t.json({error:"Work Order tidak ditemukan."},{status:404});let s=n.user.peran==="mekanik",o=s?W(e,n.user.id,a):null;if(s&&!o)return t.json({error:"Bukan tugas Anda."},{status:403});let u=e.prepare("SELECT inspector_id,qc_user_id,qc_note,rework_count FROM workshop_checks WHERE work_order_id=?").get(a);e.prepare("SELECT 1 FROM internal_services WHERE work_order_id=?").get(a)&&(r.sumber="internal",r.nama_pelanggan="Showroom");let p=e.prepare(`SELECT d.*, dd.kondisi, dd.tindakan, dd.kebutuhan, m.nama AS mekanik_nama, sc.kode AS kategori_kode, sc.nama AS kategori_nama,
              ui.nama AS diinput_oleh_nama, ui.peran AS diinput_oleh_peran
       FROM work_order_diagnoses d LEFT JOIN diagnosis_details dd ON dd.diagnosis_id=d.id
       JOIN mechanics m ON m.id = d.mekanik_id
       JOIN service_categories sc ON sc.id = d.service_category_id
       LEFT JOIN users ui ON ui.id = d.diinput_oleh
       WHERE d.work_order_id = ?
       ORDER BY d.id ASC`).all(a),i=e.prepare(`SELECT woi.*,
              sc.kode AS kategori_kode, sc.nama AS kategori_nama,
              m.kode AS mekanik_kode, m.nama AS mekanik_nama, m.level AS mekanik_level,
              uu.nama AS diperbarui_oleh_nama, uu.peran AS diperbarui_oleh_peran
       FROM work_order_items woi
       JOIN service_categories sc ON sc.id = woi.service_category_id
       LEFT JOIN mechanics m ON m.id = woi.mechanic_id
       LEFT JOIN users uu ON uu.id = woi.diperbarui_oleh
       WHERE woi.work_order_id = ?
       ORDER BY woi.id ASC`).all(a),_=e.prepare(`SELECT pu.*, sp.kode AS part_kode, sp.nama AS part_nama, sp.satuan,
              u.nama AS dicatat_oleh_nama
       FROM work_order_part_usages pu
       JOIN work_order_items woi ON woi.id = pu.work_order_item_id
       JOIN spare_parts sp ON sp.id = pu.spare_part_id
       JOIN users u ON u.id = pu.dicatat_oleh
       WHERE woi.work_order_id = ?
       ORDER BY pu.id DESC`).all(a),c=e.prepare(`SELECT ma.*, m.nama AS mekanik_nama, m.kode AS mekanik_kode,
              woi.uraian AS item_uraian, u.nama AS ditugaskan_oleh_nama
       FROM mechanic_assignments ma
       JOIN work_order_items woi ON woi.id = ma.work_order_item_id
       JOIN mechanics m ON m.id = ma.mechanic_id
       JOIN users u ON u.id = ma.ditugaskan_oleh
       WHERE woi.work_order_id = ?
       ORDER BY ma.id DESC`).all(a),g=e.prepare(`SELECT p.*, u.nama AS dicatat_oleh_nama, u.peran AS peran_pencatat
       FROM payments p
       JOIN users u ON u.id = p.dicatat_oleh
       WHERE p.work_order_id = ?
       ORDER BY p.id DESC`).all(a),E=e.prepare("SELECT * FROM service_invoices WHERE work_order_id = ?").get(a),w=e.prepare(`SELECT oa.*, u.nama AS diinput_oleh_nama
       FROM owner_approvals oa
       JOIN users u ON u.id = oa.diinput_oleh
       WHERE oa.entitas = 'work_orders' AND oa.entitas_id = ?
       ORDER BY oa.id DESC`).all(a),F=e.prepare("SELECT id, kode, nama, garansi_hari_default FROM service_categories ORDER BY id ASC").all(),y=L(e,a),M=e.prepare("SELECT id, kode, nama, level FROM mechanics WHERE is_active = 1 ORDER BY id ASC").all(),N=e.prepare("SELECT id, kode, nama, brand, work_order_id, satuan, stok_saat_ini, sifat_harga, harga_satuan FROM spare_parts WHERE is_active = 1 AND (work_order_id IS NULL OR work_order_id = ?) ORDER BY kode ASC").all(a),H=e.prepare(`SELECT pm.id, pm.kode, pm.nama, pm.level, sb.kode_booking
       FROM service_bookings sb
       JOIN mechanics pm ON pm.id = sb.preferred_mechanic_id
       WHERE sb.work_order_id = ? AND sb.preferred_mechanic_id IS NOT NULL
       LIMIT 1`).get(a),f=p.length&&["admin"].includes(n.user.peran)?I(e):null,J=D(e,a);return t.json({checks:u,ownId:o,deadline:e.prepare("SELECT due_wib FROM service_deadlines WHERE work_order_id=?").get(a)?.due_wib??null,evidence:s?[]:e.prepare("SELECT jenis,nominal,status,catatan FROM payment_evidence WHERE work_order_id=? ORDER BY id DESC").all(a),work_order:s?{...r,total_disetujui:void 0,total_dp:void 0,sisa_tagihan:void 0,telepon_pelanggan:void 0,catatan_penyerahan:void 0}:r,preferred_mechanic:H??null,wa_summary:s?null:J,tanggal_wib:T(),diagnoses:p.map(d=>{let S=i.find(B=>B.diagnosis_id===d.id);if(!f||!S||S.mechanic_id||S.status_persetujuan==="ditolak")return d;let O=f([{service_category_id:Number(d.service_category_id),kategori_kode:String(d.kategori_kode)}]).kandidat[0];return{...d,saran:O?O.nama+" \xB7 "+O.beban_aktif+" kendaraan aktif":"Belum ada mekanik yang sesuai dan tersedia"}}),items:s?i.map(d=>({...d,harga_jasa:void 0,harga_part_estimasi:void 0})):i,part_usages:s?_.map(d=>({...d,harga_saat_dipakai:void 0})):_,assignments:s?[]:c,payments:s?[]:g,invoice:s?null:E??null,owner_approvals:s?[]:w,garansi_otomatis:y,master:{categories:F,mechanics:M,spare_parts:s?N.map(d=>({...d,harga_satuan:void 0})):N}})}async function ea(b,k){let n=await R(["admin"],{isMutation:!0});if(!n.ok)return n.response;let{id:l}=await k.params,a=Number(l);if(!Number.isInteger(a)||a<=0)return t.json({error:"ID Work Order tidak valid."},{status:400});try{let e=await b.json(),r=String(e.status??"").trim(),s=String(e.catatan_progres??"").trim();if(r==="selesai"||r==="diserahkan")return t.json({error:r==="selesai"?"Status 'Selesai (Siap Diambil)' wajib melalui Cek Akhir & Garansi di Tab 6 agar tagihan & garansi tercatat otomatis.":"Status 'Sudah Diambil' wajib melalui pencatatan Serah Terima di Tab 6."},{status:400});if(!U.has(r))return t.json({error:"Status tujuan tidak valid."},{status:400});if(r==="batal"&&n.user.peran!=="admin")return t.json({error:"Hanya Admin Bengkel yang dapat membatalkan Work Order."},{status:403});let o=h(),u=v(o,()=>{let i=o.prepare("SELECT id, nomor_wo, status FROM work_orders WHERE id = ?").get(a);if(!i)return{status:404,error:"Work Order tidak ditemukan."};if(i.status==="diserahkan"||i.status==="batal"||i.status==="ditolak")return{status:409,error:`Work Order ${i.nomor_wo} sudah berstatus '${m[i.status]??i.status}' dan terkunci.`};if(i.status==="selesai")return{status:409,error:`Work Order ${i.nomor_wo} sudah selesai QC & terbit tagihan. Gunakan Perbaikan Ulang (Rework) atau Serah Terima di Tab 6.`};let _=$[i.status];if(!_||!_.has(r))return{status:409,error:`Transisi status '${m[i.status]??i.status}' -> '${m[r]??r}' tidak diizinkan secara langsung.`};if(r==="batal"){let g=o.prepare("SELECT COUNT(*) AS c FROM payments WHERE work_order_id = ?").get(a).c,E=o.prepare(`SELECT COUNT(*) AS c
               FROM work_order_part_usages pu
               JOIN work_order_items woi ON woi.id = pu.work_order_item_id
               WHERE woi.work_order_id = ?`).get(a).c,w=o.prepare("SELECT COUNT(*) AS c FROM service_invoices WHERE work_order_id = ? AND status <> 'batal'").get(a).c;if(g>0||E>0||w>0)return{status:409,error:"Work Order yang sudah memiliki pembayaran/DP, pemakaian suku cadang, atau tagihan aktif tidak dapat dibatalkan langsung."}}o.prepare("UPDATE work_orders SET status = ?, updated_at = datetime('now') WHERE id = ?").run(r,a);let c=m[r]??r;return C(o,{entitas:"work_orders",entitas_id:a,aksi:"update_status_wo",pelaku:n.user,ringkasan:`Status ${i.nomor_wo}: ${i.status} -> ${r} (${c})${s?` \xB7 ${s}`:""}`}),{status:200,nomorWo:i.nomor_wo,prevStatus:i.status,nextStatus:r,labelBaru:c}});if(u.status!==200)return t.json({error:u.error},{status:u.status});let p=await j(o,{woId:a,pelaku:n.user,judulUpdate:`Status Servis: ${u.labelBaru}`,detailUpdate:s||void 0});return t.json({ok:!0,status:u.nextStatus,status_label:u.labelBaru,wa_notification:p})}catch(e){let r=e instanceof Error?e.message:"Gagal memperbarui status Work Order.";return t.json({error:r},{status:400})}}export{aa as GET,ea as PATCH};
