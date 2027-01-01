import{a as e,b as k,c as b}from"./chunk-U7R6SNXQ.js";import{j as S,s as N}from"./chunk-V5WIHC6M.js";import{c as p}from"./chunk-P77JTFNU.js";import"./chunk-QF6GJJEU.js";import{e as _,g as m}from"./chunk-HPQ5C4FM.js";m();async function Y(c){let s=await N(["owner","akuntan"]);if(!s.ok)return s.response;let{searchParams:A}=new URL(c.url),t=b(A.get("periode")),n=k(t),a=S(),i=a.prepare(`SELECT
         COUNT(*) AS total,
         SUM(CASE WHEN prioritas = 'urgent' THEN 1 ELSE 0 END) AS urgent,
         SUM(CASE WHEN status IN ('selesai', 'diserahkan') THEN 1 ELSE 0 END) AS selesai,
         SUM(CASE WHEN status NOT IN ('selesai', 'diserahkan', 'batal', 'ditolak') THEN 1 ELSE 0 END) AS aktif
       FROM work_orders
       WHERE date(created_at, '+7 hours') BETWEEN ? AND ?`).get(...e(t)),r=a.prepare(`SELECT
         COUNT(*) AS total,
         SUM(CASE WHEN prioritas = 'urgent' THEN 1 ELSE 0 END) AS urgent,
         SUM(CASE WHEN status IN ('selesai', 'diserahkan') THEN 1 ELSE 0 END) AS selesai
       FROM work_orders
       WHERE date(created_at, '+7 hours') BETWEEN ? AND ?`).get(...e(n)),d=a.prepare("SELECT status, COUNT(*) AS jumlah FROM work_orders WHERE date(created_at,'+7 hours') BETWEEN ? AND ? GROUP BY status ORDER BY jumlah DESC").all(...e(t)),C=a.prepare("SELECT COALESCE(SUM(total_tagihan), 0) AS total, COUNT(*) AS jumlah FROM service_invoices WHERE tanggal_terbit BETWEEN ? AND ? AND status <> 'batal'").get(...e(t)),g=a.prepare("SELECT COALESCE(SUM(total_tagihan), 0) AS total, COUNT(*) AS jumlah FROM service_invoices WHERE tanggal_terbit BETWEEN ? AND ? AND status <> 'batal'").get(...e(n)),h=a.prepare(`SELECT
         m.kode, m.nama, m.level,
         COUNT(CASE WHEN woi.status_kerja IN ('ditugaskan', 'dikerjakan') THEN 1 END) AS item_aktif,
         COUNT(CASE WHEN woi.status_kerja = 'selesai' THEN 1 END) AS item_selesai,
         COUNT(DISTINCT (SELECT service_vehicle_id FROM work_orders WHERE id=woi.work_order_id)) AS mobil
       FROM mechanics m
       LEFT JOIN work_order_items woi ON woi.mechanic_id = m.id AND date(woi.created_at,'+7 hours') BETWEEN ? AND ?
       WHERE m.is_active = 1
       GROUP BY m.id
       ORDER BY item_aktif DESC, m.id ASC`).all(...e(t)),O=a.prepare("SELECT kode, nama, stok_saat_ini, stok_minimum, sifat_harga, harga_satuan FROM spare_parts WHERE is_active = 1 AND work_order_id IS NULL AND stok_saat_ini <= stok_minimum ORDER BY stok_saat_ini ASC").all(),o=a.prepare("SELECT COALESCE(SUM(total_nilai), 0) AS total, COUNT(*) AS jumlah FROM part_purchases WHERE tanggal BETWEEN ? AND ?").get(...e(t)),T=a.prepare("SELECT keputusan, COUNT(*) AS jumlah FROM warranty_claims WHERE tanggal_klaim BETWEEN ? AND ? GROUP BY keputusan").all(...e(t)),R=a.prepare("SELECT COALESCE(SUM(nominal), 0) AS total, COUNT(*) AS jumlah FROM payments WHERE jenis IN ('dp_servis','pelunasan_servis') AND tanggal BETWEEN ? AND ?").get(...e(t)),v=a.prepare("SELECT COALESCE(SUM(nominal), 0) AS total, COUNT(*) AS jumlah FROM payments WHERE jenis IN ('dp_servis','pelunasan_servis') AND tanggal BETWEEN ? AND ?").get(...e(n)),L=a.prepare("SELECT COALESCE(SUM(nominal), 0) AS total, COUNT(*) AS jumlah FROM payments WHERE arah = 'keluar' AND tanggal BETWEEN ? AND ?").get(...e(t)),M=a.prepare("SELECT COALESCE(SUM(sisa_piutang), 0) AS total, COUNT(*) AS jumlah FROM service_invoices WHERE status IN ('terbit', 'sebagian')").get(),u=a.prepare("SELECT COALESCE(SUM(sisa_hutang), 0) AS total, COUNT(*) AS jumlah FROM supplier_payables WHERE status IN ('terbuka', 'sebagian')").get(),l=a.prepare(`SELECT COALESCE(SUM(MAX(0, saldo_awal_hutang - COALESCE(saldo_awal_terbayar, 0))), 0) AS total,
                COUNT(*) AS jumlah
         FROM suppliers
         WHERE is_active = 1 AND saldo_awal_hutang > COALESCE(saldo_awal_terbayar, 0)`).get(),j={total:Number(u.total)+Number(l.total),jumlah:Number(u.jumlah)+Number(l.jumlah)},D=a.prepare("SELECT COUNT(*) AS jumlah, COALESCE(SUM(ABS(selisih)), 0) AS total_selisih FROM bank_reconciliations WHERE status = 'selisih_terbuka'").get(),E=s.user.peran==="owner"||s.user.peran==="akuntan",U=E?a.prepare(`SELECT
             vs.kode_unit, vs.merek_tipe, vs.jenis_kepemilikan, vs.status, vs.harga_jual,
             va.modal_showroom, va.modal_mitra, va.pemegang_modal_terbanyak,
             va.persentase_showroom, va.persentase_mitra, va.mitra_nama, va.catatan_negosiasi,
             COALESCE((SELECT SUM(vc.nominal) FROM vehicle_costs vc WHERE vc.vehicle_stock_id = vs.id), 0) AS total_biaya_unit
           FROM vehicle_stocks vs
           LEFT JOIN vehicle_acquisitions va ON va.id = (
             SELECT id FROM vehicle_acquisitions WHERE vehicle_stock_id = vs.id ORDER BY id DESC LIMIT 1
           )
           ORDER BY vs.id ASC`).all():[],W=a.prepare(`SELECT oa.id, oa.portal, oa.jenis_keputusan, oa.ringkasan_keputusan,
              oa.rujukan_wa, oa.disetujui_pada, u.nama AS diinput_oleh_nama
       FROM owner_approvals oa
       JOIN users u ON u.id = oa.diinput_oleh
       ORDER BY oa.id DESC
       LIMIT 10`).all(),w=[..._.env.BOB_AUTO_SEED==="1"?["Angka yang tampil saat ini memuat data contoh pengembangan."]:[],"Target jumlah pelanggan bengkel dari luar belum ditentukan oleh pemilik.","Data dari catatan Excel lama belum dimasukkan ke sistem ini."];return p.json({periode:t,pembanding:n,can_read_capital:E,catatan_keterbukaan:w,B1:{bulan_ini:{total:Number(i.total??0),urgent:Number(i.urgent??0),selesai:Number(i.selesai??0),aktif:Number(i.aktif??0)},bulan_lalu:{total:Number(r.total??0),urgent:Number(r.urgent??0),selesai:Number(r.selesai??0)},per_status:d},B2:{invoice_bulan_ini:C,invoice_bulan_lalu:g,beban_mekanik:h},B3:{stok_perhatian:O,pembelian_bulan_ini:o,garansi:T},K1:{kas_masuk_bulan_ini:R,kas_masuk_bulan_lalu:v,kas_keluar_bulan_ini:L,pengadaan_part_bulan_ini:o},K2:{piutang_terbuka:M,hutang_supplier_terbuka:j,hutang_po_terbuka:u,saldo_awal_hutang_supplier:l,selisih_rekonsiliasi_terbuka:D},K3:{unit_stok_dan_join:U},jejak_persetujuan_wa:W})}export{Y as GET};
