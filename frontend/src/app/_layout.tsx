// Layout RAIZ: carrega fontes, liga o store e define a pilha de telas.
// ⚠️ Se a navegação já feita pelo time usa outros nomes/arquivos,
// adapte só ESTA pasta src/app/ — as telas em src/screens não mudam.
import { ReactNode, useState } from 'react';
import { Stack } from 'expo-router';
import { MedStoreProvider, useMedStore } from '../store/MedStore';
import LoginScreen from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { useAppFonts } from '../theme/useAppFonts';
import { colors, typography } from '../theme';

export default function RootLayout() {
  const fontsLoaded = useAppFonts();
  if (!fontsLoaded) return null;

  return (
    <MedStoreProvider>
      <AuthGate>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTitleStyle: { ...typography.subtitle, color: colors.text },
          headerTintColor: colors.primaryStrong,
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="medicamento/[id]" options={{ presentation: 'modal' }} />
      </Stack>
      </AuthGate>
    </MedStoreProvider>
  );
}

// Sem login (modo API), mostra a tela de login no lugar do app.
// No modo de teste (sem API), isLoggedIn já começa verdadeiro.
function AuthGate({ children }: { children: ReactNode }) {
  const { isLoggedIn, login, register } = useMedStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  if (!isLoggedIn) {
    return mode === 'login'
      ? <LoginScreen onLogin={login} onCreateAccount={() => setMode('register')} />
      : <RegisterScreen onRegister={register} onBack={() => setMode('login')} />;
  }
  return <>{children}</>;
}
