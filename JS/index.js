//   ******************************************************* 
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

//   ****************************************************  


// ***************************************************
   const blogCards = document.getElementById('blogCards');
  const blogDots = document.querySelectorAll('.blog-dot');
  let blogIndex = 0;

  function showBlogSlide(i) {
    const offset = i * -320; // 300px width + 20px margin
    blogCards.style.transform = `translateX(${offset}px)`;
    blogDots.forEach(dot => dot.classList.remove('active'));
    blogDots[i].classList.add('active');
  }

  blogDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      blogIndex = i;
      showBlogSlide(i);
    });
  });

  // Optional auto-scroll every 5 seconds
  setInterval(() => {
    blogIndex = (blogIndex + 1) % blogDots.length;
    showBlogSlide(blogIndex);
  }, 5000);

// ***************************************************