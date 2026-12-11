// Giải phong cách: dùng chung cho trang chơi và trang admin.
// Danh sách ứng viên KHÔNG để trong code (repo public): admin nạp vào Firestore game/styleCandidates.

const COLORS = ["#2563eb", "#7c3aed", "#db2777", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0d9488", "#0891b2", "#4f46e5", "#9333ea", "#be123c"];

// "WILLY PHAM" -> "Willy Pham"
export const prettyName = (s = "") =>
  s.trim().toLowerCase().replace(/\s+/g, " ").replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());

export const initials = (name = "") => {
  const w = name.trim().split(/\s+/).filter(Boolean);
  return ((w[0]?.[0] || "") + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase() || "?";
};

export function colorOf(id = "") {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}

// Bỏ dấu để tìm kiếm
export const fold = (s = "") => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();

export function avatarHtml(c, small = false) {
  return `<span class="avatar ini${small ? " sm" : ""}" style="background:${colorOf(c.id)}">${initials(c.name)}</span>`;
}

// Đọc danh sách dán từ Excel: mỗi dòng "email <tab> họ tên". Dòng tiêu đề / không có email bị bỏ qua.
export function parseCandidates(text) {
  const seen = new Set(), list = [], bad = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const m = line.match(/([^\s,;]+@[^\s,;]+)[\s,;]+(.+)/);
    if (!m) { if (line.includes("@")) bad.push(line.trim()); continue; }
    const id = m[1].toLowerCase();
    if (seen.has(id)) continue;
    seen.add(id);
    list.push({ id, name: prettyName(m[2]) });
  }
  return { list, bad };
}

// votes: [{uid, email, pick, updatedAt}], candidates: [{id, name}]
export function computeStyleResults(votes, candidates) {
  const counts = Object.fromEntries(candidates.map((c) => [c.id, 0]));
  let total = 0;
  for (const v of votes) if (v.pick in counts) { counts[v.pick]++; total++; }
  const ranking = candidates
    .map((c) => ({ id: c.id, name: c.name, n: counts[c.id] }))
    .filter((r) => r.n > 0)
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  const top = ranking.length ? ranking[0].n : 0;
  const winners = ranking.filter((r) => r.n === top);
  return { counts, total, ranking, winners };
}

// ranking: [{id, name, n}] đã sắp xếp
export function renderStyleBars(el, ranking, total, limit = 10) {
  el.replaceChildren();
  if (!ranking.length) {
    el.innerHTML = `<div class="empty">Chưa có phiếu nào.</div>`;
    return;
  }
  const max = ranking[0].n;
  for (const r of ranking.slice(0, limit)) {
    const pct = total ? Math.round((r.n / total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `${avatarHtml(r, true)}
      <div class="bar-main">
        <div class="bar-label"><span class="nm"></span>${r.n === max ? ' <span class="crown">✨ Phong cách nhất</span>' : ""}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${(r.n / max) * 100}%;background:${colorOf(r.id)}"></div></div>
      </div>
      <div class="bar-val"><strong>${r.n}</strong> <span class="q-meta">${pct}%</span></div>`;
    row.querySelector(".nm").textContent = r.name;
    el.append(row);
  }
  const foot = document.createElement("p");
  foot.className = "q-meta";
  foot.style.margin = "8px 0 0";
  foot.textContent = ranking.length > limit
    ? `Top ${limit} / ${ranking.length} người có phiếu · Tổng: ${total} phiếu`
    : `Tổng: ${total} phiếu`;
  el.append(foot);
}

export function renderStyleWinners(el, winners) {
  el.replaceChildren();
  if (!winners.length) {
    el.innerHTML = `<div class="empty">Chưa có ai được bình chọn.</div>`;
    return;
  }
  if (winners.length > 1) {
    const note = document.createElement("p");
    note.className = "q-meta";
    note.style.marginTop = "0";
    note.textContent = `Đồng hạng: ${winners.length} người cùng ${winners[0].n} phiếu!`;
    el.append(note);
  }
  for (const w of winners) {
    const row = document.createElement("div");
    row.className = "winner";
    row.innerHTML = `<span class="trophy">👑</span>${avatarHtml(w)}
      <div style="flex:1;min-width:0"><div class="nm"></div><div class="q-meta">${w.n} phiếu bình chọn</div></div>`;
    row.querySelector(".nm").textContent = w.name;
    el.append(row);
  }
}
