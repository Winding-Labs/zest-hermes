import{M}from"./chunk-ttennag3.js";import{e}from"./chunk-a6m3mry7.js";import{readdirSync as s}from"node:fs";import{join as d}from"node:path";var l;function Ft(r=M){let n=new Set;try{let t=s(r,{withFileTypes:!0});for(let i of t){if(!i.isDirectory())continue;let c=s(d(r,i.name),{withFileTypes:!0});for(let o of c)if(o.isDirectory())n.add(o.name)}}catch(t){e.debug("bundled_skills_dir_unreadable",{dir:r,error:t})}return n}function Se(r){return l??=Ft(),l.has(r)}
export{Ft,Se};

//# debugId=A7757368BF6A6BA764756E2164756E21
