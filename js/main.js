document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const grid = document.getElementById("project-grid");
  if (!grid || typeof projects === "undefined") return;

  grid.innerHTML = projects.map((project, index) => `
    <a class="project-card" href="project.html?id=${encodeURIComponent(project.id)}">
      <div class="card-image-wrap">
        <img class="card-image" src="${project.cover}" alt="${escapeHTML(project.title)} 대표 이미지" loading="lazy">
        <span class="card-open">VIEW PROJECT ↗</span>
      </div>
      <div class="card-info">
        <div><span class="card-number">${String(index + 1).padStart(2, "0")}</span><h3>${escapeHTML(project.title)}</h3></div>
        <span class="card-category">${escapeHTML(project.category)} · ${escapeHTML(project.year)}</span>
      </div>
      <p class="card-summary">${escapeHTML(project.summary)}</p>
    </a>
  `).join("");
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}
