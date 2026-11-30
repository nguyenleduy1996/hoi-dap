import { PEOPLE, findPerson } from "./people.js?v=6";

// Firebase bắt mật khẩu >= 6 ký tự, nên mã 4 ký tự được nối thêm đuôi này.
export const PIN_SUFFIX = "#GR9vote";

export const nameOf = (email = "") => email.split("@")[0];

// Tính kết quả từ danh sách phiếu [{uid, email, leader, guess, updatedAt}]
export function computeResults(votes) {
  const counts = Object.fromEntries(PEOPLE.map((p) => [p.id, 0]));
  for (const v of votes) if (v.leader in counts) counts[v.leader]++;

  const ranked = votes
    .filter((v) => v.leader in counts)
    .map((v) => {
      const actual = counts[v.leader];
      return { ...v, actual, diff: Math.abs(actual - v.guess) };
    })
    .sort((a, b) => a.diff - b.diff || (a.updatedAt?.toMillis?.() ?? 0) - (b.updatedAt?.toMillis?.() ?? 0));

  const best = ranked.length ? ranked[0].diff : null;
  const winners = ranked.filter((r) => r.diff === best);
  return { counts, total: votes.length, ranked, winners, exact: best === 0 };
}

// Biểu đồ thanh ngang, sắp xếp nhiều phiếu nhất lên đầu
export function renderBars(el, counts, total) {
  const max = Math.max(1, ...Object.values(counts));
  const top = Math.max(...Object.values(counts));
  const rows = [...PEOPLE].sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
  el.replaceChildren();
  for (const p of rows) {
    const n = counts[p.id] || 0;
    const pct = total ? Math.round((n / total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span class="avatar sm" style="background:${p.bg}">${p.icon}</span>
      <div class="bar-main">
        <div class="bar-label"><span class="nm"></span>${n > 0 && n === top ? ' <span class="crown">👑 Yêu thích nhất</span>' : ""}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${(n / max) * 100}%;background:${p.color}"></div></div>
      </div>
      <div class="bar-val"><strong>${n}</strong> <span class="q-meta">${pct}%</span></div>`;
    row.querySelector(".nm").textContent = p.name;
    el.append(row);
  }
  const foot = document.createElement("p");
  foot.className = "q-meta";
  foot.style.margin = "8px 0 0";
  foot.textContent = `Tổng: ${total} phiếu`;
  el.append(foot);
}

// Danh sách người thắng [{name, leader, guess, actual, diff}]
export function renderWinners(el, winners) {
  el.replaceChildren();
  if (!winners.length) {
    el.innerHTML = `<div class="empty">Chưa có ai tham gia.</div>`;
    return;
  }
  const note = document.createElement("p");
  note.className = "q-meta";
  note.style.marginTop = "0";
  note.textContent = winners[0].diff === 0
    ? `🎯 ${winners.length} người đoán chính xác!`
    : `Không ai đoán chính xác — ${winners.length} người đoán gần nhất (lệch ${winners[0].diff}).`;
  el.append(note);
  for (const w of winners) {
    const p = findPerson(w.leader);
    const row = document.createElement("div");
    row.className = "winner";
    row.innerHTML = `<span class="trophy">🏆</span>
      <div style="flex:1;min-width:0"><div class="nm"></div>
      <div class="q-meta">Chọn ${p.icon} ${p.name} · đoán ${w.guess} / thực tế ${w.actual}</div></div>`;
    row.querySelector(".nm").textContent = w.name;
    el.append(row);
  }
}
