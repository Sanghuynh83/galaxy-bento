import { appState } from '../core/state.js';

/**
 * Renders the internal content of a card/modal.
 * @param {Object} node - The node data.
 * @param {Function} onLinkClick - Callback when a link is clicked (receives targetNode).
 * @param {Function} onExploreClick - Callback when 'Explore' is clicked.
 * @returns {HTMLElement} The content container.
 */
export function renderCardContent(node, onLinkClick, onExploreClick) {
    const content = document.createElement('div');
    content.className = 'flex flex-col h-full'; // Removed text-white

    // -- Header --
    const header = document.createElement('div');
    header.className = 'modal-header header-drag-area p-6 border-b flex justify-between items-start'; // Removed border-white/10
    header.style.borderColor = 'var(--card-border)';

    // Icon Box
    const iconBox = document.createElement('div');
    iconBox.className = 'w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg mr-5 flex-shrink-0';
    iconBox.style.backgroundColor = `${node.hexColor}20`; // 10% opacity
    iconBox.style.color = node.hexColor;
    iconBox.style.border = `1px solid ${node.hexColor}40`;
    iconBox.innerHTML = `<i class="fas fa-${node.icon}"></i>`;

    // Title & Meta
    const titleCol = document.createElement('div');
    titleCol.className = 'flex-1';

    const typeLabel = document.createElement('div');
    typeLabel.className = 'text-xs font-bold uppercase tracking-wider mb-1';
    typeLabel.style.color = node.hexColor;
    typeLabel.innerText = node.type || 'Concept';

    const titleRow = document.createElement('div');
    titleRow.className = 'flex items-center gap-3 mb-1';

    const title = document.createElement('h2');
    title.className = 'text-3xl font-bold leading-tight';
    title.innerText = node.title;

    // Explore Button
    const exploreBtn = document.createElement('button');
    exploreBtn.className = 'explore-btn px-3 py-1 rounded-full text-xs font-bold border transition-all flex items-center gap-1';
    exploreBtn.style.borderColor = node.hexColor;
    exploreBtn.style.color = node.hexColor;
    exploreBtn.innerHTML = `<span>Explore</span> <i class="fas fa-arrow-right"></i>`;
    exploreBtn.onmouseenter = () => {
        exploreBtn.style.backgroundColor = node.hexColor;
        exploreBtn.style.color = '#000';
    };
    exploreBtn.onmouseleave = () => {
        exploreBtn.style.backgroundColor = 'transparent';
        exploreBtn.style.color = node.hexColor;
    };
    exploreBtn.onclick = (e) => {
        e.stopPropagation();
        if (onExploreClick) onExploreClick();
    };

    titleRow.appendChild(title);
    titleRow.appendChild(exploreBtn);

    const subtitle = document.createElement('div');
    subtitle.className = 'text-lg opacity-60 font-light';
    subtitle.innerText = node.subtitle || '';

    // Tags (Header)
    const tagsContainer = document.createElement('div');
    tagsContainer.className = 'flex flex-wrap gap-2 mt-3';
    if (node.tags && node.tags.length > 0) {
        node.tags.forEach(tag => {
            const tagEl = document.createElement('span');
            tagEl.className = 'px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wide border';
            tagEl.style.borderColor = `${node.hexColor}40`;
            tagEl.style.color = `${node.hexColor}cc`;
            tagEl.innerText = tag;
            tagsContainer.appendChild(tagEl);
        });
    }

    titleCol.appendChild(typeLabel);
    titleCol.appendChild(titleRow);
    titleCol.appendChild(subtitle);
    titleCol.appendChild(tagsContainer);

    header.appendChild(iconBox);
    header.appendChild(titleCol);

    // -- Body --
    const body = document.createElement('div');
    body.className = 'p-6 overflow-y-auto flex-1 custom-scrollbar';

    // Summary
    if (node.summary) {
        const summary = document.createElement('p');
        summary.className = 'text-lg leading-relaxed opacity-80 mb-8 font-light';
        summary.innerText = node.summary;
        body.appendChild(summary);
    }

    // Grid Layout for Connections
    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 md:grid-cols-2 gap-8';

    // Column 1: Landmarks (Key Concepts)
    const col1 = document.createElement('div');
    col1.innerHTML = `<h3 class="text-sm font-bold uppercase tracking-widest opacity-40 mb-4 flex items-center gap-2">
        <i class="fas fa-map-marker-alt"></i> Key Concepts
    </h3>`;
    const landmarksList = createList(node.landmarks, 'lightbulb', 'landmark-item', node.hexColor, onLinkClick);
    col1.appendChild(landmarksList);

    // Column 2: Satellites & Crosslinks
    const col2 = document.createElement('div');

    // Satellites
    const satSection = document.createElement('div');
    satSection.className = 'mb-8';
    satSection.innerHTML = `<h3 class="text-sm font-bold uppercase tracking-widest opacity-40 mb-4 flex items-center gap-2">
        <i class="fas fa-satellite"></i> Related
    </h3>`;
    const satList = createList(node.satellites, 'satellite', 'modal-list-item', null, onLinkClick);
    satSection.appendChild(satList);

    // Crosslinks
    const crossSection = document.createElement('div');
    crossSection.innerHTML = `<h3 class="text-sm font-bold uppercase tracking-widest opacity-40 mb-4 flex items-center gap-2">
        <i class="fas fa-external-link-alt"></i> Crosslinks
    </h3>`;
    const crossList = createList(node.crosslinks, 'link', 'modal-list-item', null, onLinkClick);
    crossSection.appendChild(crossList);

    col2.appendChild(satSection);
    col2.appendChild(crossSection);

    grid.appendChild(col1);
    grid.appendChild(col2);
    body.appendChild(grid);

    content.appendChild(header);
    content.appendChild(body);

    return content;
}

/**
 * Helper to create a list of clickable items.
 */
function createList(items, icon, itemClass, color, onClick) {
    const container = document.createElement('div');
    container.className = 'flex flex-col gap-2';

    if (!items || items.length === 0) {
        container.innerHTML = '<div class="text-sm opacity-30 italic pl-2">None</div>';
        return container;
    }

    items.forEach(itemId => {
        // O(1) Lookup
        const itemNode = appState.nodeMap.get(itemId);
        const label = itemNode ? itemNode.title : itemId;

        const div = document.createElement('div');
        div.className = itemClass; // 'landmark-item' or 'modal-list-item'

        // Custom styling for landmark items
        if (itemClass === 'landmark-item') {
            div.style.borderLeftColor = color || '#fff';
        }

        div.innerHTML = `<i class="fas fa-${icon} opacity-50 w-5 text-center"></i> <span>${label}</span>`;

        // Click Handler
        div.style.cursor = 'pointer';
        div.onclick = (e) => {
            e.stopPropagation(); // Prevent bubbling
            console.log(`Clicked item: ${itemId}`); // Debug
            if (itemNode) {
                if (onClick) onClick(itemNode);
            } else {
                console.warn(`Node not found: ${itemId}`);
                // Optional: Show a toast or visual feedback
            }
        };

        container.appendChild(div);
    });

    return container;
}
