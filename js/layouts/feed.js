import { openModal } from '../ui/modal.js';

export function layoutFeed(nodes) {
    const container = document.getElementById('nodes-layer');

    nodes.forEach(node => {
        const el = document.createElement('div');
        el.className = 'feed-card';
        el.setAttribute('data-id', node.id);

        // Use description if available, fallback to summary
        const bodyText = node.description || node.summary || "No content available.";

        el.innerHTML = `
            <div class="feed-header">
                <div class="feed-icon" style="color: ${node.hexColor}; background: ${node.hexColor}15">
                    <i class="fas fa-${node.icon}"></i>
                </div>
                <div class="feed-title-group">
                    <span class="feed-type" style="color: ${node.hexColor}">${node.type}</span>
                    <div class="feed-title">${node.title}</div>
                </div>
            </div>
            <div class="feed-body">
                ${bodyText}
            </div>
            <div class="feed-footer">
                ${(node.concepts || []).slice(0, 3).map(c => `<span class="feed-tag">${c}</span>`).join('')}
            </div>
        `;

        // Add click listener for modal
        el.addEventListener('click', () => openModal(node, nodes));

        container.appendChild(el);
    });

    const btn = document.getElementById('back-btn');
    if (btn) {
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
    }
}
