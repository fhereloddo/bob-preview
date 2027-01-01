import{b as _}from"./chunk-FEP5BJKT.js";import{j as n,s as c}from"./chunk-V5WIHC6M.js";import{c as r}from"./chunk-P77JTFNU.js";import"./chunk-QF6GJJEU.js";import{g as d}from"./chunk-HPQ5C4FM.js";d();async function I(m,w){let t=await c(["admin"]);if(!t.ok)return t.response;let{id:k}=await w.params,e=Number(k);if(!Number.isInteger(e)||e<=0)return r.json({error:"ID Work Order tidak valid."},{status:400});let{searchParams:u}=new URL(m.url),s=u.get("item_id"),o=n();if(!o.prepare("SELECT id, nomor_wo FROM work_orders WHERE id = ?").get(e))return r.json({error:"Work Order tidak ditemukan."},{status:404});let i;if(s!==null?i=o.prepare(`SELECT woi.service_category_id, sc.kode AS kategori_kode
         FROM work_order_items woi
         JOIN service_categories sc ON sc.id = woi.service_category_id
         WHERE woi.work_order_id = ? AND woi.id = ?`).all(e,Number(s)):i=o.prepare(`SELECT woi.service_category_id, sc.kode AS kategori_kode
         FROM work_order_items woi
         JOIN service_categories sc ON sc.id = woi.service_category_id
         WHERE woi.work_order_id = ? AND woi.status_persetujuan <> 'ditolak'`).all(e),s&&!i.length)return r.json({error:"Item servis tidak ditemukan."},{status:404});let g=new Map(i.map(a=>[a.service_category_id,a])),p=_(o,[...g.values()]);return r.json(p)}export{I as GET};
