import{z}from"./chunk-e791b1s8.js";import{e}from"./chunk-ezp0etmq.js";import{readdirSync as s}from"node:fs";import{join as d}from"node:path";var l;function $t(r=z){let n=new Set;try{let t=s(r,{withFileTypes:!0});for(let i of t){if(!i.isDirectory())continue;let c=s(d(r,i.name),{withFileTypes:!0});for(let o of c)if(o.isDirectory())n.add(o.name)}}catch(t){e.debug("bundled_skills_dir_unreadable",{dir:r,error:t})}return n}function Ee(r){return l??=$t(),l.has(r)}
export{$t,Ee};

//# debugId=39564ABBA070513E64756E2164756E21
