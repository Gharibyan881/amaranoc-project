    let bathroomCount = 0;
    let guestCount = 1;

    document.getElementById('minus').addEventListener('click', () => {
        if (bathroomCount > 0) {
            bathroomCount--;
            document.getElementById('count').textContent = bathroomCount;
        }
    });

    document.getElementById('plus').addEventListener('click', () => {
        bathroomCount++;
        document.getElementById('count').textContent = bathroomCount;
    });

    // Guest counter
    document.getElementById('guestMinus').addEventListener('click', () => {
        if (guestCount > 1) {
            guestCount--;
            document.getElementById('guestCount').textContent = guestCount;
        }
    });

    document.getElementById('guestPlus').addEventListener('click', () => {
        guestCount++;
        document.getElementById('guestCount').textContent = guestCount;
    });

    function makeToggleButtons() {
        const groups = ['.bed', '.room', '.location', '.pet', '.currency'];
        
        groups.forEach(selector => {
            const buttons = document.querySelectorAll(selector);
            buttons.forEach(btn => {
                btn.addEventListener('click', () => {
                    buttons.forEach(b => b.classList.remove('active', 'bg-orange-500', 'text-white'));
                                        btn.classList.add('active', 'bg-orange-500', 'text-white');
                });
            });
        });
    }

const properties = [
  {
    id: 1,
    title: "Հանգստյան տուն Դիլիջանում",
    location: "Դիլիջան",
    price: 35000,
    guests: 8,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1756396894573--0.7238261570241147image.webp&w=1920&q=75",
    rating: 4.9,
    bathrooms: 2
  },
  {
    id: 2,
    title: "Քարե վիլլա ջակուզիով",
    location: "Ծաղկաձոր",
    price: 45000,
    guests: 6,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1760005109524--0.7146180130446265image.webp&w=1920&q=75",
    rating: 4.8,
    bathrooms: 3
  },
  {
    id: 3,
    title: "Ժամանակակից տուն լողավազանով",
    location: "Սևան",
    price: 80000,
    guests: 12,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1772031992147--0.08273550679993247image.webp&w=1920&q=75",
    rating: 5.0,
    bathrooms: 4
  },
  {
    id: 4,
    title: "Հյուրատուն լեռների տեսարանով",
    location: "Գառնի",
    price: 28000,
    guests: 4,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1766753068454--0.4833220196831416image.webp&w=1920&q=75",
    rating: 4.7,
    bathrooms: 1
  },
  {
    id: 5,
    title: "Շքեղ առանձնատուն",
    location: "Դիլիջան",
    price: 120000,
    guests: 15,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1753798511041--0.09397230687990277image.webp&w=1920&q=75",
    rating: 5.0,
    bathrooms: 5
  },
  {
    id: 6,
    title: "Տնակ անտառում",
    location: "Ապարան",
    price: 32000,
    guests: 5,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1778660910917--0.5990204695636232image.webp&w=1920&q=75",
    rating: 4.8,
    bathrooms: 2
  },
  {
    id: 7,
    title: "Ընտանեկան քոթեջ",
    location: "Ջերմուկ",
    price: 55000,
    guests: 10,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1771413696575--0.0016629263198968403image.webp&w=1920&q=75",
    rating: 4.9,
    bathrooms: 3
  },
  {
    id: 8,
    title: "Լճափնյա տուն",
    location: "Սևան",
    price: 70000,
    guests: 9,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1757493751337--0.7293892937407165image.webp&w=1920&q=75",
    rating: 4.9,
    bathrooms: 3
  },
  {
    id: 9,
    title: "Փայտե տուն",
    location: "Դիլիջան",
    price: 40000,
    guests: 6,
    image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1775549270488--0.1597884610447602image.webp&w=1920&q=75",
    rating: 4.7,
    bathrooms: 2
  }
];
    function renderCards(filteredProperties = properties) {
        const container = document.getElementById('cards');
        container.innerHTML = '';

        filteredProperties.forEach(property => {
            const cardHTML = `
                <div class="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group">
                    <div class="relative">
                        <img src="${property.image}" class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500">
                        <div class="absolute top-4 right-4 bg-white px-3 py-1 rounded-2xl text-sm font-medium flex items-center gap-1 shadow">
                            ★ ${property.rating}
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-1">${property.title}</h3>
                        <p class="text-gray-500 mb-4">${property.location}</p>
                        
                        <div class="flex justify-between items-end">
                            <div>
                                <span class="text-3xl font-bold text-orange-600">${property.price.toLocaleString('hy-AM')}</span>
                                <span class="text-gray-500 text-sm"> ֏ / գիշեր</span>
                            </div>
                            <div class="text-right">
                                <div class="text-sm text-gray-600">${property.guests} հյուր</div>
                                <div class="text-sm text-gray-600">${property.bathrooms} սանհանգույց</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += cardHTML;
        });
    }

    function addSearchFunctionality() {
        const searchInput = document.getElementById('search-input');
        
        searchInput.addEventListener('input', () => {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            const filtered = properties.filter(property => 
                property.title.toLowerCase().includes(searchTerm) ||
                property.location.toLowerCase().includes(searchTerm)
            );
            
            renderCards(filtered);
        });
    }

    function init() {
        makeToggleButtons();
        renderCards();
        addSearchFunctionality();

        document.querySelectorAll('.bed, .room, .location, .pet, .currency')
                .forEach(btn => {
                    if (btn.textContent === 'Բոլորը' || btn.textContent === '֏') {
                        btn.classList.add('active', 'bg-orange-500', 'text-white');
                    }
                });
    }

    window.onload = init;
