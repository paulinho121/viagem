import webpush from "web-push";
import { prisma } from "./db";

const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;

if (vapidPublicKey && vapidPrivateKey) {
  webpush.setVapidDetails("mailto:paulofernandoautomacao@gmail.com", vapidPublicKey, vapidPrivateKey);
}

export interface PricePushPayload {
  title: string;
  body: string;
  url?: string;
}

export async function sendPriceHitPush(payload: PricePushPayload): Promise<void> {
  if (!vapidPublicKey || !vapidPrivateKey) {
    console.warn("VAPID keys not configured; skipping push notification.");
    return;
  }

  const subscriptions = await prisma.pushSubscription.findMany();
  const message = JSON.stringify(payload);

  await Promise.all(
    subscriptions.map(async (sub) => {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          message
        );
      } catch (error) {
        const statusCode = (error as { statusCode?: number }).statusCode;
        if (statusCode === 404 || statusCode === 410) {
          await prisma.pushSubscription.delete({ where: { id: sub.id } }).catch(() => {});
        } else {
          console.error(`Failed to send push to subscription ${sub.id}:`, error);
        }
      }
    })
  );
}
