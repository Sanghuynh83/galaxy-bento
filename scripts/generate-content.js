const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '../content/marketing');
const outputDir = contentDir;

// Helper: Slugify
const slugify = (text) => text.toString().toLowerCase()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text

// == EXPANSION DATA ==
// Parent ID -> List of Children Titles
const expansionPlan = {
    "abstract-mark": ["Geometric Logo", "Organic Shape", "Minimalist Icon"],
    "pictorial-mark": ["Apple Icon", "Twitter Bird", "Target Bullseye"],
    "color-palette": ["Primary Colors", "Secondary Colors", "Color Psychology"],
    "typography": ["Serif Fonts", "Sans-Serif Fonts", "Display Fonts"],
    "brand-voice": ["Tone of Voice", "Brand Personality", "Copywriting Style"],
    "brand-archetype": ["The Hero", "The Outlaw", "The Creator", "The Ruler", "The Magician", "The Lover", "The Caregiver", "The Jester", "The Sage", "The Explorer", "The Innocent", "The Everyman"],
    "ux-design": ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
    "visual-hierarchy": ["Scale", "Contrast", "White Space"],
    "packaging-design": ["Sustainable Packaging", "Unboxing Experience", "Label Design"],
    "media-relations": ["Journalist Pitching", "Press Kit", "Media Monitoring"],
    "internal-comms": ["Company Newsletter", "Intranet", "Town Hall Meetings"],
    "employee-engagement": ["Team Building", "Recognition Program", "Work-Life Balance"],
    "core-values": ["Integrity", "Innovation", "Customer Obsession"],
    "customer-satisfaction": ["CSAT Score", "Customer Feedback", "Surveys"],
    "churn-rate": ["Voluntary Churn", "Involuntary Churn", "Retention Strategies"],
    "seo": ["On-Page SEO", "Off-Page SEO", "Technical SEO", "Keyword Research", "Link Building"],
    "content-marketing": ["Blog Post", "Video Content", "Infographics", "E-books", "Case Studies"],
    "social-media": ["Facebook Marketing", "Instagram Strategy", "LinkedIn B2B", "TikTok Trends"],
    "email-marketing": ["Newsletter", "Drip Campaign", "Segmentation", "A/B Testing"],
    "sem-ppc": ["Google Ads", "Facebook Ads", "Retargeting", "Quality Score"],
    "crm": ["Lead Management", "Sales Pipeline", "Customer Data Platform"],
    "market-segmentation": ["Demographic", "Psychographic", "Geographic", "Behavioral"],
    "targeting": ["Mass Marketing", "Niche Marketing", "Micro-Marketing"],
    "positioning": ["Value Proposition", "Competitive Advantage", "Brand Promise"]
};

// Template
const createContent = (title, parentId, cluster) => {
    const id = slugify(title);
    return `---
id: "${id}"
parent: "${parentId}"
paths:
  - "marketing/l6" 
type: "Element"
cluster: "${cluster}"

# == Content Props ==
title: "${title}"
subtitle: "Concept"
icon: "circle"
hexColor: "#94A3B8"
bentoSize: "Small"
summary: "Chi tiết về ${title} trong hệ thống Marketing."

# == V7 Logic ==
pGroup: null
sortingContext: "EXPANSION"
bias:
  EXPANSION: 0.5

# == Connections ==
tags:
  - "Expansion"
  - "Detail"
landmarks: []
satellites: []
crosslinks: []
---`;
};

// Execute
console.log("Starting Content Expansion...");

Object.entries(expansionPlan).forEach(([parentId, children]) => {
    children.forEach(childTitle => {
        // Sanitize filename: remove special chars, replace spaces with -
        const safeTitle = childTitle.replace(/[\/\\:*?"<>|]/g, '-');
        const fileName = `MOC - ${safeTitle}.md`;
        const filePath = path.join(outputDir, fileName);

        if (!fs.existsSync(filePath)) {
            const content = createContent(childTitle, parentId, "Expansion");
            fs.writeFileSync(filePath, content);
            console.log(`Created: ${fileName}`);
        } else {
            console.log(`Skipped (Exists): ${fileName}`);
        }
    });
});

console.log("Expansion Complete.");
