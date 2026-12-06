(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('language-switch');
  const title = document.querySelector('title');
  const description = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');

  function setLanguage(language) {
    const isEnglish = language === 'en';
    root.lang = isEnglish ? 'en' : 'ar';
    root.dir = isEnglish ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
      const value = isEnglish ? element.dataset.en : element.dataset.ar;
      if (element.tagName === 'H1' || element.tagName === 'H2') element.innerHTML = value;
      else element.textContent = value;
    });
    document.querySelectorAll('[data-alt-ar][data-alt-en]').forEach((element) => {
      element.alt = isEnglish ? element.dataset.altEn : element.dataset.altAr;
    });
    const pageTitle = isEnglish ? 'Photo Archive Fast — Keep your memories close' : 'أرشيف الصور السريع — نظّم لحظاتك';
    const pageDescription = isEnglish
      ? 'Photo Archive Fast is your Windows photo-archiving program. Download release 2.5.0 from the official site.'
      : 'الموقع الرسمي لبرنامج أرشيف الصور السريع لنظام Windows. تعرّف على الإصدار 2.5.0 ونزّل حزمة التثبيت.';
    title.textContent = pageTitle;
    description.content = pageDescription;
    ogTitle.content = pageTitle;
    ogDescription.content = pageDescription;
    toggle.textContent = isEnglish ? 'عربي' : 'EN';
    toggle.setAttribute('aria-label', isEnglish ? 'التبديل إلى العربية' : 'Switch language');
    updateWhatsAppLink(language);
    try { localStorage.setItem('photo-archive-language', language); } catch (_) {}
  }

  toggle.addEventListener('click', () => setLanguage(root.lang === 'ar' ? 'en' : 'ar'));
  function updateWhatsAppLink(language) {
    const english = language === 'en';
    const qrUrl = new URL('./public/shamcash-qr.png', window.location.href).href;
    const message = english
      ? `Hello, I would like to subscribe to Photo Archive Fast. Plans: $3 for one month, $12 for six months, or $20 for the one-year Pro edition. Sham Cash receiving QR: ${qrUrl}. I will send my transfer receipt for manual activation.`
      : `مرحباً، أرغب بالاشتراك في أرشيف الصور السريع. الخطط: 3 دولارات لشهر واحد، أو 12 دولاراً لستة أشهر، أو 20 دولاراً لنسخة Pro لمدة سنة. رمز الاستلام عبر شام كاش: ${qrUrl} . سأرسل إيصال التحويل للتفعيل اليدوي.`;
    document.getElementById('whatsapp-contact').href = `https://wa.me/963932281594?text=${encodeURIComponent(message)}`;
  }
  updateWhatsAppLink(root.lang);
  let savedLanguage = 'ar';
  try { savedLanguage = localStorage.getItem('photo-archive-language') || 'ar'; } catch (_) {}
  if (savedLanguage !== 'ar') setLanguage(savedLanguage);
})();
