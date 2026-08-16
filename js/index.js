/* =====================================================
   HOME PAGE JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const mobileMenu = document.getElementById("mobileMenu");

const mobileNav = document.getElementById("mobileNav");


/*
    Open / close mobile navigation
*/

if (mobileMenu && mobileNav) {

    mobileMenu.addEventListener("click", function () {

        mobileNav.classList.toggle("show");

    });

}


/* =====================================================
   CLOSE MOBILE NAV AFTER CLICKING A LINK
===================================================== */

if (mobileNav) {

    const mobileLinks =
        mobileNav.querySelectorAll("a");


    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileNav.classList.remove("show");

        });

    });

}


/* =====================================================
   CLOSE MOBILE NAV WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener("click", function (event) {

    if (!mobileMenu || !mobileNav) {
        return;
    }


    const clickedInsideMenu =
        mobileNav.contains(event.target);


    const clickedMenuButton =
        mobileMenu.contains(event.target);


    if (
        !clickedInsideMenu &&
        !clickedMenuButton
    ) {

        mobileNav.classList.remove("show");

    }

});