import{g as i}from"./chunk-HPQ5C4FM.js";i();function _(o,e,r){return o.prepare(`SELECT m.id FROM mechanics m WHERE m.user_id=? AND m.is_active=1 AND (
    EXISTS(SELECT 1 FROM work_order_items WHERE work_order_id=? AND mechanic_id=m.id)
    OR EXISTS(SELECT 1 FROM work_order_diagnoses WHERE work_order_id=? AND mekanik_id=m.id)
    OR EXISTS(SELECT 1 FROM workshop_checks WHERE work_order_id=? AND inspector_id=m.id))`).get(e,r,r,r)?.id}function a(o,e){let r=o.prepare(`SELECT approved_version,(SELECT MAX(id) FROM work_order_items WHERE work_order_id=?) version
    FROM internal_services WHERE work_order_id=?`).get(e,e);return!r||!!r.version&&r.version===r.approved_version}export{_ as a,a as b};
