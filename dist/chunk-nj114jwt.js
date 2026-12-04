import{e}from"./chunk-a6m3mry7.js";function we(t){try{let r=JSON.parse(t);if(!Array.isArray(r))return[];return r.filter((n)=>n&&typeof n==="object"&&("function"in n)&&typeof n.function==="object")}catch(r){return e.debug("tool_calls_unparseable",{error:r}),[]}}function Ee(t){try{return JSON.parse(t)}catch(r){return e.debug("tool_arguments_unparseable",{error:r}),null}}
export{we,Ee};

//# debugId=43B9458FD4C5FCB864756E2164756E21
