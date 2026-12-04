// =============================================================
// MedStore — estado ÚNICO do app, compartilhado pelas 4 abas.
// Marcou dose em "Hoje"? Aparece no "Histórico".
// Mudou estoque em "Medicamentos"? O ⚠️ atualiza em "Hoje".
//
// Analogia (GOT7): o store é o fandom IGOT7 — uma fonte só,
// e cada membro (tela) lê dela em vez de guardar sua própria cópia.
//
// Dois modos (ver services/api.ts):
//   USE_API = true  -> lê e grava na API (exige login)
//   USE_API = false -> usa os dados de teste (src/mocks), sem login
// As telas não sabem qual modo está ativo: chamam as mesmas funções.
// =============================================================
import { createContext, ReactNode, useContext, useState } from 'react';
import * as mock from '../mocks/data';
import { api, setToken, USE_API } from '../services/api';
import { History, Medicine, MedicineInput, Routine, User, UserInput } from '../types/api';
import { MAX_STOCK } from '../utils/doses';

export type NotificationPrefs = {
  doseReminders: boolean;
  lowStockAlerts: boolean;
};

type Store = {
  isLoggedIn: boolean;
  user: User;
  medicines: Medicine[];
  routines: Routine[];
  history: History[];
  notificationPrefs: NotificationPrefs;

  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; phone: string; password: string; dt_birth: string }) => Promise<void>;
  logout: () => void;
  createMedicine: (input: MedicineInput, times: string[]) => Promise<void>;
  updateMedicine: (id: string, input: MedicineInput, times: string[]) => Promise<void>;
  deleteMedicine: (id: string) => Promise<void>;
  adjustStock: (id: string, delta: number) => Promise<void>;
  registerDose: (routineId: string, taken: boolean) => Promise<void>;
  updateUser: (patch: UserInput & { password?: string }) => Promise<void>;
  setNotificationPrefs: (prefs: NotificationPrefs) => void;
};

const MedStoreContext = createContext<Store | null>(null);

const newId = () => `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
const nowIso = () => new Date().toISOString();
const toApiTime = (hhmm: string) => `${hhmm}:00`; // "08:00" -> "08:00:00"
const hhmmOf = (r: Routine) => r.time.slice(0, 5);

export function MedStoreProvider({ children }: { children: ReactNode }) {
  // No modo API tudo começa vazio e é preenchido depois do login
  const [isLoggedIn, setIsLoggedIn] = useState(!USE_API);
  const [user, setUser] = useState<User>(mock.user);
  const [medicines, setMedicines] = useState<Medicine[]>(USE_API ? [] : mock.medicines);
  const [routines, setRoutines] = useState<Routine[]>(USE_API ? [] : mock.routines);
  const [history, setHistory] = useState<History[]>(USE_API ? [] : mock.history);
  // ⚠️ Sem endpoint no back para isso: fica só no aparelho.
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>({
    doseReminders: true,
    lowStockAlerts: true,
  });

  // ---------- Recarregar da API ----------
  const reloadMedicines = async () => setMedicines(await api.listMedicines());
  const reloadRoutines = async () => setRoutines(await api.listRoutines());
  const reloadHistory = async () => setHistory(await api.listHistory());

  async function loadAll() {
    const [me, meds, rts, hist] = await Promise.all([
      api.me(), api.listMedicines(), api.listRoutines(), api.listHistory(),
    ]);
    setUser(me);
    setMedicines(meds);
    setRoutines(rts);
    setHistory(hist);
  }

  // ---------- Login / logout ----------
  // POST /api/auth/login -> guarda o token -> busca tudo do usuário
  async function login(email: string, password: string) {
    if (!USE_API) { setIsLoggedIn(true); return; }
    const { access_token } = await api.login(email.trim(), password);
    setToken(access_token);
    try {
      await loadAll();
    } catch (e) {
      setToken(null);
      throw e;
    }
    setIsLoggedIn(true);
  }

  // POST /api/auth/register -> o back já devolve o token -> entra direto
  async function register(data: { name: string; email: string; phone: string; password: string; dt_birth: string }) {
    if (!USE_API) { setIsLoggedIn(true); return; }
    const { access_token } = await api.register(data);
    setToken(access_token);
    try {
      await loadAll();
    } catch (e) {
      setToken(null);
      throw e;
    }
    setIsLoggedIn(true);
  }

  function logout() {
    setToken(null);
    if (USE_API) {
      setMedicines([]); setRoutines([]); setHistory([]);
      setIsLoggedIn(false);
    }
  }

  // ---------- Modo de teste (sem API) ----------
  const makeRoutine = (medicineId: string, hhmm: string): Routine => ({
    id: newId(), medicine_id: medicineId, user_id: user.id, time: toApiTime(hhmm),
    days_of_week: 'Todos', fl_active: true, dt_created: nowIso(), dt_updated: nowIso(),
  });

  // ---------- Ações ----------
  // POST /api/medicines  +  POST /api/routines (uma por horário)
  async function createMedicine(input: MedicineInput, times: string[]) {
    if (USE_API) {
      const created = await api.createMedicine(input);
      for (const t of times) await api.createRoutine(created.id, t);
      await Promise.all([reloadMedicines(), reloadRoutines()]);
      return;
    }
    const id = newId();
    setMedicines((prev) => [
      ...prev,
      { ...input, id, user_id: user.id, fl_active: true, dt_created: nowIso(), dt_updated: nowIso() },
    ]);
    setRoutines((prev) => [...prev, ...times.map((t) => makeRoutine(id, t))]);
  }

  // PUT /api/medicines/{id}
  // + DELETE /api/routines/{id} p/ horários removidos e POST p/ horários novos
  async function updateMedicine(id: string, input: MedicineInput, times: string[]) {
    const current = routines.filter((r) => r.medicine_id === id && r.fl_active);
    const currentTimes = current.map(hhmmOf);
    const removed = current.filter((r) => !times.includes(hhmmOf(r)));
    const added = times.filter((t) => !currentTimes.includes(t));

    if (USE_API) {
      await api.updateMedicine(id, input);
      for (const r of removed) await api.deleteRoutine(r.id);
      for (const t of added) await api.createRoutine(id, t);
      await Promise.all([reloadMedicines(), reloadRoutines()]);
      return;
    }
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...input, dt_updated: nowIso() } : m))
    );
    setRoutines((prev) => [
      ...prev.map((r) => (removed.some((x) => x.id === r.id) ? { ...r, fl_active: false } : r)),
      ...added.map((t) => makeRoutine(id, t)),
    ]);
  }

  // DELETE /api/medicines/{id} (o back desativa as rotinas do remédio junto)
  async function deleteMedicine(id: string) {
    if (USE_API) {
      await api.deleteMedicine(id);
      await Promise.all([reloadMedicines(), reloadRoutines()]);
      return;
    }
    setMedicines((prev) => prev.map((m) => (m.id === id ? { ...m, fl_active: false } : m)));
    setRoutines((prev) => prev.map((r) => (r.medicine_id === id ? { ...r, fl_active: false } : r)));
  }

  // PUT /api/medicines/{id} { stock }
  // Estoque fica sempre entre 0 e MAX_STOCK (o piso é regra do banco; o teto, do app).
  async function adjustStock(id: string, delta: number) {
    const med = medicines.find((m) => m.id === id);
    if (!med) return;
    const stock = Math.min(MAX_STOCK, Math.max(0, med.stock + delta));
    // Atualiza na hora (resposta rápida ao toque) e confirma com a API
    setMedicines((prev) => prev.map((m) => (m.id === id ? { ...m, stock } : m)));
    if (USE_API) {
      try {
        const saved = await api.updateMedicine(id, { stock });
        setMedicines((prev) => prev.map((m) => (m.id === id ? saved : m)));
      } catch (e) {
        await reloadMedicines(); // volta ao valor real
        throw e;
      }
    }
  }

  // POST /api/history { routine_id, fl_taken }
  // No back, "tomou" também desconta o estoque: por isso recarregamos os remédios.
  async function registerDose(routineId: string, taken: boolean) {
    if (USE_API) {
      await api.registerDose(routineId, taken);
      await Promise.all([reloadHistory(), reloadMedicines()]);
      return;
    }
    setHistory((prev) => [
      { id: newId(), routine_id: routineId, user_id: user.id, dt_hour: nowIso(), fl_taken: taken, dt_created: nowIso() },
      ...prev,
    ]);
  }

  // PUT /api/auth/me
  async function updateUser(patch: UserInput & { password?: string }) {
    if (USE_API) {
      setUser(await api.updateMe(patch));
      return;
    }
    const { password: _ignored, ...rest } = patch;
    setUser((prev) => ({ ...prev, ...rest, dt_updated: nowIso() }));
  }

  return (
    <MedStoreContext.Provider
      value={{
        isLoggedIn, user, medicines, routines, history, notificationPrefs,
        login, register, logout,
        createMedicine, updateMedicine, deleteMedicine, adjustStock,
        registerDose, updateUser, setNotificationPrefs,
      }}
    >
      {children}
    </MedStoreContext.Provider>
  );
}

// Hook que as telas usam: const { medicines, registerDose } = useMedStore();
export function useMedStore() {
  const ctx = useContext(MedStoreContext);
  if (!ctx) throw new Error('useMedStore precisa estar dentro de <MedStoreProvider>');
  return ctx;
}
