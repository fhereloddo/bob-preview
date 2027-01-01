import{b as h}from"./chunk-PDXNSKAB.js";import{a as b}from"./chunk-76BD7HLH.js";import{d as _,g as p,h as l,j as w,q as j,s as f}from"./chunk-V5WIHC6M.js";import"./chunk-UPL5UUVP.js";import"./chunk-D6P3SSPZ.js";import{c as n}from"./chunk-P77JTFNU.js";import"./chunk-QF6GJJEU.js";import{g as c}from"./chunk-HPQ5C4FM.js";c();async function R(E,g){let t=await f(["admin","mekanik"],{isMutation:!0});if(!t.ok)return t.response;let{id:N}=await g.params,r=Number(N);if(!Number.isInteger(r)||r<=0)return n.json({error:"ID Work Order tidak valid."},{status:400});try{let i=await E.json(),s=(i.catatan_temuan??"").trim();if(s.length<6)return n.json({error:"Catatan temuan QC wajib diisi minimal 6 karakter."},{status:400});let d=Array.isArray(i.item_ids)?i.item_ids.map(e=>Number(e)).filter(e=>Number.isInteger(e)&&e>0):[],a=w(),m=_(),u=l(a,()=>{if(p(a,m))return{status:409,error:`Periode akuntansi ${m.slice(0,7)} sudah ditutup buku.`};let e=a.prepare("SELECT id, nomor_wo, status FROM work_orders WHERE id = ?").get(r);if(!e)return{status:404,error:"Work Order tidak ditemukan."};if(t.user.peran==="mekanik"&&(!b(a,t.user.id,r)||e.status!=="qc"))throw Error("QC di luar penugasan.");if(!["dikerjakan","qc"].includes(e.status))return{status:409,error:`Rework QC hanya dapat dilakukan saat servis berstatus 'dikerjakan' atau 'qc' (saat ini: ${e.status}).`};let o=0;if(d.length>0){let k=d.map(()=>"?").join(", "),T=a.prepare(`UPDATE work_order_items
             SET status_kerja = 'dikerjakan',
                 waktu_selesai = NULL,
                 diperbarui_oleh = ?,
                 updated_at = datetime('now')
             WHERE work_order_id = ?
               AND status_persetujuan = 'disetujui'
               AND status_kerja='selesai' AND id IN (${k})`).run(t.user.id,r,...d);o=Number(T.changes??0)}else{let k=a.prepare(`UPDATE work_order_items
             SET status_kerja = 'dikerjakan',
                 waktu_selesai = NULL,
                 diperbarui_oleh = ?,
                 updated_at = datetime('now')
             WHERE work_order_id = ?
               AND status_persetujuan = 'disetujui'
               AND status_kerja = 'selesai'`).run(t.user.id,r);o=Number(k.changes??0)}if(a.prepare(`UPDATE work_orders
         SET status = 'dikerjakan',
             qc_item_selesai = 0,
             qc_part_tercatat = 0,
             qc_biaya_terhitung = 0,
             qc_penyetuju_nama = NULL,
             updated_at = datetime('now')
         WHERE id = ?`).run(r),!o)throw Error("Pilih pekerjaan selesai.");return a.prepare("INSERT INTO workshop_checks(work_order_id,rework_count,qc_note) VALUES(?,1,?) ON CONFLICT(work_order_id) DO UPDATE SET qc_user_id=NULL,qc_note=excluded.qc_note,rework_count=rework_count+1").run(r,s),j(a,{entitas:"work_orders",entitas_id:r,aksi:"qc_rework",pelaku:t.user,ringkasan:`${e.nomor_wo} belum lolos QC \u2014 dikembalikan ke perbaikan (${o} item): ${s}`}),{status:200,affectedItems:o,nomorWo:e.nomor_wo}});if(u.status!==200)return n.json({error:u.error},{status:u.status});let q=await h(a,{woId:r,pelaku:t.user,judulUpdate:"Penyempurnaan Pengerjaan (Cek Akhir)",detailUpdate:`Tim kami sedang menyempurnakan hasil pemeriksaan akhir: ${s}`});return n.json({ok:!0,status:"dikerjakan",item_dikembalikan:u.affectedItems,catatan_temuan:s,wa_notification:t.user.peran==="mekanik"?null:q})}catch(i){let s=i instanceof Error?i.message:"Gagal memproses pengembalian perbaikan (rework).";return n.json({error:s},{status:400})}}export{R as POST};
