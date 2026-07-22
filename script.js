/* ============================================================
   script.js — Bruce's Fencing
   Shared JavaScript for index.html and contact.html

   TABLE OF CONTENTS:
   1. Mobile Navigation Toggle
   2. Navbar Shadow on Scroll
   3. Scroll Reveal (fade-up animation)
   4. Contact Form Validation  (contact.html only — safe to
      include on index.html; it just won't find the form element)
   ============================================================ */


/* ============================================================
   1. MOBILE NAVIGATION TOGGLE
   Handles the hamburger button that shows/hides the mobile
   dropdown menu on small screens.
   ============================================================ */

const menuBtn   = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-menu');
const iconOpen  = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    // Check whether the menu is currently open
    const isOpen = !mobileNav.classList.contains('hidden');

    // Toggle the menu and swap the hamburger / X icons
    mobileNav.classList.toggle('hidden', isOpen);
    iconOpen.classList.toggle('hidden', !isOpen);
    iconClose.classList.toggle('hidden', isOpen);
  });
}

/**
 * closeMobileMenu()
 * Called inline via onclick="closeMobileMenu()" on each mobile
 * nav link so the menu closes after the user taps a link.
 */
function closeMobileMenu() {
  if (!mobileNav) return;
  mobileNav.classList.add('hidden');
  iconOpen.classList.remove('hidden');
  iconClose.classList.add('hidden');
}


/* ============================================================
   2. NAVBAR SHADOW ON SCROLL
   Adds a visible drop shadow to the navbar once the user
   scrolls more than 10px down the page, giving a sense of
   depth as the page content slides beneath it.
   ============================================================ */

const navbar = document.getElementById('navbar');

if (navbar) {
  window.addEventListener('scroll', () => {
    // Add shadow when scrolled past 10px, remove it at the top
    navbar.classList.toggle('shadow-md', window.scrollY > 10);
  });
}


/* ============================================================
   3. SCROLL REVEAL
   Uses IntersectionObserver to watch all elements with the
   class .reveal. When they become 12% visible in the viewport,
   the .visible class is added which triggers the CSS fade-up
   transition defined in styles.css.
   ============================================================ */

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Unobserve after animating so it only plays once
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }); // trigger when 12% of the element is visible

revealElements.forEach(el => revealObserver.observe(el));


