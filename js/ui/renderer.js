import { getLevel } from '../core/utils.js';

export function createNodeUI(node, x, y, isCenter = false, isStatic = false) {
    const el = document.createElement('div');
    el.className = 'node-container';
    el.setAttribute('data-id', node.id);
    el.setAttribute('data-level', getLevel(node)); // V7 Dynamic Hierarchy Scaling

    if (!isStatic) {
        el.style.left = isCenter ? '0px' : (x * 0.5) + 'px';
        el.style.top = isCenter ? '0px' : (y * 0.5) + 'px';
        setTimeout(() => {
            el.style.left = x + 'px';
            el.style.top = y + 'px';
        }, 50);
    }

    // Use hexColor if available, fallback to color
    const color = node.hexColor || node.color || '#ffffff';

    el.style.setProperty('--glow-color', color);
    el.style.setProperty('--glow-color-alpha', color + '40');

    const scaleClass = isCenter ? 'scale-125 z-50' : '';

    // Bias Badge (Optional Debug)
    const biasBadge = node.bias ? `<div class="bias-badge">${typeof node.bias === 'number' ? node.bias : ''}</div>` : '';

    el.innerHTML = `
        <div class="planet-card size-${node.bentoSize || 'Small'} ${scaleClass}">
            <div class="planet-content">
                <div class="planet-type" style="color:${color}; border-color:${color}40">${node.type}</div>
                <i class="fas fa-${node.icon} planet-icon"></i>
                <div class="planet-title">${node.title}</div>
                ${node.summary ? `<div class="planet-summary">${node.summary}</div>` : ''}
                ${biasBadge}
            </div>
        </div>`;

    document.getElementById('nodes-layer').appendChild(el);
}

export function drawLine(x1, y1, x2, y2, color, opacity = 1) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);
    line.setAttribute("class", "connection-line");
    line.setAttribute("stroke", color);
    line.setAttribute("stroke-opacity", opacity);
    document.getElementById('lines-layer').appendChild(line);
}

export function clearCanvas() {
    document.getElementById('nodes-layer').innerHTML = '';
    document.getElementById('lines-layer').innerHTML = '';
    // Clear V7 labels/boxes
    document.querySelectorAll('.pillar-label, .zone-bg, .tier-box, .tier-label').forEach(el => el.remove());
}

// --- V7 Drawing Helpers ---

export function drawOrthogonalLine(x1, y1, x2, y2, color) {
    const midY = (y1 + y2) / 2;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${x1} ${y1} V ${midY} H ${x2} V ${y2}`);
    path.setAttribute("class", "connection-path");
    path.setAttribute("stroke", color);
    path.setAttribute("stroke-opacity", "0.3");
    document.getElementById('lines-layer').appendChild(path);
}

export function drawSpine(x, yStart, yEnd, color) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${x} ${yStart} V ${yEnd}`);
    path.setAttribute("class", "connection-path");
    path.setAttribute("stroke", color);
    path.setAttribute("stroke-opacity", "0.4");
    document.getElementById('lines-layer').appendChild(path);
}

export function drawBranch(xStart, y, xEnd, yEnd, color) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${xStart} ${y} H ${xEnd}`);
    path.setAttribute("class", "connection-path");
    path.setAttribute("stroke", color);
    path.setAttribute("stroke-opacity", "0.4");
    document.getElementById('lines-layer').appendChild(path);
}

export function drawTierBox(y, height, label) {
    const box = document.createElement('div');
    box.className = 'tier-box';
    box.style.left = '-2000px';
    box.style.width = '4000px';
    box.style.top = y + 'px';
    box.style.height = height + 'px';
    document.getElementById('lines-layer').appendChild(box);

    const txt = document.createElement('div');
    txt.className = 'tier-label';
    txt.innerText = label;
    txt.style.top = (y + 20) + 'px';
    document.getElementById('lines-layer').appendChild(txt);
}
