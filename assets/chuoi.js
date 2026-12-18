/* chuoi.js — Chuỗi học mỗi ngày và Khôi phục chuỗi (trang Tự học).
   Luật (đổi được trong config.js → SITE.chuoi):
   - Một ngày "đạt" khi em làm ĐÚNG ít nhất mucTieuNgay câu khác nhau (mặc định 10). Chuỗi = số ngày đạt liên tiếp.
   - Bỏ lỡ đúng 1 ngày thì chuỗi đứt, nhưng em được khôi phục trong NGÀY HÔM SAU nếu:
       · hôm đó làm đúng heSo × mucTieuNgay câu (mặc định gấp 2 = 20 câu đúng);
       · chuỗi trước đó dài ít nhất chuoiToiThieu ngày (mặc định 3);
       · tháng đó em dùng chưa quá toiDaThang lượt khôi phục (mặc định 3 lượt/tháng, tính theo tháng dương lịch).
   - Một câu chỉ tính một lần mỗi ngày (làm lại cùng câu không cộng thêm). Bỏ lỡ 2 ngày liên tiếp thì không khôi phục được.
   Dữ liệu lưu trên máy của em (localStorage "hc-chuoi"). Phần lõi dưới đây không đụng tới trình duyệt nên kiểm thử được bằng Node. */
(function (G) {
  "use strict";
  const pad = n => String(n).padStart(2, "0");
  const fmt = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const lui = (s, n) => { const p = s.split("-").map(Number); return fmt(new Date(p[0], p[1] - 1, p[2] - n)); };
  const hienNgay = s => { const p = s.split("-"); return p[2] + "/" + p[1]; };

  /* ================================================================ LÕI */
  function Loi(cfg, S, luuFn) {
    const C = Object.assign({ mucTieuNgay: 10, heSo: 2, toiDaThang: 3, chuoiToiThieu: 3 }, cfg || {});
    C.mucTieuNgay = Math.max(1, +C.mucTieuNgay || 10);
    S.ngay = S.ngay || {}; S.kp = S.kp || []; S.best = S.best || 0; S.nhiem = S.nhiem || null;
    const luu = () => { try { luuFn && luuFn(S); } catch (e) {} };
    const d = x => (S.ngay[x] && S.ngay[x].d) || 0;
    const khoi = x => S.kp.some(k => k.m === x);
    const dat = x => d(x) >= C.mucTieuNgay || khoi(x);
    const chuoiDen = x => { let n = 0; while (dat(x) && n < 4000) { n++; x = lui(x, 1); } return n; };
    const lanThang = t => S.kp.filter(k => String(k.luc).slice(0, 7) === t.slice(0, 7)).length;
    const can = () => C.mucTieuNgay * C.heSo;

    function don(t) {                       // chỉ giữ danh sách câu của hôm nay; bỏ dữ liệu quá 400 ngày
      const han = lui(t, 400);
      Object.keys(S.ngay).forEach(k => { if (k < han) delete S.ngay[k]; else if (k !== t && S.ngay[k].ids) delete S.ngay[k].ids; });
    }
    function tinh(t) {
      const qua = lui(t, 1), homDat = dat(t);
      const hienTai = homDat ? chuoiDen(t) : (dat(qua) ? chuoiDen(qua) : 0);
      if (hienTai > S.best) { S.best = hienTai; luu(); }
      let kp = null, truoc = 0;
      if (!dat(qua)) {
        truoc = chuoiDen(lui(t, 2));
        if (truoc >= C.chuoiToiThieu)
          kp = { m: qua, truoc, can: can(), dung: d(t), con: Math.max(0, C.toiDaThang - lanThang(t)), toiDa: C.toiDaThang,
                 dangLam: !!(S.nhiem && S.nhiem.ngay === t && S.nhiem.m === qua) };
      }
      return { hienTai, best: S.best, dung: d(t), muc: C.mucTieuNgay, homDat, kp, truocNgan: (!kp && truoc > 0) ? truoc : 0, toiThieu: C.chuoiToiThieu };
    }
    function kiemTra(t) {                   // đủ số câu của nhiệm vụ khôi phục → khôi phục
      if (!S.nhiem) return null;
      if (S.nhiem.ngay !== t) { S.nhiem = null; luu(); return null; }
      const x = tinh(t);
      if (!x.kp || x.kp.m !== S.nhiem.m) { S.nhiem = null; luu(); return null; }
      if (x.kp.con <= 0 || d(t) < x.kp.can) return null;
      S.kp.push({ m: x.kp.m, luc: t }); S.nhiem = null; luu();
      return { m: x.kp.m, chuoi: tinh(t).hienTai };
    }
    function ghiDung(key, t) {              // một câu làm đúng; mỗi câu chỉ tính 1 lần/ngày
      don(t);
      const e = S.ngay[t] = S.ngay[t] || { d: 0, ids: [] }; e.ids = e.ids || [];
      if (e.ids.indexOf(key) >= 0) return { moi: false, khoiPhuc: null };
      e.ids.push(key); e.d++; luu();
      return { moi: true, khoiPhuc: kiemTra(t) };
    }
    function batDau(t) {                    // em bấm "Khôi phục chuỗi"
      const x = tinh(t);
      if (!x.kp) return { ok: false, lyDo: "khong" };
      if (x.kp.con <= 0) return { ok: false, lyDo: "het-luot" };
      S.nhiem = { m: x.kp.m, ngay: t }; luu();
      return { ok: true, khoiPhuc: kiemTra(t) };
    }
    return { C, S, tinh, ghiDung, batDau, kiemTra, dat, khoi, d };
  }
  G.ChuoiLoi = Loi; G.ChuoiNgay = { fmt, lui };
  if (typeof module !== "undefined" && module.exports) module.exports = { Loi, fmt, lui };
  if (typeof document === "undefined") return;

  /* ================================================================ GIAO DIỆN + GẮN VÀO TRANG TỰ HỌC */
  const KEY = "hc-chuoi";
  const doc = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  const luuLS = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const L = Loi((G.SITE || {}).chuoi, doc(), luuLS);
  const homNay = () => fmt(new Date());
  const T = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

  const css = document.createElement("style");
  css.textContent = `.ch-card{background:linear-gradient(120deg,#fff6e8,#fff0f3);border:1px solid #f3d9b8;border-radius:16px;padding:14px 16px;margin:12px 0}
.ch-top{display:flex;gap:12px;align-items:center}.ch-fire{font-size:38px;line-height:1}.ch-n{font-size:18px}.ch-n b{font-size:30px;color:#d9480f}.ch-s{font-size:13px;color:#7a6a58}
.ch-days{display:flex;gap:6px;margin:10px 0}.ch-d{flex:1;text-align:center;border-radius:10px;padding:5px 0;background:#fff;border:1px solid #eadfce;font-size:12px;color:#7a6a58}
.ch-d b{display:block;font-size:18px;line-height:1.3}.ch-d.dat{background:#fff2d6;border-color:#f4b942}.ch-d.kp{background:#e8f6ee;border-color:#6bbf8a}.ch-d.hom{outline:2px solid #d9480f}
.ch-bar{height:10px;border-radius:6px;background:#f0e4d2;overflow:hidden}.ch-bar i{display:block;height:100%;background:linear-gradient(90deg,#f59f00,#e8590c);border-radius:6px}
.ch-bar.kp i{background:linear-gradient(90deg,#37b24d,#2b8a3e)}.ch-lb{font-size:13px;margin:4px 0 0;color:#5a4a38}
.ch-kp{margin-top:12px;background:#fff;border:2px dashed #37b24d;border-radius:12px;padding:10px 12px}.ch-kp.het{border-color:#adb5bd;border-style:solid;color:#555}
.ch-kp button{margin-top:8px;border:0;border-radius:10px;background:#2b8a3e;color:#fff;font:700 15px inherit;padding:9px 16px;cursor:pointer}
.ch-luat{font-size:12.5px;color:#6b5b49;margin-top:8px}.ch-luat summary{cursor:pointer}.ch-luat ul{margin:4px 0 0 18px;padding:0}`;
  document.head.appendChild(css);

  const box = document.createElement("div"); box.id = "chuoiBox";
  function gan() {
    if (box.parentNode) return;
    const lh = document.getElementById("lhBar");
    if (lh && lh.parentNode) lh.parentNode.insertBefore(box, lh);
    else { const h = document.querySelector("main h1, h1"); if (h && h.parentNode) h.parentNode.insertBefore(box, h.nextSibling); else document.body.prepend(box); }
  }
  function ve() {
    gan();
    const t = homNay(), x = L.tinh(t), c = L.C;
    let ngay = "";
    for (let i = 6; i >= 0; i--) {
      const k = lui(t, i), dt = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8)), kp = L.khoi(k);
      const cls = (kp ? "kp" : L.dat(k) ? "dat" : "") + (i === 0 ? " hom" : "");
      ngay += `<div class="ch-d ${cls}">${T[dt.getDay()]}<b>${kp ? "♻️" : L.dat(k) ? "🔥" : (i === 0 ? "·" : "○")}</b></div>`;
    }
    const dem = x.kp && x.kp.dangLam ? x.kp.can : x.muc;
    const pt = Math.min(100, Math.round(x.dung / dem * 100));
    let kpHtml = "";
    if (x.kp && x.kp.con > 0 && !x.kp.dangLam) {
      kpHtml = `<div class="ch-kp">♻️ Chuỗi <b>${x.kp.truoc} ngày</b> của em bị đứt vào ngày ${hienNgay(x.kp.m)}. Em vẫn <b>khôi phục được trong hôm nay</b> nếu làm đúng <b>${x.kp.can} câu</b> (gấp ${c.heSo} lần ngày thường). Tháng này em còn <b>${x.kp.con}/${x.kp.toiDa}</b> lượt khôi phục.<br><button id="chKp">♻️ Khôi phục chuỗi</button></div>`;
    } else if (x.kp && x.kp.dangLam) {
      kpHtml = `<div class="ch-kp">♻️ <b>Đang khôi phục chuỗi ${x.kp.truoc} ngày</b>: làm đúng thêm <b>${Math.max(0, x.kp.can - x.dung)} câu</b> nữa trong hôm nay (đã ${Math.min(x.dung, x.kp.can)}/${x.kp.can}). Qua nửa đêm mà chưa đủ thì chuỗi mất và lượt khôi phục chưa bị trừ.</div>`;
    } else if (x.kp) {
      kpHtml = `<div class="ch-kp het">Chuỗi ${x.kp.truoc} ngày của em bị đứt hôm qua, nhưng tháng này em đã dùng hết ${x.kp.toiDa} lượt khôi phục. Lượt mới có từ ngày 1 tháng sau — hôm nay em bắt đầu chuỗi mới nhé!</div>`;
    } else if (x.truocNgan) {
      kpHtml = `<div class="ch-kp het">Chuỗi cũ mới ${x.truocNgan} ngày (cần từ ${x.toiThieu} ngày mới khôi phục được). Hôm nay em bắt đầu chuỗi mới nhé!</div>`;
    }
    box.innerHTML = `<div class="ch-card"><div class="ch-top"><div class="ch-fire">${x.hienTai ? "🔥" : "🌱"}</div><div><div class="ch-n"><b>${x.hienTai}</b> ngày liên tiếp</div><div class="ch-s">Kỷ lục của em: ${x.best} ngày</div></div></div>
<div class="ch-days">${ngay}</div>
<div class="ch-bar${x.kp && x.kp.dangLam ? " kp" : ""}"><i style="width:${pt}%"></i></div>
<div class="ch-lb">Hôm nay: <b>${x.dung}/${dem}</b> câu đúng${x.kp && x.kp.dangLam ? " để khôi phục chuỗi" : x.homDat ? " — đã giữ chuỗi hôm nay ✓" : " để giữ chuỗi"}</div>${kpHtml}
<details class="ch-luat"><summary>Luật chuỗi và khôi phục chuỗi</summary><ul>
<li>Mỗi ngày làm đúng ít nhất <b>${x.muc} câu khác nhau</b> để giữ chuỗi (làm lại cùng một câu không được cộng thêm).</li>
<li>Bỏ lỡ <b>đúng 1 ngày</b>: em được khôi phục trong ngày hôm sau, bằng cách làm đúng <b>${c.mucTieuNgay * c.heSo} câu</b> (gấp ${c.heSo} lần).</li>
<li>Chuỗi trước đó phải dài ít nhất <b>${c.chuoiToiThieu} ngày</b>.</li>
<li>Mỗi tháng chỉ khôi phục tối đa <b>${c.toiDaThang} lần</b>; lượt không dồn sang tháng sau.</li>
<li>Bỏ lỡ 2 ngày liên tiếp thì không khôi phục được.</li></ul></details></div>`;
    const b = document.getElementById("chKp");
    if (b) b.onclick = () => { const r = L.batDau(homNay()); if (r.khoiPhuc) bao(r.khoiPhuc); ve(); };
  }
  function bao(k) { if (G.toast) G.toast("♻️ Đã khôi phục chuỗi! Em đang có " + k.chuoi + " ngày liên tiếp 🔥", 5000); }
  function bam(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return "q" + (h >>> 0).toString(36); }

  /* mỗi lần hiện phản hồi "✓ Chính xác" của trang luyện tập → tính 1 câu đúng (khoá = đầu đề câu) */
  new MutationObserver(ms => {
    for (const m of ms) for (const n of m.addedNodes) {
      if (n.nodeType !== 1 || !n.classList || !n.classList.contains("fb") || !n.classList.contains("ok")) continue;
      const q = document.getElementById("pQ"), key = bam(((q && q.textContent) || "").replace(/\s+/g, " ").trim().slice(0, 100));
      const dem0 = L.tinh(homNay()).homDat, r = L.ghiDung(key, homNay());
      if (r.khoiPhuc) bao(r.khoiPhuc);
      else if (r.moi && !dem0 && L.tinh(homNay()).homDat && G.toast) G.toast("🔥 Đủ " + L.C.mucTieuNgay + " câu đúng — em giữ được chuỗi hôm nay!", 4000);
      ve();
    }
  }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) ve(); });
  setInterval(ve, 60000);
  ve();
  G.Chuoi = { ve, loi: L };
})(typeof window !== "undefined" ? window : globalThis);
