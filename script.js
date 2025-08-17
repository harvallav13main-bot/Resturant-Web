// ========== LOADING SCREEN ==========
document.addEventListener('DOMContentLoaded', function() {
  const loadingScreen = document.getElementById('loadingScreen');
  
  // Simulate loading time
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    document.body.style.overflow = 'visible';
    
    // Initialize animations after loading
    setTimeout(() => {
      initScrollAnimations();
      initServiceCardAnimations();
    }, 500);
  }, 2000);
});

// ========== UTILITY: Toast ==========
const toastEl = document.getElementById('appToast');
const toastMsg = document.getElementById('toastMsg');

const showToast = (msg, bg = 'text-bg-success') => {
  toastEl.className = `toast align-items-center ${bg} border-0 toast-slide-in`;
  toastMsg.textContent = msg;
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
  
  // Add success animation to toast
  toastEl.classList.add('success-animation');
  setTimeout(() => {
    toastEl.classList.remove('success-animation');
  }, 600);
};

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
  // Skip animations on mobile for better performance
  if (window.innerWidth <= 575) {
    return;
  }

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  document.querySelectorAll('.scroll-animate, .stagger-item').forEach(el => {
    observer.observe(el);
  });
}

// ========== SERVICE CARD ANIMATIONS ==========
function initServiceCardAnimations() {
  // Skip animations on mobile for better performance
  if (window.innerWidth <= 575) {
    return;
  }

  const serviceCards = document.querySelectorAll('.service-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, { threshold: 0.2 });

  serviceCards.forEach(card => {
    observer.observe(card);
  });
}

// ========== MENU DATA ==========
const menuData = [
  // Appetisers
  {id:1, name:'Amritsari Fish Fry', cat:'Appetisers', price:420, veg:false, spice:2, img:'./assets/14.jpeg', desc:'Crispy ajwain batter, lemon, chutney.'},
  {id:2, name:'Paneer Tikka', cat:'Appetisers', price:360, veg:true, spice:2, img:'./assets/15.jpeg', desc:'Tandoor roasted, peppers, onions.'},
  {id:3, name:'Aloo Tikki Chaat', cat:'Appetisers', price:280, veg:true, spice:2, img:'./assets/1.jpeg', desc:'Crisp patties, curd, chutneys, sev.'},
  // Mains
  {id:10, name:'Butter Chicken', cat:'Mains', price:640, veg:false, spice:2, img:'./assets/2.jpeg', desc:'Creamy tomato gravy, kasuri methi.'},
  {id:11, name:'Dal Makhani', cat:'Mains', price:520, veg:true, spice:1, img:'./assets/3.jpeg', desc:'Slow-cooked black lentils, butter, cream.'},
  {id:12, name:'Chole Bhature', cat:'Mains', price:440, veg:true, spice:2, img:'./assets/4.jpeg', desc:'Spiced chickpeas, puffed bhature.'},
  {id:13, name:'Sarson da Saag', cat:'Mains', price:480, veg:true, spice:2, img:'./assets/5.jpeg', desc:'Mustard greens, makkhan, jaggery pickle.'},
  {id:14, name:'Paneer Butter Masala', cat:'Mains', price:560, veg:true, spice:2, img:'./assets/2.jpeg', desc:'Rich makhani gravy, soft paneer.'},
  {id:15, name:'Patiala Chicken', cat:'Mains', price:680, veg:false, spice:3, img:'./assets/8.jpeg', desc:'Spicy onion‑tomato masala, dhaba style.'},
  // Breads
  {id:20, name:'Amritsari Kulcha', cat:'Breads', price:180, veg:true, spice:1, img:'./assets/20.jpg', desc:'Stuffed with spiced potato, brushed with ghee.'},
  {id:21, name:'Garlic Naan', cat:'Breads', price:160, veg:true, spice:1, img:'./assets/10.jpeg', desc:'Leavened bread, garlic, coriander.'},
  {id:22, name:'Makki di Roti', cat:'Breads', price:150, veg:true, spice:0, img:'./assets/11.jpeg', desc:'Cornmeal flatbread—perfect with saag.'},
  // Desserts
  {id:30, name:'Phirni', cat:'Desserts', price:220, veg:true, spice:0, img:'./assets/12.jpeg', desc:'Saffron rice pudding, pistachio.'},
  {id:31, name:'Gulab Jamun', cat:'Desserts', price:220, veg:true, spice:0, img:'./assets/13.jpeg', desc:'Warm syrupy dumplings.'},
  {id:32, name:'Kulfi Falooda', cat:'Desserts', price:260, veg:true, spice:0, img:'./assets/16.jpeg', desc:'Rabri, rose, basil seeds, vermicelli.'},
  // Beverages
  {id:40, name:'Sweet Lassi', cat:'Beverages', price:160, veg:true, spice:0, img:'./assets/20.jpeg', desc:'Punjabi style, thick & creamy.'},
  {id:41, name:'Mango Lassi', cat:'Beverages', price:180, veg:true, spice:0, img:'./assets/19.jpeg', desc:'Alphonso mango pulp, cardamom.'},
  {id:42, name:'Rose Lassi', cat:'Beverages', price:170, veg:true, spice:0, img:'./assets/18.jpeg', desc:'Gulkand, rose syrup, nuts.'},
  // Specials
  {id:50, name:'Pind Thali (Veg)', cat:'Specials', price:720, veg:true, spice:2, img:'./assets/17.jpeg', desc:'Saag, dal makhani, chole, rice, roti, salad, sweet.'}
];

// ========== MENU RENDERING ==========
const menuGrid = document.getElementById('menuGrid');
const menuSearch = document.getElementById('menuSearch');
const menuLoading = document.getElementById('menuLoading');
const catButtons = [...document.querySelectorAll('[data-cat]')];
const vegOnly = document.getElementById('vegOnly');
let activeCat = 'all';

function showMenuLoading() {
  menuLoading.style.display = 'block';
  menuGrid.style.opacity = '0.5';
}

function hideMenuLoading() {
  menuLoading.style.display = 'none';
  menuGrid.style.opacity = '1';
}

function renderMenu() {
  showMenuLoading();
  
  // Reduce loading delay on mobile for better performance
  const loadingDelay = window.innerWidth <= 575 ? 100 : 300;
  
  setTimeout(() => {
    const query = (menuSearch.value || '').toLowerCase();
    const items = menuData.filter(m => 
      (activeCat === 'all' || m.cat === activeCat) &&
      (!vegOnly.checked || m.veg) &&
      (query === '' || m.name.toLowerCase().includes(query) || m.desc.toLowerCase().includes(query))
    );

    // Optimize animation delay for mobile
    const animationDelay = window.innerWidth <= 575 ? 0.1 : 0.1;

    menuGrid.innerHTML = items.map((m, index) => `
      <div class="col-12 col-sm-6 col-lg-4 menu-card" style="animation-delay: ${index * 0.1}s">
        <div class="card h-100 shadow-soft card-hover interactive-element">
          <img class="card-img-top menu-img" src="${m.img}" alt="${m.name}" loading="lazy" decoding="async">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <div>
                <h5 class="card-title mb-0">${m.name}</h5>
                <div class="small text-muted mt-1" aria-label="Spice level">
                  ${'<i class="bi bi-fire"></i>'.repeat(m.spice)}
                </div>
              </div>
              <div class="d-flex align-items-center gap-2">
                <span class="badge text-bg-light border">${m.cat}</span>
                <span class="veg-dot ${m.veg ? 'veg' : 'nonveg'}" 
                      title="${m.veg ? 'Vegetarian' : 'Non‑Veg'}" 
                      aria-label="${m.veg ? 'Vegetarian' : 'Non‑Veg'}"></span>
              </div>
            </div>
            <p class="card-text small text-secondary">${m.desc}</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <span class="fw-semibold">₹ ${m.price}</span>
              <button class="btn btn-sm btn-outline-success btn-hover-lift" onclick="addToOrder('${m.name}', ${m.price})">
                <i class="bi bi-plus-circle"></i> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    if (!items.length) {
      menuGrid.innerHTML = `
        <div class='col-12'>
          <div class='alert alert-warning text-center'>
            <i class="bi bi-search"></i>
            <p class="mb-0 mt-2">No dishes match your search. Try adjusting your filters!</p>
          </div>
        </div>
      `;
    }

    hideMenuLoading();
    
    // Skip scroll animations on mobile
    if (window.innerWidth > 575) {
      setTimeout(() => {
        const newCards = menuGrid.querySelectorAll('.menu-card');
        newCards.forEach(card => {
          card.classList.add('scroll-animate');
        });
      }, 100);
    }
    
  }, loadingDelay);
}

// Add to order function with animation
function addToOrder(itemName, price) {
  const button = event.target.closest('button');
  const originalText = button.innerHTML;
  
  // Button loading state
  button.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Adding...';
  button.disabled = true;
  
  setTimeout(() => {
    button.innerHTML = '<i class="bi bi-check-circle me-1"></i>Added!';
    button.classList.add('btn-success');
    button.classList.remove('btn-outline-success');
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.disabled = false;
      button.classList.remove('btn-success');
      button.classList.add('btn-outline-success');
    }, 1500);
    
    showToast(`${itemName} added to order! (₹${price})`);
  }, 800);
}

// Menu event listeners
renderMenu();

catButtons.forEach(btn => btn.addEventListener('click', e => {
  catButtons.forEach(b => b.classList.remove('active'));
  e.currentTarget.classList.add('active');
  activeCat = e.currentTarget.dataset.cat;
  renderMenu();
}));

// Debounce search input for better performance
let searchTimeout;
menuSearch.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(renderMenu, 300);
});

vegOnly.addEventListener('change', renderMenu);

// ========== RESERVATION FORM ==========
const resForm = document.getElementById('reservationForm');
const dateInput = document.getElementById('resDate');
const timeInput = document.getElementById('resTime');

// Initialize date/time limits
(function initDateTimeLimits() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;
  timeInput.min = '11:00';
  timeInput.max = '22:30';
})();

resForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const submitBtn = resForm.querySelector('button[type="submit"]');
  
  if (!resForm.checkValidity()) {
    e.stopPropagation();
    resForm.classList.add('was-validated');
    
    // Shake animation for invalid form
    resForm.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
      resForm.style.animation = '';
    }, 500);
    return;
  }

  // Show loading state
  submitBtn.classList.add('loading');
  
  const payload = {
    name: document.getElementById('resName').value.trim(),
    email: document.getElementById('resEmail').value.trim(),
    date: document.getElementById('resDate').value,
    time: document.getElementById('resTime').value,
    guests: document.getElementById('resGuests').value,
    notes: document.getElementById('resNotes').value.trim(),
    timestamp: new Date().toISOString()
  };

  // Simulate API call
  setTimeout(() => {
    // Store in memory (localStorage alternative for this demo)
    if (!window.restaurantData) {
      window.restaurantData = { reservations: [], reviews: [] };
    }
    window.restaurantData.reservations.push(payload);
    
    // Reset form with animation
    resForm.reset();
    resForm.classList.remove('was-validated');
    submitBtn.classList.remove('loading');
    
    // Success animation
    submitBtn.classList.add('success-animation');
    setTimeout(() => {
      submitBtn.classList.remove('success-animation');
    }, 600);
    
    showToast('Reservation confirmed! Check your email for details.');
    
    // Scroll to top of form smoothly
    resForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
  }, 2000);
});

// ========== FEEDBACK FORM & RATING ==========
const fbForm = document.getElementById('feedbackForm');
const ratingEl = document.querySelector('.rating');
const ratingHidden = document.getElementById('fbRating');
const ratingInvalid = document.getElementById('ratingInvalid');

// Enhanced star rating with animations
ratingEl.addEventListener('click', (e) => {
  const star = e.target.closest('[data-rate]');
  if (!star) return;
  
  const r = Number(star.dataset.rate);
  ratingHidden.value = r;
  
  [...ratingEl.children].forEach((s, i) => {
    s.className = i < r ? 'bi bi-star-fill text-warning star-hover active' : 'bi bi-star star-hover';
    
    // Stagger animation for stars
    if (i < r) {
      s.style.animationDelay = `${i * 0.1}s`;
    }
  });
  
  ratingInvalid.style.display = 'none';
  
  // Haptic feedback simulation
  if (navigator.vibrate) {
    navigator.vibrate(50);
  }
});

// Star hover effects
ratingEl.addEventListener('mouseover', (e) => {
  const star = e.target.closest('[data-rate]');
  if (!star) return;
  
  const hoverRating = Number(star.dataset.rate);
  [...ratingEl.children].forEach((s, i) => {
    if (i < hoverRating) {
      s.classList.add('text-warning');
      s.style.transform = 'scale(1.2)';
    } else {
      s.classList.remove('text-warning');
      s.style.transform = 'scale(1)';
    }
  });
});

ratingEl.addEventListener('mouseleave', () => {
  const currentRating = Number(ratingHidden.value) || 0;
  [...ratingEl.children].forEach((s, i) => {
    if (i < currentRating) {
      s.classList.add('text-warning');
    } else {
      s.classList.remove('text-warning');
    }
    s.style.transform = 'scale(1)';
  });
});

fbForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const submitBtn = fbForm.querySelector('button[type="submit"]');
  
  if (!fbForm.checkValidity() || !ratingHidden.value) {
    e.stopPropagation();
    fbForm.classList.add('was-validated');
    if (!ratingHidden.value) {
      ratingInvalid.style.display = 'block';
      ratingEl.style.animation = 'shake 0.5s ease-in-out';
      setTimeout(() => {
        ratingEl.style.animation = '';
      }, 500);
    }
    return;
  }

  // Show loading state
  submitBtn.classList.add('loading');

  const payload = {
    name: document.getElementById('fbName').value.trim(),
    email: document.getElementById('fbEmail').value.trim(),
    message: document.getElementById('fbMessage').value.trim(),
    rating: Number(ratingHidden.value),
    timestamp: new Date().toISOString()
  };

  // Simulate API call
  setTimeout(() => {
    // Store in memory
    if (!window.restaurantData) {
      window.restaurantData = { reservations: [], reviews: [] };
    }
    window.restaurantData.reviews.unshift(payload);

    // Reset form
    fbForm.reset();
    ratingHidden.value = '';
    [...ratingEl.children].forEach(s => {
      s.className = 'bi bi-star star-hover';
    });
    fbForm.classList.remove('was-validated');
    submitBtn.classList.remove('loading');
    
    // Success animation
    submitBtn.classList.add('success-animation');
    setTimeout(() => {
      submitBtn.classList.remove('success-animation');
    }, 600);

    renderReviews();
    showToast('Thanks for your feedback!');
    
  }, 1500);
});

// ========== REVIEWS RENDERING ==========
function renderReviews() {
  const wrap = document.getElementById('reviewsList');
  const reviews = window.restaurantData?.reviews || [];
  
  if (!reviews.length) {
    wrap.innerHTML = `
      <div class='alert alert-info text-center'>
        <i class="bi bi-chat-dots"></i>
        <p class="mb-0 mt-2">No reviews yet. Be the first to share your experience!</p>
      </div>
    `;
    return;
  }

  wrap.innerHTML = reviews.slice(0, 6).map((r, index) => `
    <div class='border rounded p-3 mb-2 review-card interactive-element' style="animation-delay: ${index * 0.1}s">
      <div class='d-flex justify-content-between align-items-start'>
        <strong>${r.name}</strong>
        <div class='text-warning' aria-label='${r.rating} out of 5 stars'>
          ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}
        </div>
      </div>
      <div class='text-secondary mt-2'>"${r.message}"</div>
      <div class='mt-2 text-muted small'>
        <i class="bi bi-clock me-1"></i>
        ${new Date(r.timestamp).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      </div>
    </div>
  `).join('');
}

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.75)';
    navbar.style.boxShadow = 'none';
  }
});

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
  
  // Initialize reviews
  renderReviews();
  
  // Add CSS animation for shake effect
  const shakeCSS = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
      20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
  `;
  
  const style = document.createElement('style');
  style.textContent = shakeCSS;
  document.head.appendChild(style);
  
  // Initialize intersection observer for fade-in effects
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });
  
  fadeElements.forEach(el => {
    fadeObserver.observe(el);
  });
  
  console.log('🍽️ Restaurant website loaded successfully!');
});

// ========== MOBILE PERFORMANCE OPTIMIZATIONS ==========
(function() {
  // Detect mobile device
  const isMobile = window.innerWidth <= 575;
  
  if (isMobile) {
    // Disable smooth scrolling on mobile for better performance
    document.documentElement.style.scrollBehavior = 'auto';
    
    // Optimize scroll event handling
    let scrollTimeout;
    const originalScrollHandler = window.addEventListener;
    
    // Throttle scroll events on mobile
    window.addEventListener('scroll', function(e) {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      scrollTimeout = setTimeout(() => {
        // Only update navbar on mobile when necessary
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
          navbar.style.background = 'rgba(255, 255, 255, 0.95)';
          navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
          navbar.style.background = 'rgba(255, 255, 255, 0.75)';
          navbar.style.boxShadow = 'none';
        }
      }, 16); // ~60fps
    }, { passive: true });
    
    // Optimize image loading on mobile
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });
    
    // Reduce animation complexity on mobile
    document.body.classList.add('mobile-optimized');
    
    // Optimize touch events
    document.addEventListener('touchstart', function() {}, { passive: true });
    document.addEventListener('touchmove', function() {}, { passive: true });
    
    console.log('📱 Mobile optimizations applied');
  }
  
  // Handle orientation changes
  window.addEventListener('orientationchange', function() {
    setTimeout(() => {
      // Force reflow to fix layout issues
      document.body.style.height = 'auto';
      window.scrollTo(0, window.scrollY);
    }, 100);
  });
  
  // Optimize resize handling
  let resizeTimeout;
  window.addEventListener('resize', function() {
    if (resizeTimeout) {
      clearTimeout(resizeTimeout);
    }
    resizeTimeout = setTimeout(() => {
      // Re-initialize animations if switching from mobile to desktop
      if (window.innerWidth > 575) {
        initScrollAnimations();
        initServiceCardAnimations();
      }
    }, 250);
  });
})();