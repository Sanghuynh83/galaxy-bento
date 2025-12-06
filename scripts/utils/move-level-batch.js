const fs = require('fs');
const path = require('path');

// Configuration
const TARGET_KEYWORDS = [
    "form", "template", "checklist", "guideline", "kpi", "report", "policy",
    "procedure", "manual", "standard", "rule", "regulation"
];
const OLD_LEVEL = "business/l3";
const NEW_LEVEL = "business/l4";

const contentDir = path.join(__dirname, '../../content/marketing');

function updateFiles(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            updateFiles(fullPath);
        } else if (file.endsWith('.md')) {
            let content = fs.readFileSync(fullPath, 'utf8');

            // Check if file contains any of the keywords (case-insensitive)
            const lowerFile = file.toLowerCase();
            const titleMatch = content.match(/^title:\s*["']?([^"'\n]+)["']?/m);
            const lowerTitle = titleMatch ? titleMatch[1].toLowerCase() : "";

            const isTarget = TARGET_KEYWORDS.some(kw =>
                lowerFile.includes(kw) || lowerTitle.includes(kw)
            );

            if (!isTarget) return;

            // Check if it has the OLD_LEVEL
            const oldPathRegex = new RegExp(`- "\\s*${OLD_LEVEL}\\s*"`, 'm');
            if (!oldPathRegex.test(content)) return;

            // Replace OLD_LEVEL with NEW_LEVEL
            const newContent = content.replace(oldPathRegex, `- "${NEW_LEVEL}"`);

            if (newContent !== content) {
                fs.writeFileSync(fullPath, newContent, 'utf8');
                console.log(`Moved ${file}: ${OLD_LEVEL} -> ${NEW_LEVEL}`);
            }
        }
    });
}

console.log(`Moving files containing: ${TARGET_KEYWORDS.join(", ")}`);
console.log(`From: ${OLD_LEVEL} -> ${NEW_LEVEL}`);
updateFiles(contentDir);
