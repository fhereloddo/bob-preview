import{g as n}from"./chunk-HPQ5C4FM.js";n();function i(r,e){let t=r.prepare(`INSERT INTO spare_part_movements
        (spare_part_id, jenis, qty_perubahan, stok_sebelum, stok_sesudah,
         referensi_tipe, referensi_id, referensi_kode, catatan, dicatat_oleh)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(e.sparePartId,e.jenis,Math.round(e.qtyPerubahan),Math.round(e.stokSebelum),Math.round(e.stokSesudah),e.referensiTipe??null,e.referensiId??null,e.referensiKode??null,e.catatan??null,e.userId??null);return Number(t.lastInsertRowid)}export{i as a};
