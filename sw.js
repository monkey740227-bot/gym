// 獨立版用：先開手機裡的版本（切回來才快、沒訊號也能開），背景再抓新版。只管本站檔案，不碰任何訓練資料。
var C='gym-v1';
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  if(r.mode==='navigate')e.respondWith(page(e));
  else if(/\.(png|webmanifest)$/.test(u.pathname))e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(n){if(n.ok)c.put(r,n.clone());return n;});});}));
});
function page(e){
  return caches.open(C).then(function(c){return c.match('page').then(function(old){
    var net=fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(function(n){
      if(!n.ok)return n;var a=n.clone(),k=n.clone();
      return Promise.all([a.text(),old?old.clone().text():null]).then(function(t){return c.put('page',k).then(function(){if(t[1]!==null&&t[0]!==t[1])return tell();}).then(function(){return n;});});});
    if(!old)return net;
    e.waitUntil(net.catch(function(){}));return old.clone();});});
}
function tell(){return new Promise(function(ok){setTimeout(ok,1500);}).then(function(){return self.clients.matchAll({includeUncontrolled:true,type:'window'});}).then(function(a){a.forEach(function(x){x.postMessage('new');});});}
