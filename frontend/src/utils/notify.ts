// Mensagem simples que funciona no celular e na web
// (na web, o Alert do React Native não aparece).
import { Alert, Platform } from 'react-native';

export function notify(title: string, message?: string) {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
}

// Pega a mensagem de um erro da API (services/api.ts) com segurança
export const errorMessage = (e: unknown) =>
  e instanceof Error ? e.message : 'Algo deu errado. Tente de novo.';
