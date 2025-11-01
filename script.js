document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const listNav = document.querySelector('.list-nav');


  // Mobile Menu Functionality
  if (menuToggle && listNav) {
    menuToggle.addEventListener('click', () => {
      listNav.classList.toggle('mobile-active');

      const icon = menuToggle.querySelector('i');
      if (listNav.classList.contains('mobile-active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    const navLinks = document.querySelectorAll('.list-nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        listNav.classList.remove('mobile-active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      });
    });

    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !listNav.contains(e.target)) {
        listNav.classList.remove('mobile-active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  }


});