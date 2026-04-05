export async function setupLocalNotifications() {
  return;
}

export async function requestNotificationPermission() {
  return false;
}

export async function sendLocalNotification(title: string, body: string) {
  console.log("Notifications disabled:", { title, body });
  return;
}