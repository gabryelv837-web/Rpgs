self.addEventListener("notificationclick",e=>{e.notification.close();
e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l[0]?l[0].focus():clients.openWindow("./")))});
self.addEventListener("push",e=>e.waitUntil(self.registration.showNotification("📣 RPGs da Eri",{body:"Marcaram @everyone. Toque para abrir.",tag:"everyone",renotify:true})));
