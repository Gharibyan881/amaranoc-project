const houses = [
  {
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
    title: "Luxury Villa",
    location: "Ծաղկաձոր",
    price: "85,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
    title: "Pool House",
    location: "Դիլիջան",
    price: "95,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    title: "Modern Cottage",
    location: "Աղվերան",
    price: "75,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
    title: "Pool House",
    location: "Դիլիջան",
    price: "95,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
    title: "Luxury Villa",
    location: "Ծաղկաձոր",
    price: "85,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    title: "Modern Cottage",
    location: "Աղվերան",
    price: "75,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
    title: "Luxury Villa",
    location: "Ծաղկաձոր",
    price: "85,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
    title: "Pool House",
    location: "Դիլիջան",
    price: "95,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    title: "Modern Cottage",
    location: "Աղվերան",
    price: "75,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
    title: "Luxury Villa",
    location: "Ծաղկաձոր",
    price: "85,000 ֏"
  },
  {
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
    title: "Pool House",
    location: "Դիլիջան",
    price: "95,000 ֏"
  },
      {
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
    title: "Pool House",
    location: "Դիլիջան",
    price: "95,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
    title: "Luxury Villa",
    location: "Ծաղկաձոր",
    price: "85,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    title: "Modern Cottage",
    location: "Աղվերան",
    price: "75,000 ֏"
  },

    {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    title: "Modern Cottage",
    location: "Աղվերան",
    price: "75,000 ֏"
  },
];


const container = document.getElementById("houses");

houses.forEach((house) => {
  container.innerHTML += `
    <div class="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl duration-300">

      <img
        src="${house.image}"
        class="w-full h-64 object-cover"
      >

      <div class="p-5">

        <h3 class="text-xl font-bold mb-2">
          ${house.title}
        </h3>

        <p class="text-gray-500 mb-3">
          ${house.location}
        </p>

        <div class="flex justify-between items-center">

          <span class="font-bold text-orange-500">
            ${house.price}
          </span>

          <a
            href="houses.html"
            class="bg-orange-500 text-white px-4 py-2 rounded-xl"
          >
            Տեսնել
          </a>

        </div>

      </div>

    </div>
  `;
});