import{D}from"./chunk-ttennag3.js";import{r,Ce}from"./chunk-a6m3mry7.js";import{O}from"./chunk-z16kg37x.js";import{F}from"./chunk-cygkmjyt.js";import{appendFile as p,readFile as g,rename as _,unlink as w}from"node:fs/promises";var s=`${D}.tmp`;async function me(m,f,e){let a;try{await _(D,s),a=await g(s,"utf-8"),await w(s)}catch(t){e.debug("pending_finalize_skipped",{error:t});return}let n=a.trim().split(`
`).filter((t)=>t&&!f.has(t));if(n.length===0)return;let i=await r.auth.identity();if(!i){await p(D,`${n.join(`
`)}
`,"utf-8"),e.debug("pending_finalize_deferred",{reason:"not_signed_in"});return}let d=m.getSessionsByIds(n),c=O(),o=[];for(let t of d){let l={...F(t),...c};try{await Ce({user_id:i.userId,workspace_id:i.workspaceId??null},t.id,{metadata:l,title:t.title??void 0})}catch(u){o.push(t.id),e.warn("pending_finalize_dropped",{sessionId:t.id,error:u})}}if(o.length>0)await p(D,`${o.join(`
`)}
`,"utf-8");e.info("pending_finalize_processed",{count:d.length})}
export{me};

//# debugId=917AD6291825DAEA64756E2164756E21
