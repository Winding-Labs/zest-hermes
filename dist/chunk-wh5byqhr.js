import{e,c,L}from"./chunk-a6m3mry7.js";import{P}from"./chunk-96agv7er.js";async function _e(r,i={writeStatus:()=>L({hasError:!0,errorType:"privacy_init_failed",errorMessage:"Privacy manager failed to initialize — daemon exiting to avoid uploading unredacted data",lastErrorAt:Date.now(),lastSuccessAt:null}),release:P,flush:c,exit:(a)=>process.exit(a)}){e.error("privacy_manager_init_failed",r),await i.writeStatus(),await i.release(),await i.flush(),i.exit(1)}
export{_e};

//# debugId=86941C4BC09203A964756E2164756E21
