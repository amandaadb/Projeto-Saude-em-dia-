import { SettingsScreen } from '../../screens/SettingsScreen';
import { useMedStore } from '../../store/MedStore';

export default function AjustesTab() {
  // Sair: apaga o token e volta para a tela de login (no modo API)
  const { logout } = useMedStore();
  return <SettingsScreen onLogout={logout} />;
}
