const fs = require('fs');
const path = require('path');

// Configuration
const TARGET_CLUSTER = "Expansion";      // Filter by Cluster
const CURRENT_LEVEL = "marketing/l4"; // Current path to look for
const NEW_PATH = "business/l3";       // New path to add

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

            // Check Cluster
            // Matches cluster: "Brand" or cluster: Brand
            const clusterMatch = content.match(/^cluster:\s*["']?([^"'\n]+)["']?/m);
            if (!clusterMatch) return;

            const cluster = clusterMatch[1].trim();
            // Filter by keywords for Business
            const keywords = ["business", "management", "culture", "crm", "strategy", "analysis", "swot", "pestle", "budget", "finance", "logistics", "stakeholder"];
            const lowerFile = file.toLowerCase();
            if (!keywords.some(kw => lowerFile.includes(kw))) return;

            // Check if it has the current level path
            const pathsRegex = new RegExp(`- "\\s*${CURRENT_LEVEL}\\s*"`, 'm');
            if (!pathsRegex.test(content)) return;

            // Check if it already has the new path
            const newPathRegex = new RegExp(`- "\\s*${NEW_PATH}\\s*"`, 'm');
            if (newPathRegex.test(content)) {
                console.log(`Skipping ${file}: Already has ${NEW_PATH}`);
                return;
            }

            // Add the new path
            const pathsSectionRegex = /(^paths:\s*\n(?:(\s+)-\s+".*?"\n?)+)/m;
            const match = content.match(pathsSectionRegex);

            if (match) {
                const existingPaths = match[0];
                // Remove trailing newline from existingPaths to append cleanly
                const cleanExistingPaths = existingPaths.replace(/\n$/, '');

                const indentation = match[2] || '  ';
                const newPathLine = `\n${indentation}- "${NEW_PATH}"\n`;

                // We append the new path line. 
                // Note: The regex match includes the last newline of the block if present.
                // Let's reconstruction:
                const updatedPaths = cleanExistingPaths + newPathLine;

                // Replace only the first occurrence (the paths block)
                const newContent = content.replace(existingPaths, updatedPaths);
                fs.writeFileSync(fullPath, newContent, 'utf8');
                console.log(`Updated ${file}: Added ${NEW_PATH}`);
            }
        }
    });
}

console.log(`Target Cluster: ${TARGET_CLUSTER}`);
console.log(`Promoting from: ${CURRENT_LEVEL} -> ${NEW_PATH}`);
updateFiles(contentDir);
