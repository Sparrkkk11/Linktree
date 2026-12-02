(() => {
    const recTimerEl = document.getElementById("rec-timer");
    const avatarTrigger = document.getElementById("avatar-trigger");
    const likeBtn = document.getElementById("like-btn");
    const likeCountEl = document.getElementById("like-count");
    const shareBtn = document.getElementById("share-btn");
    const shareLabelEl = document.getElementById("share-label");
    const burstLayer = document.getElementById("burst-layer");

    /* 1. Sparxie Live REC Timer */
    let streamSeconds = 868; // 00:14:28
    const formatDuration = (total) => {
        const hrs = String(Math.floor(total / 3600)).padStart(2, "0");
        const mins = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
        const secs = String(total % 60).padStart(2, "0");
        return `${hrs}:${mins}:${secs}`;
    };

    if (recTimerEl) {
        window.setInterval(() => {
            streamSeconds += 1;
            recTimerEl.textContent = formatDuration(streamSeconds);
        }, 1000);
    }

    /* 2. Spawn Fused Sparkle Sakura + Sparxie Pixel Heart Burst */
    const heartColors = ["#ff4fd8", "#4de8ff", "#ffe14d"];
    const spawnBurst = (count = 4) => {
        if (!burstLayer) return;
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        for (let i = 0; i < count; i += 1) {
            const isHeart = i % 2 === 0;
            const el = document.createElement("span");
            el.className = "burst-particle";
            const leftPct = 14 + Math.random() * 72;
            const dx = Math.round((Math.random() - 0.5) * 34);
            el.style.left = `${leftPct}%`;
            el.style.setProperty("--dx", `${dx}px`);
            el.style.animationDelay = `${i * 75}ms`;

            if (isHeart) {
                const color = heartColors[Math.floor(Math.random() * heartColors.length)];
                const size = 16 + Math.round(Math.random() * 10);
                el.innerHTML = `<svg width="${size}" height="${Math.round((size * 6) / 7)}" viewBox="0 0 7 6" shape-rendering="crispEdges"><path d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z" fill="${color}"/></svg>`;
            } else {
                const img = document.createElement("img");
                img.src = "assets/sakura-footer.svg";
                img.alt = "";
                img.width = 18;
                img.height = 18;
                el.appendChild(img);
            }

            burstLayer.appendChild(el);
            window.setTimeout(() => el.remove(), 2200);
        }
    };

    /* 3. Dual-Mask Interactive Avatar Toggle */
    if (avatarTrigger) {
        avatarTrigger.addEventListener("click", () => {
            const unmasked = avatarTrigger.classList.toggle("is-unmasked");
            avatarTrigger.setAttribute("aria-pressed", String(unmasked));
            spawnBurst(4);
        });
    }

    /* 4. Interactive Like Button */
    let likes = 412;
    if (likeBtn && likeCountEl) {
        likeBtn.addEventListener("click", () => {
            likes += 1;
            likeCountEl.textContent = String(likes);
            spawnBurst(5);
        });
    }

    /* 5. Copy Link / Share Button */
    if (shareBtn && shareLabelEl) {
        let resetTimer = null;
        shareBtn.addEventListener("click", async () => {
            const url = window.location.href;
            try {
                await navigator.clipboard.writeText(url);
            } catch {
                // Fallback for file:// or restricted clipboard contexts
                const tmp = document.createElement("input");
                tmp.value = url;
                document.body.appendChild(tmp);
                tmp.select();
                document.execCommand("copy");
                tmp.remove();
            }

            shareBtn.classList.add("is-copied");
            shareLabelEl.textContent = "Tersalin!";
            spawnBurst(3);

            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
                shareBtn.classList.remove("is-copied");
                shareLabelEl.textContent = "Salin Tautan";
            }, 2200);
        });
    }
})();
