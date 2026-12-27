function countryCodeToFlag(code) {
    return [...code.toUpperCase()]
        .map(c => String.fromCodePoint(127397 + c.charCodeAt()))
        .join("");
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Videos use preload="none", so nothing downloads until play() is called near the viewport.
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && !reducedMotion.matches) {
            // play() rejects if the browser blocks autoplay; the poster stays visible.
            target.play().catch(() => {});
        } else {
            target.pause();
        }
    });
}, { rootMargin: "200px 0px" });

function createProjectVideo(project) {
    const video = document.createElement("video");
    video.className = "portfolio__element--picture";
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.poster = project.image;
    video.src = project.video;
    video.setAttribute("aria-hidden", "true");
    return video;
}

// Visible text rather than a tooltip, so touch and keyboard users get it too.
function addNote(tagLine, textKey) {
    const note = document.createElement("p");
    note.className = "portfolio__element--note";
    note.setAttribute("data-i18n", textKey);
    tagLine.before(note);
}

// Hidden from screen readers: the ai_note line on the card already says this in full.
function createAiBadge() {
    const badge = document.createElement("div");
    badge.className = "portfolio__element--aiBadge";
    badge.setAttribute("aria-hidden", "true");

    const icon = document.createElement("img");
    icon.src = "./images/icons/ai-sparkles.svg";
    icon.alt = "";

    const label = document.createElement("span");
    label.setAttribute("data-i18n", "ai_badge");

    badge.append(icon, label);
    return badge;
}

async function loadPortfolio() {
    const res = await fetch("./data/portfolio.json");
    const data = await res.json();

    const container = document.getElementById("portfolio__grid");
    const template = document.getElementById("portfolio-template");

    container.innerHTML = "";

    data.projects.forEach((project, index) => {
        const fragment = template.content.cloneNode(true);

        const card = fragment.querySelector(".portfolio__element");
        card.style.setProperty("--i", index);

        if (project.ref && project.ref.trim() !== "") {
            fragment.querySelector(".portfolio__element").href = project.ref;
        }
        const img = fragment.querySelector(".portfolio__element--picture");
        if (project.video) {
            const video = createProjectVideo(project);
            img.replaceWith(video);
            videoObserver.observe(video);
        } else {
            // Decorative: the card title right below names the project.
            img.src = project.image;
        }

        fragment.querySelector(".portfolio__element--title").setAttribute("data-i18n", project.title);

        let parts = [
            project.company,
            countryCodeToFlag(project.location),
            project.year
        ].filter(v => v && v.trim() !== "");

        let s = parts.join(" ");

        fragment.querySelector(".portfolio__element--location").textContent = s;

        fragment.querySelector(".portfolio__element--text").setAttribute("data-i18n", project.description);

        const tagLine = fragment.querySelector(".portfolio__element--tagLine");

        (project.tags?.os || []).forEach(t => {
            const tag = document.createElement("div");
            tag.className = "portfolio__element--osTag";
            tag.textContent = t;
            tagLine.appendChild(tag);
        });

        (project.tags?.tech || []).forEach(t => {
            const tag = document.createElement("div");
            tag.className = "portfolio__element--techTag";
            tag.textContent = t;
            tagLine.appendChild(tag);
        });

        if (project.tags?.nda) {
            const nda = document.createElement("div");
            nda.className = "portfolio__element--ndaTag";
            nda.textContent = "NDA";
            tagLine.appendChild(nda);
            addNote(tagLine, "nda_note");
        }

        if (project.tags?.ai) {
            card.appendChild(createAiBadge());
            addNote(tagLine, "ai_note");
        }

        container.appendChild(fragment);
    });

    loadLanguage(getSavedLanguage());
}

document.addEventListener("DOMContentLoaded", () => {
    loadPortfolio();
});