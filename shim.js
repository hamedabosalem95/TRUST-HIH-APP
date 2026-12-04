/* طبقة توافق أندرويد: تعوّض ما كانت يوفّره نسخة ويندوز (التنقل بين الوحدات والطباعة) */
(function(){
  var SS=window.sessionStorage;
  window.hihShell={
    go:function(n){location.href=n+".html";return Promise.resolve(true)},
    server:function(u){location.href=u;return Promise.resolve(true)},
    units:function(n){try{SS.setItem("hihUnits",String(n))}catch(e){}return Promise.resolve(true)},
    home:function(){location.href="launcher.html#pick";return Promise.resolve(true)},
    logout:function(){location.href="launcher.html#out";return Promise.resolve(true)}
  };
  window.hospitalPrint=function(){try{window.print();return Promise.resolve({ok:true})}catch(e){return Promise.resolve({ok:false,err:String(e)})}};
  window.hihNative={printHtml:function(o){return new Promise(function(res){
    try{var f=document.createElement("iframe");f.style.cssText="position:fixed;width:0;height:0;border:0";document.body.appendChild(f);
      f.contentDocument.open();f.contentDocument.write(String(o.html||""));f.contentDocument.close();
      setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){f.remove();res({ok:true,mode:"printer"})},1500)},400);
    }catch(e){res({ok:false,error:String(e)})}})}};
  window.addEventListener("DOMContentLoaded",function(){
    try{
      if(/launcher\.html|index\.html/.test(location.pathname))return;
      if(!/\.html$/.test(location.pathname)&&location.pathname!=="/")return;
      if(!(Number(SS.getItem("hihUnits"))>1))return;
      var b=document.createElement("button");b.type="button";b.textContent="الوحدات";
      b.style.cssText="position:fixed;top:6px;left:6px;z-index:2147483647;padding:5px 12px;font:600 12px Tahoma,Arial,sans-serif;color:#fff;background:rgba(14,42,59,.82);border:1px solid rgba(255,255,255,.35);border-radius:14px;opacity:.85";
      b.onclick=function(){location.href="launcher.html#pick"};document.body.appendChild(b);
    }catch(e){}
  });
})();
