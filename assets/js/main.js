/* RM Translation Hub — shared behaviour */
(function () {
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');

  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('open', !open);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        burger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        burger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('open');
        burger.focus();
      }
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Enquiry form → opens email app or WhatsApp with the details filled in
  var form = document.getElementById('enquiry');
  if (form) {
    var EMAIL = 'ravindra.mirgal@rmtranslationhub.com';
    var WA = '919867020014';
    function compose() {
      var f = form.elements;
      var lines = [
        'Name: ' + f.name.value,
        'Company: ' + f.company.value,
        'Email: ' + f.email.value,
        'Phone: ' + f.phone.value,
        'Service: ' + f.service.value,
        'Language(s): ' + f.language.value,
        '',
        f.message.value
      ];
      return lines.join('\n');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var subject = 'Project enquiry – ' + (form.elements.service.value || 'RM Translation Hub');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(compose());
    });
    var waBtn = document.getElementById('send-wa');
    if (waBtn) waBtn.addEventListener('click', function () {
      if (!form.reportValidity()) return;
      var a = document.createElement('a');
      a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello RM Translation Hub,\n\n' + compose());
      a.target = '_blank';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }
})();
