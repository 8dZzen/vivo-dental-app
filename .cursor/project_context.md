# ViVo Dental - Контекст Проекту

## Суть Проекту
**ViVo Dental** — Desktop-застосунок для управління стоматологічною клінікою ФОП Паньків К.В.

Застосунок дозволяє:
- Вести розклад прийомів лікарів
- Управляти базою пацієнтів
- Створювати та редагувати записи на прийом
- Переглядати звіти та статистику

---

## Технологічний Стек

| Технологія | Призначення |
|------------|-------------|
| **Electron** | Desktop-оболонка (планується) |
| **React 18** | UI бібліотека |
| **Vite** | Збірка та dev-сервер |
| **TypeScript** | Типізація |
| **Tailwind CSS** | Стилізація |
| **Lucide React** | Іконки |
| **date-fns** | Робота з датами |

---

## Головні Правила

### ⚠️ БЕЗ БЕКЕНДУ
Всі дані зберігаються локально через:
- **React Context API** — глобальний стан (`DataContext`, `SettingsContext`)
- **localStorage** — персистентність налаштувань

### 🇺🇦 МОВА ІНТЕРФЕЙСУ
Весь UI **строго українською мовою**. Винятки:
- Технічні терміни в коді (англійською)
- Назви змінних та функцій (англійською)

---

## Структура Проекту

```
src/
├── components/
│   ├── layout/          # AppShell, Sidebar, Header
│   ├── schedule/        # TimeGrid, AppointmentCard
│   ├── patients/        # PatientRow
│   ├── modals/          # NewPatientModal, NewAppointmentModal
│   └── ui/              # Toast, Button, Input
├── context/
│   ├── DataContext.tsx  # Пацієнти, записи, лікарі
│   └── SettingsContext.tsx # Тема, мова, налаштування
├── pages/
│   ├── SchedulePage.tsx
│   ├── PatientsPage.tsx
│   ├── ReportsPage.tsx
│   └── SettingsPage.tsx
├── data/
│   └── mockData.ts      # Початкові дані
├── lib/
│   └── utils.ts         # Допоміжні функції
└── types/
    └── index.ts         # TypeScript інтерфейси
```

---

## Ключові Типи

```typescript
interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  patronymic?: string;
  fullName: string;
  phone: string;
  birthDate?: Date;
  cardNumber: string;
}

interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  cabinetId: string;
  date: Date;
  startTime: string;
  endTime: string;
  procedure: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  specialty: string;
  color: string;
}
```

---

## Контексти

### DataContext
- `patients`, `appointments`, `doctors`, `cabinets`
- `addPatient()`, `updatePatient()`, `deletePatient()`
- `addAppointment()`, `updateAppointment()`, `deleteAppointment()`
- `searchQuery`, `selectedDate`, `currentView`

### SettingsContext
- `theme` — light | dark | system
- `language` — uk | en
- `dayStartTime`, `slotDuration`
- `clinicName`, `clinicAddress`, `clinicPhone`
