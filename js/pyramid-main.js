import { appState } from './core/state.js';
import { loadData } from './core/data-loader.js';
import { clearCanvas } from './ui/renderer.js';
import { openModal, closeModal } from './ui/modal.js';
import { layoutPyramid } from './layouts/pyramid.js';
import { initTheme } from './ui/theme.js';

let db = [];

// Force Pyramid Mode
appState.layoutMode = 'pyramid';
appState.device = 'pc';

// Init all types as visible by default
appState.visibleTypes = {};

export function renderSystem() {
    clearCanvas();

    // Filter Data (All visible for now as we don't have the toggle UI)
    const visibleData = db.filter(n => appState.visibleTypes[n.type]);

    layoutPyramid(visibleData);
    updateViewportEffect();
}

// --- PAN & ZOOM ---
const content = document.getElementById('galaxy');
function updateViewportEffect() {
    content.style.transform = `translate(${appState.viewport.x}px, ${appState.viewport.y}px) scale(${appState.viewport.scale})`;
}

function initInteractions() {
    const viewport = document.getElementById('viewport');

    viewport.addEventListener('mousedown', e => {
        if (e.target.closest('.planet-card')) return;
        appState.panning = true;
        appState.startX = e.clientX - appState.viewport.x;
        appState.startY = e.clientY - appState.viewport.y;
    });

    window.addEventListener('mouseup', () => appState.panning = false);

    window.addEventListener('mousemove', e => {
        if (!appState.panning) return;
        e.preventDefault();
        appState.viewport.x = e.clientX - appState.startX;
        appState.viewport.y = e.clientY - appState.startY;
        updateViewportEffect();
    });

    viewport.addEventListener('wheel', e => {
        e.preventDefault();
        const s = Math.exp(-e.deltaY * 0.001);
        appState.viewport.scale = Math.min(Math.max(0.1, appState.viewport.scale * s), 2.5);
        updateViewportEffect();
    }, { passive: false });

    // Node Click Delegation
    document.getElementById('nodes-layer').addEventListener('click', (e) => {
        const card = e.target.closest('.node-container');
        if (card) {
            const id = card.getAttribute('data-id');
            const node = db.find(n => n.id === id);
            openModal(node, db);
        }
    });

    // Modal Close
    const closeBtn = document.getElementById('close-modal-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
}

async function main() {
    db = await loadData();

    // Initialize visible types
    const types = [...new Set(db.map(n => n.type))];
    types.forEach(t => appState.visibleTypes[t] = true);

    initTheme();
    initInteractions();
    renderSystem();
}

document.addEventListener('DOMContentLoaded', main);
