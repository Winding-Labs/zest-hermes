var nt="Signed out on this machine, but Zest could not confirm the session ended on the server (offline, or it had already expired). The local credentials are deleted.";async function st(e){let o=await e.auth.get();if(o)return{...o,isNew:!1};return{...await e.auth.login(),isNew:!0}}
export{nt,st};

//# debugId=964336E060B7D0E564756E2164756E21
