(function () {
  'use strict';

  var menuBtn = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var searchBtn = document.getElementById('search-toggle');
  var searchBar = document.getElementById('site-search-bar');
  var searchInput = document.getElementById('gz-search-input');
  if (searchBtn && searchBar) {
    searchBtn.addEventListener('click', function () {
      var open = searchBar.classList.toggle('is-open');
      searchBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && searchInput) searchInput.focus();
    });
  }

  function activateFacade(el) {
    var id = el.getAttribute('data-yt-id');
    if (!id) return;
    var iframe = document.createElement('iframe');
    iframe.setAttribute('src', 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0');
    iframe.setAttribute('title', el.getAttribute('aria-label') || 'YouTube video');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    el.innerHTML = '';
    el.appendChild(iframe);
  }

  document.addEventListener('click', function (e) {
    var f = e.target.closest('.gz-yt-facade, .titc-yt-facade');
    if (f) activateFacade(f);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      var f = e.target.closest('.gz-yt-facade, .titc-yt-facade');
      if (f) { e.preventDefault(); activateFacade(f); }
    }
  });
})();
