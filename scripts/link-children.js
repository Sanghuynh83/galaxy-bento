const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '../content/marketing');

// Helper: Parse Frontmatter
const parseFrontmatter = (content) => {
    const match = content.match(/^---\n([\s\S]*?)\n---/);
    if (!match) return null;
    const metadata = {};
    match[1].split('\n').forEach(line => {
        const keyMatch = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
        if (keyMatch) {
            let value = keyMatch[2];
            if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
            metadata[keyMatch[1]] = value;
        }
    });
    return metadata;
};

// 1. Map Parent -> Children
const parentMap = {}; // parentId -> [childId]
const fileMap = {};   // id -> filePath

fs.readdirSync(contentDir).forEach(file => {
    if (!file.endsWith('.md')) return;
    const filePath = path.join(contentDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const metadata = parseFrontmatter(content);

    if (metadata && metadata.id) {
        fileMap[metadata.id] = filePath;
        if (metadata.parent) {
            if (!parentMap[metadata.parent]) parentMap[metadata.parent] = [];
            parentMap[metadata.parent].push(metadata.id);
        }
    }
});

// 2. Update Parents
Object.entries(parentMap).forEach(([parentId, children]) => {
    const parentPath = fileMap[parentId];
    if (!parentPath) return; // Parent might be in another folder or missing

    let content = fs.readFileSync(parentPath, 'utf-8');

    // Check if landmarks exist
    if (content.includes('landmarks:')) {
        // Check if children are already linked
        const missingChildren = children.filter(child => !content.includes(`"${child}"`) && !content.includes(`'${child}'`));

        if (missingChildren.length > 0) {
            // Add to landmarks
            const landmarksRegex = /(landmarks:\s*\n)/;
            if (landmarksRegex.test(content)) {
                const newLinks = missingChildren.map(c => `  - "${c}"`).join('\n');
                content = content.replace(landmarksRegex, `$1${newLinks}\n`);
                fs.writeFileSync(parentPath, content);
                console.log(`Updated ${parentId}: Added ${missingChildren.length} children.`);
            } else {
                // landmarks: [] case
                content = content.replace('landmarks: []', 'landmarks:\n' + missingChildren.map(c => `  - "${c}"`).join('\n'));
                fs.writeFileSync(parentPath, content);
                console.log(`Updated ${parentId}: Populated landmarks.`);
            }
        }
    }
});
