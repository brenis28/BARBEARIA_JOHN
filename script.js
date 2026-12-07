const mobileMenu = document.querySelector('.mobile-nav');
const initialBooking = document.querySelector('#agendar-inicio');
const finalBooking = document.querySelector('#agendar-final');
const bookingDock = document.querySelector('#agendar-fixo');
const mobileLayout = window.matchMedia('(width < 55rem)');

mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) mobileMenu.open = false;
});

mobileMenu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector('summary').focus();
  }
});

function updateBookingDock() {
  const initial = initialBooking.getBoundingClientRect();
  const final = finalBooking.getBoundingClientRect();
  bookingDock.hidden = !mobileLayout.matches || initial.bottom > 0 || final.top < window.innerHeight;
}

const observer = new IntersectionObserver(updateBookingDock);
observer.observe(initialBooking);
observer.observe(finalBooking);

mobileLayout.addEventListener('change', () => {
  if (!mobileLayout.matches) {
    mobileMenu.open = false;
  }
  updateBookingDock();
});
