import { appState } from '../core/state.js';

export function renderBreadcrumbs(historyStack, nodeMap, onNavigate) {
    const container = document.getElementById('breadcrumb-container');
    if (!container) return;

    container.innerHTML = '';

    // Always start with Home (quan-tri)
    // Note: The historyStack usually contains the *path* taken.
    // If empty, we are at root.

    // Construct the full path: [DefaultRoot, ...historyStack]
    // But appState.historyStack only stores where we drilled down.
    // appState.currentRoot is the current view.

    // Let's assume historyStack tracks the "parents" we visited.
    // Actually, in modal.js diveIn, we push the *new* root.
    // So historyStack contains the chain.

    const path = ['quan-tri', ...historyStack];

    // If currentRoot is different from last in stack (it should be), handle it.
    // Actually, diveIn pushes to stack. So stack has the full history.
    // Let's just use the stack, but prepend 'quan-tri' if not present?
    // Wait, initial state is empty stack, currentRoot = 'quan-tri'.

    // Let's build a list of IDs to show.
    // We want: Home > Level 1 > Level 2 ...

    // If stack is empty, just show Home.
    // If stack has items, show Home > Item 1 > Item 2 ...

    const items = ['quan-tri', ...historyStack];

    // Remove duplicates if any (e.g. if quan-tri was pushed)
    const uniqueItems = [...new Set(items)];

    uniqueItems.forEach((id, index) => {
        const node = nodeMap.get(id);
        const label = node ? node.title : (id === 'quan-tri' ? 'Home' : id);

        const span = document.createElement('span');
        span.className = 'breadcrumb-item';
        if (index === uniqueItems.length - 1) {
            span.classList.add('active');
            span.innerText = label;
        } else {
            span.innerHTML = `<a href="#">${label}</a> <span class="separator">/</span>`;
            span.querySelector('a').onclick = (e) => {
                e.preventDefault();
                // Navigate back to this state
                // We need to pop the stack until we reach this index
                // Actually, onNavigate should handle "go to this specific root"
                // But our history logic is simple stack pop.
                // For now, let's just reset to that root and clear subsequent stack.

                onNavigate(id, index);
            };
        }

        container.appendChild(span);
    });
}
