const fs = require("fs");
const path = require("path");

// Load shared root .env into Next.js (client NEXT_PUBLIC_* and server secrets)
const rootEnv = path.resolve(__dirname, "../../.env");
if (fs.existsSync(rootEnv)) {
    if (typeof process.loadEnvFile === "function") {
        process.loadEnvFile(rootEnv);
    } else {
        for (const line of fs.readFileSync(rootEnv, "utf8").split(/\r?\n/)) {
            const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
            if (match && !process.env[match[1]]) {
                process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
            }
        }
    }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["@repo/ui"],
};

module.exports = nextConfig;
