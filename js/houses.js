// index.js

const reviews = [

  {
    name:"Gurgen",
    text:"Thanks for providing great service 👍",
    stars:"★★★★★"
  },

  {
    name:"Armine",
    text:"Очень довольна, они очень помогли мне с выбором дома.",
    stars:"★★★★★"
  },

  {
    name:"Aghajanyan Zara",
    text:"Ամեն ինչ շատ լավ էր կազմակերպված ❤️",
    stars:"★★★★★"
  },

  {
    name:"Ani Arzumanyan",
    text:"Сдали наш дом, очень довольны результатом.",
    stars:"★★★★★"
  }

];

const reviewsContainer = document.getElementById("reviews");

reviews.forEach((review)=>{

  reviewsContainer.innerHTML += `

    <div class="bg-white rounded-[30px] p-8 shadow-sm">

      <div class="flex items-center gap-4 mb-6">

        <div
          class="w-[65px] h-[65px] rounded-full bg-gray-200">
        </div>

        <h3 class="text-[24px] font-bold">
          ${review.name}
        </h3>

      </div>

      <div class="text-orange-400 text-[30px] mb-6">
        ${review.stars}
      </div>

      <p class="text-[22px] leading-[40px] text-[#111827]">
        ${review.text}
      </p>

    </div>

  `;

});