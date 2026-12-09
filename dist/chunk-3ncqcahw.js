import{U}from"./chunk-e791b1s8.js";import{r,Re}from"./chunk-ezp0etmq.js";import{N}from"./chunk-42ab3e4a.js";import{L}from"./chunk-bt0xrywa.js";import{appendFile as p,readFile as g,rename as _,unlink as w}from"node:fs/promises";var s=`${U}.tmp`;async function be(m,f,e){let a;try{await _(U,s),a=await g(s,"utf-8"),await w(s)}catch(t){e.debug("pending_finalize_skipped",{error:t});return}let n=a.trim().split(`
`).filter((t)=>t&&!f.has(t));if(n.length===0)return;let i=await r.auth.identity();if(!i){await p(U,`${n.join(`
`)}
`,"utf-8"),e.debug("pending_finalize_deferred",{reason:"not_signed_in"});return}let d=m.getSessionsByIds(n),c=N(),o=[];for(let t of d){let l={...L(t),...c};try{await Re({user_id:i.userId,workspace_id:i.workspaceId??null},t.id,{metadata:l,title:t.title??void 0})}catch(u){o.push(t.id),e.warn("pending_finalize_dropped",{sessionId:t.id,error:u})}}if(o.length>0)await p(U,`${o.join(`
`)}
`,"utf-8");e.info("pending_finalize_processed",{count:d.length})}
export{be};

//# debugId=43CBF474A728FBBA64756E2164756E21
