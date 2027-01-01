import{b as E}from"./chunk-EXIMEYTK.js";import{b as w}from"./chunk-6RXEITEE.js";import{h,j as p,q as k,s as g}from"./chunk-V5WIHC6M.js";import"./chunk-UPL5UUVP.js";import"./chunk-3SAEA77C.js";import{c as n}from"./chunk-P77JTFNU.js";import"./chunk-QF6GJJEU.js";import{g as l}from"./chunk-HPQ5C4FM.js";l();async function U(b,f){let s=await g(["resepsionis"],{isMutation:!0});if(!s.ok)return s.response;let{id:T}=await f.params,a=Number(T);if(!Number.isInteger(a)||a<=0)return n.json({error:"ID Work Order tidak valid."},{status:400});try{let e=await b.json(),t=e.cara_serah_terima,o=(e.penerima_nama??"").trim(),d=(e.catatan_penyerahan??"").trim()||null,D=e.mulai_garansi_dari_serah_terima!==!1,_=["Jadwal","Identitas","Dokumen","Kunci","Bukti serah terima"];if(!Array.isArray(e.checklist)||!_.every(i=>e.checklist.includes(i))||!d)throw Error("Lengkapi seluruh pemeriksaan dan rujukan bukti.");if(t!=="diambil_sendiri"&&t!=="diantar_towing")return n.json({error:"UC-42: Cara serah terima wajib dipilih (diambil_sendiri atau diantar_towing)."},{status:400});if(o.length<2)return n.json({error:"UC-42: Nama penerima kendaraan wajib diisi minimal 2 karakter."},{status:400});let r=p(),u=h(r,()=>{let i=r.prepare("SELECT id, nomor_wo, sumber, status, sisa_tagihan, garansi_hari, tanggal_mulai_garansi FROM work_orders WHERE id = ?").get(a);if(!i)return{status:404,error:"Work Order tidak ditemukan."};if(i.status==="diserahkan")return{status:409,error:"Kendaraan pada Work Order ini sudah berstatus diserahkan."};if(i.status!=="selesai")return{status:400,error:`UC-42: Kendaraan hanya dapat diserahkan setelah WO berstatus 'selesai' (status saat ini: ${i.status}).`};if(!r.prepare("SELECT 1 FROM work_orders WHERE id=? AND qc_item_selesai=1 AND qc_part_tercatat=1 AND qc_biaya_terhitung=1").get(a))throw Error("QC belum lengkap.");let m=r.prepare("SELECT vehicle_cost_id FROM internal_services WHERE work_order_id=?").get(a)?.vehicle_cost_id?0:w(r,"bengkel",a),y=m>0;r.prepare("INSERT INTO workshop_checks(work_order_id,release_note) VALUES(?,?) ON CONFLICT(work_order_id) DO UPDATE SET release_note=excluded.release_note").run(a,_.join(", ")+" \xB7 "+d);let c=Number(i.garansi_hari??0);return D&&c>0?r.prepare(`UPDATE work_orders
           SET status = 'diserahkan',
               cara_serah_terima = ?,
               penerima_nama = ?,
               catatan_penyerahan = ?,
               diserahkan_pada = datetime('now'),
               diserahkan_oleh = ?,
               tanggal_mulai_garansi = date('now', '+7 hours'),
               tanggal_berakhir_garansi = date('now', '+7 hours', '+${c} day'),
               updated_at = datetime('now')
           WHERE id = ?`).run(t,o,d,s.user.id,a):r.prepare(`UPDATE work_orders
           SET status = 'diserahkan',
               cara_serah_terima = ?,
               penerima_nama = ?,
               catatan_penyerahan = ?,
               diserahkan_pada = datetime('now'),
               diserahkan_oleh = ?,
               updated_at = datetime('now')
           WHERE id = ?`).run(t,o,d,s.user.id,a),k(r,{entitas:"work_orders",entitas_id:a,aksi:"serah_terima_kendaraan",pelaku:s.user,ringkasan:`${i.nomor_wo} diserahkan (${t}) kepada ${o}${y?` [PIUTANG DIIZINKAN: Rp ${m}]`:""}${d?` \xB7 ${d}`:""}`}),{status:200}});if(u.status!==200)return n.json({error:u.error},{status:u.status});let N=await E(r,{woId:a,pelaku:s.user,judulUpdate:"Kendaraan Telah Diserahkan",detailUpdate:`Diterima oleh ${o} (${t==="diantar_towing"?"Diantar / Towing":"Diambil Sendiri"}).`});return n.json({ok:!0,status:"diserahkan",penerima_nama:o,cara_serah_terima:t,wa_notification:N})}catch(e){let t=e instanceof Error?e.message:"Gagal mencatat penyerahan kendaraan.";return n.json({error:t},{status:400})}}export{U as POST};
