// =============================================================
// Cliente da API (FastAPI do back-end).
//
// Liga/desliga pela variável EXPO_PUBLIC_API_URL (arquivo frontend/.env):
//   - COM a variável  -> o app usa a API de verdade (login obrigatório)
//   - SEM a variável  -> o app usa os dados de teste (src/mocks)
//
// No celular, "localhost" é o próprio celular: use o IP do computador
// que roda o back, ex.: EXPO_PUBLIC_API_URL=http://192.168.0.10:8000
// =============================================================
import { History, Medicine, MedicineInput, Routine, TokenResponse, User, UserInput } from '../types/api';

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/+$/, '');
export const USE_API = BASE_URL.length > 0;

let token: string | null = null;
export const setToken = (t: string | null) => { token = t; };

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Não consegui falar com o servidor. Confira se o back está ligado e o endereço no .env.');
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // FastAPI devolve { detail: "mensagem" } ou, em erro de validação, uma lista
    const detail = data?.detail;
    const msg = Array.isArray(detail) ? detail.map((d) => d.msg).join('; ') : detail;
    throw new Error(msg ?? `Erro ${res.status}`);
  }
  return data as T;
}

// "08:00" -> "08:00:00" (formato de horário do back)
const toApiTime = (hhmm: string) => (hhmm.length === 5 ? `${hhmm}:00` : hhmm);

export const api = {
  // Auth
  login: (email: string, password: string) =>
    request<TokenResponse>('/api/auth/login', 'POST', { email, password }),
  register: (data: { name: string; email: string; phone: string; password: string; dt_birth: string }) =>
    request<TokenResponse>('/api/auth/register', 'POST', data),
  me: () => request<User>('/api/auth/me'),
  updateMe: (patch: UserInput & { password?: string }) => request<User>('/api/auth/me', 'PUT', patch),
  deleteAccount: () => request<unknown>('/api/auth/delete-account', 'DELETE'),

  // Medicamentos (GET devolve só os ativos)
  listMedicines: () => request<Medicine[]>('/api/medicines'),
  createMedicine: (input: MedicineInput) => request<Medicine>('/api/medicines', 'POST', input),
  updateMedicine: (id: string, input: Partial<MedicineInput>) =>
    request<Medicine>(`/api/medicines/${id}`, 'PUT', input),
  // O back desativa as rotinas do remédio junto
  deleteMedicine: (id: string) => request<unknown>(`/api/medicines/${id}`, 'DELETE'),

  // Rotinas (horários)
  listRoutines: () => request<Routine[]>('/api/routines'),
  createRoutine: (medicine_id: string, hhmm: string, days_of_week = 'Todos') =>
    request<Routine>('/api/routines', 'POST', { medicine_id, time: toApiTime(hhmm), days_of_week }),
  deleteRoutine: (id: string) => request<unknown>(`/api/routines/${id}`, 'DELETE'),

  // Histórico (ao registrar "tomou", o back já desconta o estoque)
  listHistory: () => request<History[]>('/api/history'),
  registerDose: (routine_id: string, fl_taken: boolean) =>
    request<History>('/api/history', 'POST', { routine_id, fl_taken }),
};
