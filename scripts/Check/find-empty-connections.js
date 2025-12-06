const fs = require('fs');
const path = require('path');

// Đường dẫn (bạn có thể sửa lại cho đúng máy bạn)
const contentDir = path.join('/Users/thanhsang/Downloads/galaxy bento/content/marketing');

function scanFiles(dir) {
    if (!fs.existsSync(dir)) {
        console.log(`❌ Không tìm thấy đường dẫn: ${dir}`);
        return;
    }

    const files = fs.readdirSync(dir);
    let count = 0;

    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            scanFiles(fullPath);
        } else if (file.endsWith('.md')) {
            const content = fs.readFileSync(fullPath, 'utf8');

            // Lấy nội dung Frontmatter
            const frontmatterMatch = content.match(/^---([\s\S]*?)---/);

            if (frontmatterMatch) {
                const fm = frontmatterMatch[1];
                const emptyFields = [];

                // LOGIC FIX: Chỉ bắt lỗi nếu thấy chính xác chuỗi "key: []"
                // Không bắt lỗi nếu key nằm một mình (dạng list xuống dòng)

                if (/landmarks:\s*\[\s*\]/.test(fm)) emptyFields.push('landmarks');
                if (/satellites:\s*\[\s*\]/.test(fm)) emptyFields.push('satellites');
                if (/crosslinks:\s*\[\s*\]/.test(fm)) emptyFields.push('crosslinks');

                if (emptyFields.length > 0) {
                    count++;
                    console.log(`📄 File: ${file}`);
                    // In màu đỏ cho dễ nhìn các trường bị thiếu
                    console.log(`   ⚠️  Thiếu: \x1b[31m${emptyFields.join(', ')}\x1b[0m`);
                    console.log('---');
                }
            }
        }
    });

    // Tổng kết ở cuối thư mục gốc
    if (dir === contentDir) {
        console.log(`\n✅ Đã quét xong. Tìm thấy ${count} file có trường rỗng.`);
    }
}

console.log("🔍 Đang kiểm tra chính xác các trường '[]'...\n");
scanFiles(contentDir);