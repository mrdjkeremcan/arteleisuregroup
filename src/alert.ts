// Uyarı ve onay pencereleri — telefonda yerel pencere, web önizlemesinde tarayıcı penceresi.
import { Alert, Platform } from 'react-native';

export function notify(title: string, message?: string) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.alert(message ? `${title}\n\n${message}` : title);
    return;
  }
  Alert.alert(title, message);
}

export function confirmAction(title: string, okText: string, cancelText: string, onOk: () => void) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(title)) onOk();
    return;
  }
  Alert.alert(title, '', [
    { text: cancelText, style: 'cancel' },
    { text: okText, style: 'destructive', onPress: onOk },
  ]);
}
