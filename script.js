$(function () {
      // Mobile navigation
      $('#menuBtn').on('click', function () {
        const open = $('#navLinks').toggleClass('open').hasClass('open');
        $(this).attr('aria-expanded', open);
      });
      $('#navLinks a').on('click', function () {
        $('#navLinks').removeClass('open');
        $('#menuBtn').attr('aria-expanded', 'false');
      });

      // Smooth scrolling with a small offset for the sticky header
      $('a[href^="#"]').on('click', function (event) {
        const target = $($(this).attr('href'));
        if (target.length) {
          event.preventDefault();
          $('html, body').animate({ scrollTop: target.offset().top - 68 }, 550);
        }
      });

      // Reveal sections and animate skill bars as they enter the viewport
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            $(entry.target).find('.fill').each(function () {
              $(this).css('width', $(this).data('width'));
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

      // Highlight the current navigation section
      $(window).on('scroll', function () {
        let current = 'home';
        $('main section[id]').each(function () {
          if ($(window).scrollTop() >= $(this).offset().top - 110) current = this.id;
        });
        $('#navLinks a').removeClass('active');
        $('#navLinks a[href="#' + current + '"]').addClass('active');
      });

      $('#printBtn').on('click', () => window.print());
      $('#year').text(new Date().getFullYear());
    });
