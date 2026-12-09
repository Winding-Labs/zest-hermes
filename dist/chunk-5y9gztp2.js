function W(t){if(!t)return null;let e=t.trim().toLowerCase();if(e.startsWith("file:"))return null;e=e.replace(/[?#].*$/,"").replace(/^git\+/,"").replace(/^[a-z][a-z0-9+.-]*:\/\//,""),e=e.replace(/^[^@/]+@/,""),e=e.replace(/^([^/:]+):(?!\d+\/)/,"$1/").replace(/^([^/:]+):\d+\//,"$1/");let n=e.replace(/\.git$/,"").split("/").filter(Boolean);if(n.length<3||!n[0].includes("."))return null;return`${n[0]}/${n[1]}/${n[2].replace(/\.git$/,"")}`}
export{W};

//# debugId=DFF76D6289A6DC7F64756E2164756E21
