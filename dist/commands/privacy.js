#!/usr/bin/env node
import{ne,o,g,e,b}from"../chunk-ezp0etmq.js";import"../chunk-kf53p01a.js";import"../chunk-e791b1s8.js";function h(t){let s={};for(let i of t)if(i.startsWith("--approach=")){let c=i.slice(11);if(["detection","encryption","hybrid"].includes(c))s.approach=c}else if(i.startsWith("--aggressive="))s.aggressive=i.slice(13)==="true";else if(i.startsWith("--gitignore="))s.gitignore=i.slice(12)==="true";else if(i.startsWith("--zest-rules="))s.zestRules=i.slice(13)==="true";else if(i.startsWith("--exclude="))s.exclude=i.slice(10).replace(/^["']|["']$/g,"");else if(i.startsWith("--remove-exclude="))s.removeExclude=i.slice(17).replace(/^["']|["']$/g,"");return s}var f={detection:"\uD83D\uDD0D",encryption:"#️⃣",hybrid:"\uD83D\uDD04"};function m(t,s,i,c){if(console.log(`
\uD83D\uDD12 Privacy Settings
`),console.log(i),console.log(`${t.aggressiveMode?"⚡":"\uD83C\uDF3F"} Aggressive mode: ${t.aggressiveMode?"enabled":"disabled"}`),console.log(`${t.enableGitignore?"✅":"❌"} Respect .gitignore: ${t.enableGitignore?"yes":"no"}`),console.log(`${t.enableZestRules?"✅":"❌"} Respect .zest.rules: ${t.enableZestRules?"yes":"no"}`),t.customExclusionPatterns.length>0){console.log(`
\uD83D\uDCC1 Custom exclusion patterns (${t.customExclusionPatterns.length}):`);for(let l of t.customExclusionPatterns)console.log(`   ${c} ${l}`)}else console.log(`
\uD83D\uDCC1 Custom exclusion patterns: none`);let p=s();if(p)console.log(`
\uD83D\uDCCA Session stats:`),console.log(`   ${c} Detections: ${p.totalDetections}`),console.log(`   ${c} Files processed: ${p.filesProcessed}`),console.log(`   ${c} Files excluded: ${p.filesExcluded}`);console.log(`
\uD83D\uDCA1 Use --help to see available options
`)}function x(t,s){console.log(`
\uD83D\uDD12 Privacy Settings Command

Usage: ${t} [options]

Options:
  --approach=<value>       detection | encryption | hybrid (kept for older settings)
                           Every approach replaces each secret with [REDACTED];
                           none can switch redaction off

  --aggressive=<bool>      Enable/disable aggressive detection mode
                           ${s} true  - More patterns, may have false positives
                           ${s} false - Default patterns only (recommended)

  --gitignore=<bool>       Respect .gitignore for file exclusion
                           ${s} true  - Skip files matching .gitignore patterns
                           ${s} false - Process all files

  --zest-rules=<bool>      Respect .zest.rules for file exclusion
                           ${s} true  - Use project .zest.rules file
                           ${s} false - Ignore .zest.rules

  --exclude=<pattern>      Add a custom glob exclusion pattern
                           Example: --exclude="*.secret.js"

  --remove-exclude=<pat>   Remove a custom exclusion pattern
                           Example: --remove-exclude="*.log"

Examples:
  ${t}                           # View current settings
  ${t} --aggressive=true         # Enable aggressive detection
  ${t} --exclude="secrets/**"    # Exclude secrets directory
  ${t} --approach=hybrid         # Use hybrid approach
`)}function y(t){console.log(`
\uD83D\uDD12 Privacy Settings Command

Usage: ${t} [options]

Options:
  --aggressive=<bool>      Enable/disable aggressive detection mode
  --gitignore=<bool>       Respect .gitignore for file exclusion
  --zest-rules=<bool>      Respect .zest.rules for file exclusion
  --exclude=<pattern>      Add a custom glob exclusion pattern
  --remove-exclude=<pat>   Remove a custom exclusion pattern

Examples:
  ${t}
  ${t} --aggressive=true
  ${t} --exclude="secrets/**"
`)}function v(t){let s=t.editableApproach,i=s?.arrow??"->",c=s?.bullet??"-";function p(l){let n=l.approach??"detection";if(s)return`${f[n]} Approach: ${n}`;return`\uD83D\uDD0D Approach: ${t.showStoredApproach?n:"detection"}`}return async(l=[])=>{if(l.includes("--help")||l.includes("-h")){if(s)x(t.usage,c);else y(t.usage);return}try{let n=await t.loadSettings(),a=n.privacy??{...t.defaultPrivacy},r=h(l);if(!s&&l.some((u)=>u.startsWith("--approach="))){console.log("❌ Approach cannot be changed — detection is the only supported mode"),process.exit(1);return}if(Object.keys(r).length===0){m(a,t.getStats,p(a),c);return}let d=[];if(r.approach!==void 0)a.approach=r.approach,d.push(`approach ${i} ${r.approach}`);if(r.aggressive!==void 0)a.aggressiveMode=r.aggressive,d.push(`aggressive mode ${i} ${r.aggressive?"enabled":"disabled"}`);if(r.gitignore!==void 0)a.enableGitignore=r.gitignore,d.push(`.gitignore respect ${i} ${r.gitignore?"enabled":"disabled"}`);if(r.zestRules!==void 0)a.enableZestRules=r.zestRules,d.push(`.zest.rules respect ${i} ${r.zestRules?"enabled":"disabled"}`);if(r.exclude)if(!a.customExclusionPatterns.includes(r.exclude))a.customExclusionPatterns.push(r.exclude),d.push(`added exclusion: ${r.exclude}`);else console.log(`ℹ️  Pattern already exists: ${r.exclude}`);if(r.removeExclude){let u=a.customExclusionPatterns.indexOf(r.removeExclude);if(u!==-1)a.customExclusionPatterns.splice(u,1),d.push(`removed exclusion: ${r.removeExclude}`);else console.log(`ℹ️  Pattern not found: ${r.removeExclude}`)}if(d.length>0){n.privacy=a,await t.saveSettings(n),console.log(`✅ Privacy settings updated:
`);for(let u of d)console.log(`   ${c} ${u}`);if(s){if(s.privacyManager.isInitialized())await s.privacyManager.updateSettings(a),console.log(`
\uD83D\uDD04 Privacy manager reloaded with new settings`);console.log(`
\uD83D\uDCA1 Changes take effect on the next extraction
`)}}}catch(n){if(t.logger.error("Failed to update privacy settings",n),s)console.error("❌ Failed to update privacy settings: "+(n instanceof Error?n.message:"Unknown error"));else if(console.error("❌ Failed to update privacy settings"),n instanceof Error)console.error(`   ${n.message}`);process.exit(1)}}}var P=v({loadSettings:o,saveSettings:g,logger:e,defaultPrivacy:ne,getStats:()=>b.getStats(),usage:"/zest_privacy",editableApproach:{bullet:"-",arrow:"->",privacyManager:b}});P(process.argv.slice(2));

//# debugId=F58CAB0C8BC78D7964756E2164756E21
