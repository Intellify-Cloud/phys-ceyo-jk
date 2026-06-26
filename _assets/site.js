document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            var target = document.querySelector(link.getAttribute("href"));
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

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

