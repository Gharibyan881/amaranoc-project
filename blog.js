// index.js

document.addEventListener('DOMContentLoaded', () => {

  const nav = document.querySelector('nav');
  let mobileMenuOpen = false;

  const hamburger = document.createElement('button');
  hamburger.className = "md:hidden text-3xl text-gray-700 focus:outline-none";
  hamburger.innerHTML = `<i class="fa-solid fa-bars"></i>`;
  
  const navbarContainer = nav.querySelector('div');
  navbarContainer.appendChild(hamburger);

  const mobileMenu = document.createElement('div');
  mobileMenu.className = "hidden md:hidden fixed top-[73px] left-0 right-0 bg-white shadow-lg py-6 px-6 z-50 border-t";
  mobileMenu.innerHTML = `
    <div class="flex flex-col gap-6 text-lg">
      <a href="#" class="hover:text-orange-600">Գլխավոր</a>
      <a href="#" class="hover:text-orange-600">Բնակարաններ</a>
      <a href="#" class="hover:text-orange-600">Ծառայություններ</a>
      <a href="#" class="hover:text-orange-600">Մեր մասին</a>
      <button onclick="handleBooking()" 
              class="mt-4 bg-orange-500 text-white py-4 rounded-2xl font-semibold">
        Ամրագրել
      </button>
    </div>
  `;
  document.body.appendChild(mobileMenu);

  hamburger.addEventListener('click', () => {
    mobileMenuOpen = !mobileMenuOpen;
    if (mobileMenuOpen) {
      mobileMenu.classList.remove('hidden');
      hamburger.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
    } else {
      mobileMenu.classList.add('hidden');
      hamburger.innerHTML = `<i class="fa-solid fa-bars"></i>`;
    }
  });

  // ==================== BOOKING FUNCTIONALITY ====================
  window.handleBooking = function() {
    const bookingSection = document.getElementById('booking');
    
    if (bookingSection) {
      bookingSection.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }

    // Փոքրիկ հաղորդագրություն
    setTimeout(() => {
      alert('✅ Ամրագրումը սկսված է! \n\nՄենք կկապնվենք ձեզ հետ շատ շուտ։');
    }, 800);
  };

  // Booking button-երի համար
  const allBookingButtons = document.querySelectorAll('button');
  allBookingButtons.forEach(btn => {
    if (btn.textContent.includes('Ամրագրել')) {
      btn.addEventListener('click', handleBooking);
    }
  });

  // ==================== SIMPLE CALENDAR INTERACTION ====================
  const calendarDays = document.querySelectorAll('#booking .grid div');
  calendarDays.forEach(day => {
    day.addEventListener('click', () => {
      if (!day.classList.contains('col-span-7')) {
        calendarDays.forEach(d => d.classList.remove('bg-orange-500', 'text-white'));
        day.classList.add('bg-orange-500', 'text-white', 'rounded-lg');
      }
    });
  });

  // ==================== PRICE HIGHLIGHT ====================
  const priceElement = document.querySelector('.text-4xl.font-bold.text-orange-600');
  if (priceElement) {
    let price = 50000;
    setInterval(() => {
      priceElement.style.transition = 'all 0.4s';
      priceElement.style.transform = 'scale(1.08)';
      setTimeout(() => {
        priceElement.style.transform = 'scale(1)';
      }, 400);
    }, 5000);
  }

  // ==================== SCROLL EFFECTS ====================
  const sections = document.querySelectorAll('div[id], section');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.max-w-7xl > div').forEach(section => {
    section.style.transition = 'all 0.6s ease';
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    observer.observe(section);
  });

  // ==================== KEYBOARD SHORTCUT ====================
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== "INPUT") {
      e.preventDefault();
      const bookingSection = document.getElementById('booking');
      if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  });

  console.log('%cAMARAN CAM — JavaScript loaded successfully!', 'color: #f97316; font-weight: bold');
});