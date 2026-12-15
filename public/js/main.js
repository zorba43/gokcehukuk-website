// ==========================================================================
// Gökçe Hukuk Danışmanlık — ana sayfa etkileşimleri
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initHeroSlider();
  initValueAccordion();
  initScrollCue();
  initContactForm();
  initServiceCarousel();
  initPressCarousel();
  initLazyBackgrounds();
});

/* ---------- Ekran dışı arka plan görselleri: bölüm yaklaşınca yükle ---------- */
function loadBackgrounds(scope) {
  scope.querySelectorAll('[data-bg]').forEach((el) => {
    el.style.backgroundImage = `url('${el.dataset.bg}')`;
    el.removeAttribute('data-bg');
  });
}
function initLazyBackgrounds(scope = document) {
  const sections = new Set();
  scope.querySelectorAll('[data-bg]').forEach((el) => sections.add(el.closest('section') || el.parentElement));
  if (!('IntersectionObserver' in window)) { sections.forEach(loadBackgrounds); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      loadBackgrounds(entry.target);
      io.unobserve(entry.target);
    });
  }, { rootMargin: '600px 0px' });
  sections.forEach((s) => io.observe(s));
}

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

  // Diğer slaytların fotoğrafları sayfa yüklendikten sonra indirilir.
  const warm = () => slides.forEach((s) => s.classList.add('ready'));
  if (document.readyState === 'complete') setTimeout(warm, 300);
  else window.addEventListener('load', () => setTimeout(warm, 300), { once: true });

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
    slides[current].classList.add('ready');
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
  const wrapper = el.querySelector('.swiper-wrapper');
  const originals = Array.from(wrapper.children);
  const total = originals.length;
  const current = root.querySelector('.svc-count b');
  const pad = (n) => String(n).padStart(2, '0');
  root.querySelector('.svc-total').textContent = pad(total);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ortadaki kartın her iki yanında da kart görünsün diye listeyi bir kez
  // çoğaltıp sonsuz döngü kuruyoruz (Swiper'ın döngüsü için yeterli kart).
  originals.forEach((slide) => {
    const copy = slide.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    wrapper.appendChild(copy);
  });

  const swiper = new Swiper(el, {
    slidesPerView: 'auto',
    initialSlide: 0,
    centeredSlides: true,
    loop: true,
    slideToClickedSlide: true,
    speed: reduced ? 0 : 700,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    mousewheel: { forceToAxis: true, thresholdDelta: 25 },
    a11y: { enabled: true, slideRole: 'group' },
    navigation: { prevEl: root.querySelector('.svc-prev'), nextEl: root.querySelector('.svc-next') },
    on: {
      slideChange(s) {
        current.textContent = pad((s.realIndex % total) + 1);
      }
    }
  });
  // İlk açılışta Kaza Davaları ortada olsun
  swiper.slideToLoop(0, 0, false);
  current.textContent = pad(1);
}

/* ---------- Basında Biz: data/basin.json'dan kayan slayt ---------- */
function initPressCarousel() {
  const section = document.getElementById('basinda-biz');
  const root = document.getElementById('press-carousel');
  if (!section || !root) return;

  let userScrolled = false;
  const markUserScroll = () => { userScrolled = true; };
  ['wheel', 'touchmove', 'keydown'].forEach((evt) => window.addEventListener(evt, markUserScroll, { once: true, passive: true }));

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  fetch('data/basin.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const items = (data && Array.isArray(data.haberler)) ? data.haberler : [];
      if (!items.length) return; // içerik yoksa bölüm gizli kalır

      const wrapper = root.querySelector('.swiper-wrapper');
      wrapper.innerHTML = items.map((h) => {
        const cover = h.gorsel
          ? `<div class="press-cover" data-bg="${esc(h.gorsel)}"></div>`
          : `<div class="press-cover press-cover--art"><span>${esc(h.kategori)}</span></div>`;
        const tag = h.link ? 'a' : 'article';
        const external = /^https?:/i.test(h.link || '');
        const href = h.link ? ` href="${esc(h.link)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}` : '';
        return `<div class="swiper-slide">
          <${tag} class="press-card"${href}>
            ${cover}
            ${h.ornek ? '<span class="press-sample">Örnek</span>' : ''}
            <div class="press-body">
              <p class="press-meta"><span>${esc(h.kategori)}</span>${esc([h.kaynak, h.tarih].filter(Boolean).join(' · '))}</p>
              <h3 class="press-title">${esc(h.baslik)}</h3>
              <p class="press-summary">${esc(h.ozet)}</p>
              ${h.alinti ? `<blockquote class="press-quote">“${esc(h.alinti)}”</blockquote>` : ''}
              ${h.link ? '<span class="press-more">Haberi oku →</span>' : ''}
            </div>
          </${tag}>
        </div>`;
      }).join('');
      section.hidden = false;
      initLazyBackgrounds(section);

      // Bölüm sonradan dolduğu için altındaki içerik aşağı kayar; başka sayfadan
      // /#ekibimiz gibi bir bağlantıyla gelindiyse hedefe yeniden hizala.
      const realignHash = () => {
        const id = decodeURIComponent(location.hash.slice(1));
        const target = id && document.getElementById(id);
        if (!target || !(section.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) return;
        if (userScrolled) return;
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }));
      };

      if (typeof Swiper === 'undefined') { realignHash(); return; }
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
      realignHash();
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

  /* Ekler: en fazla 5 dosya, dosya başına 4 MB (sunucu sınırı). Büyük
     fotoğraflar tarayıcıda küçültülür; böylece telefon fotoğrafları da sığar. */
  const MAX_FILES = 5;
  const MAX_BYTES = 4 * 1024 * 1024;
  const ALLOWED = /^(image\/(jpeg|png|webp|heic|heif)|application\/(pdf|msword|vnd\.openxmlformats-officedocument\.wordprocessingml\.document))$/;
  const fileErrorEl = document.createElement('p');
  fileErrorEl.className = 'file-error hidden';
  fileErrorEl.setAttribute('role', 'alert');
  fileListEl.insertAdjacentElement('afterend', fileErrorEl);

  function showFileError(msg) {
    fileErrorEl.textContent = msg || '';
    fileErrorEl.classList.toggle('hidden', !msg);
  }

  async function shrinkImage(file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size <= 1.5 * 1024 * 1024) return file;
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bmp.width * scale);
      canvas.height = Math.round(bmp.height * scale);
      canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.85));
      if (!blob || blob.size >= file.size) return file;
      return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
    } catch {
      return file;
    }
  }

  async function addFiles(fileArray) {
    const errors = [];
    for (const raw of Array.from(fileArray)) {
      if (selectedFiles.length >= MAX_FILES) { errors.push(`En fazla ${MAX_FILES} dosya ekleyebilirsiniz.`); break; }
      if (!ALLOWED.test(raw.type)) { errors.push(`${raw.name}: yalnızca fotoğraf, PDF veya Word dosyası eklenebilir.`); continue; }
      const file = await shrinkImage(raw);
      if (file.size > MAX_BYTES) { errors.push(`${raw.name}: dosya 4 MB'tan büyük.`); continue; }
      selectedFiles.push(file);
    }
    showFileError(errors.join(' '));
    renderFileList();
  }

  async function uploadFiles() {
    const links = [];
    for (const file of selectedFiles) {
      const body = new FormData();
      body.append('dosya', file);
      const res = await fetch('/api/iletisim-dosya', { method: 'POST', body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(`${file.name}: ${data.error || 'yüklenemedi.'}`);
      links.push(`${file.name}: ${data.url}`);
    }
    return links;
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
      // Web3Forms'un ücretsiz planı dosya eki desteklemiyor; dosyalar önce
      // /api/iletisim-dosya ile Vercel Blob'a yüklenir, bağlantıları mesaja eklenir.
      let messageText = textarea.value.trim();
      if (selectedFiles.length > 0) {
        modalSubmit.textContent = 'Dosyalar yükleniyor...';
        let links;
        try {
          links = await uploadFiles();
        } catch (uploadErr) {
          modalStatus.textContent = `${uploadErr.message} Dosyayı kaldırıp tekrar deneyebilir ya da e-posta ile iletebilirsiniz.`;
          modalStatus.className = 'contact-modal-status error';
          return;
        }
        modalSubmit.textContent = 'Gönderiliyor...';
        messageText += `\n\n--- Ekler (${links.length} dosya) ---\n${links.join('\n')}`;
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
        showFileError('');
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

/* Hero'daki "aşağı kaydır" oku: hero'dan sonraki ilk GÖRÜNÜR bölüme gider
   (Basında Biz, haberler yüklenemezse gizli kalır; o zaman bir sonrakine geçer). */
function initScrollCue() {
  const cue = document.querySelector('.hero-scroll-cue');
  const hero = document.getElementById('hero');
  if (!cue || !hero) return;
  cue.addEventListener('click', (e) => {
    let next = hero.nextElementSibling;
    while (next && (next.tagName !== 'SECTION' || next.hidden)) next = next.nextElementSibling;
    if (!next) return;
    e.preventDefault();
    next.scrollIntoView({ behavior: 'smooth' });
  });
}
