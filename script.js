// Edita aquí nombres, descripciones, precios e imágenes del catálogo.
const WHATSAPP_NUMBER = "526461717688"; // Código de país +52 y número proporcionado.

const wines = [
  {
    name: "Cabernet Sauvignon & Merlot",
    type: "Tinto · Ensamble",
    description: "Un ensamble de carácter equilibrado, con presencia de fruta y una estructura amable.",
    price: 299,
    referencePrice: 585,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Bordeaux_Chateau_Smith_Haut_Lafitte_Cabernet_Sauvignon_vines.jpg/960px-Bordeaux_Chateau_Smith_Haut_Lafitte_Cabernet_Sauvignon_vines.jpg",
    imageAlt: "Uvas de Cabernet Sauvignon en un viñedo",
    imageCredit: "Megan Mallen",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bordeaux_Chateau_Smith_Haut_Lafitte_Cabernet_Sauvignon_vines.jpg",
    imageLicense: "CC BY 2.0",
    imageLicenseUrl: "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    name: "Cabernet Sauvignon, Zinfandel & Primitivo",
    type: "Tinto · Ensamble",
    description: "Una mezcla de perfil intenso y expresivo, ideal para acompañar sabores robustos.",
    price: 239,
    referencePrice: 439,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Ripe_Zinfandel_grapes_in_Dry_Creek_Valley-8958.jpg/960px-Ripe_Zinfandel_grapes_in_Dry_Creek_Valley-8958.jpg",
    imageAlt: "Uvas maduras de Zinfandel en un viñedo",
    imageCredit: "Frank Schulenburg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ripe_Zinfandel_grapes_in_Dry_Creek_Valley-8958.jpg",
    imageLicense: "CC BY-SA 4.0",
    imageLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    name: "Tempranillo",
    type: "Tinto · Varietal",
    description: "Una variedad clásica de perfil frutal y especiado, versátil para compartir en la mesa.",
    price: 299,
    referencePrice: 585,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Close_up_of_tempranillo_grapes.jpg/960px-Close_up_of_tempranillo_grapes.jpg",
    imageAlt: "Racimo de uvas Tempranillo",
    imageCredit: "Fabio Ingrosso",
    imageSource: "https://commons.wikimedia.org/wiki/File:Close_up_of_tempranillo_grapes.jpg",
    imageLicense: "CC BY 2.0",
    imageLicenseUrl: "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    name: "Nebbiolo",
    type: "Tinto · Varietal",
    description: "Una uva de gran personalidad, conocida por su carácter, estructura y elegancia.",
    price: 399,
    referencePrice: 1485,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Close_up_of_Nebbiolo_cluster_in_Italy.jpg/960px-Close_up_of_Nebbiolo_cluster_in_Italy.jpg",
    imageAlt: "Racimo de uvas Nebbiolo en Italia",
    imageCredit: "Hanna",
    imageSource: "https://commons.wikimedia.org/wiki/File:Close_up_of_Nebbiolo_cluster_in_Italy.jpg",
    imageLicense: "CC BY 2.0",
    imageLicenseUrl: "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    name: "Sauvignon Blanc",
    type: "Blanco · Varietal",
    description: "Una opción fresca y aromática, con un perfil que acompaña muy bien pescados y mariscos.",
    price: 249,
    referencePrice: 450,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Sauvignon_Blanc_DSC_4417.JPG/960px-Sauvignon_Blanc_DSC_4417.JPG",
    imageAlt: "Uvas y hoja de la variedad Sauvignon Blanc",
    imageCredit: "Karl Bauer",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sauvignon_Blanc_DSC_4417.JPG",
    imageLicense: "CC BY 3.0 AT",
    imageLicenseUrl: "https://creativecommons.org/licenses/by/3.0/at/"
  },
  {
    name: "Chardonnay",
    type: "Blanco · Varietal",
    description: "Una variedad versátil, de perfil amplio, ideal para acompañar aves, pastas y quesos suaves.",
    price: 199,
    referencePrice: 399,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Chardonnay_Grape_Vine_View_from_the_Wine_Stand_at_W%C3%B6lffer_Estate_Vineyard.jpg/960px-Chardonnay_Grape_Vine_View_from_the_Wine_Stand_at_W%C3%B6lffer_Estate_Vineyard.jpg",
    imageAlt: "Uvas Chardonnay en un viñedo",
    imageCredit: "Mark Weinberg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Chardonnay_Grape_Vine_View_from_the_Wine_Stand_at_W%C3%B6lffer_Estate_Vineyard.jpg",
    imageLicense: "CC0",
    imageLicenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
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
        <span class="image-credit"><a href="${wine.imageSource}" target="_blank" rel="noopener">Foto: ${wine.imageCredit}</a> · <a href="${wine.imageLicenseUrl}" target="_blank" rel="noopener">${wine.imageLicense}</a></span>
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
