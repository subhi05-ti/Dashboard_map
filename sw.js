self.addEventListener('push', event => {
  const data = event.data?.json() || {};
  const title = data.title || "Nearby Facility";
  const body = data.body || "Something useful nearby";
  event.waitUntil(
    self.registration.showNotification(title, { body })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});

self.addEventListener("install", event => {
  console.log("Service Worker installed");
});

self.addEventListener("activate", event => {
  console.log("Service Worker activated");
});
