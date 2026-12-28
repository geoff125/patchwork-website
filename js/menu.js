// Phone menu for Patchwork Preschool pages
(function () {
    var menuBtn = document.querySelector('.menu-btn');
    var mobileNav = document.getElementById('mobile-nav');
    var menuPath = document.querySelector('.menu-icon');
    if (!menuBtn || !mobileNav || !menuPath) return;
    function setMenu(open) {
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        menuPath.setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
        mobileNav.hidden = !open;
    }
    menuBtn.addEventListener('click', function () { setMenu(mobileNav.hidden); });
    mobileNav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mobileNav.hidden) { setMenu(false); menuBtn.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 1180 && !mobileNav.hidden) setMenu(false); });
})();
