import{s,e,_,r}from"./chunk-a6m3mry7.js";import{be}from"./chunk-1yr1cqva.js";import{v}from"./chunk-h9tfhhzx.js";import{wt}from"./chunk-n5bbqtmf.js";async function Y(){try{if(!(await s()).enableRemotePersistence)return;if(!await r.auth.identity())return;await be();let{status:o,message:i}=await v();if(o==="ok")e.debug("sync_complete",{message:i});else e.warn("sync_failed",{status:o,message:i})}catch(t){e.error("sync_cycle_error",t),_(t instanceof Error?t:Error(String(t)),wt,"sync-loop")}}
export{Y};

//# debugId=A8950E9F80D314E864756E2164756E21
