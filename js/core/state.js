export const appState = {
    currentRoot: 'quan-tri', // Default root ID
    currentDomain: 'marketing', // Default domain
    layoutMode: 'galaxy',    // galaxy, bento, pyramid, feed
    device: 'pc',            // pc, mobile
    visibleTypes: {
        'Category': true,
        'MOC': true,
        'Outpost': true,
        'Method': true,
        'Metric': true,
        'Tool': true,
        'Element': true,
        'Step': true,
        'Segment': true,
        'concept': true,
        'book': true,
        'website': true
    }, // Filter
    historyStack: [],
    allData: [], // Global data store for lookups
    nodeMap: new Map(), // Map for O(1) Lookup
    viewport: { x: window.innerWidth / 2, y: window.innerHeight / 2, scale: 0.8 },
    panning: false,
    startX: 0,
    startY: 0
};

export const typeGroups = {
    "Chiến lược (Level 1-2)": ["Central Hub", "Sector Hub", "Concept Hub"],
    "Thực thi (Level 3)": ["Outpost", "Group Node", "Step", "Method", "Tool", "Metric"]
};
