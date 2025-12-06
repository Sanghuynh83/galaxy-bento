import { appState } from './state.js';

/**
 * Helper to get bias score for a node in a specific context.
 * @param {Object} node - The node object.
 * @param {string} context - The sorting context (e.g., 'MKT', '4PS').
 * @returns {number} - The bias score.
 */
export function getBias(node, context) {
    if (!node.bias) return 0;
    if (typeof node.bias === 'number') return node.bias;
    if (!node.bias) return 0.5;
    return node.bias[context] || node.bias['MKT'] || 0.5;
}

/**
 * Helper to get the level of a node based on the current domain.
 * @param {Object} node - The node object.
 * @returns {number} - The level of the node.
 */
export function getLevel(node) {
    if (node.paths && node.paths[appState.currentDomain]) {
        return node.paths[appState.currentDomain];
    }
    // Fallback to legacy level or default to 3 (Outpost)
    return node.level || 3;
}

/**
 * Helper to sort nodes with Tie-breaker (Title A-Z).
 * @param {Array} nodes - Array of nodes to sort.
 * @param {string} context - The sorting context.
 * @returns {Array} - Sorted array of nodes.
 */
export function sortNodes(nodes, context) {
    return nodes.sort((a, b) => {
        const biasA = getBias(a, context);
        const biasB = getBias(b, context);

        // 1. Priority: Bias (Descending)
        if (biasB !== biasA) return biasB - biasA;

        // 2. Tie-breaker: Title (Ascending)
        return a.title.localeCompare(b.title);
    });
}
