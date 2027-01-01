import{j as c,s as d}from"./chunk-V5WIHC6M.js";import{e as E,g as t}from"./chunk-HPQ5C4FM.js";t();t();var v=`WHERE CASE ?
      WHEN 'mekanik' THEN wo.status IN ('dikerjakan','qc') AND EXISTS (
        SELECT 1 FROM work_order_items i JOIN mechanics m ON m.id = i.mechanic_id
        WHERE i.work_order_id = wo.id AND m.user_id = ? AND i.status_kerja IN ('ditugaskan','dikerjakan'))
      WHEN 'akuntan' THEN wo.status = 'menunggu_dp' OR inv.sisa_piutang > 0
      ELSE wo.status NOT IN ('diserahkan','batal','ditolak') OR inv.sisa_piutang > 0 END`;async function R(N=!1){let e=await d(["owner","admin","resepsionis","mekanik","akuntan"]);if(!e.ok)return e;let a=c(),r=a.prepare(`
    SELECT (SELECT COUNT(*) FROM work_orders WHERE status='menunggu_dp') AS wo_menunggu_dp,
      (SELECT COUNT(*) FROM spare_parts WHERE is_active=1 AND work_order_id IS NULL AND stok_saat_ini <= stok_minimum) AS part_menipis_count,
      (SELECT COUNT(*) FROM warranty_claims WHERE keputusan='menunggu') AS klaim_garansi_menunggu
  `).get();if(N)return{...e,data:{ringkasan:r}};let s=e.user.peran,o=s==="owner",u=s==="akuntan",_=s==="mekanik",{today:n}=a.prepare("SELECT date('now', '+7 hours') AS today").get(),g=a.prepare(`
    SELECT COUNT(DISTINCT service_vehicle_id) AS occupied,
      COUNT(DISTINCT CASE WHEN status <> 'selesai' THEN service_vehicle_id END) AS active
    FROM work_orders WHERE status NOT IN ('diserahkan','batal','ditolak')
  `).get(),i=Number(E.env.BOB_KAPASITAS_BENGKEL),p=Number.isSafeInteger(i)&&i>0,m=u||_?[]:a.prepare(`
    SELECT id, tanggal_kunjungan, COALESCE(NULLIF(waktu_kedatangan,''), jam_kunjungan) AS jam,
      merek_tipe, nomor_polisi, nama_pelanggan, status
    FROM service_bookings WHERE status IN ('menunggu','dikonfirmasi') AND work_order_id IS NULL
      AND tanggal_kunjungan >= ?
    ORDER BY tanggal_kunjungan, CASE jam_kunjungan WHEN 'pagi' THEN 1 WHEN 'siang' THEN 2 ELSE 3 END, waktu_kedatangan, id
  `).all(n),k=a.prepare(`
    SELECT wo.id, wo.nomor_wo, wo.service_vehicle_id, wo.status, wo.prioritas, wo.cara_serah_terima,
      sv.nomor_polisi, sv.merek_tipe, c.nama AS nama_pelanggan,
      ${_?"NULL AS jatuh_tempo, NULL AS sisa_piutang, NULL AS pending":"inv.jatuh_tempo, inv.sisa_piutang, inv.pengaju_pelunasan IS NOT NULL AS pending"}
    FROM work_orders wo JOIN service_vehicles sv ON sv.id = wo.service_vehicle_id
    LEFT JOIN customers c ON c.id = wo.customer_id
    LEFT JOIN service_invoices inv ON inv.work_order_id = wo.id AND inv.status IN ('terbit','sebagian')
    ${v}
    ORDER BY (inv.jatuh_tempo < ? AND inv.sisa_piutang > 0) DESC, wo.prioritas = 'urgent' DESC, wo.id
  `).all(s,e.user.id,n),S=o||u?a.prepare(`
    SELECT COALESCE(SUM(nominal),0) AS total FROM payments
    WHERE jenis IN ('dp_servis','pelunasan_servis') AND substr(tanggal,1,7)=?
  `).get(n.slice(0,7)):null,l={stages:o?a.prepare(`
    SELECT status, COUNT(DISTINCT service_vehicle_id) AS cars, SUM(total_disetujui) AS amount
    FROM work_orders WHERE status NOT IN ('ditolak','batal')
      AND strftime('%Y-%m', created_at, '+7 hours') = ?
    GROUP BY status ORDER BY cars DESC
  `).all(n.slice(0,7)):[],today:n,capacity:g,slots:p?i:0,arrivals:m,jobs:k,revenue:S,ringkasan:r};return{...e,data:l}}export{v as a,R as b};
