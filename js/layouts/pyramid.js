import { createNodeUI, drawLine, drawOrthogonalLine, drawSpine, drawBranch, drawTierBox } from '../ui/renderer.js';
import { sortNodes, getLevel } from '../core/utils.js';
import { appState } from '../core/state.js';

export function layoutPyramid(nodes) {
    // 1. Determine Root based on App State
    const rootId = appState.currentRoot || 'root';
    // Find root by ID, or fallback to 'quan-tri' (often the main root), or first L1
    let root = nodes.find(n => n.id === rootId);
    if (!root && rootId === 'root') {
        root = nodes.find(n => n.id === 'quan-tri') || nodes.find(n => getLevel(n) === 1);
    }

    console.log(`[Pyramid] Layout for Root: ${root ? root.id : 'Not Found'}`);
    if (!root) return;

    // Constants
    const CARD_W = 220;
    const L3_GAP_Y = 130;
    const TREE_INDENT = 60;
    const TREE_GAP_X = 150;
    const PILLAR_GAP = 300;
    const LEVEL_Y = { 1: -450, 2: -100 };

    // 2. Identify "Pillar" Nodes (Children of Root)
    const pillars = { 1: [], 2: [], 3: [] };
    // Filter direct children of the current root
    const directChildren = nodes.filter(n => n.parent === root.id);
    console.log(`[Pyramid] Direct Children of ${root.id}:`, directChildren.length, directChildren.map(c => c.id));

    // Sort by bias or default
    sortNodes(directChildren, "MKT");

    // Distribute into Pillars
    directChildren.forEach((n, index) => {
        // Use existing pGroup if valid (1, 2, 3), otherwise auto-distribute
        let p = n.pGroup;
        if (!p || p < 1 || p > 3) {
            p = (index % 3) + 1;
        }
        if (pillars[p]) pillars[p].push(n);
    });

    // 2. Draw Tier Boxes (Background)
    drawTierBox(LEVEL_Y[1] - 100, 300, "Tầng 1: ĐỊNH HƯỚNG");
    drawTierBox(LEVEL_Y[2] - 100, 250, "Tầng 2: CHIẾN THUẬT");
    drawTierBox(250, 2000, "Tầng 3: THỰC THI");

    // 3. Calculate Tree Widths (The "V7" Logic)
    const treeWidths = {};
    const pillarWidths = { 1: 0, 2: 0, 3: 0 };

    [1, 2, 3].forEach(p => {
        let currentPillarW = 0;
        pillars[p].forEach(l2 => {
            const children = nodes.filter(n => n.parent === l2.id);
            // If has children, width is Card + Indent. Else just Card.
            const width = children.length > 0 ? (CARD_W + TREE_INDENT) : CARD_W;
            treeWidths[l2.id] = width;
            currentPillarW += width + TREE_GAP_X;
        });
        // Remove last gap
        if (pillars[p].length > 0) currentPillarW -= TREE_GAP_X;

        // Min width for pillar to ensure spacing
        pillarWidths[p] = Math.max(currentPillarW, 300);
    });

    // 4. Calculate Pillar Positions (Centering)
    const totalW = pillarWidths[1] + pillarWidths[2] + pillarWidths[3] + (2 * PILLAR_GAP);
    let currentX = -(totalW / 2);
    const pillarStartX = {};
    [1, 2, 3].forEach(p => {
        pillarStartX[p] = currentX;
        currentX += pillarWidths[p] + PILLAR_GAP;
    });

    // 5. Draw Root (Level 1)
    createNodeUI(root, 0, LEVEL_Y[1], true);

    // 6. Draw Pillars & Trees
    const pillarLabels = { 1: "Tư duy", 2: "Chiến thuật", 3: "Vận hành" };

    [1, 2, 3].forEach(p => {
        const px = pillarStartX[p];
        const centerPillarX = px + (pillarWidths[p] / 2);

        // Draw Pillar Label
        const label = document.createElement('div');
        label.className = 'absolute text-sm font-bold uppercase tracking-widest opacity-40 border-b border-current pb-2 text-center w-[300px] pillar-label';
        label.innerText = pillarLabels[p];
        label.style.left = centerPillarX + 'px';
        label.style.top = (LEVEL_Y[2] - 150) + 'px';
        label.style.transform = 'translateX(-50%)';
        document.getElementById('lines-layer').appendChild(label);

        let currentTreeX = px;

        pillars[p].forEach(l2 => {
            const treeW = treeWidths[l2.id];
            // Center L2 card within its tree area
            const l2X = currentTreeX + (CARD_W / 2);
            const l2Y = LEVEL_Y[2];

            // Draw L2 Node
            createNodeUI(l2, l2X, l2Y);

            // Draw Line from Root to L2
            drawOrthogonalLine(0, LEVEL_Y[1] + 50, l2X, l2Y - 50, root.hexColor || root.color);

            // 7. Draw L3 Children (Comb Layout)
            const context = l2.sortingContext || "MKT";
            let children = nodes.filter(n => n.parent === l2.id);
            children = sortNodes(children, context);

            if (children.length > 0) {
                const childX = l2X + 40; // Indent
                let childY = l2Y + 400; // Start Y for children

                const lastChildY = childY + ((children.length - 1) * L3_GAP_Y);

                // Draw Spine
                drawSpine(l2X, l2Y + 50, lastChildY, l2.hexColor || l2.color);

                children.forEach(l3 => {
                    const l3CenterX = childX + (CARD_W / 2);
                    createNodeUI(l3, l3CenterX, childY);

                    // Draw Branch
                    const l3LeftEdge = l3CenterX - (CARD_W / 2);
                    drawBranch(l2X, childY, l3LeftEdge, childY, l2.hexColor || l2.color);

                    childY += L3_GAP_Y;
                });
            }

            currentTreeX += treeW + TREE_GAP_X;
        });
    });

    // Hide Back Button in Pyramid Mode
    const btn = document.getElementById('back-btn');
    if (btn) {
        btn.classList.remove('visible');
        btn.style.pointerEvents = 'none';
    }
}
