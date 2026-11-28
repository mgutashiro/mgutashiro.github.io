(() => {
    "use strict";

    const posts = Array.isArray(window.CRYPT_POSTS) ? window.CRYPT_POSTS : [];
    const page = document.body.dataset.page;
    const ACTIVE_POST_KEY = "philosophyCrypt.activePostSlug";

    const formatNames = {
        essay: "Essay",
        poem: "Poem",
        "book-note": "Book Note",
        "media-note": "Media Note"
    };

    const escapeHTML = (value = "") => String(value).replace(/[&<>'"]/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
    })[char]);

    const formatDate = (date) => new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit"
    }).format(new Date(`${date}T12:00:00`));

    const entryURL = (post) => `entry.html?slug=${encodeURIComponent(post.slug)}`;

    const isBookOrMediaNote = (post) =>
        post.format === "book-note" || post.format === "media-note";

    const vaultLaneFor = (post) =>
        isBookOrMediaNote(post) ? "book-media" : post.format;

    const searchableText = (post) => [
        post.title,
        post.excerpt,
        post.author,
        post.status,
        post.theme,
        post.themeLabel,
        ...(Array.isArray(post.subjects) ? post.subjects : [])
    ].filter(Boolean).join(" ").toLowerCase();

    function renderTags(items = []) {
        return items.map((item) => `<span>${escapeHTML(item)}</span>`).join("");
    }

    function renderVisual(post, modifier = "") {
        return `
            <div
                class="visual-placeholder ${modifier}"
                role="img"
                aria-label="Placeholder for future artwork for ${escapeHTML(post.title)}"
            >
                <span class="coordinate-label">${escapeHTML(post.visualLabel || "Archive Image")}</span>
                <span class="placeholder-symbol" aria-hidden="true">◇</span>
                <strong>Artwork placeholder</strong>
                <span class="scan-line" aria-hidden="true"></span>
            </div>
        `;
    }

    function saveActivePost(post) {
        try {
            localStorage.setItem(ACTIVE_POST_KEY, post.slug);
        } catch (error) {
            console.warn("Could not save active Philosophy Crypt post.", error);
        }
    }

    function readSavedPost() {
        try {
            const slug = localStorage.getItem(ACTIVE_POST_KEY);
            return posts.find((post) => post.slug === slug) || null;
        } catch {
            return null;
        }
    }

    function renderFeatured(post) {
        const target = document.querySelector("[data-featured-file]");
        if (!target || !post) return;

        target.dataset.activeSlug = post.slug;

        target.innerHTML = `
            <article
                class="featured-post mood-${escapeHTML(post.mood || "yami")}"
                data-active-slug="${escapeHTML(post.slug)}"
            >
            <span class="washi washi--grid" aria-hidden="true">future grid tape</span>

            <header class="featured-post__header">
                <div class="post-card__meta">
                    <span>Active file</span>
                    <span>Entry ${escapeHTML(post.entry)}</span>
                    <span>${escapeHTML(formatNames[post.format] || post.format)}</span>
                </div>

                <p class="featured-kicker">${escapeHTML(post.themeLabel)}</p>
                <h2>${escapeHTML(post.title)}</h2>
                <p class="featured-deck">${escapeHTML(post.excerpt)}</p>
            </header>

            ${renderVisual(post, "visual-placeholder--featured")}

            <footer class="featured-post__footer">
                <div class="post-card__tags">${renderTags(post.subjects)}</div>

                <a
                    class="open-entry open-entry--large"
                    href="${entryURL(post)}"
                    data-read-entry="${escapeHTML(post.slug)}"
                >
                    Read transmission
                    <span aria-hidden="true">→</span>
                </a>
            </footer>

            <div
            class="sticker-placeholder sticker-placeholder--corner"
            aria-hidden="true"
            >
            future<br>sticker
            </div>
        </article>`;
    }

    function renderVaultCard(post) {
        const visualFormat = post.format === "media-note" ? "book-note" : post.format;

        return `
            <button
                class="vault-card post-card--${escapeHTML(visualFormat)} mood-${escapeHTML(post.mood || "yami")}"
                type="button"
                data-select-post="${escapeHTML(post.slug)}"
                data-format="${escapeHTML(post.format)}"
                data-theme="${escapeHTML(post.theme)}"
                data-search-text="${escapeHTML(searchableText(post))}"
            >
                <h4>${escapeHTML(post.title)}</h4>
                <p>${escapeHTML(post.excerpt)}</p>
            </button>
        `;
    }

    function renderNoteFile(post) {
        return `
            <button
                class="note-file-button"
                type="button"
                data-select-post="${escapeHTML(post.slug)}"
                data-format="${escapeHTML(post.format)}"
                data-theme="${escapeHTML(post.theme)}"
                data-search-text="${escapeHTML(searchableText(post))}"
            >
                <strong>${escapeHTML(post.title)}</strong>
                <small>${escapeHTML(post.author || formatNames[post.format] || "Media file")}</small>
            </button>
        `;
    }

    function initArchive() {
        const featuredTarget = document.querySelector("[data-featured-file]");
        const searchInput = document.querySelector("[data-vault-search]");
        const status = document.querySelector("[data-vault-status]");
        const emptyState = document.querySelector("[data-vault-empty]");
        const noteList = document.querySelector("[data-book-media-list]");

        if (!featuredTarget) return;

        const tracks = {
            essay: document.querySelector('[data-vault-track="essay"]'),
            poem: document.querySelector('[data-vault-track="poem"]'),
            "book-media": document.querySelector('[data-vault-track="book-media"]')
        };

        const state = {
            format: "all",
            theme: "all",
            query: ""
        };
    
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );
    
        const latestPost =
            [...posts]
                .filter((post) => post.date)
                .sort(
                (postA, postB) =>
                    new Date(`${postB.date}T12:00:00`) -
                    new Date(`${postA.date}T12:00:00`)
                )[0] ||
            posts.find((post) => post.featured) ||
            posts[0];
    
        const targetGlowTimers = new WeakMap();

        posts.forEach((post) => {
            tracks[vaultLaneFor(post)]?.insertAdjacentHTML("beforeend", renderVaultCard(post));

            if (isBookOrMediaNote(post)) {
                noteList?.insertAdjacentHTML("beforeend", renderNoteFile(post));
            }
        });

        if (noteList && !noteList.children.length) {
            noteList.innerHTML = `
                <p class="empty-state">
                Book and media notes will appear here once files are added.
                </p>
            `;
        }

        function postMatchesState(post) {
            const formatMatch =
                state.format === "all" ||
                post.format === state.format ||
                (
                state.format === "book-note" &&
                isBookOrMediaNote(post)
                );

            const themeMatch =
                state.theme === "all" ||
                post.theme === state.theme;

            const queryMatch =
                !state.query ||
                searchableText(post).includes(state.query);

            return formatMatch && themeMatch && queryMatch;
        }

        function visiblePosts() {
            return posts.filter(postMatchesState);
        }

        function updateActiveControls(slug) {
            document.querySelectorAll("[data-select-post]").forEach((control) => {
                const active = control.dataset.selectPost === slug;
                control.classList.toggle("is-active", active);
                control.setAttribute("aria-pressed", String(active));
            });
        }

        function selectPost(post, { scroll = false } = {}) {
            if (!post) return;

            renderFeatured(post);
            saveActivePost(post);
            updateActiveControls(post.slug);

            const thoughtPostField = document.querySelector("[data-thought-active-post]");
            if (thoughtPostField) {
                thoughtPostField.value = `${post.title} [${post.slug}]`;
            }

            if (scroll) {
                featuredTarget.scrollIntoView({
                behavior: "smooth",
                block: "start"
                });
            }
      
        function setActiveNavigation(navName) {
            document.querySelectorAll("[data-crypt-nav]").forEach((button) => {
                const isActive = button.dataset.cryptNav === navName;
            
                button.classList.toggle("is-active", isActive);
                button.setAttribute("aria-pressed", String(isActive));
            });
        }

        function highlightTarget(target) {
            if (!target) return;
            
            const existingTimer = targetGlowTimers.get(target);
            
            if (existingTimer) {
                window.clearTimeout(existingTimer);
            }
            
            target.classList.remove("nav-target-glow");
            
            void target.offsetWidth;
            
            target.classList.add("nav-target-glow");
            
            const timer = window.setTimeout(() => {
                target.classList.remove("nav-target-glow");
                targetGlowTimers.delete(target);
            }, 1950);
            
            targetGlowTimers.set(target, timer);
        }
        
        function scrollTargetToTop(target, additionalOffset = 0) {
            if (!target) return;
            
            const targetTop =
                window.scrollY +
                target.getBoundingClientRect().top +
                additionalOffset;
            
            const maximumScroll =
                document.documentElement.scrollHeight -
                window.innerHeight;
            
            window.scrollTo({
                top: Math.min(
                    Math.max(targetTop, 0),
                    Math.max(maximumScroll, 0)
                ),
                behavior: prefersReducedMotion.matches
                    ? "auto"
                    : "smooth"
            });
        }
        
        function scrollAndHighlight(target) {
            if (!target) return;
            
            scrollTargetToTop(target);
            
            window.setTimeout(
                () => highlightTarget(target),
                prefersReducedMotion.matches ? 0 : 350
            );
        }
        
        function highlightOriginsTheme() {
            document
            .querySelectorAll("[data-theme-filter]")
            .forEach((button) => {
              const isOriginsTheme =
                button.dataset.themeFilter ===
                "origins-good-evil";
        
              button.classList.toggle(
                "is-active",
                isOriginsTheme
              );
        
              button.setAttribute(
                "aria-pressed",
                String(isOriginsTheme)
              );
            });
        }

        document
            .querySelector(".primary-nav")
            ?.addEventListener("click", (event) => {
                const navButton = event.target.closest(
                "[data-crypt-nav]"
                );

                if (!navButton) return;

                const navName = navButton.dataset.cryptNav;

                setActiveNavigation(navName);

                switch (navName) {
                case "latest": {
                    selectPost(latestPost);

                    window.requestAnimationFrame(() => {
                    const featuredPost =
                        document.querySelector(
                            "#active-reading-preview .featured-post"
                        );

                    highlightTarget(featuredPost);
                    });

                    break;
                }

                case "essays": {
                    scrollAndHighlight(
                        document.querySelector("#vault-essays")
                    );

                    break;
                }

                case "poems": {
                    scrollAndHighlight(
                        document.querySelector("#vault-poems")
                    );

                    break;
                }

                case "notes": {
                    scrollAndHighlight(
                        document.querySelector("#vault-notes")
                    );

                    break;
                }

                case "themes": {
                    highlightOriginsTheme();

                    scrollAndHighlight(
                        document.querySelector("#themes")
                    );

                    break;
                }

                case "archive": {
                    const washiTape =
                        document.querySelector("#vault-washi");

                    if (!washiTape) return;

                    scrollTargetToTop(
                        washiTape,
                        washiTape.offsetHeight / 2
                    );

                    break;
                }

                default:
                    break;
                }
            });
    }

    function updateVisibleFiles({ chooseFirst = false } = {}) {
        const matchingPosts = visiblePosts();
        const matchingSlugs = new Set(matchingPosts.map((post) => post.slug));

        document.querySelectorAll("[data-select-post]").forEach((control) => {
            control.hidden = !matchingSlugs.has(control.dataset.selectPost);
        });

        if (emptyState) {
            emptyState.hidden = matchingPosts.length > 0;
        }

        if (status) {
            status.textContent = matchingPosts.length
            ? `${matchingPosts.length} file${matchingPosts.length === 1 ? "" : "s"} on this signal. Select one to load it above.`
            : "No files match this signal.";
        }

        if (chooseFirst && matchingPosts[0]) {
            selectPost(matchingPosts[0], { scroll: true });
        }
    }

    function activateFilterButtons(attribute, value) {
        document.querySelectorAll(`[${attribute}]`).forEach((button) => {
            const active = button.getAttribute(attribute) === value;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    document.addEventListener("click", (event) => {
        const postControl = event.target.closest("[data-select-post]");

        if (postControl) {
            const post = posts.find(
            (item) => item.slug === postControl.dataset.selectPost
            );

            selectPost(post, { scroll: true });
            return;
        }

        const formatControl = event.target.closest("[data-format-filter]");

        if (formatControl) {
            state.format = formatControl.dataset.formatFilter || "all";
            activateFilterButtons("data-format-filter", state.format);
            updateVisibleFiles({ chooseFirst: true });
            return;
        }

        const themeControl = event.target.closest("[data-theme-filter]");

        if (themeControl) {
            state.theme = themeControl.dataset.themeFilter || "all";
            activateFilterButtons("data-theme-filter", state.theme);
            updateVisibleFiles({ chooseFirst: true });
        }
    });

    searchInput?.addEventListener("input", () => {
        state.query = searchInput.value.trim().toLowerCase();
        updateVisibleFiles();
    });

    document.addEventListener("click", (event) => {
        const entryLink = event.target.closest("[data-read-entry]");

        if (!entryLink) return;

        const post = posts.find(
            (item) => item.slug === entryLink.dataset.readEntry
        );

        if (post) saveActivePost(post);
    });


    function initThoughtForm() {
        const form = document.querySelector("[data-thought-form]");
        const message = document.querySelector("[data-thought-message]");
        const count = document.querySelector("[data-thought-count]");
        const statusMessage = document.querySelector("[data-thought-status]");
        const pageURL = document.querySelector("[data-thought-page-url]");

        if (!form || !message || !count || !statusMessage) return;

        if (pageURL) {
            pageURL.value = window.location.href;
        }

        const submitButton = form.querySelector('button[type="submit"]');

        const countWords = (value) => {
            const cleaned = value.trim();
            return cleaned ? cleaned.split(/\s+/).length : 0;
        };

        const updateWordCount = () => {
            const total = countWords(message.value);
            const overLimit = total > 500;

            count.textContent = String(total);
            form.classList.toggle("is-over-limit", overLimit);

            if (submitButton) {
                submitButton.disabled = overLimit;
            }

            message.setCustomValidity(
                overLimit
                    ? "Please shorten this transmission to 500 words or fewer."
                    : ""
            );

            return total;
        };

        message.addEventListener("input", updateWordCount);
        updateWordCount();

        form.addEventListener("submit", async (event) => {
            event.preventDefault();

            const total = updateWordCount();

            statusMessage.classList.remove("is-success", "is-error");

            if (total === 0) {
                statusMessage.textContent = "Write a thought before sending the transmission.";
                statusMessage.classList.add("is-error");
                message.focus();
                return;
            }

            if (total > 500) {
                statusMessage.textContent = "This transmission is over the 500-word limit.";
                statusMessage.classList.add("is-error");
                message.focus();
                return;
            }

            if (form.action.includes("REPLACE_WITH_FORM_ID")) {
                statusMessage.textContent =
                    "Add your Formspree form ID to the form action before publishing.";
                statusMessage.classList.add("is-error");
                return;
            }

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending…";
            }

            statusMessage.textContent = "Sending transmission…";

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    body: new FormData(form),
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error(`Form submission failed with HTTP ${response.status}.`);
                }

                form.reset();
                updateWordCount();

                if (pageURL) {
                    pageURL.value = window.location.href;
                }

                const activePost = document.querySelector("[data-featured-file]")?.dataset.activeSlug;
                const activePostData = posts.find((post) => post.slug === activePost);
                const activePostField = document.querySelector("[data-thought-active-post]");

                if (activePostField && activePostData) {
                    activePostField.value = `${activePostData.title} [${activePostData.slug}]`;
                }

                statusMessage.textContent =
                    "Transmission received. Thank you for adding a thought to the Crypt.";
                statusMessage.classList.add("is-success");
            } catch (error) {
                statusMessage.textContent =
                    "The transmission could not be sent. Please try again in a moment.";
                statusMessage.classList.add("is-error");
                console.error(error);
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Send transmission";
                }
            }
        });
    }

    const initialPost = latestPost;

    state.format = "all";
    state.theme = "all";
    state.query = "";

    selectPost(initialPost);
    updateVisibleFiles();

    setActiveNavigation("latest");
    highlightOriginsTheme();

    window.requestAnimationFrame(() => {
    const featuredPost =
        document.querySelector(
        "#active-reading-preview .featured-post"
        );

    highlightTarget(featuredPost);
    });

    initThoughtForm();

        selectPost(initialPost);
        updateVisibleFiles();
        initThoughtForm();
    }

    async function initEntry() {
        const shell = document.querySelector("[data-entry-shell]");
        const slug = new URLSearchParams(window.location.search).get("slug");
        const post = posts.find((item) => item.slug === slug);

        if (!shell) return;

        if (!post) {
            shell.innerHTML = `
                <section class="entry-error machine-panel">
                <p class="eyebrow">Signal missing</p>
                <h1>This archive file could not be found.</h1>
                <p>Check the entry link or return to the main Philosophy Crypt archive.</p>
                <a class="open-entry" href="index.html#main-content">Return to archive →</a>
                </section>
            `;
            return;
        }

        saveActivePost(post);
        document.title = `${post.title} · Philosophy Crypt`;

        try {
            const response = await fetch(post.contentPath);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const articleBody = await response.text();

            shell.innerHTML = `
                <article class="longform-entry longform-entry--${escapeHTML(post.format)} mood-${escapeHTML(post.mood || "yami")}">
                    <header class="longform-entry__header machine-panel">
                        <div class="post-card__meta">
                            <span>Entry ${escapeHTML(post.entry)}</span>
                            <span>${escapeHTML(formatNames[post.format] || post.format)}</span>
                            <time datetime="${escapeHTML(post.date)}">${formatDate(post.date)}</time>
                            <span>${escapeHTML(post.readingTime)}</span>
                        </div>

                        <p class="featured-kicker">${escapeHTML(post.themeLabel)}</p>
                        <h1>${escapeHTML(post.title)}</h1>

                        ${
                        post.author
                            ? `<p class="entry-byline">By ${escapeHTML(post.author)} · ${escapeHTML(post.status || "")}</p>`
                            : ""
                        }

                        <p class="entry-deck">${escapeHTML(post.excerpt)}</p>
                        <div class="post-card__tags">${renderTags(post.subjects)}</div>
                    </header>

                    <div class="longform-entry__layout">
                        <aside class="entry-margin machine-panel">
                            <span class="washi washi--pink" aria-hidden="true">future tape</span>
                            <p class="eyebrow">Margin file</p>
                            ${renderVisual(post, "visual-placeholder--entry")}
                            <div class="sticker-placeholder sticker-placeholder--yami">
                                future<br>sticker
                            </div>
                        </aside>

                        <div class="article-paper">
                            ${articleBody}
                        </div>
                    </div>
                </article>
            `;
        } catch (error) {
            shell.innerHTML = `
                <section class="entry-error machine-panel">
                    <p class="eyebrow">Content plate offline</p>
                    <h1>${escapeHTML(post.title)}</h1>
                    <p>
                        The metadata loaded, but the content file could not be opened.
                        Confirm that <code>${escapeHTML(post.contentPath)}</code> was uploaded to Neocities.
                    </p>
                    <a class="open-entry" href="index.html#main-content">Return to archive →</a>
                </section>
            `;

            console.error(error);
        }
    }

    if (page === "archive") initArchive();
    if (page === "entry") initEntry();
})();