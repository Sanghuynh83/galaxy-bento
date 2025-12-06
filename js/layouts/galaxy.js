import { createNodeUI, drawLine } from '../ui/renderer.js';
import { appState } from '../core/state.js';
import { sortNodes } from '../core/utils.js';

export function layoutGalaxy(nodes) {
    const center = nodes.find(n => n.id === appState.currentRoot);
    if (!center) return;

    // Create Center Node
    createNodeUI(center, 0, 0, true);

    // Get Children and Sort
    let children = nodes.filter(n => n.parent === center.id);
    const context = center.sortingContext || "MKT";
    children = sortNodes(children, context);

    const radius = 450;
    children.forEach((node, i) => {
        const angle = (i / children.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        createNodeUI(node, x, y);
        drawLine(0, 0, x, y, center.hexColor || center.color);

        // Grandchildren
        let grandChildren = nodes.filter(n => n.parent === node.id);
        const gcContext = node.sortingContext || context;
        grandChildren = sortNodes(grandChildren, gcContext);

        if (grandChildren.length > 0) {
            const subRad = 220;
            const spread = Math.PI / 1.5;
            const startA = Math.atan2(y, x);

            grandChildren.forEach((gc, j) => {
                const offset = (j / (grandChildren.length - 1 || 1)) * spread - (spread / 2);
                const gx = x + Math.cos(startA + offset) * subRad;
                const gy = y + Math.sin(startA + offset) * subRad;

                createNodeUI(gc, gx, gy);
                drawLine(x, y, gx, gy, node.hexColor || node.color, 0.3);
            });
        }
    });

    // Show Back Button logic...
    const btn = document.getElementById('back-btn');
    if (btn) {
        if (appState.currentRoot !== 'quan-tri' && appState.currentRoot !== 'root') {
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'all';
        } else {
            btn.style.opacity = '0';
            btn.style.pointerEvents = 'none';
        }
    }
}
