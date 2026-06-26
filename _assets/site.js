$(function () {
    $('a.js-scroll-trigger[href*="#"]:not([href="#"])').on("click", function () {
        if (location.pathname.replace(/^\//, "") == this.pathname.replace(/^\//, "") && location.hostname == this.hostname) {
            var a = $(this.hash);
            if ((a = a.length ? a : $("[name=" + this.hash.slice(1) + "]")).length) return $("html, body").animate({
                scrollTop: a.offset().top - 54
            }, 1e3, "easeInOutExpo"), !1
        }
    });

    $(".js-scroll-trigger").on("click", function () {
        $(".navbar-collapse").collapse("hide")
    });

    $("body").scrollspy({
        target: "#mainNav",
        offset: 56
    });

    $(window).on("scroll", function () {
        return 100 < $("#mainNav").offset().top ? $("#mainNav").addClass("navbar-shrink") : $("#mainNav").removeClass("navbar-shrink");
    });
});

document.addEventListener("DOMContentLoaded", function () {
    var scroller = document.querySelector("[data-testimonial-scroller]");
    if (!scroller) return;

    var next = document.querySelector("[data-testimonial-next]");
    var prev = document.querySelector("[data-testimonial-prev]");

    function step() {
        var card = scroller.querySelector(".c-review-card");
        return card ? card.getBoundingClientRect().width + 32 : scroller.clientWidth;
    }

    function atEnd() {
        return scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 8;
    }

    function scrollNext() {
        scroller.scrollTo({
            left: atEnd() ? 0 : scroller.scrollLeft + step(),
            behavior: "smooth"
        });
    }

    function scrollPrev() {
        scroller.scrollTo({
            left: Math.max(0, scroller.scrollLeft - step()),
            behavior: "smooth"
        });
    }

    if (next) next.addEventListener("click", scrollNext);
    if (prev) prev.addEventListener("click", scrollPrev);
    window.setInterval(scrollNext, 5000);
});

