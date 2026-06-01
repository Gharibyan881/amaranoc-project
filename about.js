    function selectPrice(btn) {
      document.querySelectorAll('.price-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function activateSubscription() {
      alert('✅ Բաժանորդագրությունը հաջողությամբ ակտիվացված է!');
    }

    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('.price-btn')[2].classList.add('active');
    });