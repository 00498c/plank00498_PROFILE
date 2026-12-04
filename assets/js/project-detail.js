document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const params = new URLSearchParams(window.location.search);
  const project = projects.find(item => item.id === params.get("id"));
  const container = document.getElementById("project-detail");

  if (!project) {
    container.innerHTML = '<a class="back-link" href="index.html">← ALL PROJECTS</a><h1>Project not found.</h1><p>프로젝트가 없거나 주소가 잘못되었습니다.</p>';
    return;
  }
    // 프로젝트별 갤러리 연결
  const galleryLinks = {
    "mayday-syndrome": "gallery-mayday.html",
    "coma": "gallery-coma.html",
    "miche": "gallery-miche.html",
    "lune": "gallery-lune.html"
  };

  const galleryLink = document.querySelector(".gallery-link");

  if (galleryLink && galleryLinks[project.id]) {
    galleryLink.href = galleryLinks[project.id];
  }

  document.title = `${project.title} — Portfolio`;
  document.getElementById("project-category").textContent = `${project.category} / ${project.year}`;
  document.getElementById("project-title").textContent = project.title;
  document.getElementById("project-summary").textContent = project.summary;
  document.getElementById("project-planning").textContent = project.planning;
  document.getElementById("project-design").textContent = project.design;
if (project.id === "lune") {
  document.getElementById("design-heading").textContent = "02 / VIDEO";
  document.getElementById("design-title").textContent = "영상";

  document.getElementById("project-video").innerHTML = `
    <div class="video-container">
      <iframe
        src="https://www.youtube.com/embed/KqBs7NeueFo"
        title="LUNE Video"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>
    </div>
  `;
}
  document.getElementById("project-illustration-text").textContent = project.illustrationText;
if (project.id === "mayday-syndrome") {
  document.getElementById("illustration-heading").textContent = "03 / EXHIBITION";
  document.getElementById("illustration-title").textContent = "전시";
}

  const cover = document.getElementById("project-cover");
  cover.src = project.cover;
  const galleryCover = document.getElementById("gallery-cover");

if (galleryCover) {
  galleryCover.src = project.galleryCover || project.cover;
  galleryCover.alt = `${project.title} Gallery`;
}
  cover.alt = `${project.title} 대표 이미지`;

  document.getElementById("project-meta").innerHTML = `
    <span><b>YEAR</b>${escapeHTML(project.year)}</span>
    <span><b>FIELD</b>${escapeHTML(project.category)}</span>
    <span><b>ROLE</b>${escapeHTML(project.role)}</span>
  `;

  renderImages("planning-images", project.planningImages, "Planning");
  renderImages("design-images", project.designImages, "Design");
  renderImages("illustration-images", project.illustrationImages, "Illustration");
  if (project.id === "mayday-syndrome") {
  renderImages("exhibition-images", project.exhibitionImages, "Exhibition");
  }
  renderPDFs("pdf-archive", project.pdfs);

  const currentIndex = projects.findIndex(item => item.id === project.id);
  const next = projects[(currentIndex + 1) % projects.length];
  const nextLink = document.getElementById("next-project");
  nextLink.href = `project.html?id=${encodeURIComponent(next.id)}`;
  nextLink.textContent = `NEXT: ${next.title.toUpperCase()} ↗`;
});

function renderImages(targetId, images = [], label) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = images.map((src, index) => `
    <figure><img src="${src}" alt="${label} image ${index + 1}" loading="lazy"></figure>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}
function renderPDFs(targetId, pdfs = []) {
  const target = document.getElementById(targetId);
  if (!target) return;

  target.innerHTML = pdfs.map(pdf => `
    <div class="pdf-item">
      <span>${escapeHTML(pdf.title)}</span>
      <div>
        <a href="${escapeHTML(pdf.file)}" target="_blank" rel="noopener">VIEW PDF ↗</a>
        <a href="${escapeHTML(pdf.file)}" download>DOWNLOAD ↓</a>
      </div>
    </div>
  `).join("");
}