$(function () {
  const $win = $(window), $menuBtn = $('.header-toggle');

  // Mobile menu
  function toggleMenu() {
    $('#header').toggleClass('header-show');
    $menuBtn.toggleClass('bi-list bi-x');
  }
  $menuBtn.on('click', toggleMenu);
  $('#navmenu a').on('click', function () {
    if ($('#header').hasClass('header-show')) toggleMenu();
  });

  // Typing effect
  const $typed = $('.typed');
  if ($typed.length) {
    const words = $typed.data('typed-items').split(',').map(w => w.trim());
    let word = 0, length = 0, deleting = false;
    (function type() {
      length += deleting ? -1 : 1;
      $typed.text(words[word].slice(0, length));
      let delay = deleting ? 50 : 100;
      if (!deleting && length === words[word].length) {
        deleting = true;
        delay = 2000;
      } else if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % words.length;
      }
      setTimeout(type, delay);
    })();
  }

  // True when the top of an element has scrolled into view
  function inView($el) {
    return $el.offset().top < $win.scrollTop() + $win.height() * 0.9;
  }

  // Count a number up from start to end
  function countUp($el) {
    $({ n: Number($el.data('purecounter-start')) }).animate(
      { n: Number($el.data('purecounter-end')) },
      {
        duration: Number($el.data('purecounter-duration')) * 1000,
        step: function () { $el.text(Math.floor(this.n)); },
        complete: function () { $el.text($el.data('purecounter-end')); }
      }
    );
  }

  function onScroll() {
    // Scroll-to-top button
    $('.scroll-top').toggleClass('active', $win.scrollTop() > 100);

    // Fade-in animations (styles come from aos.css)
    $('[data-aos]:not(.aos-animate)').each(function () {
      if (inView($(this))) $(this).addClass('aos-animate');
    });

    // Number counters run once
    $('.purecounter:not(.counted)').each(function () {
      if (inView($(this))) countUp($(this).addClass('counted'));
    });

    // Skill bars
    $('.skills-animation').each(function () {
      if (!inView($(this))) return;
      $(this).find('.progress-bar').each(function () {
        $(this).css('width', $(this).attr('aria-valuenow') + '%');
      });
    });

    // Highlight the menu link of the current section
    const position = $win.scrollTop() + 200;
    $('#navmenu a').each(function () {
      const $section = $(this.hash);
      if (!$section.length) return;
      const top = $section.offset().top;
      $(this).toggleClass('active', position >= top && position < top + $section.outerHeight());
    });
  }

  $('.scroll-top').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 300);
  });

  // Contact form: opens the visitor's email app with the message filled in
  $('.php-email-form').on('submit', function (e) {
    e.preventDefault();
    const $form = $(this);
    const field = name => $form.find('[name="' + name + '"]').val();
    const to = $('.info-item p').filter((i, p) => $(p).text().includes('@')).first().text().trim();
    const body = field('message') + '\n\nFrom: ' + field('name') + ' <' + field('email') + '>';
    window.location.href = 'mailto:' + to +
      '?subject=' + encodeURIComponent(field('subject')) +
      '&body=' + encodeURIComponent(body);
    $form.find('.sent-message').text('Your email app should open. Press send there.').addClass('d-block');
  });

  $('body').attr({ 'data-aos-duration': '600', 'data-aos-easing': 'ease-in-out' });
  $win.on('scroll resize load', onScroll);
  onScroll();
});
