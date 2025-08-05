// ***************************************************
const testimonials = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  let index = 0;

  function showTestimonial(i) {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    testimonials[i].classList.add('active');
    dots[i].classList.add('active');
  }

  // Auto-slide
  setInterval(() => {
    index = (index + 1) % testimonials.length;
    showTestimonial(index);
  }, 4000);

  // Dot click
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      index = i;
      showTestimonial(index);
    });
  });

// ***************************************************