import { appState, typeGroups } from '../core/state.js';

let renderCallback = null;

export function initSettings(data, renderSystem) {
    renderCallback = renderSystem;

    // Init Toggles
    const types = [...new Set(data.map(n => n.type))];
    types.forEach(t => appState.visibleTypes[t] = true);

    const container = document.getElementById('pc-type-toggles');
    if (container) {
        container.innerHTML = '';
        for (const [group, tList] of Object.entries(typeGroups)) {
            container.innerHTML += `<div class="mt-4 text-[10px] font-bold text-white/40 uppercase mb-2">${group}</div>`;
            tList.filter(t => types.includes(t)).forEach(t => {
                container.innerHTML += `
                    <div class="toggle-row">
                        <span class="text-sm text-gray-400">${t}</span>
                        <div class="toggle-switch on" data-type="${t}"><div class="toggle-knob"></div></div>
                    </div>`;
            });
        }
    }

    // Event Listeners for Settings
    document.querySelector('.settings-btn').addEventListener('click', () => {
        document.getElementById('settings-panel').classList.toggle('active');
    });

    // Toggle Type Listeners
    document.querySelectorAll('.toggle-switch[data-type]').forEach(el => {
        el.addEventListener('click', (e) => {
            const type = e.currentTarget.getAttribute('data-type');
            toggleType(type, e.currentTarget);
        });
    });

    // Visual Toggles
    document.querySelectorAll('.toggle-switch[data-visual]').forEach(el => {
        el.addEventListener('click', (e) => {
            const visual = e.currentTarget.getAttribute('data-visual');
            toggleVisual(visual, e.currentTarget);
        });
    });
}

export function toggleType(type, el) {
    appState.visibleTypes[type] = !appState.visibleTypes[type];
    el.classList.toggle('on');
    if (renderCallback) renderCallback();
}

export function toggleVisual(cls, el) {
    el.classList.toggle('on');
    const nodes = document.getElementById('nodes-layer');
    const galaxy = document.getElementById('galaxy');

    if (cls === 'icons') nodes.classList.toggle('hide-icons');
    if (cls === 'type') nodes.classList.toggle('hide-type');
    if (cls === 'summary') nodes.classList.toggle('hide-summary');

    if (cls === 'canvas') {
        galaxy.classList.toggle('hide-canvas');
    }
}

export function switchDevice(dev) {
    appState.device = dev;
    // Update tabs
    document.querySelectorAll('.device-tab').forEach(el => el.classList.remove('active'));
    // Find the tab that was clicked (we need to pass this or find it)
    // For simplicity, we'll just toggle visibility of panels

    // Show relevant settings
    document.getElementById('pc-settings').classList.toggle('hidden-tab', dev !== 'pc');
    document.getElementById('mobile-settings').classList.toggle('hidden-tab', dev !== 'mobile');

    // Default modes
    if (dev === 'mobile') setMode('feed');
    else setMode('galaxy');
}

export function setMode(mode) {
    appState.layoutMode = mode;

    // Update active button state
    document.querySelectorAll('.mode-btn').forEach(el => {
        if (el.getAttribute('data-mode') === mode) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });

    // Body class for Feed scrolling
    if (mode === 'feed') document.body.classList.add('mode-feed');
    else document.body.classList.remove('mode-feed');

    // Body class for Carousel
    if (mode === 'carousel') document.body.classList.add('mode-carousel');
    else document.body.classList.remove('mode-carousel');

    if (renderCallback) renderCallback();
}
