const timelineData = {
    2010: { title: "Foundation", desc: "Company started its journey and established its foundation." },
    2011: { title: "Growth", desc: "Expanded operations and onboarded new clients." },
    2012: { title: "UK International Student Recruitment", desc: "Opened London office and began international student recruitment." },
    2015: { title: "Expansion", desc: "Entered new markets and formed strategic partnerships." },
    2016: { title: "Collaboration", desc: "Built long-term collaborations with institutions worldwide." },
    2018: { title: "Innovation", desc: "Introduced new technology-driven solutions." },
    2020: { title: "Digital Transformation", desc: "Scaled operations through digital platforms." },
    2022: { title: "Global Reach", desc: "Expanded services across multiple countries." },
    2024: { title: "Future Ready", desc: "Focused on innovation, growth and sustainability." }
};

const years = document.querySelectorAll(".year");

const cardYear = document.getElementById("cardYear");
const cardTitle = document.getElementById("cardTitle");
const cardDesc = document.getElementById("cardDesc");

const indicatorWrapper = document.querySelector(".indicator-wrapper");
const indicatorLine = document.querySelector(".indicator-line");
const indicatorDot = document.querySelector(".indicator-dot");

const timelineWrapper = document.getElementById("timelineWrapper");
const timelineTrigger = document.getElementById("timelineTrigger");

function updateConnector(activeYear) {
    const yearRect = activeYear.getBoundingClientRect();
    const wrapperRect = indicatorWrapper.getBoundingClientRect();

    const centerX = yearRect.left + yearRect.width / 2;
    const offset = centerX - wrapperRect.left;

    indicatorLine.style.left = `${offset}px`;
    indicatorDot.style.left = `${offset}px`;
    indicatorDot.style.top = `52px`;
}

function updateCard(year) {
    const data = timelineData[year.dataset.year];
    cardYear.textContent = year.dataset.year;
    cardTitle.textContent = data.title;
    cardDesc.textContent = data.desc;
}

years.forEach(year => {
    year.addEventListener("click", () => {
        years.forEach(y => y.classList.remove("active"));
        year.classList.add("active");

        updateCard(year);

        year.scrollIntoView({
            behavior: "smooth",
            inline: "center"
        });

        updateConnector(year);
    });
});

function updateOnScroll() {
    const wrapperRect = timelineWrapper.getBoundingClientRect();
    const center = wrapperRect.left + wrapperRect.width / 2;

    let closest = null;
    let minDist = Infinity;

    years.forEach(year => {
        const rect = year.getBoundingClientRect();
        const dist = Math.abs((rect.left + rect.width / 2) - center);

        if (dist < minDist) {
            minDist = dist;
            closest = year;
        }
    });

    if (closest) {
        years.forEach(y => y.classList.remove("active"));
        closest.classList.add("active");

        updateCard(closest);
        updateConnector(closest);
    }
}

timelineWrapper.addEventListener("scroll", updateOnScroll);

function clampScroll() {
    const maxScroll = timelineWrapper.scrollWidth - timelineWrapper.clientWidth;

    if (timelineWrapper.scrollLeft < 0) timelineWrapper.scrollLeft = 0;
    if (timelineWrapper.scrollLeft > maxScroll) timelineWrapper.scrollLeft = maxScroll;
}

let lastScrollTop = 0;

function isTriggerInView() {
    const rect = timelineTrigger.getBoundingClientRect();
    return rect.top <= window.innerHeight && rect.bottom >= 0;
}

window.addEventListener("scroll", () => {
    const current = window.pageYOffset || document.documentElement.scrollTop;
    const delta = current - lastScrollTop;

    if (isTriggerInView()) {
        timelineWrapper.scrollLeft += delta;
        clampScroll();
        updateOnScroll();
    }

    lastScrollTop = current;
}, { passive: true });

window.addEventListener("load", () => {
    document.querySelector(".year.active").scrollIntoView({
        behavior: "instant",
        inline: "center"
    });

    updateOnScroll();
});

// Map wheel and touch movements over the timeline to horizontal scroll
timelineWrapper.addEventListener('wheel', e => {
    if (!isTriggerInView()) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const maxScroll = timelineWrapper.scrollWidth - timelineWrapper.clientWidth;
    // જો શરૂઆતમાં હોઈએ અને ઉપર સ્ક્રોલ કરીએ, અથવા અંતમાં હોઈએ અને નીચે સ્ક્રોલ કરીએ, તો પેજ સ્ક્રોલ થવા દો
    if ((timelineWrapper.scrollLeft <= 0 && e.deltaY < 0) ||
        (timelineWrapper.scrollLeft >= maxScroll && e.deltaY > 0)) return;

    e.preventDefault();
    timelineWrapper.scrollLeft += e.deltaY;
    clampScroll();
    updateOnScroll();
}, { passive: false });

let touchStartY = null;
timelineWrapper.addEventListener('touchstart', e => {
    if (!isTriggerInView()) return;
    touchStartY = e.touches[0].clientY;
}, { passive: true });

timelineWrapper.addEventListener('touchmove', e => {
    if (touchStartY === null) return;
    if (!isTriggerInView()) return;
    const y = e.touches[0].clientY;
    const dy = touchStartY - y;
    if (Math.abs(dy) > 2) {
        const maxScroll = timelineWrapper.scrollWidth - timelineWrapper.clientWidth;
        // ટચ ઇવેન્ટ માટે પણ સેમ લોજિક: જો છેડા પર પહોંચી ગયા હોઈએ તો પેજ સ્ક્રોલ થવા દો
        if ((timelineWrapper.scrollLeft <= 0 && dy < 0) ||
            (timelineWrapper.scrollLeft >= maxScroll && dy > 0)) return;

        e.preventDefault();
        timelineWrapper.scrollLeft += dy;
        clampScroll();
        updateOnScroll();
    }
    touchStartY = y;
}, { passive: false });

// Global handlers: allow scrolling the timeline from anywhere on the page
window.addEventListener('wheel', e => {
    if (!isTriggerInView()) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const maxScroll = timelineWrapper.scrollWidth - timelineWrapper.clientWidth;
    if ((timelineWrapper.scrollLeft <= 0 && e.deltaY < 0) ||
        (timelineWrapper.scrollLeft >= maxScroll && e.deltaY > 0)) return;

    e.preventDefault();
    timelineWrapper.scrollLeft += e.deltaY;
    clampScroll();
    updateOnScroll();
}, { passive: false });

let globalTouchStartY = null;
window.addEventListener('touchstart', e => {
    if (!isTriggerInView()) return;
    globalTouchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', e => {
    if (globalTouchStartY === null) return;
    if (!isTriggerInView()) return;
    const y = e.touches[0].clientY;
    const dy = globalTouchStartY - y;
    if (Math.abs(dy) > 2) {
        const maxScroll = timelineWrapper.scrollWidth - timelineWrapper.clientWidth;
        if ((timelineWrapper.scrollLeft <= 0 && dy < 0) ||
            (timelineWrapper.scrollLeft >= maxScroll && dy > 0)) return;

        e.preventDefault();
        timelineWrapper.scrollLeft += dy;
        clampScroll();
        updateOnScroll();
    }
    globalTouchStartY = y;
}, { passive: false });

window.addEventListener('touchend', () => { globalTouchStartY = null; }, { passive: true });