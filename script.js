// Edita aquí nombres, descripciones, precios e imágenes del catálogo.
const WHATSAPP_NUMBER = "526461717688"; // Código de país +52 y número proporcionado.

const wines = [
  {
    name: "Cabernet Sauvignon & Merlot",
    type: "Tinto · Ensamble",
    description: "Un ensamble de carácter equilibrado, con presencia de fruta y una estructura amable.",
    price: 299,
    referencePrice: 585,
    image: "images/Cabernet Sauvignon & Merlot.webp",
    imageAlt: "Uvas de Cabernet Sauvignon en un viñedo",
  },
  {
    name: "Cabernet Sauvignon, Zinfandel & Primitivo",
    type: "Tinto · Ensamble",
    description: "Una mezcla de perfil intenso y expresivo, ideal para acompañar sabores robustos.",
    price: 239,
    referencePrice: 439,
    image: "images/Cabernet Sauvignon, Zinfandel & Primitivo.jpg",
    imageAlt: "Uvas maduras de Zinfandel en un viñedo",
  },
  {
    name: "Tempranillo",
    type: "Tinto · Varietal",
    description: "Una variedad clásica de perfil frutal y especiado, versátil para compartir en la mesa.",
    price: 299,
    referencePrice: 585,
    image: "images/Tempranillo.webp",
    imageAlt: "Racimo de uvas Tempranillo",
  },
  {
    name: "Nebbiolo",
    type: "Tinto · Varietal",
    description: "Una uva de gran personalidad, conocida por su carácter, estructura y elegancia.",
    price: 399,
    referencePrice: 1485,
    image: "images/Nebbiolo.avif",
    imageAlt: "Racimo de uvas Nebbiolo en Italia",
  },
  {
    name: "Sauvignon Blanc",
    type: "Blanco · Varietal",
    description: "Una opción fresca y aromática, con un perfil que acompaña muy bien pescados y mariscos.",
    price: 249,
    referencePrice: 450,
    image: "images/Sauvignon Blanc.jpg",
    imageAlt: "Uvas y hoja de la variedad Sauvignon Blanc",
  },
  {
    name: "Chardonnay",
    type: "Blanco · Varietal",
    description: "Una variedad versátil, de perfil amplio, ideal para acompañar aves, pastas y quesos suaves.",
    price: 199,
    referencePrice: 399,
    image: "images/Chardonnay.jpg",
    imageAlt: "Uvas Chardonnay en un viñedo",
  }
];

const money = value => new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0
}).format(value);

const grid = document.querySelector("#wine-grid");

grid.innerHTML = wines.map((wine, index) => {
  const discount = Math.round((1 - wine.price / wine.referencePrice) * 100);
  const priceMarkup = `
    <span class="price-block">
      <span class="reference-price">${money(wine.referencePrice)} MXN</span>
      <span class="price">${money(wine.price)}<small>MXN · precio especial por botella</small></span>
      <span class="saving">AHORRA ${discount}%</span>
    </span>`;
  const message = encodeURIComponent(
    `Hola, me interesa el vino ${wine.name}. ¿Me compartes información y disponibilidad?`
  );

  return `
    <article class="wine-card">
      <div class="wine-image">
        <img src="${wine.image}" alt="${wine.imageAlt}" loading="lazy">
        <span class="wine-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="discount-ribbon">AHORRA ${discount}%</span>
      </div>
      <div class="wine-info">
        <p class="wine-type">${wine.type}</p>
        <h3>${wine.name}</h3>
        <p>${wine.description}</p>
        <div class="wine-bottom">
          ${priceMarkup}
          <a class="wine-order" href="https://wa.me/${WHATSAPP_NUMBER}?text=${message}" target="_blank" rel="noopener">Consultar / pedir</a>
        </div>
      </div>
    </article>`;
}).join("");

document.querySelector("#year").textContent = new Date().getFullYear();
