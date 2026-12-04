// ============================================
// SETTINGS
// ============================================
// Paste your Google Apps Script web app URL here (see README, "Contact form").
// Until it's set, the contact form shows a "not connected yet" message.
var FORM_ENDPOINT = '';

// Your logo: put the image in the images folder, then set its path here (example: 'images/logo.png').
// Leave it empty to keep the text name. If the image can't load, the text name comes back automatically.
var LOGO_URL = 'hutchinson logo white.png';
var LOGO_HEIGHT = 36;   // logo height in px on desktop

// ============================================
// Footer year
// ============================================
document.querySelectorAll('#year').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// ============================================
// Custom logo in place of the text name (top-left home button)
// ============================================
if (LOGO_URL) {
  document.querySelectorAll('.brand').forEach(function (brand) {
    var original = brand.innerHTML;
    var img = new Image();
    img.src = LOGO_URL;
    img.alt = 'Hutchinson Lighting';
    img.style.cssText = 'height:' + LOGO_HEIGHT + 'px;width:auto;display:block;';
    img.onerror = function () { brand.innerHTML = original; brand.removeAttribute('aria-label'); };
    brand.setAttribute('aria-label', 'Hutchinson Lighting, home');
    brand.innerHTML = '';
    brand.appendChild(img);
  });
}

// ============================================
// Mobile nav toggle
// ============================================
var navToggle = document.getElementById('nav-toggle');
var mobileMenu = document.getElementById('mobile-menu');
if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.textContent = isOpen ? '✕' : '☰';
  });
}

// ============================================
// Contact form → Google Apps Script (Google Workspace)
// ============================================
var form = document.getElementById('contact-form');
if (form) {
  var statusEl = document.getElementById('form-status');
  var submitBtn = form.querySelector('button[type="submit"]');

  var setStatus = function (msg, kind) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'form-status' + (kind ? ' ' + kind : '');
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!FORM_ENDPOINT) {
      setStatus('This form is not connected yet. For now, please email info@hutchinsonlighting.com.', 'err');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    setStatus('', '');

    // no-cors: the browser can't read Google's reply, but the message still goes through.
    // A rejected promise here means a network problem, so that's the only case treated as an error.
    fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), mode: 'no-cors' })
      .then(function () {
        form.reset();
        setStatus('Thanks! Your message is in. We\'ll be in touch soon.', 'ok');
      })
      .catch(function () {
        setStatus('Something went wrong. Please email info@hutchinsonlighting.com directly.', 'err');
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send message';
      });
  });
}
