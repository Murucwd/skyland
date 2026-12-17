(function () {
    function initProjectDropdowns() {
        var dropdowns = document.querySelectorAll(".desktop-nav-dropdown");

        dropdowns.forEach(function (dropdown) {
            var trigger = dropdown.querySelector(".desktop-nav-item");
            var submenu = dropdown.querySelector(".desktop-submenu");

            if (!trigger || !submenu || trigger.dataset.dropdownReady === "true") {
                return;
            }

            trigger.dataset.dropdownReady = "true";
            trigger.setAttribute("aria-haspopup", "true");
            trigger.setAttribute("aria-expanded", "false");

            trigger.addEventListener("click", function (event) {
                if (window.innerWidth < 1024) {
                    return;
                }

                event.preventDefault();
                event.stopPropagation();

                var shouldOpen = !dropdown.classList.contains("is-open");

                dropdowns.forEach(function (other) {
                    other.classList.remove("is-open");
                    var otherTrigger = other.querySelector(".desktop-nav-item");
                    if (otherTrigger) {
                        otherTrigger.setAttribute("aria-expanded", "false");
                    }
                });

                dropdown.classList.toggle("is-open", shouldOpen);
                trigger.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
            });
        });

        document.addEventListener("click", function (event) {
            dropdowns.forEach(function (dropdown) {
                if (!dropdown.contains(event.target)) {
                    dropdown.classList.remove("is-open");
                    var trigger = dropdown.querySelector(".desktop-nav-item");
                    if (trigger) {
                        trigger.setAttribute("aria-expanded", "false");
                    }
                }
            });
        });

        document.addEventListener("keydown", function (event) {
            if (event.key !== "Escape") {
                return;
            }

            dropdowns.forEach(function (dropdown) {
                dropdown.classList.remove("is-open");
                var trigger = dropdown.querySelector(".desktop-nav-item");
                if (trigger) {
                    trigger.setAttribute("aria-expanded", "false");
                    trigger.focus();
                }
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initProjectDropdowns);
    } else {
        initProjectDropdowns();
    }
})();
