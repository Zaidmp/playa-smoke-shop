/* Draws the menu from menu.js. You shouldn't need to edit this file. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Shop details
  document.title = SHOP.name + " · Menu";
  $("shop-name").textContent = SHOP.name;
  $("shop-tag").textContent = SHOP.tagline;
  $("f-addr").textContent = SHOP.address;
  $("f-hours").textContent = SHOP.hours;
  const tel = String(SHOP.phone).replace(/[^\d+]/g, "");
  $("f-phone").innerHTML = SHOP.phone ? `<a href="tel:${esc(tel)}">${esc(SHOP.phone)}</a>` : "";
  // Hide any footer box that has nothing in it yet
  for (const id of ["f-addr", "f-hours", "f-phone"]) $(id).parentElement.hidden = !$(id).textContent.trim();
  if (SHOP.instagram) {
    const ig = SHOP.instagram.replace(/^@/, "");
    $("f-ig").innerHTML = `<a href="https://instagram.com/${encodeURIComponent(ig)}">@${esc(ig)}</a>`;
  } else {
    $("f-ig-box").hidden = true;
  }

  // 21+ check
  if (SHOP.ageGate) {
    let ok = false;
    try { ok = localStorage.getItem("age-ok") === "1"; } catch (e) {}
    if (!ok) {
      $("gate").hidden = false;
      document.body.classList.add("locked");
      $("gate-yes").focus();
    }
    $("gate-yes").addEventListener("click", () => {
      try { localStorage.setItem("age-ok", "1"); } catch (e) {}
      $("gate").hidden = true;
      document.body.classList.remove("locked");
    });
    $("gate-no").addEventListener("click", () => { $("gate-msg").hidden = false; });
  }

  // Categories
  const cats = ["All", ...new Set(MENU.map(m => m.category).filter(Boolean))];
  let cat = "All";
  $("cats").innerHTML = cats.map(c =>
    `<button class="chip-btn" data-cat="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`
  ).join("");
  $("cats").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    cat = b.dataset.cat;
    $("cats").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    draw();
  });
  $("q").addEventListener("input", draw);

  // Placeholder picture when an item has no photo
  const ph = name => {
    const letter = esc((name || "?").trim().charAt(0).toUpperCase());
    return `<div class="ph" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M35 90c-8-14 10-20 2-34s8-20 4-36M55 90c-6-12 10-18 4-30s6-18 2-30M72 90c-6-10 8-16 3-26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".35"/></svg><span>${letter}</span></div>`;
  };

  const card = m => `
    <article class="card">
      ${m.image ? `<img class="pic" src="${esc(m.image)}" alt="${esc(m.name)}" loading="lazy">` : ph(m.name)}
      <div class="body">
        ${m.category ? `<p class="cat">${esc(m.category)}</p>` : ""}
        <h2>${esc(m.name)}</h2>
        ${m.note ? `<p class="note">${esc(m.note)}</p>` : ""}
        <p class="fl-head">${(m.flavors || []).length} flavors</p>
        <ul class="flavors">${(m.flavors || []).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>
    </article>`;

  function draw() {
    const q = $("q").value.trim().toLowerCase();
    const list = MENU.filter(m =>
      (cat === "All" || m.category === cat) &&
      (!q || [m.name, m.category, m.note, ...(m.flavors || [])].join(" ").toLowerCase().includes(q))
    );
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("count").textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;
  }
  draw();
}
