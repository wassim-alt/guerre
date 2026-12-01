document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const progressBar = document.getElementById('progressBar');
  const slideCounter = document.getElementById('slideCounter');

  let currentIndex = 0;
  const totalSlides = slides.length;

  function updatePresentation(newIndex) {
    if (newIndex < 0 || newIndex >= totalSlides) return;

    slides.forEach((slide, index) => {
      slide.classList.remove('active', 'prev-exit');
      if (index === newIndex) {
        slide.classList.add('active');
      } else if (index < newIndex) {
        slide.classList.add('prev-exit');
      }
    });

    currentIndex = newIndex;

    // تحديث شريط التقدم والعداد
    const progressPercent = ((currentIndex + 1) / totalSlides) * 100;
    progressBar.style.width = `${progressPercent}%`;
    slideCounter.textContent = `${currentIndex + 1} / ${totalSlides}`;

    // تعطيل الأزرار عند البداية أو النهاية
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;
  }

  prevBtn.addEventListener('click', () => {
    updatePresentation(currentIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    updatePresentation(currentIndex + 1);
  });

  // دعم التنقل بلوحة المفاتيح (الأسهم أو المسافة)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      updatePresentation(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      updatePresentation(currentIndex - 1);
    }
  });

  // تهيئة العرض عند الفتح
  updatePresentation(0);
});