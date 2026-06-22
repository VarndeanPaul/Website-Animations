/* ============================================================
   AAQ IT Level 3 — Unit 3: Motion & Movement on the Web
   script.js
   ============================================================ */

/* ---------- Tab navigation ---------- */
function showTab(id, btn) {
  document.querySelectorAll('.section').forEach(function(s) {
    s.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach(function(b) {
    b.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
  if (btn) btn.classList.add('active');
}

/* ---------- Email validation (micro-interactions tab) ---------- */
function validateEmail(el) {
  var v = el.value;
  var msg = document.getElementById('email-msg');
  if (!v) {
    el.className = 'demo-input';
    msg.textContent = '';
    msg.className = 'feedback-msg';
    return;
  }
  var ok = /^[^@]+@[^@]+\.[^@]+$/.test(v);
  el.className = 'demo-input ' + (ok ? 'valid' : 'invalid');
  msg.textContent = ok ? '✓ Looks good!' : '✗ Please include @ and a domain';
  msg.className = 'feedback-msg ' + (ok ? 'ok' : 'err');
}

/* ---------- Progress bar (micro-interactions tab) ---------- */
var progStep = 2;

function updateProgress(dir) {
  progStep = Math.max(1, Math.min(5, progStep + dir));
  document.getElementById('q-num').textContent = progStep;
  document.getElementById('prog-fill').style.width = Math.round(progStep / 5 * 100) + '%';
}

/* ---------- Toast notification ---------- */
function showToast() {
  var t = document.getElementById('demo-toast');
  t.classList.add('show');
  setTimeout(function() {
    t.classList.remove('show');
  }, 2000);
}

/* ---------- Ripple effect ---------- */
function ripple(btn) {
  btn.classList.add('rippling');
  btn.style.transform = 'scale(0.96)';
  setTimeout(function() {
    btn.style.transform = '';
    btn.classList.remove('rippling');
  }, 200);
}

/* ---------- Animation demo box ---------- */
function animateBox(type) {
  var box = document.getElementById('anim-box');
  box.style.transition = 'none';
  box.style.opacity = '0';
  box.style.animation = 'none';
  box.style.transform = type === 'slide' ? 'translateY(20px)' : 'translateY(0)';

  // Force reflow so the browser registers the reset
  void box.offsetWidth;

  if (type === 'fade') {
    box.style.transition = 'opacity 0.6s ease';
    box.style.opacity = '1';
  } else if (type === 'slide') {
    box.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    box.style.opacity = '1';
    box.style.transform = 'translateY(0)';
  } else if (type === 'bounce') {
    box.style.opacity = '1';
    void box.offsetWidth;
    box.style.animation = 'bounce 0.5s ease';
  }
}

/* ---------- Parallax demo ---------- */
function moveParallax(e) {
  var win = document.getElementById('parallax-win');
  var rect = win.getBoundingClientRect();
  var y = (e.clientY - rect.top) / rect.height;
  document.getElementById('p-bg').style.transform = 'translateY(' + Math.round((y - 0.5) * -22) + 'px)';
  document.getElementById('p-fg').style.transform = 'translateY(' + Math.round((y - 0.5) * 10) + 'px)';
}

function touchParallax(e) {
  e.preventDefault();
  var touch = e.touches[0];
  var win = document.getElementById('parallax-win');
  var rect = win.getBoundingClientRect();
  var y = (touch.clientY - rect.top) / rect.height;
  document.getElementById('p-bg').style.transform = 'translateY(' + Math.round((y - 0.5) * -22) + 'px)';
  document.getElementById('p-fg').style.transform = 'translateY(' + Math.round((y - 0.5) * 10) + 'px)';
}

function resetParallax() {
  document.getElementById('p-bg').style.transform = '';
  document.getElementById('p-fg').style.transform = '';
}

/* ---------- Image slider ---------- */
var currentSlide = 0;
var totalSlides = 4;
var sliderTimer = null;

function slide(dir) {
  currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
  updateSlider();
}

function goTo(i) {
  currentSlide = i;
  updateSlider();
}

function updateSlider() {
  document.getElementById('slider-track').style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
  document.querySelectorAll('.slider-dot').forEach(function(d, i) {
    d.classList.toggle('active', i === currentSlide);
  });
}

function startSliderAutoplay() {
  sliderTimer = setInterval(function() {
    slide(1);
  }, 4000);
}

function stopSliderAutoplay() {
  clearInterval(sliderTimer);
}

/* ---------- Activity checklists ---------- */
var effectLabels = [
  'Button / link micro-interaction',
  'Small animation',
  'Progress bar or step indicator',
  'Form feedback',
  'Scroll-triggered animation',
  'Parallax scrolling',
  'Image slider / carousel'
];

function updateProg(num) {
  var letters = ['a','b','c','d','e','f','g'];
  var count = 0;
  letters.forEach(function(l) {
    var el = document.getElementById('c' + num + l);
    if (el && el.checked) count++;
  });
  var pct = Math.round(count / 7 * 100);
  document.getElementById('p' + num + '-fill').style.width = pct + '%';
  document.getElementById('p' + num + '-count').textContent = count + '/7 found';
}

/* ---------- CSS/JS Lab ---------- */
var labEffects = {
  hover: {
    code: '/* CSS — hover lift effect */\n.card {\n  transition: transform 0.3s cubic-bezier(0.4,0,0.2,1),\n              box-shadow 0.3s ease;\n  cursor: pointer;\n}\n\n.card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 16px 32px rgba(83,74,183,0.15);\n  border-color: #7F77DD;\n}\n\n/* That\'s it — no JavaScript needed! */',
    buildPreview: function() {
      var card = document.createElement('div');
      card.className = 'hover-card';
      card.innerHTML = '<div class="hover-card-icon">🎨</div><div class="hover-card-title">Hover over me</div>';
      return card;
    }
  },
  parallax: {
    code: '/* JS — Parallax on scroll */\nwindow.addEventListener(\'scroll\', function() {\n  var scrollY = window.scrollY;\n  var bg = document.getElementById(\'hero-bg\');\n\n  // Move background at 40% of scroll speed\n  bg.style.transform =\n    \'translateY(\' + (scrollY * 0.4) + \'px)\';\n});\n\n/* CSS — set up the layers */\n.hero {\n  position: relative;\n  overflow: hidden;\n  height: 60vh;\n}\n\n#hero-bg {\n  position: absolute;\n  inset: -100px;  /* extra room to hide gaps */\n  background-image: url(\'your-image.jpg\');\n  background-size: cover;\n  will-change: transform; /* GPU hint */\n}',
    buildPreview: function() {
      var wrap = document.createElement('div');
      wrap.style.cssText = 'width:100%;height:100%;background:#0F6E56;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border-radius:8px';
      wrap.innerHTML = '<div style="position:absolute;inset:-30px;background:linear-gradient(135deg,#085041,#1D9E75);display:flex;align-items:center;justify-content:center;font-size:38px" id="pp-lab-bg">🌄</div><div style="z-index:2;background:rgba(255,255,255,0.9);padding:8px 18px;border-radius:8px;font-size:13px;font-weight:600;color:#3C3489">Move mouse up/down</div>';
      wrap.addEventListener('mousemove', function(e) {
        var rect = wrap.getBoundingClientRect();
        var y = (e.clientY - rect.top) / rect.height;
        var bg = document.getElementById('pp-lab-bg');
        if (bg) bg.style.transform = 'translateY(' + Math.round((y - 0.5) * -25) + 'px)';
      });
      return wrap;
    }
  },
  fadein: {
    code: '/* Scroll-triggered fade-in\n   using Intersection Observer API */\n\n/* CSS */\n.fade-in {\n  opacity: 0;\n  transform: translateY(20px);\n  transition: opacity 0.6s ease,\n              transform 0.6s ease;\n}\n\n.fade-in.visible {\n  opacity: 1;\n  transform: translateY(0);\n}\n\n/* JS */\nvar observer = new IntersectionObserver(\n  function(entries) {\n    entries.forEach(function(entry) {\n      if (entry.isIntersecting) {\n        entry.target.classList.add(\'visible\');\n      }\n    });\n  },\n  { threshold: 0.15 }  // 15% visible = trigger\n);\n\ndocument.querySelectorAll(\'.fade-in\')\n  .forEach(function(el) { observer.observe(el); });',
    buildPreview: function() {
      var wrap = document.createElement('div');
      wrap.style.cssText = 'width:100%;padding:16px;display:flex;flex-direction:column;gap:8px';
      var colours = ['#EEEDFE:#3C3489','#E1F5EE:#0F6E56','#FAEEDA:#854F0B'];
      var texts = ['✨ Element 1 fades in','✨ Element 2 fades in','✨ Element 3 fades in'];
      var items = [];
      colours.forEach(function(c, i) {
        var parts = c.split(':');
        var el = document.createElement('div');
        el.className = 'fi-item';
        el.style.cssText = 'background:' + parts[0] + ';color:' + parts[1] + ';padding:10px 14px;border-radius:8px;font-size:13px;opacity:0;transform:translateY(14px);transition:opacity 0.5s ease ' + (i * 0.15) + 's, transform 0.5s ease ' + (i * 0.15) + 's';
        el.textContent = texts[i];
        wrap.appendChild(el);
        items.push(el);
      });
      var btn = document.createElement('button');
      btn.className = 'demo-btn sm';
      btn.style.marginTop = '6px';
      btn.textContent = 'Replay animation';
      btn.addEventListener('click', function() {
        items.forEach(function(el) {
          el.style.opacity = '0';
          el.style.transform = 'translateY(14px)';
        });
        setTimeout(function() {
          items.forEach(function(el) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          });
        }, 100);
      });
      wrap.appendChild(btn);
      setTimeout(function() {
        items.forEach(function(el) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
      }, 300);
      return wrap;
    }
  },
  form: {
    code: '/* CSS — form validation feedback */\n.input {\n  border: 1px solid #ccc;\n  transition: border-color 0.2s ease,\n              box-shadow 0.2s ease;\n}\n\n.input:focus {\n  border-color: #7F77DD;\n  box-shadow: 0 0 0 3px rgba(127,119,221,0.15);\n}\n\n.input.valid {\n  border-color: #1D9E75;\n  box-shadow: 0 0 0 3px rgba(29,158,117,0.12);\n}\n\n.input.invalid {\n  border-color: #E24B4A;\n  animation: shake 0.3s ease;\n}\n\n@keyframes shake {\n  0%, 100% { transform: translateX(0); }\n  25%       { transform: translateX(-4px); }\n  75%       { transform: translateX(4px); }\n}\n\n/* JS */\ninputEl.addEventListener(\'input\', function() {\n  var ok = /^[^@]+@[^@]+\\.[^@]+$/.test(inputEl.value);\n  inputEl.classList.toggle(\'valid\', ok);\n  inputEl.classList.toggle(\'invalid\', !ok && inputEl.value.length > 3);\n  msgEl.textContent = ok\n    ? \'✓ Looks good!\'\n    : \'✗ Enter a valid email address\';\n});',
    buildPreview: function() {
      var wrap = document.createElement('div');
      wrap.style.cssText = 'width:100%;padding:16px';
      var label = document.createElement('label');
      label.style.cssText = 'font-size:13px;color:#555;display:block;margin-bottom:6px';
      label.textContent = 'Email address';
      var input = document.createElement('input');
      input.type = 'text';
      input.className = 'demo-input';
      input.placeholder = 'your@email.com';
      var msg = document.createElement('div');
      msg.style.cssText = 'font-size:12px;margin-top:4px;min-height:16px;transition:all 0.2s';
      input.addEventListener('input', function() {
        var v = input.value;
        if (!v) { input.className='demo-input'; msg.textContent=''; return; }
        var ok = /^[^@]+@[^@]+\.[^@]+$/.test(v);
        input.className = 'demo-input ' + (ok ? 'valid' : 'invalid');
        msg.textContent = ok ? '✓ Looks good!' : '✗ Enter a valid email address';
        msg.style.color = ok ? '#1D9E75' : '#E24B4A';
      });
      wrap.appendChild(label);
      wrap.appendChild(input);
      wrap.appendChild(msg);
      return wrap;
    }
  }
};

function selectEffect(id) {
  document.querySelectorAll('.effect-option').forEach(function(o) {
    o.classList.remove('selected');
  });
  document.getElementById('opt-' + id).classList.add('selected');

  var preview = document.getElementById('lab-preview');
  preview.innerHTML = '';
  preview.appendChild(labEffects[id].buildPreview());

  document.getElementById('code-block').textContent = labEffects[id].code;
}

/* ---------- Initialise on page load ---------- */
document.addEventListener('DOMContentLoaded', function() {

  // Start slider autoplay
  startSliderAutoplay();

  // Pause slider on hover
  var sliderWrap = document.querySelector('.slider-wrap');
  if (sliderWrap) {
    sliderWrap.addEventListener('mouseenter', stopSliderAutoplay);
    sliderWrap.addEventListener('mouseleave', startSliderAutoplay);
  }

  // Keyboard arrow navigation for slider
  document.addEventListener('keydown', function(e) {
    var sliderSection = document.getElementById('slider');
    if (sliderSection && sliderSection.classList.contains('active')) {
      if (e.key === 'ArrowLeft')  slide(-1);
      if (e.key === 'ArrowRight') slide(1);
    }
  });

});
