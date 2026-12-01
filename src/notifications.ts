import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Web önizlemesinde telefon bildirimleri yoktur; tüm fonksiyonlar orada sessizce devre dışı kalır.
const isWeb = Platform.OS === 'web';

if (!isWeb) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

const DAILY_ID = 'arte-daily-summary';

export async function ensurePermission(): Promise<boolean> {
  if (isWeb) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'ARTE',
      importance: Notifications.AndroidImportance.HIGH,
      lightColor: '#F5C400',
      vibrationPattern: [0, 200, 120, 200],
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

/** Aktivite başlamadan 15 dk önce yerel bildirim. Geçmiş bir saatse null döner. */
export async function scheduleReminder(title: string, body: string, startsAt: Date): Promise<string | null> {
  if (isWeb) return null;
  const fireAt = new Date(startsAt.getTime() - 15 * 60 * 1000);
  if (fireAt.getTime() <= Date.now()) return null;
  if (!(await ensurePermission())) return null;
  return Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: fireAt },
  });
}

export async function cancelReminder(id: string | null | undefined) {
  if (id && !isWeb) await Notifications.cancelScheduledNotificationAsync(id).catch(() => undefined);
}

/** Her sabah 08:00 günlük program özeti. */
export async function syncDailySummary(enabled: boolean, title: string, body: string) {
  if (isWeb) return;
  await Notifications.cancelScheduledNotificationAsync(DAILY_ID).catch(() => undefined);
  if (!enabled) return;
  if (!(await ensurePermission())) return;
  await Notifications.scheduleNotificationAsync({
    identifier: DAILY_ID,
    content: { title, body, sound: true },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 8, minute: 0 },
  });
}

/** Otelden anlık duyurular için Expo push token (gerçek cihaz gerekir). */
export async function getPushToken(): Promise<string | null> {
  try {
    if (isWeb || !Device.isDevice) return null;
    // Expo Go uzaktan push desteklemez; geliştirme/mağaza derlemesinde çalışır.
    if (Constants.executionEnvironment === 'storeClient') return null;
    if (!(await ensurePermission())) return null;
    const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
    const token = await Notifications.getExpoPushTokenAsync(projectId ? { projectId } : undefined);
    return token.data;
  } catch {
    return null;
  }
}
