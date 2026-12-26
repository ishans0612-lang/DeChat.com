self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json();}catch{}
  e.waitUntil(Promise.all([
    self.registration.showNotification(''+(d.from||'Someone')+' is calling',{body:'Tap to join the DeChat call',tag:'dc-call',renotify:true,requireInteraction:true,vibrate:[500,300,500,300,500],data:d}),
    self.navigator.setAppBadge?.(1),
    clients.matchAll({type:'window'}).then(list=>list.forEach(c=>c.postMessage({call:d})))
  ]));});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    if(list[0]){list[0].postMessage({call:d});return list[0].focus();}
    return clients.openWindow('./?call='+encodeURIComponent(d.key||'')+'&from='+encodeURIComponent(d.from||'')+'&at='+(d.at||0));}));});
