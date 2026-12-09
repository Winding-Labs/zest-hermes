#!/usr/bin/env node
import"../chunk-kf53p01a.js";import"../chunk-e791b1s8.js";import{e}from"../chunk-ezp0etmq.js";import{_e}from"../chunk-qzfn7xkt.js";async function s(){try{let o=process.argv[2];if(!o)console.log("❌ No session ID provided"),process.exit(1);if(!await _e(o)){console.log("✓ This session is not in the ignore list"),console.log(`   id: ${o}`);return}console.log("✅ Session unignored"),console.log(`   id: ${o}`),console.log(""),console.log("\uD83D\uDCCA This session will be synced and included in standups again")}catch(o){e.error("Failed to unignore session",o),console.error("❌ Failed to unignore session: "+(o instanceof Error?o.message:"Unknown error")),process.exit(1)}}s();

//# debugId=6AB4276CC97EB66A64756E2164756E21
