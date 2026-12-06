/* =========================================================
   Parker Schmidt — Nav Injector
   Drop a <div id="nav-mount"></div> in any page, then include
   this script. The nav writes itself in. Active-state styling
   is driven by the body class (page-home / page-works /
   page-bio / page-project), which you set per page.
   ========================================================= */
(function () {
  var html =
    '<div id="nav">' +
      '<div class="nav-l">' +
        '<a id="nav-name" href="/">PARKER SCHMIDT' +
          '<span class="bracket br-tl"></span>' +
          '<span class="bracket br-tr"></span>' +
          '<span class="bracket br-bl"></span>' +
          '<span class="bracket br-br"></span>' +
        '</a>' +
        '<a id="nav-sub"  href="/">DIRECTOR' +
          '<span class="bracket br-tl"></span>' +
          '<span class="bracket br-tr"></span>' +
          '<span class="bracket br-bl"></span>' +
          '<span class="bracket br-br"></span>' +
        '</a>' +
      '</div>' +
      '<div class="nav-r">' +
        '<a id="nav-works" href="/">SELECTED WORKS' +
          '<span class="bracket br-tl"></span>' +
          '<span class="bracket br-tr"></span>' +
          '<span class="bracket br-bl"></span>' +
          '<span class="bracket br-br"></span>' +
        '</a>' +
        '<a id="nav-index" href="/works">WORK' +
          '<span class="bracket br-tl"></span>' +
          '<span class="bracket br-tr"></span>' +
          '<span class="bracket br-bl"></span>' +
          '<span class="bracket br-br"></span>' +
        '</a>' +
        '<a id="nav-bio"   href="/bio">BIO' +
          '<span class="bracket br-tl"></span>' +
          '<span class="bracket br-tr"></span>' +
          '<span class="bracket br-bl"></span>' +
          '<span class="bracket br-br"></span>' +
        '</a>' +
      '</div>' +
    '</div>';

  var mount = document.getElementById('nav-mount');
  if (mount) {
    mount.outerHTML = html;
  } else {
    // Fallback: prepend to body so it still works without a mount div
    document.body.insertAdjacentHTML('afterbegin', html);
  }
})();
