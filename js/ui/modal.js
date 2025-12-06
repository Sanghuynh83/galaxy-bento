import { appState } from '../core/state.js';
import { renderCardContent } from './card-ui.js';
import { setMode } from './settings.js';

const modalLayer = document.getElementById('modal-layer');
const closeAllBtn = document.getElementById('close-all-btn');
let activeModals = [];

let renderCallback = null;

export function initModal(callback) {
    renderCallback = callback;
}

export function openModal(node, db) {
    if (!node) return;

    // Create Modal DOM
    const el = document.createElement('div');
    el.className = 'modal-instance glass-panel fixed rounded-2xl shadow-2xl overflow-hidden flex flex-col border';
    el.style.borderColor = 'var(--card-border)';
    el.style.width = '90%'; // Responsive width
    el.style.maxWidth = '500px'; // Max width reduced to 500px
    el.style.maxHeight = '80vh'; // Max height instead of fixed height
    el.style.height = 'auto'; // Auto height
    el.style.zIndex = 1000 + activeModals.length; // Stack z-index

    // Cascading Position
    const offset = activeModals.length * 20;
    el.style.top = '50%';
    el.style.left = '50%';
    el.style.marginTop = `${offset}px`;
    el.style.marginLeft = `${offset}px`;

    // Animation
    el.style.opacity = '0';
    el.style.transform = 'translate(-50%, -50%) scale(0.95)';
    el.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';

    // -- Render Content using Card UI Module --
    const content = renderCardContent(
        node,
        // onLinkClick
        (targetNode) => {
            openModal(targetNode, db);
        },
        // onExploreClick
        () => {
            diveIn(node);
        }
    );

    // Append content
    el.appendChild(content);

    // -- Close Button (Absolute) --
    const closeBtn = document.createElement('button');
    closeBtn.className = 'absolute top-6 right-6 hover:text-red-500 transition-colors z-10';
    closeBtn.style.color = 'var(--text-muted)';
    closeBtn.innerHTML = '<i class="fas fa-times text-xl"></i>';
    closeBtn.onclick = () => closeModal(el);
    el.appendChild(closeBtn);

    // -- Drag Handle (Header Area) --
    // We assume the first child of content is the header
    const headerEl = content.firstChild;
    if (headerEl) {
        makeDraggable(el, headerEl);
    }

    // Append to Layer
    document.getElementById('modal-layer').appendChild(el);

    // Animate In
    requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    activeModals.push(el);
    updateCloseAllButton();
}

export function closeModal(el) {
    el.style.opacity = '0';
    el.style.transform = 'translate(-50%, -50%) scale(0.95)';
    setTimeout(() => {
        el.remove();
        activeModals = activeModals.filter(m => m !== el);
        updateCloseAllButton();
    }, 200);
}

export function closeAll() {
    activeModals.forEach(el => el.remove());
    activeModals = [];
    updateCloseAllButton();
}

function updateCloseAllButton() {
    const btn = document.getElementById('close-all-btn');
    if (activeModals.length > 1) {
        btn.classList.remove('hidden');
    } else {
        btn.classList.add('hidden');
    }
}

function diveIn(node) {
    // Close all modals
    closeAll();

    // 1. Legacy Support: If in pyramid.html, redirect to index.html
    if (window.location.pathname.includes('pyramid.html')) {
        window.location.href = `index.html#${node.id}`;
        return;
    }

    // 2. Update Hash (Navigation)
    // We stay in the current mode (Pyramid or Galaxy). 
    // The Pyramid layout is now generic enough to handle sub-trees.
    window.location.hash = node.id;
}

export function goBack() {
    if (appState.historyStack.length > 0) {
        appState.currentRoot = appState.historyStack.pop();
        renderSystem();
    }
}

// Init Close All Button
if (closeAllBtn) {
    closeAllBtn.onclick = closeAll;
}

// Simple Draggable Logic
function makeDraggable(el) {
    const header = el.querySelector('.header-drag-area');
    let isDragging = false;
    let startX, startY, initialLeft, initialTop;

    header.onmousedown = (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = el.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
        el.style.transform = 'none'; // Disable transform centering to use manual top/left
        el.style.left = initialLeft + 'px';
        el.style.top = initialTop + 'px';
        el.style.margin = '0'; // Reset margin offset
        el.style.zIndex = 1001; // Bring to front
    };

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        el.style.left = (initialLeft + dx) + 'px';
        el.style.top = (initialTop + dy) + 'px';
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });
}
