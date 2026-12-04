#!/usr/bin/env node
import"../chunk-xm17pac5.js";import"../chunk-ttennag3.js";import{e}from"../chunk-a6m3mry7.js";import{ge}from"../chunk-ngqx5x3e.js";async function s(){try{let o=process.argv[2];if(!o)console.log("❌ No session ID provided"),process.exit(1);if(!await ge(o)){console.log("✓ This session is already ignored"),console.log(`   id: ${o}`);return}console.log("✅ Session ignored"),console.log(`   id: ${o}`),console.log(""),console.log("\uD83D\uDEAB This session will no longer be synced or included in standups"),console.log("\uD83D\uDCA1 Use /zest_unignore to reverse")}catch(o){e.error("Failed to ignore session",o),console.error("❌ Failed to ignore session: "+(o instanceof Error?o.message:"Unknown error")),process.exit(1)}}s();

//# debugId=D34D9F6294FB75E264756E2164756E21
