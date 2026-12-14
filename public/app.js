const form = document.getElementById("analyzeForm");
const imageInput = document.getElementById("wasteImage");
const preview = document.getElementById("preview");
const uploadZone = document.querySelector(".upload-zone");
const message = document.getElementById("formMessage");
const results = document.getElementById("results");

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    message.textContent = "La photo dépasse 5 Mo. Choisissez une image plus légère.";
    imageInput.value = "";
    return;
  }
  preview.src = URL.createObjectURL(file);
  preview.hidden = false;
  uploadZone.querySelector(".upload-symbol").hidden = true;
  uploadZone.querySelector("strong").textContent = file.name;
  uploadZone.querySelector("small").textContent = "Photo prête à être envoyée";
  message.textContent = "";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  button.innerHTML = "Analyse en cours…";
  message.textContent = "";

  try {
    const response = await fetch("/api/analyze", { method: "POST", body: new FormData(form) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Impossible d'analyser cette demande.");

    document.getElementById("resultSummary").textContent =
      `${data.material} · Quantité déclarée : ${data.quantity} · ${data.analysisType}`;
    const icons = ["✳", "◇", "↗"];
    document.getElementById("productGrid").innerHTML = data.products.map((product, index) => `
      <article class="product-card">
        <div class="product-icon">${icons[index % icons.length]}</div>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.detail)}</p>
        <span class="level">${escapeHtml(product.level)}</span>
        <p>${escapeHtml(product.suitability)}</p>
        <p class="caution">Précaution : ${escapeHtml(product.caution)}</p>
      </article>`).join("");
    document.getElementById("resultNotice").textContent = data.notice;
    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Révéler les possibilités <span>→</span>';
  }
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}
