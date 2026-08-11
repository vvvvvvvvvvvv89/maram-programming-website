/**
 * Eng. Maram Mahmoud Educational Website Interactivity
 * Contact details configuration & RTL interactions
 */

// ==========================================
// 1. CONFIGURATION - Contact Details
// ==========================================
const ContactConfig = {
  whatsapp: "201003492430",
  email: "marammahmoud9090@gmail.com",
  
  // Custom WhatsApp predefined welcome message (in Arabic)
  whatsappMessage: "مرحباً مهندسة مرام، أود الاستفسار والحجز لدروس البرمجة لطلاب البكالوريا."
};

// Function to safely construct links
function getContactHref(type) {
  switch (type) {
    case 'whatsapp':
      const cleanNum = ContactConfig.whatsapp.replace(/[^\d+]/g, '');
      return `https://wa.me/${cleanNum}?text=${encodeURIComponent(ContactConfig.whatsappMessage)}`;
    case 'email':
      return `mailto:${ContactConfig.email}?subject=${encodeURIComponent('استفسار عن دروس البرمجة لطلاب البكالوريا')}`;
    default:
      return '#';
  }
}

// Initialize links when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Bind Contact Hrefs to action buttons
  document.querySelectorAll('[data-contact-type]').forEach(btn => {
    const type = btn.getAttribute('data-contact-type');
    const href = getContactHref(type);
    btn.setAttribute('href', href);
    
    // Set target _blank for external WhatsApp link
    if (type === 'whatsapp') {
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Mobile Menu Drawer Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const isOpen = mobileNav.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile nav when clicking a link inside
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
      });
    });
  }

  // Smooth Scrolling for local anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#' && targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // FAQ Accordion Interactivity
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Optional: close other open items for accordion behavior
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherHeader = otherItem.querySelector('.faq-header');
            if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
          header.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          header.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // Scroll Reveal Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.feature-card, .bac-box, .about-card, .faq-item, .contact-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
  });
});
