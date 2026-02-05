// Генератор фейкових українських даних для пацієнтів
// УВАГА: Імена пацієнтів генеруються випадково для приватності

import type { Doctor, Patient, Appointment, Cabinet } from '../types';

// Українські імена для генерації (НЕ з скріншотів!)
const ukrainianFirstNamesMale = [
    'Олександр', 'Андрій', 'Максим', 'Дмитро', 'Артем', 'Іван', 'Михайло',
    'Владислав', 'Євген', 'Богдан', 'Тарас', 'Василь', 'Петро', 'Сергій',
    'Микола', 'Віктор', 'Олег', 'Роман', 'Денис', 'Ігор', 'Назар', 'Данило',
    'Кирило', 'Павло', 'Степан', 'Ярослав', 'Леонід', 'Григорій'
];

const ukrainianFirstNamesFemale = [
    'Олена', 'Ірина', 'Наталія', 'Тетяна', 'Людмила', 'Катерина', 'Марія',
    'Анастасія', 'Вікторія', 'Юлія', 'Оксана', 'Світлана', 'Ольга', 'Ганна',
    'Дарина', 'Соломія', 'Софія', 'Єва', 'Уляна', 'Злата', 'Емма', 'Валентина',
    'Ніна', 'Зоя', 'Аліна', 'Діана', 'Карина', 'Мілана'
];

const ukrainianLastNames = [
    'Коваленко', 'Мельник', 'Шевченко', 'Бойко', 'Кравчук', 'Бондаренко',
    'Ткаченко', 'Олійник', 'Левченко', 'Марченко', 'Поліщук', 'Ковальчук',
    'Захарченко', 'Сидоренко', 'Петренко', 'Мороз', 'Лисенко', 'Клименко',
    'Савченко', 'Руденко', 'Пономаренко', 'Кузьменко', 'Герасименко',
    'Романенко', 'Даниленко', 'Пилипенко', 'Федоренко', 'Тимошенко',
    'Гончаренко', 'Кириленко', 'Павленко', 'Дорошенко', 'Кучеренко'
];

const ukrainianPatronymicsMale = [
    'Олександрович', 'Андрійович', 'Іванович', 'Петрович', 'Михайлович',
    'Сергійович', 'Миколайович', 'Володимирович', 'Віталійович', 'Анатолійович',
    'Васильович', 'Григорійович', 'Юрійович', 'Богданович', 'Ігорович',
    'Романович', 'Олегович', 'Тарасович', 'Степанович', 'Денисович'
];

const ukrainianPatronymicsFemale = [
    'Олександрівна', 'Андріївна', 'Іванівна', 'Петрівна', 'Михайлівна',
    'Сергіївна', 'Миколаївна', 'Володимирівна', 'Віталіївна', 'Анатоліївна',
    'Василівна', 'Григорівна', 'Юріївна', 'Богданівна', 'Ігорівна',
    'Романівна', 'Олегівна', 'Тарасівна', 'Степанівна', 'Денисівна'
];

const procedures = [
    'Гігієна порожнини рота',
    'Лікування карієсу',
    'Пломбування',
    'Відбілювання',
    'Видалення зуба',
    'Протезування',
    'Імплантація',
    'Ортодонтія',
    'Консультація',
    'Профілактичний огляд',
    'Лікування ясен',
    'Чистка зубів',
    'Рентген',
    'Коронки',
];

// Утиліти
function randomItem<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePhone(): string {
    const codes = ['50', '63', '66', '67', '68', '73', '93', '95', '96', '97', '98', '99'];
    const code = randomItem(codes);
    const num1 = String(randomInt(100, 999));
    const num2 = String(randomInt(10, 99));
    const num3 = String(randomInt(10, 99));
    return `+380(${code})${num1}-${num2}-${num3}`;
}

function generateBirthDate(): Date {
    const year = randomInt(1950, 2020);
    const month = randomInt(0, 11);
    const day = randomInt(1, 28);
    return new Date(year, month, day);
}

function generateCardNumber(): string {
    return String(randomInt(100, 999));
}

// Генерувати фейкового пацієнта
function generatePatient(id: number): Patient {
    const isMale = Math.random() > 0.5;
    const firstName = isMale
        ? randomItem(ukrainianFirstNamesMale)
        : randomItem(ukrainianFirstNamesFemale);
    const lastName = randomItem(ukrainianLastNames);
    const patronymic = isMale
        ? randomItem(ukrainianPatronymicsMale)
        : randomItem(ukrainianPatronymicsFemale);

    const birthDate = generateBirthDate();
    const lastVisitDaysAgo = randomInt(0, 90);
    const lastVisit = new Date();
    lastVisit.setDate(lastVisit.getDate() - lastVisitDaysAgo);

    return {
        id: `patient-${id}`,
        cardNumber: generateCardNumber(),
        firstName,
        lastName,
        patronymic,
        fullName: `${lastName} ${firstName} ${patronymic}`,
        birthDate,
        phone: generatePhone(),
        lastVisit,
        messagesCount: Math.random() > 0.7 ? randomInt(1, 5) : undefined,
    };
}

// Лікарі (з скріншотів - дозволено)
export const doctors: Doctor[] = [
    {
        id: 'doctor-1',
        firstName: 'Катерина',
        lastName: 'Паньків',
        patronymic: 'Володимирівна',
        fullName: 'Паньків Катерина Володимирівна',
        specialty: 'Стоматолог-терапевт',
        color: '#4CAF50',
    },
    {
        id: 'doctor-2',
        firstName: 'Вікторія',
        lastName: 'Лищенко',
        fullName: 'Лищенко Вікторія',
        specialty: 'Стоматолог-терапевт',
        color: '#2196F3',
    },
    {
        id: 'doctor-3',
        firstName: 'Кристина',
        lastName: 'Боєва',
        fullName: 'Боєва Кристина',
        specialty: 'Стоматолог-ортодонт',
        color: '#9C27B0',
    },
    {
        id: 'doctor-4',
        firstName: 'Микола',
        lastName: 'Єгоров',
        patronymic: 'Іванович',
        fullName: 'Єгоров Микола Іванович',
        specialty: 'Стоматолог-хірург',
        color: '#FF9800',
    },
];

// Кабінети
export const cabinets: Cabinet[] = [
    { id: 'cabinet-1', name: 'Кабінет 1', color: '#E8F5E9' },
    { id: 'cabinet-2', name: 'Кабінет 2', color: '#E3F2FD' },
    { id: 'cabinet-3', name: 'Кабінет 3', color: '#FFF3E0' },
];

// Генеруємо 30 фейкових пацієнтів
export const patients: Patient[] = Array.from({ length: 30 }, (_, i) =>
    generatePatient(i + 1)
).sort((a, b) => a.lastName.localeCompare(b.lastName, 'uk'));

// Генерувати записи на прийом
export function generateAppointments(patientList: Patient[], doctorList: Doctor[]): Appointment[] {
    const appointmentsList: Appointment[] = [];
    const today = new Date();

    // Генеруємо записи на сьогодні та найближчі дні
    for (let dayOffset = -1; dayOffset <= 3; dayOffset++) {
        const date = new Date(today);
        date.setDate(date.getDate() + dayOffset);

        // Кількість записів на день для кожного кабінету
        cabinets.forEach((cabinet) => {
            const appointmentsCount = randomInt(4, 8);
            let currentHour = 9;

            for (let i = 0; i < appointmentsCount && currentHour < 19; i++) {
                const duration = randomItem([0.5, 1, 1.5, 2]); // години
                const startHour = currentHour;
                const endHour = currentHour + duration;

                if (endHour <= 20) {
                    const patient = randomItem(patientList);
                    const doctor = randomItem(doctorList);

                    const startTime = `${String(Math.floor(startHour)).padStart(2, '0')}:${startHour % 1 === 0.5 ? '30' : '00'}`;
                    const endTime = `${String(Math.floor(endHour)).padStart(2, '0')}:${endHour % 1 === 0.5 ? '30' : '00'}`;

                    const statuses: Appointment['status'][] = ['confirmed', 'pending', 'completed'];
                    const colors = ['#FFF9C4', '#E3F2FD', '#E8F5E9', '#FCE4EC', '#F3E5F5'];

                    appointmentsList.push({
                        id: `apt-${date.toISOString().split('T')[0]}-${cabinet.id}-${i}`,
                        patientId: patient.id,
                        doctorId: doctor.id,
                        cabinetId: cabinet.id,
                        date: new Date(date),
                        startTime,
                        endTime,
                        procedure: randomItem(procedures),
                        status: randomItem(statuses),
                        color: randomItem(colors),
                    });
                }

                currentHour = endHour + (Math.random() > 0.7 ? 0.5 : 0); // іноді невеликий перерив
            }
        });
    }

    return appointmentsList.sort((a, b) => {
        const dateCompare = a.date.getTime() - b.date.getTime();
        if (dateCompare !== 0) return dateCompare;
        return a.startTime.localeCompare(b.startTime);
    });
}

export const appointments = generateAppointments(patients, doctors);

// Хелпер для отримання пацієнта за ID
export function getPatientById(id: string): Patient | undefined {
    return patients.find(p => p.id === id);
}

// Хелпер для отримання лікаря за ID
export function getDoctorById(id: string): Doctor | undefined {
    return doctors.find(d => d.id === id);
}

// Хелпер для отримання записів на певну дату
export function getAppointmentsByDate(date: Date): Appointment[] {
    return appointments.filter(apt =>
        apt.date.toDateString() === date.toDateString()
    );
}

// Хелпер для групування пацієнтів за першою літерою прізвища
export function getPatientsByAlphabet(): Record<string, Patient[]> {
    const grouped: Record<string, Patient[]> = {};

    patients.forEach(patient => {
        const letter = patient.lastName.charAt(0).toUpperCase();
        if (!grouped[letter]) {
            grouped[letter] = [];
        }
        grouped[letter].push(patient);
    });

    return grouped;
}
