import{g as r}from"./chunk-HPQ5C4FM.js";r();var c=`COALESCE(
           (SELECT nama FROM service_categories WHERE id = wo.complaint_category_id),
           (SELECT sc.nama FROM service_bookings b JOIN service_categories sc ON sc.id = b.service_category_id
             WHERE b.work_order_id = wo.id ORDER BY b.id DESC LIMIT 1),
           (SELECT GROUP_CONCAT(DISTINCT sc.nama) FROM work_order_diagnoses d
             JOIN service_categories sc ON sc.id = d.service_category_id WHERE d.work_order_id = wo.id)
         )`;function t(e,i,a){if(i==="aktif"){if(["diserahkan","batal","ditolak"].includes(String(e.status)))return!1}else if(i&&i!=="semua"&&e.status!==i)return!1;return!a||[e.nomor_wo,e.nomor_polisi,e.merek_tipe,e.nama_pelanggan,e.keluhan_awal,e.kategori_nama].filter(Boolean).join(" ").toLowerCase().includes(a)}export{c as a,t as b};
