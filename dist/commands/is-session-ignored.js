#!/usr/bin/env node
import"../chunk-xm17pac5.js";import"../chunk-ttennag3.js";import{e}from"../chunk-a6m3mry7.js";import{fe}from"../chunk-ngqx5x3e.js";async function s(){try{let o=process.argv[2];if(!o)console.log("❌ No session ID provided"),process.exit(1);if(await fe(o))console.log("\uD83D\uDEAB This session is ignored (not being tracked)"),console.log(`   id: ${o}`),console.log("\uD83D\uDCA1 Use /zest_unignore to re-enable tracking");else console.log("✓ This session is being tracked"),console.log(`   id: ${o}`)}catch(o){e.error("Failed to check session ignore status",o),console.error("❌ Failed to check: "+(o instanceof Error?o.message:"Unknown error")),process.exit(1)}}s();

//# debugId=D7BAA71376732F1D64756E2164756E21
