#!/usr/bin/env node
import"../chunk-xm17pac5.js";import"../chunk-ttennag3.js";import{e}from"../chunk-a6m3mry7.js";import{he}from"../chunk-ngqx5x3e.js";async function s(){try{let o=process.argv[2];if(!o)console.log("❌ No session ID provided"),process.exit(1);if(!await he(o)){console.log("✓ This session is not in the ignore list"),console.log(`   id: ${o}`);return}console.log("✅ Session unignored"),console.log(`   id: ${o}`),console.log(""),console.log("\uD83D\uDCCA This session will be synced and included in standups again")}catch(o){e.error("Failed to unignore session",o),console.error("❌ Failed to unignore session: "+(o instanceof Error?o.message:"Unknown error")),process.exit(1)}}s();

//# debugId=A48B5783431A25A764756E2164756E21
