const houses = [
  {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780064562874--0.3007241276391137image.webp&w=1920&q=75",
    location: "Գառնի",
    guests: 6,
    price: "45,000 ֏",
  },

  {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1759149473223--0.33907271602966693image.webp&w=1920&q=75",
    location: "Բյուրական",
    guests: 4,
    price: "39,000 ֏",
  },

  {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1760005109524--0.7146180130446265image.webp&w=1920&q=75",
    location: "Եղվարդ",
    guests: 30,
    price: "80,000 ֏",
  },
    {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1760005109524--0.7146180130446265image.webp&w=1920&q=75",
    location: "Եղվարդ",
    guests: 30,
    price: "80,000 ֏",
  },
    {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780064562874--0.3007241276391137image.webp&w=1920&q=75",
    location: "Գառնի",
    guests: 6,
    price: "45,000 ֏",
  },

  {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1759149473223--0.33907271602966693image.webp&w=1920&q=75",
    location: "Բյուրական",
    guests: 4,
    price: "39,000 ֏",
  },
   {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1760005109524--0.7146180130446265image.webp&w=1920&q=75",
    location: "Եղվարդ",
    guests: 30,
    price: "80,000 ֏",
  },
    {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1760005109524--0.7146180130446265image.webp&w=1920&q=75",
    location: "Եղվարդ",
    guests: 30,
    price: "80,000 ֏",
  },
    {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780064562874--0.3007241276391137image.webp&w=1920&q=75",
    location: "Գառնի",
    guests: 6,
    price: "45,000 ֏",
  },
   {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1780064562874--0.3007241276391137image.webp&w=1920&q=75",
    location: "Գառնի",
    guests: 6,
    price: "45,000 ֏",
  },

  {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1759149473223--0.33907271602966693image.webp&w=1920&q=75",
    location: "Բյուրական",
    guests: 4,
    price: "39,000 ֏",
  },

  {
    image:
      "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1760005109524--0.7146180130446265image.webp&w=1920&q=75",
    location: "Եղվարդ",
    guests: 30,
    price: "80,000 ֏",
  },
];

const cards = document.getElementById("cards");

houses.forEach((house) => {
  cards.innerHTML += `
    <div class="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg duration-300">
      
      <img
        src="${house.image}"
        class="w-full h-64 object-cover"
      >

      <div class="p-4">

        <div class="flex justify-between mb-3">
          <span>${house.location}</span>
          <span>${house.guests} 👥</span>
        </div>

        <h3 class="text-2xl font-bold text-orange-500">
          ${house.price}
        </h3>

      </div>

    </div>
  `;
}); 