// ==========================================================================
// Gökçe Hukuk Danışmanlık — ana sayfa etkileşimleri
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initHeroSlider();
  initValueAccordion();
  initContactForm();
  initServiceCarousel();
  initPressCarousel();
});

const WEB3FORMS_ACCESS_KEY = '24d7fbe7-d5ac-4017-be15-9fa0c67e3b67';

/* ---------- Sticky header background on scroll ---------- */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Mobile menu toggle ---------- */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => menu.classList.add('hidden'));
  });
}

/* ---------- Hero slider ---------- */
function initHeroSlider() {
  const root = document.getElementById('hero-slider');
  const dotsContainer = document.getElementById('hero-dots');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  if (slides.length === 0) return;

  let current = slides.findIndex((s) => s.classList.contains('active'));
  if (current < 0) current = 0;

  const AUTOPLAY_MS = 6500;
  let timer = null;

  // Build progress dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === current ? ' active' : '');
    dot.setAttribute('aria-label', `Slayt ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });
  const dots = Array.from(dotsContainer.children);

  function render() {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    render();
    restartAutoplay();
  }

  function next() { goTo(current + 1); }

  function restartAutoplay() {
    if (timer) clearInterval(timer);
    timer = setInterval(next, AUTOPLAY_MS);
  }

  // Pause autoplay while hovering or focused within
  root.addEventListener('mouseenter', () => timer && clearInterval(timer));
  root.addEventListener('mouseleave', restartAutoplay);

  render();
  restartAutoplay();
}

/* ---------- Value proposition accordion ---------- */
function initValueAccordion() {
  const root = document.getElementById('value-accordion');
  if (!root) return;

  const items = Array.from(root.querySelectorAll('.value-item'));

  items.forEach((item) => {
    const header = item.querySelector('.value-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach((i) => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
}

/* ---------- Uzmanlık alanları: kaydırmalı kart carousel'i (Swiper) ---------- */
function initServiceCarousel() {
  const root = document.getElementById('service-carousel');
  if (!root || typeof Swiper === 'undefined') return;

  const el = root.querySelector('.swiper');
  const slides = Array.from(el.querySelectorAll('.swiper-slide'));
  const current = root.querySelector('.svc-count b');
  const pad = (n) => String(n).padStart(2, '0');
  root.querySelector('.svc-total').textContent = pad(slides.length);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const swiper = new Swiper(el, {
    slidesPerView: 'auto',
    centeredSlides: true,
    speed: reduced ? 0 : 700,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    mousewheel: { forceToAxis: true, thresholdDelta: 25 },
    a11y: { enabled: true, slideRole: 'group' },
    navigation: { prevEl: root.querySelector('.svc-prev'), nextEl: root.querySelector('.svc-next') },
    on: {
      slideChange(s) {
        current.textContent = pad(s.activeIndex + 1);
        showDetail(s.activeIndex);
      }
    }
  });

  // Seçili alanın uzun tanıtım paneli (kartların altında)
  const details = Array.from(document.querySelectorAll('#svc-details .svc-detail'));
  function showDetail(i) {
    details.forEach((d) => d.classList.toggle('active', Number(d.dataset.index) === i));
  }

  // "Detayları İnceleyin" → panele kaydır
  root.querySelectorAll('[data-svc-more]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('svc-details').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  });

  // Yandaki karta tıklanınca o kart ortaya gelir
  el.addEventListener('click', (e) => {
    const slide = e.target.closest('.swiper-slide');
    if (!slide) return;
    const idx = slides.indexOf(slide);
    if (idx !== swiper.activeIndex) swiper.slideTo(idx);
  });
}

/* ---------- Basında Biz: data/basin.json'dan kayan slayt ---------- */
function initPressCarousel() {
  const section = document.getElementById('basinda-biz');
  const root = document.getElementById('press-carousel');
  if (!section || !root) return;

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  fetch('data/basin.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const items = (data && Array.isArray(data.haberler)) ? data.haberler : [];
      if (!items.length) return; // içerik yoksa bölüm gizli kalır

      const wrapper = root.querySelector('.swiper-wrapper');
      wrapper.innerHTML = items.map((h) => {
        const cover = h.gorsel
          ? `<div class="press-cover" style="background-image:url('${esc(h.gorsel)}')"></div>`
          : `<div class="press-cover press-cover--art"><span>${esc(h.kategori)}</span></div>`;
        const tag = h.link ? 'a' : 'article';
        const href = h.link ? ` href="${esc(h.link)}" target="_blank" rel="noopener noreferrer"` : '';
        return `<div class="swiper-slide">
          <${tag} class="press-card"${href}>
            ${cover}
            ${h.ornek ? '<span class="press-sample">Örnek</span>' : ''}
            <div class="press-body">
              <p class="press-meta"><span>${esc(h.kategori)}</span>${esc(h.kaynak)} · ${esc(h.tarih)}</p>
              <h3 class="press-title">${esc(h.baslik)}</h3>
              <p class="press-summary">${esc(h.ozet)}</p>
              ${h.alinti ? `<blockquote class="press-quote">“${esc(h.alinti)}”</blockquote>` : ''}
            </div>
          </${tag}>
        </div>`;
      }).join('');
      section.hidden = false;

      if (typeof Swiper === 'undefined') return;
      new Swiper(root.querySelector('.swiper'), {
        slidesPerView: 1.08,
        spaceBetween: 16,
        grabCursor: true,
        keyboard: { enabled: true, onlyInViewport: true },
        a11y: { enabled: true },
        navigation: { prevEl: root.querySelector('.press-prev'), nextEl: root.querySelector('.press-next') },
        pagination: { el: root.querySelector('.press-pagination'), clickable: true },
        breakpoints: { 640: { slidesPerView: 2, spaceBetween: 20 }, 1024: { slidesPerView: 3, spaceBetween: 24 } }
      });
    })
    .catch(() => { /* veri okunamazsa bölüm gizli kalır */ });
}

/* ---------- Contact form: textarea + file upload + info modal ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const textarea = document.getElementById('contact-message');
  const dropZone = document.getElementById('file-drop');
  const fileInput = document.getElementById('file-input');
  const fileListEl = document.getElementById('file-list');

  let selectedFiles = [];

  /* File upload: click, drag & drop, chip list with remove */
  function renderFileList() {
    fileListEl.innerHTML = '';
    selectedFiles.forEach((file, index) => {
      const chip = document.createElement('span');
      chip.className = 'file-chip';
      const name = document.createElement('span');
      name.textContent = file.name;
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.setAttribute('aria-label', `${file.name} dosyasını kaldır`);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        selectedFiles.splice(index, 1);
        renderFileList();
      });
      chip.appendChild(name);
      chip.appendChild(removeBtn);
      fileListEl.appendChild(chip);
    });
  }

  function addFiles(fileArray) {
    selectedFiles = selectedFiles.concat(Array.from(fileArray));
    renderFileList();
  }

  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    addFiles(fileInput.files);
    fileInput.value = '';
  });
  ['dragover', 'dragenter'].forEach((evt) => {
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.add('dragover');
    });
  });
  ['dragleave', 'dragend'].forEach((evt) => {
    dropZone.addEventListener(evt, () => dropZone.classList.remove('dragover'));
  });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
  });

  /* Contact-info modal: gate before real submission */
  const modalOverlay = document.getElementById('contact-modal-overlay');
  const modalClose = document.getElementById('contact-modal-close');
  const modalSubmit = document.getElementById('contact-modal-submit');
  const modalStatus = document.getElementById('contact-modal-status');
  const nameInput = document.getElementById('contact-name');
  const phoneInput = document.getElementById('contact-phone');
  const emailInput = document.getElementById('contact-email');

  function openModal() {
    modalOverlay.classList.remove('hidden');
    modalStatus.classList.add('hidden');
  }
  function closeModal() {
    modalOverlay.classList.add('hidden');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    openModal();
  });
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  function validateField(input) {
    const field = input.closest('.contact-field');
    const isValid = input.value.trim().length > 0;
    field.classList.toggle('invalid', !isValid);
    input.classList.toggle('invalid', !isValid);
    return isValid;
  }

  [nameInput, phoneInput, emailInput].forEach((input) => {
    input.addEventListener('input', () => validateField(input));
  });

  modalSubmit.addEventListener('click', async () => {
    const validName = validateField(nameInput);
    const validPhone = validateField(phoneInput);
    const validEmail = validateField(emailInput);
    if (!validName || !validPhone || !validEmail) return;

    modalSubmit.disabled = true;
    modalSubmit.textContent = 'Gönderiliyor...';
    modalStatus.classList.add('hidden');

    try {
      // Not: Web3Forms'un ücretsiz planı dosya eki desteklemiyor (Pro özelliği).
      // Dosyaların kendisini göndermek yerine, seçilen dosya adlarını mesaja ekliyoruz.
      let messageText = textarea.value.trim();
      if (selectedFiles.length > 0) {
        const fileNames = selectedFiles.map((file) => file.name).join(', ');
        messageText += `\n\n--- Eklenmek istenen dosyalar (ayrıca e-posta ile iletilmesi gerekir) ---\n${fileNames}`;
      }

      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', 'Gökçe Hukuk Danışmanlık — Web Sitesi Formu');
      formData.append('name', nameInput.value.trim());
      formData.append('phone', phoneInput.value.trim());
      formData.append('email', emailInput.value.trim());
      formData.append('message', messageText);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        modalStatus.textContent = 'Talebiniz alındı, en kısa sürede size dönüş yapacağız.';
        modalStatus.className = 'contact-modal-status success';
        form.reset();
        selectedFiles = [];
        renderFileList();
        setTimeout(closeModal, 2200);
      } else {
        console.error('Web3Forms gönderim hatası:', result);
        modalStatus.textContent = result.message
          ? `Gönderilemedi: ${result.message}`
          : 'Gönderilemedi, lütfen tekrar deneyin veya bizi telefonla arayın.';
        modalStatus.className = 'contact-modal-status error';
      }
    } catch (err) {
      console.error('Web3Forms isteği başarısız oldu:', err);
      modalStatus.textContent = 'Gönderilemedi, lütfen tekrar deneyin veya bizi telefonla arayın.';
      modalStatus.className = 'contact-modal-status error';
    } finally {
      modalSubmit.disabled = false;
      modalSubmit.textContent = 'Gönderimi Tamamla';
    }
  });
}
