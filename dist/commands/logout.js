#!/usr/bin/env node
import"../chunk-kf53p01a.js";import"../chunk-e791b1s8.js";import{e,r}from"../chunk-ezp0etmq.js";import{fe}from"../chunk-d67nbj0c.js";import{nt}from"../chunk-mvz6yghb.js";async function i(){try{let o=await r.auth.identity();if(!o){console.log("ℹ️  Not authenticated");return}await fe();let t=await r.auth.logout();if(e.info("auth_logout"),console.log(`✅ Signed out (${o.email})`),!t)console.log(nt)}catch(o){if(e.error("Logout failed",o),console.error("❌ Logout failed"),o instanceof Error)console.error(`   ${o.message}`);process.exit(1)}}i();

//# debugId=58F2DCAE62D3F6FE64756E2164756E21
