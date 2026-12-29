// Shows push messages (notices) when the app is closed, and opens the app when one is tapped.
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'Zeiterfassung', body: event.data ? event.data.text() : '' };
  }
  event.waitUntil(self.registration.showNotification(data.title || 'Zeiterfassung', {
    body: data.body || '',
    icon: 'icons/Icon-192.png',
    badge: 'icons/Icon-192.png',
    data: { url: data.url || './' },
  }));
});

// Tapping the message opens the app at that notice (the address carries ?notice=<id>).
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data.url || './';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (list) => {
    for (const c of list) {
      if ('navigate' in c) {
        await c.focus();
        return c.navigate(url);
      }
    }
    return clients.openWindow(url);
  }));
});
