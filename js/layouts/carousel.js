import { openModal } from '../ui/modal.js';

export function layoutCarousel(nodes) {
    const container = document.getElementById('nodes-layer');
    const viewport = document.getElementById('viewport');

    // Clear any existing controls
    const existingControls = document.querySelector('.carousel-controls');
    if (existingControls) existingControls.remove();

    // 1. Render Cards
    nodes.forEach(node => {
        // Wrapper for spacing/snapping
        const wrapper = document.createElement('div');
        wrapper.className = 'carousel-wrapper';

        const el = document.createElement('div');
        el.className = 'carousel-card';
        el.setAttribute('data-id', node.id);
        el.style.borderColor = `${node.hexColor}40`;

        el.innerHTML = `
            <div class="carousel-icon" style="color: ${node.hexColor}; background: ${node.hexColor}10; border-color: ${node.hexColor}30">
                <i class="fas fa-${node.icon}"></i>
            </div>
            <div class="carousel-type" style="color: ${node.hexColor}">${node.type}</div>
            <div class="carousel-title">${node.title}</div>
            <div class="carousel-summary">${node.summary}</div>
            <button class="carousel-btn" style="color: ${node.hexColor}">
                View Details
            </button>
        `;

        // Add click listener for modal
        el.addEventListener('click', () => openModal(node, nodes));

        wrapper.appendChild(el);
        container.appendChild(wrapper);
    });

    // 2. Render Controls
    const controls = document.createElement('div');
    controls.className = 'carousel-controls';

    // Prev Button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-nav-btn';
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.onclick = () => scrollCarousel(-1);

    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-nav-btn';
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.onclick = () => scrollCarousel(1);

    // Dots
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';
    nodes.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
        dot.onclick = () => scrollToItem(i);
        dotsContainer.appendChild(dot);
    });

    controls.appendChild(prevBtn);
    controls.appendChild(dotsContainer);
    controls.appendChild(nextBtn);

    viewport.appendChild(controls);

    // 3. Sync Logic (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = Array.from(container.children).indexOf(entry.target);
                updateDots(index);
            }
        });
    }, { root: container, threshold: 0.5 });

    document.querySelectorAll('.carousel-wrapper').forEach(el => observer.observe(el));

    // Helper Functions
    function scrollCarousel(dir) {
        const width = container.clientWidth;
        container.scrollBy({ left: dir * width, behavior: 'smooth' });
    }

    function scrollToItem(index) {
        const width = container.clientWidth;
        // Calculate position: padding-left is 50vw, so first item is centered at 50vw.
        // Actually scrollBy is easier relative to current, but scrollTo needs absolute.
        // Since we have snap points, we can just scroll to the approximate position.
        // The wrapper width is 100vw.
        const targetX = index * width;
        container.scrollTo({ left: targetX, behavior: 'smooth' });
    }

    function updateDots(index) {
        const dots = document.querySelectorAll('.carousel-dot');
        dots.forEach((d, i) => {
            if (i === index) d.classList.add('active');
            else d.classList.remove('active');
        });
    }

    // Hide back button
    const btn = document.getElementById('back-btn');
    if (btn) {
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
    }
}
