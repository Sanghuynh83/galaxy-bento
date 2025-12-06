import { createNodeUI } from '../ui/renderer.js';
import { sortNodes } from '../core/utils.js';

export function layoutBento(nodes) {
    // Define Cluster Positions (Manual Map for stability)
    const clusterMap = {
        "Strategy Core": { x: 0, y: 0 },
        "Tactical Zone": { x: 600, y: 0 },
        "Digital Tactics": { x: 1000, y: 0 },
        "Customer & Brand": { x: 0, y: 600 }
    };

    const groups = {};
    nodes.forEach(n => {
        if (!groups[n.cluster]) groups[n.cluster] = [];
        groups[n.cluster].push(n);
    });

    for (const [cName, list] of Object.entries(groups)) {
        // Sort by MKT bias for general view
        sortNodes(list, "MKT");

        const pos = clusterMap[cName] || { x: 1400, y: 0 };

        // Draw Cluster Label
        const label = document.createElement('div');
        label.className = 'absolute text-xs font-bold uppercase tracking-widest opacity-30 border border-current px-4 py-2 rounded-full pillar-label';
        label.innerText = cName;
        label.style.left = pos.x + 'px';
        label.style.top = (pos.y - 60) + 'px';
        document.getElementById('lines-layer').appendChild(label);

        // Arrange Items in Grid
        list.forEach((node, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const nx = pos.x + (col * 240); // 240px spacing
            const ny = pos.y + (row * 180); // 180px vertical spacing
            createNodeUI(node, nx, ny);
        });
    }

    // Hide back button in full map modes
    const btn = document.getElementById('back-btn');
    if (btn) {
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
    }
}
