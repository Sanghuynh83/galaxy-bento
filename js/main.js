import { appState } from './core/state.js';
import { loadData } from './core/data-loader.js';
import { clearCanvas } from './ui/renderer.js';
import { initSettings, setMode, switchDevice } from './ui/settings.js';
import { openModal, closeModal, goBack, initModal } from './ui/modal.js';
import { renderBreadcrumbs } from './ui/navigation.js';

import { layoutGalaxy } from './layouts/galaxy.js';
import { layoutBento } from './layouts/bento.js';
import { layoutPyramid } from './layouts/pyramid.js';
import { layoutFeed } from './layouts/feed.js';
import { layoutCarousel } from './layouts/carousel.js';

let db = [];

export function renderSystem() {
    clearCanvas();

    // Filter Data
    const visibleData = db.filter(n => appState.visibleTypes[n.type]);

    // Dispatch based on Layout
    switch (appState.layoutMode) {
        case 'galaxy': layoutGalaxy(visibleData); break;
        case 'bento': layoutBento(visibleData); break;
        case 'pyramid': layoutPyramid(visibleData); break;
        case 'feed': layoutFeed(visibleData); break;
        case 'carousel': layoutCarousel(visibleData); break;
    }

    updateViewportEffect();

    // Update Breadcrumbs
    renderBreadcrumbs(appState.historyStack, appState.nodeMap, (id, index) => {
        // Handle Breadcrumb Click
        // 1. Reset history stack to that point
        // If index is 0 (Home), stack should be empty.
        // If index is 1, stack should have 1 item.
        // But wait, our stack logic in modal.js is just push.

        // Let's simplify:
        if (id === 'quan-tri') {
            appState.historyStack = [];
            appState.currentRoot = 'quan-tri';
        } else {
            // Find index in stack
            // uniqueItems = ['quan-tri', ...stack]
            // index 0 is quan-tri. index 1 is stack[0].

            const stackIndex = index - 1;
            if (stackIndex >= 0) {
                appState.historyStack = appState.historyStack.slice(0, stackIndex + 1);
                appState.currentRoot = id;
            }
        }
        renderSystem();
    });
}

import { initTheme } from './ui/theme.js';

async function main() {
    console.log("Initializing App...");
    db = await loadData();
    console.log("Data Loaded:", db.length, "items");

    // Populate Node Map for O(1) Lookup
    db.forEach(node => appState.nodeMap.set(node.id, node));

    initSettings(db, renderSystem);
    initModal(renderSystem); // Init Modal with callback
    console.log("Settings & Modal Initialized");

    initTheme();
    console.log("Theme Initialized");

    initInteractions();
    console.log("Interactions Initialized");

    // --- URL ROUTING ---
    window.addEventListener('hashchange', handleHashChange);

    // Check initial hash
    if (window.location.hash) {
        handleHashChange();
    } else {
        renderSystem();
    }

    console.log("System Rendered");
}

function handleHashChange() {
    const hash = window.location.hash.substring(1); // Remove #
    if (!hash) return;

    // Validate ID
    const node = appState.nodeMap.get(hash);
    if (node) {
        // Update State
        appState.currentRoot = hash;

        // Update History Stack if not already at the end
        // (Simple logic: just push if different from current)
        // But hashchange happens on Back button too.
        // If we just push, Back button will create a loop?
        // Actually, browser history handles the stack.
        // We just need to sync appState.historyStack for breadcrumbs.

        // If hash is in historyStack, truncate stack to that point?
        const stackIndex = appState.historyStack.indexOf(hash);
        if (stackIndex !== -1) {
            appState.historyStack = appState.historyStack.slice(0, stackIndex + 1);
        } else {
            appState.historyStack.push(hash);
        }

        renderSystem();
    } else {
        console.warn("Node not found for hash:", hash);
        // Optional: Redirect to home or show error
    }
}

// --- PAN & ZOOM ---
const content = document.getElementById('galaxy');
function updateViewportEffect() {
    if (appState.layoutMode === 'feed' || appState.layoutMode === 'carousel') {
        content.style.transform = 'none';
    } else {
        content.style.transform = `translate(${appState.viewport.x}px, ${appState.viewport.y}px) scale(${appState.viewport.scale})`;
    }
}

function initInteractions() {
    const viewport = document.getElementById('viewport');

    viewport.addEventListener('mousedown', e => {
        if (appState.layoutMode === 'feed' || appState.layoutMode === 'carousel' || e.target.closest('.planet-card')) return;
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
        if (appState.layoutMode === 'feed' || appState.layoutMode === 'carousel') return;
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

    // Back Button
    document.getElementById('back-btn').addEventListener('click', goBack);

    // Modal Close
    const closeBtn = document.getElementById('close-modal-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Device Switching
    document.querySelectorAll('.device-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const dev = e.currentTarget.getAttribute('data-device');
            switchDevice(dev);
            // Update active tab UI manually here or in switchDevice
            document.querySelectorAll('.device-tab').forEach(t => t.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });

    // Mode Switching
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.currentTarget.getAttribute('data-mode');
            setMode(mode);
        });
    });
}

document.addEventListener('DOMContentLoaded', main);
