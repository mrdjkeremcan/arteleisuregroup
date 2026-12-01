// Web sürümü: telefon bildirimleri yoktur. expo-notifications web'de hiç yüklenmez
// (bu dosya web derlemesinde src/notifications.ts yerine kullanılır).
// Hatırlatmalar yine kaydedilir ve listede görünür; bildirim gönderilmez.

export async function ensurePermission(): Promise<boolean> {
  return false;
}

export async function scheduleReminder(_title: string, _body: string, _startsAt: Date): Promise<string | null> {
  return null;
}

export async function cancelReminder(_id: string | null | undefined): Promise<void> {}

export async function syncDailySummary(_enabled: boolean, _title: string, _body: string): Promise<void> {}

export async function getPushToken(): Promise<string | null> {
  return null;
}
