const searchInput = document.getElementById("searchInput");
if (searchInput) {
  const cards = document.querySelectorAll(".resource-card");
  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    cards.forEach((card) => {
      const t = card.dataset.title?.toLowerCase() || "";
      const l = card.dataset.level?.toLowerCase() || "";
      card.style.display = q && !t.includes(q) && !l.includes(q) ? "none" : "";
    });
  });
}
