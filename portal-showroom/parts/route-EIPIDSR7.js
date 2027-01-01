import{b as d,d as m}from"./chunk-SRAKP2JW.js";import{j as l,k as c}from"./chunk-EGLCMF2B.js";import{c as s}from"./chunk-S4W2LV5T.js";import"./chunk-KGWVDORB.js";import{g as u}from"./chunk-HPQ5C4FM.js";u();u();function g(o,t,a){let n=i=>i.replace(/\D/g,"").replace(/^0/,"62"),r=n(t);if(r.length<6)return;let e=o.prepare("SELECT id, telepon FROM customers WHERE is_active=1").all().find(i=>i.id!==a&&n(String(i.telepon))===r);return e?{id:Number(e.id)}:void 0}async function O(o){let t=await m(["owner","admin","resepsionis","sales","akuntan"]);if(!t.ok)return t.response;let{searchParams:a}=new URL(o.url),n=a.get("q")?.trim().toLowerCase()||"",r=c(),e=t.user.peran==="sales"?`(c.created_by=${Number(t.user.id)} OR EXISTS(SELECT 1 FROM showroom_visits sv WHERE sv.customer_id=c.id AND sv.sales_id=${Number(t.user.id)})) AND`:"",i=n?r.prepare(`SELECT c.*, u.nama AS pembuat_nama
           FROM customers c
           LEFT JOIN users u ON u.id = c.created_by
           WHERE ${e} c.is_active = 1
             AND (lower(c.nama) LIKE ? OR lower(c.telepon) LIKE ? OR lower(COALESCE(c.alamat, '')) LIKE ?)
           ORDER BY c.id DESC`).all(`%${n}%`,`%${n}%`,`%${n}%`):r.prepare(`SELECT c.*, u.nama AS pembuat_nama
           FROM customers c
           LEFT JOIN users u ON u.id = c.created_by
           WHERE ${e} c.is_active = 1
           ORDER BY c.id DESC`).all();return s.json({customers:i})}async function k(o){let t=await m(["admin","resepsionis","sales"],{isMutation:!0});if(!t.ok)return t.response;try{let a=await o.json(),n=(a.nama??"").trim(),r=(a.telepon??"").trim();if(!n||!r)return s.json({error:"Nama dan nomor telepon wajib diisi."},{status:400});let e=c(),i=l(e,()=>{if(g(e,r))throw Error("Nomor telepon pelanggan sudah terdaftar.");let E=e.prepare(`INSERT INTO customers (nama, telepon, alamat, portal_asal, catatan, izin_dihubungi, created_by)
           VALUES (?, ?, ?, 'showroom', ?, ?, ?)`).run(n,r,(a.alamat??"").trim()||null,(a.catatan??"").trim()||null,a.izin_dihubungi===!1?0:1,t.user.id),p=Number(E.lastInsertRowid);return d(e,{entitas:"customers",entitas_id:p,aksi:"tambah_pelanggan",pelaku:t.user,ringkasan:`Tambah pelanggan showroom: ${n} (${r})`}),p});return s.json({ok:!0,id:i},{status:201})}catch(a){let n=a instanceof Error?a.message:"Gagal menambah pelanggan.";return n.includes("sudah terdaftar")?s.json({error:n},{status:409}):s.json({error:n},{status:400})}}async function y(o){let t=await m(["admin","resepsionis"],{isMutation:!0});if(!t.ok)return t.response;try{let a=await o.json(),n=Number(a.id??0);if(!n)return s.json({error:"ID pelanggan tidak valid."},{status:400});let r=c(),e=r.prepare("SELECT * FROM customers WHERE id = ? AND portal_asal = 'showroom'").get(n);return e?(l(r,()=>{r.prepare(`UPDATE customers
         SET nama = COALESCE(NULLIF(?, ''), nama),
             telepon = COALESCE(NULLIF(?, ''), telepon),
             alamat = ?,
             catatan = ?,
             izin_dihubungi = ?,
             is_active = ?,
             updated_at = datetime('now')
         WHERE id = ?`).run(a.nama?.trim()??"",a.telepon?.trim()??"",a.alamat!==void 0?(a.alamat??"").trim()||null:e.alamat,a.catatan!==void 0?(a.catatan??"").trim()||null:e.catatan,a.izin_dihubungi!==void 0?a.izin_dihubungi?1:0:Number(e.izin_dihubungi),a.is_active!==void 0?a.is_active?1:0:Number(e.is_active),n),d(r,{entitas:"customers",entitas_id:n,aksi:"ubah_pelanggan",pelaku:t.user,ringkasan:`Perbarui pelanggan #${n} (${a.nama?.trim()||String(e.nama)})`})}),s.json({ok:!0})):s.json({error:"Pelanggan showroom tidak ditemukan."},{status:404})}catch(a){let n=a instanceof Error?a.message:"Gagal memperbarui pelanggan.";return s.json({error:n},{status:400})}}export{O as GET,y as PATCH,k as POST};
