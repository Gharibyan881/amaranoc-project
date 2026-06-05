function buyService(btn) {
  btn.innerHTML = '✓ Ավելացված է';
  btn.style.backgroundColor = '#f97316';
  btn.style.color = 'white';
  setTimeout(() => location.reload(), 1500); // կարող եք հեռացնել
}