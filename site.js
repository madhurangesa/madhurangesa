/* Shared behaviour for madhurangesa.com.
   Kept in this file (not inline in the HTML) so the site's
   Content Security Policy can block inline scripts. */
(function () {
  'use strict';

  // Vercel Web Analytics queue (the tracker itself loads from /_vercel/insights/script.js)
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

  // If an image fails to load, hide it and show its styled placeholder.
  // Book covers: the placeholder is the next element. Other images name it with data-fallback="element-id".
  function showFallback(img) {
    var id = img.getAttribute('data-fallback');
    var placeholder = id ? document.getElementById(id) : img.nextElementSibling;
    img.style.display = 'none';
    if (placeholder) placeholder.style.display = 'flex';
  }

  function watchImage(img) {
    if (img.complete && img.naturalWidth === 0) {
      showFallback(img);
    } else {
      img.addEventListener('error', function () { showFallback(img); });
    }
  }

  // Bookshelf tabs: buttons carry data-tab="name", panels have id="tab-name".
  function showTab(name) {
    var panel = document.getElementById('tab-' + name);
    if (!panel) return;
    document.querySelectorAll('.tab-content').forEach(function (t) { t.classList.remove('active'); });
    document.querySelectorAll('.tab-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-tab') === name);
    });
    panel.classList.add('active');
  }

  // Video: nothing is loaded from YouTube until the visitor presses play.
  function loadVideo(button) {
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(button.getAttribute('data-video')) + '?autoplay=1&rel=0';
    frame.title = button.getAttribute('data-video-title') || 'Video';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    button.parentNode.replaceChild(frame, button);
  }

  function init() {
    document.querySelectorAll('.cover-wrap img, .featured-cover img, .fave-cover img, img[data-fallback]').forEach(watchImage);

    document.querySelectorAll('.tab-btn[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { showTab(btn.getAttribute('data-tab')); });
    });

    document.querySelectorAll('button[data-video]').forEach(function (button) {
      button.addEventListener('click', function () { loadVideo(button); });
    });

    document.querySelectorAll('[data-tab-link]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        showTab(link.getAttribute('data-tab-link'));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
