const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '../content');
const outputFile = path.join(__dirname, '../data.json');

// Helper to recursively get all files
function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

    files.forEach(function (file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            if (file.endsWith('.md')) {
                arrayOfFiles.push(path.join(dirPath, file));
            }
        }
    });

    return arrayOfFiles;
}

function parseMarkdown(fileContent, filePath) {
    // Normalize newlines
    fileContent = fileContent.replace(/\r\n/g, '\n');

    const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
    const match = fileContent.match(frontmatterRegex);

    if (!match) {
        console.warn(`No frontmatter found in ${filePath}`);
        return null;
    }

    const frontmatterRaw = match[1];
    // Get content after the second ---
    const contentStart = match[0].length;
    const description = fileContent.slice(contentStart).trim();

    const lines = frontmatterRaw.split('\n');
    const metadata = {};

    let currentKey = null;
    let currentList = null;
    let currentObj = null;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmedLine = line.trim();

        if (!trimmedLine || trimmedLine === '---') continue;

        // Key-value pair
        const keyMatch = trimmedLine.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);

        if (keyMatch) {
            const key = keyMatch[1].trim();
            let value = keyMatch[2].trim();

            if (value === '') {
                // Start of array or object
                currentKey = key;
                if (key === 'bias') {
                    currentObj = {};
                    currentList = null;
                    metadata[key] = currentObj;
                } else {
                    currentList = [];
                    metadata[key] = currentList;
                    currentObj = null;
                }
            } else if (value === '[]') {
                metadata[key] = [];
                currentKey = null;
                currentList = null;
                currentObj = null;
            } else {
                // Scalar value
                if (value.startsWith('"') && value.endsWith('"')) {
                    value = value.slice(1, -1);
                }

                // Type conversions
                if (key === 'level') value = parseInt(value, 10);
                if (key === 'parent' && value === 'null') value = null;
                if (key === 'pGroup') {
                    if (value === 'null') value = null;
                    else value = parseInt(value, 10);
                }
                if (key === 'bias') {
                    try {
                        if (typeof value === 'string' && value.trim().startsWith('{')) {
                            value = JSON.parse(value);
                        }
                    } catch (e) {
                        console.warn(`Failed to parse bias for ${filePath}:`, e);
                    }
                }
                if (key === 'sortingContext') {
                    value = value.replace(/['"]/g, '');
                }

                metadata[key] = value;
                currentKey = null;
                currentList = null;
                currentObj = null;
            }
        } else if (trimmedLine.startsWith('- ') && currentList) {
            // List item
            let value = trimmedLine.substring(2).trim();
            if (value.startsWith('"') && value.endsWith('"')) {
                value = value.slice(1, -1);
            }
            currentList.push(value);
        } else if (trimmedLine.startsWith('  ') && currentObj) {
            // Nested object property
            const subKeyMatch = trimmedLine.match(/^(\s*)([a-zA-Z0-9_]+):\s*(.*)$/);
            if (subKeyMatch) {
                const subKey = subKeyMatch[2].trim();
                let subValue = subKeyMatch[3].trim();
                if (subValue.startsWith('"') && subValue.endsWith('"')) {
                    subValue = subValue.slice(1, -1);
                }
                if (!isNaN(parseFloat(subValue)) && isFinite(subValue)) {
                    subValue = parseFloat(subValue);
                }
                currentObj[subKey] = subValue;
            }
        }
    }

    // Post-process paths
    if (metadata.paths && Array.isArray(metadata.paths)) {
        const pathObj = {};
        metadata.paths.forEach(p => {
            const parts = p.trim().split('/');
            if (parts.length >= 2) {
                const domain = parts[0];
                const levelStr = parts[1];
                const level = parseInt(levelStr.replace('l', ''));
                if (!isNaN(level)) {
                    pathObj[domain] = level;
                }
            }
        });
        metadata.paths = pathObj;
    }

    return { ...metadata, description };
}

console.log(`Scanning ${contentDir} for markdown files...`);
const files = getAllFiles(contentDir);
console.log(`Found ${files.length} files.`);

const data = files.map(filePath => {
    const content = fs.readFileSync(filePath, 'utf-8');
    return parseMarkdown(content, filePath);
}).filter(item => item !== null);

fs.writeFileSync(outputFile, JSON.stringify(data, null, 2));
console.log(`Generated data.json with ${data.length} items.`);
