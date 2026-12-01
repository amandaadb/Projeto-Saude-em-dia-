// CADASTRO DE CONTA — POST /api/auth/register
// Campos obrigatórios = os de UserCreate (backend/models.py).
// Depois de cadastrar, a pessoa já entra no app (o back devolve o token).
import { useState } from 'react';
import { ScrollView, Text, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../theme';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { Section } from '../components/Section';
import { brDateToIso } from '../utils/format';
import { errorMessage } from '../utils/notify';

export type RegisterData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  dt_birth: string; // "AAAA-MM-DD"
};

type Props = {
  onRegister: (data: RegisterData) => Promise<void>;
  onBack: () => void; // volta para o login
};

export function RegisterScreen({ onRegister, onBack }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit() {
    const iso = brDateToIso(birth);
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Informe o nome';
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = 'E-mail inválido';
    // O back aceita só números, espaço, + - ( )
    if (!/^[\d\s()+-]{8,}$/.test(phone.trim())) e.phone = 'Telefone inválido (só números)';
    if (!iso) e.birth = 'Data inválida (DD/MM/AAAA)';
    if (password.length < 6) e.password = 'Mínimo de 6 caracteres';
    if (confirm !== password) e.confirm = 'As senhas não conferem';
    setErrors(e);
    setFormError('');
    if (Object.keys(e).length || loading) return;

    setLoading(true);
    try {
      await onRegister({ name: name.trim(), email: email.trim(), phone: phone.trim(), password, dt_birth: iso! });
    } catch (err) {
      setFormError(errorMessage(err));
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title} accessibilityRole="header">Criar conta</Text>
          <Text style={styles.subtitle}>Leva menos de um minuto 💊</Text>

          <Section title="Seus dados">
            <AppInput label="Nome completo" value={name} onChangeText={setName} error={errors.name} autoCapitalize="words" />
            <AppInput label="E-mail" value={email} onChangeText={setEmail} error={errors.email} keyboardType="email-address" autoCapitalize="none" />
            <AppInput label="Telefone" value={phone} onChangeText={setPhone} error={errors.phone} keyboardType="phone-pad" placeholder="11999990000" />
            <AppInput label="Data de nascimento" value={birth} onChangeText={setBirth} error={errors.birth} placeholder="DD/MM/AAAA" keyboardType="numbers-and-punctuation" maxLength={10} />
            <AppInput label="Senha" value={password} onChangeText={setPassword} error={errors.password} secureTextEntry />
            <AppInput label="Confirmar senha" value={confirm} onChangeText={setConfirm} error={errors.confirm} secureTextEntry />
          </Section>

          {!!formError && <Text style={styles.formError}>{formError}</Text>}

          <AppButton title={loading ? 'Criando conta...' : 'Criar conta'} onPress={submit} disabled={loading} />

          <Pressable onPress={onBack} hitSlop={8} style={styles.back} accessibilityRole="button">
            <Text style={styles.backText}>Já tenho conta · Entrar</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.md, paddingTop: spacing.lg },
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.xs, marginBottom: spacing.md },
  formError: { ...typography.caption, color: colors.danger, marginBottom: spacing.md, textAlign: 'center' },
  back: { alignItems: 'center', marginTop: spacing.md, paddingVertical: spacing.sm },
  backText: { ...typography.subtitle, color: colors.primaryStrong },
});
