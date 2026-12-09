import{e,d,D}from"./chunk-ezp0etmq.js";import{A}from"./chunk-1a9k616k.js";async function Pe(r,i={writeStatus:()=>D({hasError:!0,errorType:"privacy_init_failed",errorMessage:"Privacy manager failed to initialize — daemon exiting to avoid uploading unredacted data",lastErrorAt:Date.now(),lastSuccessAt:null}),release:A,flush:d,exit:(a)=>process.exit(a)}){e.error("privacy_manager_init_failed",r),await i.writeStatus(),await i.release(),await i.flush(),i.exit(1)}
export{Pe};

//# debugId=DB53C553E398D5CF64756E2164756E21
