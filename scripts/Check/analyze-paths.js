const fs = require('fs');
const path = require('path');

// Đường dẫn folder content
const contentDir = path.join(__dirname, '../../content/marketing');

const stats = {};
let totalFiles = 0;

function scanFiles(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            scanFiles(fullPath);
        } else if (file.endsWith('.md')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            const frontmatterMatch = content.match(/^paths:\s*\n((?:\s+-\s+".*?"\n?)+)/m);

            if (frontmatterMatch) {
                totalFiles++;
                // Lấy tất cả các path được khai báo
                const pathsRaw = frontmatterMatch[1].trim().split('\n');
                pathsRaw.forEach(line => {
                    const p = line.replace(/-|"/g, '').trim(); // Clean string: "marketing/l4" -> marketing/l4
                    if (!stats[p]) stats[p] = 0;
                    stats[p]++;
                });
            }
        }
    });
}

console.log("📊 Đang phân tích mật độ các tầng (Layers)...\n");
scanFiles(contentDir);

// Sắp xếp và hiển thị
const sortedPaths = Object.keys(stats).sort();
console.log("--- KẾT QUẢ PHÂN BỐ ---");
sortedPaths.forEach(p => {
    // Tạo thanh hiển thị độ dài cho trực quan
    const bar = '█'.repeat(Math.ceil(stats[p] / 2));
    console.log(`${p.padEnd(20)}: ${stats[p].toString().padStart(3)} files \t| ${bar}`);
});

console.log(`\nTổng số file quét được: ${totalFiles}`);