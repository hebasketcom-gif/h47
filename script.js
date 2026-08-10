/**
 * Dr. Sara Samreen — Pedodontist Portfolio Script
 * Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar Scroll Effect & Active Link Observer
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');

  const handleNavbarScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // Active section observer
  const sectionObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, sectionObserverOptions);

  sections.forEach((section) => sectionObserver.observe(section));

  // 2. Mobile Drawer Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        mobileToggle.classList.remove('is-active');
        mobileDrawer.classList.remove('is-open');
        document.body.style.overflow = '';
      } else {
        mobileToggle.classList.add('is-active');
        mobileDrawer.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    });

    // Close mobile drawer when clicking a link
    const mobileLinks = mobileDrawer.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('is-active');
        mobileDrawer.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // 3. Image Fallback Handling
  const profileImg = document.getElementById('hero-profile-img');
  if (profileImg) {
    profileImg.onerror = function () {
      this.onerror = null;
      this.src = 'assets/profile.jpg';
    };
  }

  // 4. Scroll Reveal Observer (IntersectionObserver)
  const reveals = document.querySelectorAll('.reveal');
  const revealObserverOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  reveals.forEach((element) => revealObserver.observe(element));

  // 5. Contact Modal Dialog logic
  const contactModal = document.getElementById('contact-modal');
  const openModalBtns = document.querySelectorAll('.open-contact-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  const openModal = () => {
    if (contactModal) {
      contactModal.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    if (contactModal) {
      contactModal.classList.remove('is-active');
      document.body.style.overflow = '';
      if (formStatus) formStatus.style.display = 'none';
      if (contactForm) contactForm.reset();
    }
  };

  openModalBtns.forEach((btn) => btn.addEventListener('click', openModal));
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeModal();
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Sending Message...';
      }

      setTimeout(() => {
        if (formStatus) {
          formStatus.style.display = 'block';
          formStatus.innerHTML = `<div style="padding: 1rem; background-color: var(--color-teal-soft); color: var(--color-teal-dark); border-radius: 8px; border: 1px solid var(--color-teal-light); font-size: 0.9rem; font-weight: 600;">
            Thank you for reaching out! Your message has been received.
          </div>`;
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = 'Send Message';
        }
        contactForm.reset();
      }, 700);
    });
  }

  // 6. Back-to-Top Button
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
