// router.js
document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");

  async function loadPage(page) {
    try {
      const response = await fetch(`../html/pages/${page}.html`);
      const html = await response.text();
      content.innerHTML = html;
      window.scrollTo(0, 0); // Subir al inicio
    } catch (err) {
      content.innerHTML = "<h2>Error al cargar la página 😢</h2>";
    }
  }

  // Detectar cambio en el hash de la URL
  window.addEventListener("hashchange", () => {
    const page = location.hash.replace("#", "") || "home";
    loadPage(page);
  });

  // Cargar la página inicial
  const initialPage = location.hash.replace("#", "") || "home";
  loadPage(initialPage);
});
