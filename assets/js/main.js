document.addEventListener('DOMContentLoaded', function () {
  var navbar = document.querySelector('.navbar');
  var toggle = document.querySelector('.navbar__toggle');
  if (toggle && navbar) {
    toggle.addEventListener('click', function () {
      var isOpen = navbar.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (navbar.classList.contains('is-open') && !navbar.contains(e.target)) {
        navbar.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('.js-print').forEach(function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });
});
