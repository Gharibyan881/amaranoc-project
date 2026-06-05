// index.js

const houses = [

  {
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    location: "Ծաղկաձոր",
    people: 8,
    price: "45,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop",
    location: "Երևան",
    people: 30,
    price: "80,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop",
    location: "Աշտարակ",
    people: 20,
    price: "130,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop",
    location: "Դիլիջան",
    people: 12,
    price: "90,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=2070&auto=format&fit=crop",
    location: "Ապարան",
    people: 25,
    price: "70,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2070&auto=format&fit=crop",
    location: "Սևան",
    people: 6,
    price: "55,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2070&auto=format&fit=crop",
    location: "Սևան",
    people: 6,
    price: "55,000 ֏"
  },
    {
    image:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=2070&auto=format&fit=crop",
    location: "Ապարան",
    people: 25,
    price: "70,000 ֏"
  },
  {
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop",
    location: "Դիլիջան",
    people: 12,
    price: "90,000 ֏"
  },
  
  {
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop",
    location: "Երևան",
    people: 30,
    price: "80,000 ֏"
  },
  {
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop",
    location: "Դիլիջան",
    people: 12,
    price: "90,000 ֏"
  },

  {
    image:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=2070&auto=format&fit=crop",
    location: "Ապարան",
    people: 25,
    price: "70,000 ֏"
  },


];

const cards = document.getElementById("cards");

houses.forEach((house)=>{

  cards.innerHTML += `

    <div class="bg-white rounded-3xl overflow-hidden hover:scale-105 duration-300 shadow-sm">

      <div class="relative">

        <img
          src="${house.image}"
          class="w-full h-[280px] object-cover"
        >

        <button
          class="absolute top-4 right-4 bg-white w-10 h-10 rounded-full text-xl">
          ♡
        </button>

      </div>

      <div class="p-5">

        <div class="flex justify-between items-center mb-5">

          <p class="text-lg">
            📍 ${house.location}
          </p>

          <p>
            👥 ${house.people}
          </p>

        </div>

        <div class="flex justify-between items-center">

          <h3 class="text-3xl font-bold text-orange-500">
            ${house.price}
          </h3>

          <button
            class="bg-orange-500 text-white px-4 py-2 rounded-xl">
            ★ 5
          </button>

        </div>

      </div>

    </div>

  `;

});