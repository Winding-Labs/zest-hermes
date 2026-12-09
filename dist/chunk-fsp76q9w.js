import{e}from"./chunk-ezp0etmq.js";function ve(t){try{let r=JSON.parse(t);if(!Array.isArray(r))return[];return r.filter((n)=>n&&typeof n==="object"&&("function"in n)&&typeof n.function==="object")}catch(r){return e.debug("tool_calls_unparseable",{error:r}),[]}}function we(t){try{return JSON.parse(t)}catch(r){return e.debug("tool_arguments_unparseable",{error:r}),null}}
export{ve,we};

//# debugId=0E4C71EC00A51D9464756E2164756E21
