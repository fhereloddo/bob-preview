import{a as f}from"./chunk-76BD7HLH.js";import{d as w,e as b,h as p,j as c,q as h,s as k}from"./chunk-S5BILG2M.js";import{c as u}from"./chunk-P77JTFNU.js";import"./chunk-QF6GJJEU.js";import{g as E}from"./chunk-HPQ5C4FM.js";E();var O=/^\d{4}-\d{2}-\d{2}$/;function R(_,e,a){return _!=="diserahkan"?"menunggu_serah_terima":e===0||!a?"tanpa_garansi":a>=w()?"aktif":"berakhir"}async function W(){let _=await k(["admin","resepsionis","mekanik","owner","akuntan"]);if(!_.ok)return _.response;let e=c(),a=e.prepare(`SELECT wc.*, wo.nomor_wo AS wo_asal_nomor, wo.garansi_hari,
              wo.tanggal_mulai_garansi, wo.tanggal_berakhir_garansi,
              wo_klaim.nomor_wo AS wo_klaim_nomor,
              sv.nomor_polisi, sv.merek_tipe,
              c.nama AS nama_pelanggan, u.nama AS diputus_oleh_nama
       FROM warranty_claims wc
       JOIN work_orders wo ON wo.id = wc.work_order_asal_id
       LEFT JOIN work_orders wo_klaim ON wo_klaim.id = wc.work_order_klaim_id
       JOIN service_vehicles sv ON sv.id = wo.service_vehicle_id
       LEFT JOIN customers c ON c.id = wo.customer_id
       LEFT JOIN users u ON u.id = wc.diputus_oleh
       ORDER BY wc.id DESC`).all(),s=e.prepare(`SELECT wo.id, wo.nomor_wo, wo.status, wo.garansi_hari,
              wo.tanggal_mulai_garansi, wo.tanggal_berakhir_garansi,
              wo.cakupan_garansi, wo.syarat_garansi,
              wo.qc_penyetuju_nama, wo.cara_serah_terima,
              wo.penerima_nama, wo.diserahkan_pada,
              sv.nomor_polisi, sv.merek_tipe, c.nama AS nama_pelanggan
       FROM work_orders wo
       JOIN service_vehicles sv ON sv.id = wo.service_vehicle_id
       LEFT JOIN customers c ON c.id = wo.customer_id
       WHERE wo.status IN ('selesai', 'diserahkan')
       ORDER BY wo.id DESC`).all().map(r=>({...r,status_garansi:R(String(r.status??""),r.garansi_hari!==null&&r.garansi_hari!==void 0?Number(r.garansi_hari):null,r.tanggal_berakhir_garansi??null)}));if(_.user.peran==="mekanik"){let r=t=>!!t&&!!f(e,_.user.id,Number(t));return u.json({claims:a.filter(t=>r(t.work_order_asal_id)||r(t.work_order_klaim_id)),wo_selesai:s.filter(t=>r(t.id))})}return u.json({claims:a,wo_selesai:s})}async function L(_){let e=await k(["admin"],{isMutation:!0});if(!e.ok)return e.response;try{let a=await _.json(),n=Number(a.work_order_id??0),s=Math.round(Number(a.garansi_hari??-1)),r=(a.tanggal_mulai_garansi??"").trim();if(!n)return u.json({error:"Work Order wajib dipilih."},{status:400});if(!Number.isInteger(s)||s<0||s>3650)return u.json({error:"UC-47: Masa berlaku garansi (hari) harus bilangan bulat 0 sampai 3650."},{status:400});if(s>0&&r&&!O.test(r))return u.json({error:"Format tanggal mulai garansi wajib YYYY-MM-DD."},{status:400});let t=c(),o=p(t,()=>{let i=t.prepare("SELECT id, nomor_wo, status, tanggal_mulai_garansi FROM work_orders WHERE id = ?").get(n);if(!i||!["selesai","diserahkan"].includes(i.status))return{status:400,error:"Data garansi hanya dapat diatur untuk Work Order yang sudah selesai/diserahkan."};let l=s===0?"Tanpa Garansi":(a.cakupan_garansi??"").trim()||"Jasa Mekanik & Spare Part",m=(a.syarat_garansi??"").trim()||null;if(s===0)t.prepare(`UPDATE work_orders
           SET garansi_hari = 0,
               tanggal_mulai_garansi = NULL,
               tanggal_berakhir_garansi = NULL,
               cakupan_garansi = ?,
               syarat_garansi = ?,
               updated_at = datetime('now')
           WHERE id = ?`).run(l,m,n);else{let d=r||i.tanggal_mulai_garansi||w();t.prepare(`UPDATE work_orders
           SET garansi_hari = ?,
               tanggal_mulai_garansi = ?,
               tanggal_berakhir_garansi = date(?, '+${s} day'),
               cakupan_garansi = ?,
               syarat_garansi = ?,
               updated_at = datetime('now')
           WHERE id = ?`).run(s,d,d,l,m,n)}let g=t.prepare("SELECT garansi_hari, tanggal_mulai_garansi, tanggal_berakhir_garansi, cakupan_garansi, syarat_garansi FROM work_orders WHERE id = ?").get(n);return h(t,{entitas:"work_orders",entitas_id:n,aksi:"atur_data_garansi",pelaku:e.user,ringkasan:s===0?`${i.nomor_wo}: ditetapkan tanpa garansi`:`${i.nomor_wo}: garansi ${s} hari (${String(g.tanggal_mulai_garansi)} s.d. ${String(g.tanggal_berakhir_garansi)}) \xB7 ${l}`}),{status:200,garansi:g}});return o.status!==200?u.json({error:o.error},{status:o.status}):u.json({ok:!0,garansi:o.garansi})}catch(a){let n=a instanceof Error?a.message:"Gagal memperbarui data garansi.";return u.json({error:n},{status:400})}}async function M(_){let e=await k(["admin","resepsionis"],{isMutation:!0});if(!e.ok)return e.response;try{let a=await _.json(),n=Number(a.work_order_asal_id??0),s=(a.uraian_keluhan??"").trim();if(!n||!s)return u.json({error:"WO asal dan uraian keluhan garansi wajib diisi."},{status:400});let r=c(),t=w(),o=p(r,()=>{let i=r.prepare("SELECT id, nomor_wo, status, garansi_hari, tanggal_berakhir_garansi FROM work_orders WHERE id = ?").get(n);if(!i)return{status:404,error:"Work Order tidak ditemukan."};if(i.status!=="diserahkan")return{status:409,error:"Garansi baru dapat diklaim setelah servis selesai dan kendaraan diserahkan kepada pelanggan."};if(!i.garansi_hari||i.garansi_hari<=0||!i.tanggal_berakhir_garansi)return{status:400,error:`UC-29 / UC-47: ${i.nomor_wo} tidak memiliki masa garansi aktif.`};if(i.tanggal_berakhir_garansi.slice(0,10)<t)return{status:409,error:`Masa garansi ${i.nomor_wo} telah berakhir pada ${i.tanggal_berakhir_garansi.slice(0,10)}.`};if(r.prepare("SELECT id FROM warranty_claims WHERE work_order_asal_id = ? AND keputusan = 'menunggu' LIMIT 1").get(n))return{status:409,error:`Masih ada klaim garansi berstatus menunggu untuk ${i.nomor_wo}.`};let m=(a.catatan??"").trim()||null,g=r.prepare(`INSERT INTO warranty_claims (work_order_asal_id, tanggal_klaim, uraian_keluhan, keputusan, catatan)
           VALUES (?, ?, ?, 'menunggu', ?)`).run(n,t,s,m),d=Number(g.lastInsertRowid);return h(r,{entitas:"warranty_claims",entitas_id:d,aksi:"ajukan_klaim_garansi",pelaku:e.user,ringkasan:`Klaim garansi untuk ${i.nomor_wo}: ${s}`}),{status:201,id:d}});return o.status!==201?u.json({error:o.error},{status:o.status}):u.json({ok:!0,id:o.id},{status:201})}catch(a){let n=a instanceof Error?a.message:"Gagal mencatat klaim garansi.";return u.json({error:n},{status:400})}}async function A(_){let e=await k(["admin"],{isMutation:!0});if(!e.ok)return e.response;try{let a=await _.json(),n=Number(a.id??0),s=a.keputusan;if(!n||s!=="disetujui"&&s!=="ditolak")return u.json({error:"ID klaim dan keputusan (disetujui/ditolak) wajib valid."},{status:400});let r=c(),t=p(r,()=>{let o=r.prepare(`SELECT wc.id, wc.work_order_asal_id, wc.uraian_keluhan, wc.keputusan,
                  wo.nomor_wo, wo.service_vehicle_id, wo.customer_id, wo.sumber, wo.odometer_masuk
           FROM warranty_claims wc
           JOIN work_orders wo ON wo.id = wc.work_order_asal_id
           WHERE wc.id = ?`).get(n);if(!o)return{status:404,error:"Klaim garansi tidak ditemukan."};if(o.keputusan!=="menunggu")return{status:409,error:`Klaim garansi #${n} sudah diputus (${o.keputusan}).`};let i=null;if(s==="disetujui"){let l=b(),g=r.prepare("SELECT COALESCE(MAX(id), 0) AS m FROM work_orders").get().m+1,d=`WO-GAR-${l}-${String(g).padStart(3,"0")}`;for(;r.prepare("SELECT 1 FROM work_orders WHERE nomor_wo = ?").get(d);)g+=1,d=`WO-GAR-${l}-${String(g).padStart(3,"0")}`;let S=r.prepare(`INSERT INTO work_orders
              (nomor_wo, service_vehicle_id, customer_id, sumber, odometer_masuk,
               keluhan_awal, prioritas, status, wo_garansi_asal_id, dibuat_oleh)
             VALUES (?, ?, ?, 'pelanggan_luar', ?, ?, 'urgent', 'registrasi', ?, ?)`).run(d,o.service_vehicle_id,o.customer_id,o.odometer_masuk,`[Klaim Garansi ${o.nomor_wo}] ${o.uraian_keluhan}`,o.work_order_asal_id,e.user.id);i={id:Number(S.lastInsertRowid),nomor_wo:d}}return r.prepare("UPDATE warranty_claims SET keputusan = ?, work_order_klaim_id = ?, catatan = COALESCE(?, catatan), diputus_oleh = ? WHERE id = ?").run(s,i?.id??null,(a.catatan??"").trim()||null,e.user.id,n),h(r,{entitas:"warranty_claims",entitas_id:n,aksi:`keputusan_garansi_${s}`,pelaku:e.user,ringkasan:`Klaim garansi #${n} -> ${s}${i?` \xB7 WO lanjutan ${i.nomor_wo}`:""}`}),{status:200,work_order_klaim:i}});return t.status!==200?u.json({error:t.error},{status:t.status}):u.json({ok:!0,work_order_klaim:t.work_order_klaim})}catch(a){let n=a instanceof Error?a.message:"Gagal memperbarui klaim garansi.";return u.json({error:n},{status:400})}}export{W as GET,A as PATCH,M as POST,L as PUT};
