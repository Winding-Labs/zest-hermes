#!/usr/bin/env node
import"../chunk-xm17pac5.js";import"../chunk-ttennag3.js";import{e}from"../chunk-a6m3mry7.js";import{f}from"../chunk-ngqx5x3e.js";async function r(){try{let o=await f();if(o.size===0){console.log("No ignored sessions");return}console.log(`Ignored sessions (${o.size}):`);for(let s of o)console.log(`  - ${s}`)}catch(o){e.error("Failed to list ignored sessions",o),console.error("❌ Failed to list ignored sessions: "+(o instanceof Error?o.message:"Unknown error")),process.exit(1)}}r();

//# debugId=4B142326EB6C494864756E2164756E21
