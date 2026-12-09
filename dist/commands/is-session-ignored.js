#!/usr/bin/env node
import"../chunk-kf53p01a.js";import"../chunk-e791b1s8.js";import{e}from"../chunk-ezp0etmq.js";import{he}from"../chunk-qzfn7xkt.js";async function s(){try{let o=process.argv[2];if(!o)console.log("❌ No session ID provided"),process.exit(1);if(await he(o))console.log("\uD83D\uDEAB This session is ignored (not being tracked)"),console.log(`   id: ${o}`),console.log("\uD83D\uDCA1 Use /zest_unignore to re-enable tracking");else console.log("✓ This session is being tracked"),console.log(`   id: ${o}`)}catch(o){e.error("Failed to check session ignore status",o),console.error("❌ Failed to check: "+(o instanceof Error?o.message:"Unknown error")),process.exit(1)}}s();

//# debugId=933AD96EC684F6E864756E2164756E21
