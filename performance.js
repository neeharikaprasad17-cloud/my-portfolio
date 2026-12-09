
(() => {
    // Avoid running this script more than once per page.
    if (window.__portfolioPerformanceLoaded) return;
    window.__portfolioPerformanceLoaded = true;

    let wasPlaying = new WeakMap();

    function pausePage() {
        document.body.classList.add("tab-inactive");

        // Pause videos and remember which ones were playing.
        document.querySelectorAll("video").forEach(video => {
            wasPlaying.set(video, !video.paused);

            if (!video.paused) {
                video.pause();
            }
        });
    }

    function resumePage() {
        document.body.classList.remove("tab-inactive");

        // Resume only videos that were playing before.
        document.querySelectorAll("video").forEach(video => {
            if (wasPlaying.get(video)) {
                video.play().catch(() => {});
            }
        });
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            pausePage();
        } else {
            resumePage();
        }
    });

    // Also handle leaving and restoring the page.
    window.addEventListener("pagehide", pausePage);
    window.addEventListener("pageshow", () => {
        if (!document.hidden) resumePage();
    });

})();

document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll("img");

    images.forEach((img) => {
        // Load images only when they're near the screen
        if (!img.hasAttribute("loading")) {
            img.loading = "lazy";
        }

        // Decode images without blocking the main thread
        img.decoding = "async";

        // Avoid layout shifts when dimensions are available
        if (img.complete && img.naturalWidth > 0) {
            img.style.height = "auto";
        }
    });
});

(() => {
    // Pause animations while the tab is hidden
    document.addEventListener("visibilitychange", () => {
        document.body.classList.toggle(
            "tab-inactive",
            document.hidden
        );
    });

    // Optimize images without delaying the first-screen images
    document.addEventListener("DOMContentLoaded", () => {
        const images = document.querySelectorAll("img");

        images.forEach((img) => {
            const rect = img.getBoundingClientRect();

            if (rect.top > window.innerHeight * 1.5) {
                img.loading = "lazy";
            }

            img.decoding = "async";
        });
    });
})();
