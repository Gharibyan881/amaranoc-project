const properties = [
  {
    title: "Լյուքս վիլլա բաց լողավազանով",
    location: "Ծաղկաձոր",
    guests: 10,
    price: 85000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1779200491048--0.3266189723921251image.webp&w=1920&q=75",
    rating: 4.9
  },
  {
    title: "Քարե հանգստյան տուն լեռներում",
    location: "Դիլիջան",
    guests: 8,
    price: 45000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1772101270175--0.33528012693145826image.webp&w=1920&q=75",
    rating: 4.8
  },
  {
    title: "Փայտե վիլլա ջակուզիով և տեռասով",
    location: "Սևան",
    guests: 6,
    price: 55000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1764083598180--0.6582491079586374image.webp&w=1920&q=75",
    rating: 5.0
  },
  {
    title: "Ժամանակակից տուն բաց լողավազանով",
    location: "Գառնի",
    guests: 12,
    price: 120000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780584030566--0.16507992429368068image.webp&w=1920&q=75",
    rating: 4.9
  },
  {
    title: "Հանգստյան գյուղական տուն",
    location: "Գյումրի",
    guests: 7,
    price: 35000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1745226138943--0.01421026746821985image.webp&w=1920&q=75",
    rating: 4.7
  },
  {
    title: "Լյուքս վիլլա մեծ բաց լողավազանով",
    location: "Ծաղկաձոր",
    guests: 15,
    price: 180000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780490099610--0.39916955699536416image.webp&w=1920&q=75",
    rating: 5.0
  },
  {
    title: "Փայտե կոտեջ ջակուզիով",
    location: "Դիլիջան",
    guests: 5,
    price: 48000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1768380706620--0.5416288751044531image.webp&w=1920&q=75",
    rating: 4.8
  },
  {
    title: "Բաց լողավազանով վիլլա լեռների տեսարանով",
    location: "Աշտարակ",
    guests: 9,
    price: 95000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780571641642--0.5264571544763701image.webp&w=1920&q=75",
    rating: 4.9
  },
  {
    title: "Հարմարավետ տուն ընտանիքի համար",
    location: "Սևան",
    guests: 6,
    price: 42000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1778744544176--0.9742892469611801image.webp&w=1920&q=75",
    rating: 4.6
  },
  {
    title: "Պրեմիում վիլլա մեծ տեռասով և լողավազանով",
    location: "Ծաղկաձոր",
    guests: 14,
    price: 250000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780488408453--0.5351027738256924image.webp&w=1920&q=75",
    rating: 5.0
  },
  {
    title: "Քարե տուն հինավուրց ոճով",
    location: "Գառնի",
    guests: 8,
    price: 65000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1772096919031--0.050258973710116006image.webp&w=1920&q=75",
    rating: 4.8
  },
  {
    title: "Ժամանակակից կոտեջ բաց լողավազանով",
    location: "Թբլիսյան ճանապարհ",
    guests: 10,
    price: 135000,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1764500077731--0.12333157753130175image.webp&w=1920&q=75",
    rating: 4.9
  }
];

function createPropertyCard(prop) {
  const card = document.createElement('div');
  card.className = "bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition";
  card.innerHTML = `
    <div class="relative">
      <img src="${prop.image}" class="w-full h-56 object-cover" alt="${prop.title}"/>
      <button class="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow">
        ❤️
      </button>
    </div>
    <div class="p-4">
      <div class="flex justify-between items-start">
        <div>
          <p class="font-semibold text-lg">${prop.title}</p>
          <p class="text-gray-500 text-sm">${prop.location}</p>
        </div>
        <div class="text-right">
          <div class="text-orange-600 font-bold">${prop.price.toLocaleString('hy-AM')} ֏</div>
          <div class="text-xs text-gray-400">գիշերվա</div>
        </div>
      </div>
      <div class="flex items-center gap-1 mt-3 text-sm">
        <span>👥 ${prop.guests}</span>
        <span class="ml-auto">⭐ ${prop.rating}</span>
      </div>
    </div>
  `;
  return card;
}

// Render all properties
function renderProperties() {
  const container = document.getElementById('properties-grid');
  container.innerHTML = '';
  properties.forEach(prop => {
    container.appendChild(createPropertyCard(prop));
  });
}

// Toggle active filter buttons
function toggleActive(el) {
  document.querySelectorAll('.active-filter').forEach(btn => btn.classList.remove('active-filter', 'bg-orange-600', 'text-white', 'border-orange-600'));
  el.classList.add('active-filter', 'bg-orange-600', 'text-white', 'border-orange-600');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderProperties();
});