/* =====================================
   VIDEO CAROUSEL CONTROLLER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const wrappers = document.querySelectorAll(
        ".video-carousel-wrapper"
    );

    wrappers.forEach(function (wrapper) {

        const carousel = wrapper.querySelector(
            ".video-carousel"
        );

        const prevButton = wrapper.querySelector(
            ".video-prev"
        );

        const nextButton = wrapper.querySelector(
            ".video-next"
        );


        // Check if all elements exist

        if (!carousel || !prevButton || !nextButton) {
            return;
        }


        // Calculate the scrolling distance

        function getScrollDistance() {

            const card = carousel.querySelector(
                ".video-card"
            );

            if (!card) {
                return 300;
            }

            const gap = parseFloat(
                getComputedStyle(carousel).columnGap
            ) || 20;

            return card.offsetWidth + gap;

        }


        // Scroll to the left

        prevButton.addEventListener("click", function () {

            carousel.scrollBy({

                left: -getScrollDistance(),

                behavior: "smooth"

            });

        });


        // Scroll to the right

        nextButton.addEventListener("click", function () {

            carousel.scrollBy({

                left: getScrollDistance(),

                behavior: "smooth"

            });

        });

    });

});