// Lembrete de dose (simulação de notificação).
// Aparece por cima da tela, como um aviso do celular, com 3 opções:
// Tomei, Lembrar depois e Não tomei.
// Feito com Modal (e não Alert) para funcionar igual no celular e na web.
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, palette, radius, spacing, typography } from '../theme';

type Props = {
  visible: boolean;
  name: string;
  dosage: string;
  time: string;
  onTaken: () => void;
  onSnooze: () => void;
  onMissed: () => void;
  onClose: () => void;
};

export function DoseReminder({ visible, name, dosage, time, onTaken, onSnooze, onMissed, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* Pressable interno impede que o toque no cartão feche o lembrete */}
        <Pressable style={styles.card} onPress={() => {}}>
          <Text style={styles.app}>🔔 MedControl · agora</Text>
          <Text style={styles.title}>Hora do remédio 💊</Text>
          <Text style={styles.body}>
            {name} {dosage} · dose das {time}
          </Text>

          <View style={styles.actions}>
            <Option label="Tomei" icon="✅" bg={palette.green300} fg={palette.blue900} onPress={onTaken} />
            <Option label="Lembrar depois" icon="⏰" bg={palette.blue100} fg={palette.blue900} onPress={onSnooze} />
            <Option label="Não tomei" icon="❌" bg={palette.pink100} fg={palette.pink900} onPress={onMissed} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Option({ label, icon, bg, fg, onPress }: {
  label: string; icon: string; bg: string; fg: string; onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.option, { backgroundColor: bg }, pressed && { opacity: 0.8 }]}
    >
      <Text style={[styles.optionText, { color: fg }]}>{icon} {label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(56, 73, 89, 0.45)',
    justifyContent: 'flex-start',
    padding: spacing.md,
    paddingTop: spacing.xl * 2,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md + 4,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  app: { ...typography.caption, color: colors.textMuted },
  title: { ...typography.subtitle, color: colors.text, marginTop: spacing.xs },
  body: { ...typography.body, color: colors.text, marginTop: 2 },
  actions: { gap: spacing.sm, marginTop: spacing.md },
  option: {
    minHeight: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: { ...typography.subtitle },
});
