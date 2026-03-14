self.addEventListener('install', (event) => {
  console.log('MovieXtream Service Worker Installed');
});

self.addEventListener('push', (event) => {
  const data = event.data.json();
  const options = {
    body: data.body,
    icon: '/images/icon-192.png',
    badge: '/images/icon-192.png'
  };
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});