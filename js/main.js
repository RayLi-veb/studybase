document.addEventListener('DOMContentLoaded', () => {
  // Copy code button handler on cheatsheets page
  const copyButtons = document.querySelectorAll('[data-copy-target]');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy-target');
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      navigator.clipboard.writeText(codeEl.textContent.trim()).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'Скопійовано!';
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      });
    });
  });

  // Simple topic filter on topics page
  const filterInput = document.getElementById('topic-filter');
  if (filterInput) {
    filterInput.addEventListener('input', () => {
      const query = filterInput.value.toLowerCase().trim();
      const cards = document.querySelectorAll('[data-topic-card]');
      cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  // Contact form feedback
  const contactForm = document.getElementById('feedback-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = document.getElementById('form-status');
      if (status) {
        status.textContent = 'Дякуємо! Ваше повідомлення успішно надіслано на модерацію.';
      }
      contactForm.reset();
    });
  }
});
