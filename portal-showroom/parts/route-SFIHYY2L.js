import{b as S,c as f}from"./chunk-J5E7LL7N.js";import{b as m,d as k,i as b}from"./chunk-SRAKP2JW.js";import{j as p,k as E}from"./chunk-EGLCMF2B.js";import{i as N}from"./chunk-LEHVRBKO.js";import"./chunk-7HEQZFTL.js";import{c as o}from"./chunk-S4W2LV5T.js";import"./chunk-KGWVDORB.js";import{g}from"./chunk-HPQ5C4FM.js";g();async function K(h,c){let s=await k(["admin","sales","resepsionis","owner","akuntan"]);if(!s.ok)return s.response;let{id:n}=await c.params,r=Number(n);if(!Number.isInteger(r)||r<=0)return o.json({error:"ID unit tidak valid."},{status:400});let a=E(),t=b(s.user),e=a.prepare(`SELECT v.*,vd.warna,vd.stnk,vd.bpkb,vd.sales_id,s.nama AS sales_nama,vp.merek, l.kode AS lokasi_kode, l.nama AS lokasi_nama
       FROM vehicle_stocks v
       LEFT JOIN vehicle_details vd ON vd.vehicle_stock_id=v.id
       LEFT JOIN vehicle_profiles vp ON vp.vehicle_stock_id=v.id
       LEFT JOIN users s ON s.id=vd.sales_id
       LEFT JOIN locations l ON l.id = v.location_id
       WHERE v.id = ?`).get(r);if(!e)return o.json({error:"Unit tidak ditemukan."},{status:404});let i=a.prepare(`SELECT * FROM vehicle_acquisitions
       WHERE vehicle_stock_id = ?
       ORDER BY id DESC LIMIT 1`).get(r),l=a.prepare(`SELECT vc.*, u.nama AS pencatat_nama, u.peran='akuntan' AS verified
       FROM vehicle_costs vc
       LEFT JOIN users u ON u.id = vc.created_by
       WHERE vc.vehicle_stock_id = ?
       ORDER BY vc.tanggal DESC, vc.id DESC`).all(r),d=a.prepare(`SELECT id, filename, caption, is_primary, sort_order, created_at
       FROM vehicle_photos
       WHERE vehicle_stock_id = ?
       ORDER BY is_primary DESC, sort_order ASC, id ASC`).all(r),T=a.prepare(`SELECT h.*,lc.pic,lc.konfirmasi, fl.nama AS dari_lokasi, tl.nama AS ke_lokasi, u.nama AS pelaku_nama
       FROM vehicle_location_histories h
       LEFT JOIN location_contacts lc ON lc.history_id=h.id LEFT JOIN locations fl ON fl.id = h.from_location_id
       JOIN locations tl ON tl.id = h.to_location_id
       JOIN users u ON u.id = h.dipindah_oleh
       WHERE h.vehicle_stock_id = ?
       ORDER BY h.tanggal_pindah DESC, h.id DESC`).all(r),A=a.prepare(`SELECT n.*, u.nama AS input_nama, EXISTS(SELECT 1 FROM sale_decisions d JOIN vehicle_bookings b ON d.booking_id=b.id
 WHERE d.negotiation_id=n.id AND d.keputusan='setuju' AND b.status='aktif') AS active_order
       FROM vehicle_negotiations n
       JOIN users u ON u.id = n.diinput_oleh
       WHERE n.vehicle_stock_id = ?
       ORDER BY n.id DESC`).all(r),y=a.prepare(`SELECT b.*, u.nama AS pencatat_nama
       FROM vehicle_bookings b
       JOIN users u ON u.id = b.dicatat_oleh
       WHERE b.vehicle_stock_id = ?
       ORDER BY b.id DESC`).all(r),C=a.prepare(`SELECT h.*, u.nama AS diserahkan_nama
       FROM vehicle_handovers h
       JOIN users u ON u.id = h.diserahkan_oleh
       WHERE h.vehicle_stock_id = ?
       ORDER BY h.id DESC`).all(r),D=a.prepare(`SELECT oa.*, u.nama AS input_nama
       FROM owner_approvals oa
       JOIN users u ON u.id = oa.diinput_oleh
       WHERE oa.entitas = 'vehicle_stocks' AND oa.entitas_id = ?
       ORDER BY oa.id DESC`).all(r),I=a.prepare("SELECT id, kode, nama FROM locations WHERE is_active = 1 ORDER BY id ASC").all(),v=Math.round(l.reduce((u,M)=>u+Number(M.nominal??0),0)),w=Math.round(Number(i?.modal_showroom??0)),L=Math.round(Number(i?.modal_mitra??0)),_=w+L,O=e.harga_jual===null||e.harga_jual===void 0?null:Math.round(Number(e.harga_jual)),R=O!==null&&_>0,F=R?O-_-v:null;return o.json({sellers:s.user.peran==="admin"?a.prepare("SELECT id,nama FROM users WHERE is_active=1 AND portal!='bengkel' AND (peran='sales' OR EXISTS(SELECT 1 FROM user_roles r WHERE r.user_id=users.id AND r.peran='sales')) ORDER BY nama").all():[],unit:{...e,is_priority:Number(e.is_priority)===1,umur_hari:N(e.tanggal_masuk,e.tanggal_keluar),...t?{total_biaya:v}:{},...t?{total_modal:_,laba_bersih:F,laba_lengkap:R}:{}},acquisition:t?i??null:i?{jenis:i.jenis,mitra_nama:i.mitra_nama,penanggung_service:i.penanggung_service}:null,photos:d.map(u=>({...u,is_primary:Number(u.is_primary)===1,url:`/api/uploads/units/${encodeURIComponent(u.filename)}`})),costs:t?l:s.user.peran==="admin"?a.prepare("SELECT r.*,u.nama AS pencatat_nama,0 AS verified, d.hasil,d.alasan FROM vehicle_cost_requests r LEFT JOIN vehicle_cost_decisions d ON d.request_id=r.id JOIN users u ON u.id=r.created_by WHERE r.vehicle_stock_id=? AND r.created_by=?").all(r,s.user.id):[],location_history:T,negotiations:s.user.peran==="admin"||t?A:[],bookings:s.user.peran==="admin"||t?y:[],handovers:s.user.peran==="admin"||t?C:[],owner_approvals:t?D:[],locations:I,can_read_capital:t})}async function z(h,c){let s=await k(["admin","owner","resepsionis"],{isMutation:!0,strategic:!0});if(!s.ok)return s.response;let n=E(),r=Number((await c.params).id);try{let a=await h.json();if(a.details){let e=a.details,i=s.user.peran==="admin";if(!i&&s.user.peran!=="resepsionis"||!i&&("warna"in e||"sales_id"in e))return o.json({error:"Identitas unit hanya dapat diubah Admin."},{status:403});if(![e.stnk,e.bpkb].every(l=>[0,1,null].includes(l)))throw Error("Periksa status dokumen.");return p(n,()=>{if(!n.prepare("SELECT 1 FROM vehicle_stocks WHERE id=? AND status IN ('tersedia','booking')").get(r))throw Error("Unit tidak aktif.");let l=n.prepare("SELECT * FROM vehicle_details WHERE vehicle_stock_id=?").get(r),d=i?e.sales_id:l?.sales_id??null;if(i&&d!==null&&!n.prepare("SELECT 1 FROM users WHERE id=? AND is_active=1 AND portal!='bengkel' AND (peran='sales' OR EXISTS(SELECT 1 FROM user_roles r WHERE r.user_id=users.id AND r.peran='sales'))").get(d))throw Error("Sales tidak aktif.");return n.prepare("INSERT INTO vehicle_details(vehicle_stock_id,warna,stnk,bpkb,sales_id) VALUES(?,?,?,?,?) ON CONFLICT(vehicle_stock_id) DO UPDATE SET warna=excluded.warna,stnk=excluded.stnk,bpkb=excluded.bpkb,sales_id=excluded.sales_id").run(r,i?e.warna.trim()||null:l?.warna??null,e.stnk,e.bpkb,d),m(n,{entitas:"vehicle_stocks",entitas_id:r,aksi:"dokumen_unit",pelaku:s.user,ringkasan:"STNK "+e.stnk+" \xB7 BPKB "+e.bpkb}),o.json({ok:!0})})}if(s.user.peran==="resepsionis")return o.json({error:"Hanya dokumen unit."},{status:403});let t=["is_priority","priority_rank","priority_note","kategori_gerak"];if(Object.keys(a).some(e=>t.includes(e)!==(s.user.peran==="owner")))return o.json({error:"Prioritas ditetapkan Owner. Data kendaraan dikelola Admin."},{status:403});if(a.is_priority&&!a.priority_note?.trim())throw Error("Isi alasan operasional untuk Sales.");return Object.keys(a).some(e=>!["merek_tipe","tahun","kilometer","nomor_polisi","nomor_rangka","nomor_mesin","masa_stnk","is_priority","priority_rank","priority_note","kategori_gerak"].includes(e))?o.json({error:"Perubahan keuangan harus melalui Finance dan Owner."},{status:403}):p(n,()=>{let e=n.prepare("SELECT * FROM vehicle_stocks WHERE id=? AND status IN ('tersedia','booking')").get(r);if(!e)throw Error("Unit tidak aktif.");if(a.nomor_rangka!==void 0&&(a.nomor_rangka=S(a.nomor_rangka),f(n,a.nomor_rangka,r)))throw Error("Nomor rangka sudah digunakan.");for(let i of Object.keys(a)){let l=i==="is_priority"?+!!a[i]:a[i];n.prepare("UPDATE vehicle_stocks SET "+i+"=?,updated_at=datetime('now') WHERE id=?").run(l,r)}return m(n,{entitas:"vehicle_stocks",entitas_id:r,aksi:"ubah_unit",pelaku:s.user,ringkasan:Object.keys(a).map(i=>i+" "+e[i]+" \u2192 "+a[i]).join(", ")}),o.json({ok:!0})})}catch(a){return o.json({error:a.message},{status:409})}}export{K as GET,z as PATCH};
