(function(){
var $=function(i){return document.getElementById(i)};
function net(){$('net').hidden=navigator.onLine}
addEventListener('online',net);addEventListener('offline',net);net();
var dp=null,sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;if(!sa)$('inst').hidden=false});
$('instbtn').onclick=function(){if(!dp)return;dp.prompt();dp.userChoice.then(function(){dp=null;$('inst').hidden=true})};
$('instx').onclick=function(){$('inst').hidden=true};
addEventListener('appinstalled',function(){$('inst').hidden=true;dp=null});
if('serviceWorker' in navigator){
 var had=!!navigator.serviceWorker.controller,rl=false;
 navigator.serviceWorker.addEventListener('controllerchange',function(){if(!had||rl)return;rl=true;location.reload()});
 addEventListener('load',function(){navigator.serviceWorker.register('service-worker.js').then(function(reg){
  function show(w){$('upd').hidden=false;$('updbtn').onclick=function(){w.postMessage('SKIP_WAITING')}}
  if(reg.waiting&&navigator.serviceWorker.controller)show(reg.waiting);
  reg.addEventListener('updatefound',function(){var w=reg.installing;if(!w)return;w.addEventListener('statechange',function(){if(w.state==='installed'&&navigator.serviceWorker.controller)show(w)})});
  setInterval(function(){reg.update().catch(function(){})},3600000);
 }).catch(function(){})})}
})();
