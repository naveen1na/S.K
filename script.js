// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(!isExpanded));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// Contact form submit handling
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you! Your message has been sent.');
    contactForm.reset();
  });
}

// Bike detail modal handling
const bikeDetails = {
  'bike-1': {
    title: 'Mountain Bike - 2022',
    specs: '21-Speed | Aluminum Frame',
    condition: 'Excellent Condition',
    description: 'This mountain bike is perfect for off-road trails and city rides, with a durable frame and smooth gear shifting.',
    price: '₹15,999',
    image: 'images/bike-1.svg',
    alt: 'Mountain Bike demo photo in detail view'
  },
  'bike-2': {
    title: 'Road Bike - 2023',
    specs: '18-Speed | Carbon Frame',
    condition: 'Like New',
    description: 'Lightweight and fast, this road bike is optimized for speed and comfort on paved routes.',
    price: '₹22,500',
    image: 'images/bike-2.svg',
    alt: 'Road Bike demo photo in detail view'
  },
  'bike-3': {
    title: 'Hybrid Bike - 2021',
    specs: '21-Speed | Steel Frame',
    condition: 'Very Good',
    description: 'A versatile hybrid bike that handles both commute and leisure rides with a comfortable stance.',
    price: '₹12,499',
    image: 'images/bike-3.svg',
    alt: 'Hybrid Bike demo photo in detail view'
  },
  'bike-4': {
    title: 'City Bike - 2020',
    specs: '7-Speed | Steel Frame',
    condition: 'Good',
    description: 'Reliable city bike with easy handling and a smooth ride for everyday travel.',
    price: '₹8,999',
    image: 'images/bike-4.svg',
    alt: 'City Bike demo photo in detail view'
  }
};

const bikeModal = document.querySelector('#bike-modal');
const modalImage = document.querySelector('#modal-bike-image');
const modalSpecs = document.querySelector('#modal-bike-specs');
const modalCondition = document.querySelector('#modal-bike-condition');
const modalDescription = document.querySelector('#modal-bike-description');
const modalPrice = document.querySelector('#modal-bike-price');
const modalTitle = document.querySelector('#bike-modal-title');
const closeModalButton = document.querySelector('.modal-close');

function openBikeModal(id) {
  const details = bikeDetails[id];
  if (!details || !bikeModal) return;

  modalTitle.textContent = details.title;
  modalSpecs.textContent = details.specs;
  modalCondition.textContent = details.condition;
  modalDescription.textContent = details.description;
  modalPrice.textContent = details.price;
  modalImage.src = details.image;
  modalImage.alt = details.alt;

  bikeModal.classList.add('active');
  bikeModal.setAttribute('aria-hidden', 'false');
}

function closeBikeModal() {
  bikeModal.classList.remove('active');
  bikeModal.setAttribute('aria-hidden', 'true');
}

const detailButtons = document.querySelectorAll('.view-details');

detailButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const bikeId = button.getAttribute('data-bike-id');
    openBikeModal(bikeId);
  });
});

if (closeModalButton) {
  closeModalButton.addEventListener('click', closeBikeModal);
}

if (bikeModal) {
  bikeModal.addEventListener('click', (event) => {
    if (event.target === bikeModal) {
      closeBikeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && bikeModal.classList.contains('active')) {
      closeBikeModal();
    }
  });
}
