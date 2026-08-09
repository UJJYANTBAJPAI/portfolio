document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. LIGHT / DARK THEME SYSTEM
     ========================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const htmlElement = document.documentElement;

  // Retrieve existing user selection or fall back to system preferences
  const currentTheme = localStorage.getItem('theme') || 
                       (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  htmlElement.setAttribute('data-theme', currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = htmlElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });


  /* ==========================================================================
     2. MOBILE MENU NAVIGATION TOGGLE
     ========================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  };

  menuToggle.addEventListener('click', toggleMenu);

  // Close navigation menu on mobile after clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close mobile navigation menu when clicking outside of it
  document.addEventListener('click', (event) => {
    const isClickInside = navMenu.contains(event.target) || menuToggle.contains(event.target);
    if (!isClickInside && navMenu.classList.contains('open')) {
      toggleMenu();
    }
  });


  /* ==========================================================================
     3. STICKY HEADER & ACTIVE SECTION SCROLL TRACKING
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const sections = document.querySelectorAll('section');
  const backToTopBtn = document.getElementById('backToTopBtn');

  const scrollHandler = () => {
    const scrollY = window.scrollY;

    // Header compression state
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    // Scroll active link highlight
    let activeSectionId = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      if (scrollY >= secTop && scrollY < secTop + secHeight) {
        activeSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', scrollHandler);
  // Run once on load to establish starting states
  scrollHandler();


  /* ==========================================================================
     4. INTERACTIVE PROJECT FILTERING
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active indicator state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          // Force reflow for opacity fade animation
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  /* ==========================================================================
     5. EXPANDABLE PROJECT DETAILS
     ========================================================================== */
  const toggleDetailsBtns = document.querySelectorAll('.toggle-details');

  toggleDetailsBtns.forEach(btn => {
    btn.addEventListener('click', (event) => {
      const card = event.target.closest('.project-card');
      card.classList.toggle('expanded');
      
      const isExpanded = card.classList.contains('expanded');
      btn.innerHTML = isExpanded ? 'Read Less <span class="arrow">↑</span>' : 'Read More <span class="arrow">↓</span>';
    });
  });


  /* ==========================================================================
     6. PORTFOLIO SCROLL REVEAL EFFECT
     ========================================================================== */
  // Dynamically assign reveal classes to trigger transition styling
  const revealElements = [
    ...document.querySelectorAll('.skill-category-card'),
    ...document.querySelectorAll('.soft-skill-card'),
    ...document.querySelectorAll('.timeline-item'),
    ...document.querySelectorAll('.edu-card'),
    ...document.querySelectorAll('.cert-card'),
    ...document.querySelectorAll('.beyond-item'),
    ...document.querySelectorAll('.goal-card'),
    ...document.querySelectorAll('.phil-node')
  ];

  revealElements.forEach(el => {
    el.classList.add('reveal-prep');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        revealObserver.unobserve(entry.target); // Unobserve to trigger transition once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  /* ==========================================================================
     7. CONTACT FORM SUBMISSION STATE HANDLER
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('formSubmitBtn');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show loader indicators inside submit button
      const defaultBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      // Simulate network request handling
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
        
        formStatus.classList.add('success');
        formStatus.textContent = 'Thank you! Your message has been sent successfully.';
        
        // Reset form inputs after notification delay
        contactForm.reset();

        setTimeout(() => {
          formStatus.style.opacity = '0';
          setTimeout(() => {
            formStatus.textContent = '';
            formStatus.style.opacity = '1';
          }, 300);
        }, 5000);

      }, 1500);
    });
  }


  /* ==========================================================================
     8. DYNAMIC TRANSLATION STYLE RULES FOR REVEALS
     ========================================================================== */
  // Append transition guidelines directly to maintain self-contained script
  const styleSheet = document.createElement('style');
  styleSheet.type = 'text/css';
  styleSheet.innerText = `
    .reveal-prep {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), 
                  transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .reveal-active {
      opacity: 1;
      transform: translateY(0);
    }
    
    /* Sticky Back-to-Top Button Transitions */
    #backToTopBtn {
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease;
    }
    #backToTopBtn.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(styleSheet);

});
