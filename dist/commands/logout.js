#!/usr/bin/env node
import"../chunk-xm17pac5.js";import"../chunk-ttennag3.js";import{e,r}from"../chunk-a6m3mry7.js";import{de}from"../chunk-d0g9jasw.js";import{tt}from"../chunk-r3atyj7h.js";async function i(){try{let o=await r.auth.identity();if(!o){console.log("ℹ️  Not authenticated");return}await de();let t=await r.auth.logout();if(e.info("auth_logout"),console.log(`✅ Signed out (${o.email})`),!t)console.log(tt)}catch(o){if(e.error("Logout failed",o),console.error("❌ Logout failed"),o instanceof Error)console.error(`   ${o.message}`);process.exit(1)}}i();

//# debugId=E826D4AA8B5EC66964756E2164756E21
