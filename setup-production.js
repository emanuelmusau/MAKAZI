#!/usr/bin/env node

/**
 * MAKAZI Production Configuration Generator
 * Generates all necessary production configuration files and updates API URLs
 * Usage: node setup-production.js <domain> <render-api-url>
 * Example: node setup-production.js makazi.app https://makazi-api.onrender.com
 */

const fs = require("fs");
const path = require("path");

const domain = process.argv[2];
const apiUrl = process.argv[3];

if (!domain || !apiUrl) {
  console.error("❌ Usage: node setup-production.js <domain> <render-api-url>");
  console.error("   Example: node setup-production.js makazi.app https://makazi-api.onrender.com");
  process.exit(1);
}

console.log(`🚀 Setting up production config for ${domain}`);
console.log(`📡 API URL: ${apiUrl}\n`);

const files = [
  {
    path: "auth.js",
    find: /: "https:\/\/[\w.-]+\.onrender\.com\/api"/,
    replace: `: "${apiUrl}/api"`,
  },
  {
    path: "dashboard.js",
    find: /: "https:\/\/[\w.-]+\.onrender\.com\/api"/,
    replace: `: "${apiUrl}/api"`,
  },
  {
    path: "client/src/services/authService.js",
    find: /\w+\.onrender\.com\/api|https:\/\/api\.yourdomain\.com\/api/,
    replace: `${apiUrl}/api`,
  },
  {
    path: "client/src/services/apiClient.js",
    find: /\w+\.onrender\.com\/api|https:\/\/api\.yourdomain\.com\/api/,
    replace: `${apiUrl}/api`,
  },
];

let updated = 0;
let failed = 0;

files.forEach((file) => {
  try {
    const filePath = path.join(__dirname, file.path);

    if (!fs.existsSync(filePath)) {
      console.log(`⚠️  Skipped ${file.path} (file not found)`);
      return;
    }

    let content = fs.readFileSync(filePath, "utf8");
    const original = content;

    content = content.replace(file.find, file.replace);

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log(`✅ Updated ${file.path}`);
      updated++;
    } else {
      console.log(`ℹ️  No changes needed for ${file.path}`);
    }
  } catch (error) {
    console.error(`❌ Failed to update ${file.path}: ${error.message}`);
    failed++;
  }
});

console.log(`\n📋 Summary:`);
console.log(`   ✅ Updated: ${updated} files`);
console.log(`   ⚠️  Failed: ${failed} files`);
console.log(`\n🎯 Next steps:`);
console.log(`   1. Commit these changes to GitHub`);
console.log(`   2. Vercel will automatically redeploy`);
console.log(`   3. Visit https://${domain} in your browser`);
console.log(`   4. Test signup/login flow\n`);
