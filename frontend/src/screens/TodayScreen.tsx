// ABA HOJE — próximos medicamentos, horários e status da dose.
import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { colors, palette, radius, spacing, typography } from '../theme';
import { Screen } from '../components/Screen';
import { MedicationCard } from '../components/MedicationCard';
import { useMedStore } from '../store/MedStore';
import { buildTodayDoses, TodayDose } from '../utils/doses';
import { DoseReminder } from '../components/DoseReminder';
import { errorMessage, notify } from '../utils/notify';

// Simulação: o lembrete aparece sozinho 1 vez por sessão, logo após abrir o app.
const AUTO_REMINDER_DELAY_MS = 2500;
// "Lembrar depois": tempo curto de propósito, para dar para demonstrar.
const SNOOZE_MS = 10000;
let autoReminderShown = false;

export function TodayScreen() {
  const { routines, history, medicines, registerDose } = useMedStore();

  // Derivado do store: recalcula só quando algo dele muda
  const doses = useMemo(
    () => buildTodayDoses(routines, history, medicines),
    [routines, history, medicines]
  );

  const count = {
    taken: doses.filter((d) => d.status === 'taken').length,
    pending: doses.filter((d) => d.status === 'pending').length,
    missed: doses.filter((d) => d.status === 'missed').length,
  };

  // Próxima dose = primeira pendente cujo horário ainda não passou
  const nowHHMM = new Date().toTimeString().slice(0, 5);
  const next = doses.find((d) => d.status === 'pending' && d.time >= nowHHMM);

  // Lembrete aberto no momento (null = nenhum) + aviso curto embaixo do resumo
  const [reminder, setReminder] = useState<TodayDose | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const snoozeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Simulação de notificação: abre sozinho para a primeira dose pendente
  useEffect(() => {
    if (autoReminderShown) return;
    const firstPending = doses.find((d) => d.status === 'pending');
    if (!firstPending) return;
    const t = setTimeout(() => {
      autoReminderShown = true;
      setReminder(firstPending);
    }, AUTO_REMINDER_DELAY_MS);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Limpa o timer do "Lembrar depois" se a tela for fechada
  useEffect(() => () => {
    if (snoozeTimer.current) clearTimeout(snoozeTimer.current);
  }, []);

  async function answer(taken: boolean) {
    if (!reminder) return;
    const dose = reminder;
    setReminder(null);
    try {
      await registerDose(dose.routineId, taken);
      setNotice(taken ? `✅ ${dose.medicine.name} registrado como tomado` : `❌ ${dose.medicine.name} registrado como não tomado`);
    } catch (e) {
      notify('Dose não registrada', errorMessage(e));
    }
  }

  // Na API real, o adiamento não é salvo (o banco só guarda tomou/não tomou)
  function snooze() {
    if (!reminder) return;
    const dose = reminder;
    setReminder(null);
    setNotice(`⏰ Vou te lembrar de novo de ${dose.medicine.name} em ${SNOOZE_MS / 1000} segundos`);
    if (snoozeTimer.current) clearTimeout(snoozeTimer.current);
    snoozeTimer.current = setTimeout(() => {
      setNotice(null);
      setReminder(dose);
    }, SNOOZE_MS);
  }

  return (
    <Screen title="Hoje">
      <FlatList
        data={doses}
        keyExtractor={(item) => item.routineId}
        contentContainerStyle={{ padding: spacing.md, paddingTop: spacing.sm }}
        ListHeaderComponent={
          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>
              {next ? `Próxima: ${next.medicine.name} às ${next.time}` : 'Sem doses pendentes por agora'}
            </Text>
            <Text style={styles.summaryCount}>
              ✅ {count.taken}   ⏰ {count.pending}   ❌ {count.missed}
            </Text>
            {!!notice && <Text style={styles.notice}>{notice}</Text>}
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhuma dose agendada. Cadastre em Medicamentos.</Text>
        }
        renderItem={({ item }) => (
          <MedicationCard
            name={item.medicine.name}
            dosage={item.medicine.dosage}
            time={item.time}
            status={item.status}
            lowStock={item.lowStock}
            onPress={
              item.status === 'pending'
                ? () => setReminder(item)
                : undefined
            }
          />
        )}
      />
      <DoseReminder
        visible={!!reminder}
        name={reminder?.medicine.name ?? ''}
        dosage={reminder?.medicine.dosage ?? ''}
        time={reminder?.time ?? ''}
        onTaken={() => answer(true)}
        onSnooze={snooze}
        onMissed={() => answer(false)}
        onClose={() => setReminder(null)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    backgroundColor: palette.blue100,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  summaryTitle: { ...typography.subtitle, color: colors.text },
  summaryCount: { ...typography.body, color: colors.text, marginTop: spacing.xs },
  notice: { ...typography.caption, color: colors.text, marginTop: spacing.sm },
  empty: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
});
