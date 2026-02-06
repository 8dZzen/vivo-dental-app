import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Patient, Appointment, Doctor, Cabinet, Notification } from '../types';
import { doctors, cabinets, generateAppointments } from '../data/mockData';

// Генератор ID
const generateId = () => `id-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Генератор номера картки
const generateCardNumber = () => {
    const num = Math.floor(Math.random() * 900000) + 100000;
    return `VD-${num}`;
};

// Українські імена для генерації
const ukrainianFirstNamesMale = [
    'Олександр', 'Андрій', 'Максим', 'Дмитро', 'Артем', 'Іван', 'Михайло',
    'Владислав', 'Євген', 'Богдан', 'Тарас', 'Василь', 'Петро', 'Сергій'
];

const ukrainianFirstNamesFemale = [
    'Анастасія', 'Марія', 'Софія', 'Вікторія', 'Олена', 'Наталія', 'Юлія',
    'Катерина', 'Дарина', 'Аліна', 'Ірина', 'Тетяна', 'Оксана', 'Людмила'
];

const ukrainianLastNames = [
    'Шевченко', 'Бондаренко', 'Коваленко', 'Бойко', 'Ткаченко', 'Кравченко',
    'Олійник', 'Шевчук', 'Поліщук', 'Бондар', 'Ткачук', 'Мельник', 'Сидоренко'
];

const ukrainianPatronymicsMale = [
    'Олександрович', 'Андрійович', 'Іванович', 'Петрович', 'Миколайович', 'Сергійович'
];

const ukrainianPatronymicsFemale = [
    'Олександрівна', 'Андріївна', 'Іванівна', 'Петрівна', 'Миколаївна', 'Сергіївна'
];

// Генерація фейкового пацієнта
function generatePatient(index: number): Patient {
    const isMale = Math.random() > 0.5;
    const firstName = isMale
        ? ukrainianFirstNamesMale[Math.floor(Math.random() * ukrainianFirstNamesMale.length)]
        : ukrainianFirstNamesFemale[Math.floor(Math.random() * ukrainianFirstNamesFemale.length)];
    const lastName = ukrainianLastNames[Math.floor(Math.random() * ukrainianLastNames.length)];
    const patronymic = isMale
        ? ukrainianPatronymicsMale[Math.floor(Math.random() * ukrainianPatronymicsMale.length)]
        : ukrainianPatronymicsFemale[Math.floor(Math.random() * ukrainianPatronymicsFemale.length)];

    const birthYear = 1950 + Math.floor(Math.random() * 55);
    const birthMonth = Math.floor(Math.random() * 12);
    const birthDay = 1 + Math.floor(Math.random() * 28);

    return {
        id: `patient-${index}`,
        firstName,
        lastName,
        patronymic,
        fullName: `${lastName} ${firstName} ${patronymic}`,
        birthDate: new Date(birthYear, birthMonth, birthDay),
        phone: `+380${Math.floor(Math.random() * 900000000 + 100000000)}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@gmail.com`,
        cardNumber: generateCardNumber(),
        address: 'м. Київ',
        createdAt: new Date(),
        messagesCount: Math.floor(Math.random() * 5),
    };
}

// Початкові дані
const initialPatients: Patient[] = Array.from({ length: 30 }, (_, i) =>
    generatePatient(i + 1)
).sort((a, b) => a.lastName.localeCompare(b.lastName, 'uk'));

const initialAppointments = generateAppointments(initialPatients, doctors);

// Interface для контексту
interface DataContextType {
    // Дані
    patients: Patient[];
    appointments: Appointment[];
    doctors: Doctor[];
    cabinets: Cabinet[];
    notifications: Notification[];

    // Фільтри
    searchQuery: string;
    selectedDate: Date;
    selectedCabinetId: string | null;
    currentView: 'schedule' | 'patients' | 'reports' | 'settings';

    // Actions - Patients
    addPatient: (patient: Omit<Patient, 'id' | 'cardNumber' | 'createdAt' | 'fullName' | 'messagesCount'>) => Patient;
    updatePatient: (id: string, data: Partial<Patient>) => void;
    deletePatient: (id: string) => void;
    getPatientById: (id: string) => Patient | undefined;

    // Actions - Appointments
    addAppointment: (appointment: Omit<Appointment, 'id'>) => Appointment;
    updateAppointment: (id: string, data: Partial<Appointment>) => void;
    deleteAppointment: (id: string) => void;
    getAppointmentsByDate: (date: Date) => Appointment[];

    // Actions - UI State
    setSearchQuery: (query: string) => void;
    setSelectedDate: (date: Date) => void;
    setSelectedCabinet: (id: string | null) => void;
    setCurrentView: (view: 'schedule' | 'patients' | 'reports' | 'settings') => void;

    // Actions - Notifications
    addNotification: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
    clearNotifications: () => void;
    clearAllData: () => void;

    // Computed
    getFilteredPatients: () => Patient[];
    getFilteredAppointments: () => Appointment[];
    getUniqueProcedures: () => { procedure: string; count: number }[];
    getAppointmentsByProcedure: (procedure: string) => Appointment[];
    getPatientsByProcedure: (procedure: string) => Patient[];
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
    // State
    const [patients, setPatients] = useState<Patient[]>(initialPatients);
    const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // UI State
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedCabinetId, setSelectedCabinet] = useState<string | null>(null);
    const [currentView, setCurrentView] = useState<'schedule' | 'patients' | 'reports' | 'settings'>('schedule');

    // Patient Actions
    const addPatient = useCallback((patientData: Omit<Patient, 'id' | 'cardNumber' | 'createdAt' | 'fullName' | 'messagesCount'>): Patient => {
        const newPatient: Patient = {
            ...patientData,
            id: generateId(),
            cardNumber: generateCardNumber(),
            fullName: `${patientData.lastName} ${patientData.firstName} ${patientData.patronymic || ''}`.trim(),
            createdAt: new Date(),
            messagesCount: 0,
        };

        setPatients(prev => [...prev, newPatient].sort((a, b) => a.lastName.localeCompare(b.lastName, 'uk')));

        // Додати сповіщення
        setNotifications(prev => [{
            id: generateId(),
            message: `Створено пацієнта: ${newPatient.fullName}`,
            type: 'success',
            createdAt: new Date(),
            read: false,
        }, ...prev]);

        return newPatient;
    }, []);

    const updatePatient = useCallback((id: string, data: Partial<Patient>) => {
        setPatients(prev => prev.map(p =>
            p.id === id ? { ...p, ...data, fullName: `${data.lastName || p.lastName} ${data.firstName || p.firstName} ${data.patronymic || p.patronymic || ''}`.trim() } : p
        ));
    }, []);

    const deletePatient = useCallback((id: string) => {
        const patient = patients.find(p => p.id === id);
        setPatients(prev => prev.filter(p => p.id !== id));
        setAppointments(prev => prev.filter(a => a.patientId !== id));

        if (patient) {
            setNotifications(prev => [{
                id: generateId(),
                message: `Видалено пацієнта: ${patient.fullName}`,
                type: 'warning',
                createdAt: new Date(),
                read: false,
            }, ...prev]);
        }
    }, [patients]);

    const getPatientById = useCallback((id: string) => {
        return patients.find(p => p.id === id);
    }, [patients]);

    // Appointment Actions
    const addAppointment = useCallback((appointmentData: Omit<Appointment, 'id'>): Appointment => {
        const newAppointment: Appointment = {
            ...appointmentData,
            id: generateId(),
        };

        setAppointments(prev => [...prev, newAppointment]);

        const patient = patients.find(p => p.id === appointmentData.patientId);
        setNotifications(prev => [{
            id: generateId(),
            message: `Новий запис: ${patient?.fullName || 'Пацієнт'} о ${appointmentData.startTime}`,
            type: 'info',
            createdAt: new Date(),
            read: false,
        }, ...prev]);

        return newAppointment;
    }, [patients]);

    const updateAppointment = useCallback((id: string, data: Partial<Appointment>) => {
        setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
    }, []);

    const deleteAppointment = useCallback((id: string) => {
        setAppointments(prev => prev.filter(a => a.id !== id));
    }, []);

    const getAppointmentsByDate = useCallback((date: Date) => {
        return appointments.filter(a => {
            const aptDate = new Date(a.date);
            return aptDate.toDateString() === date.toDateString();
        });
    }, [appointments]);

    // Notifications
    const addNotification = useCallback((message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
        setNotifications(prev => [{
            id: generateId(),
            message,
            type,
            createdAt: new Date(),
            read: false,
        }, ...prev]);
    }, []);

    const clearNotifications = useCallback(() => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }, []);

    const clearAllData = useCallback(() => {
        setPatients([]);
        setAppointments([]);
        setNotifications([]);
        addNotification('Всі дані успішно видалено', 'warning');
    }, []);

    // Computed - Filtered patients
    const getFilteredPatients = useCallback(() => {
        if (!searchQuery.trim()) return patients;

        const query = searchQuery.toLowerCase();
        return patients.filter(p =>
            p.fullName.toLowerCase().includes(query) ||
            p.phone.includes(query) ||
            p.cardNumber.toLowerCase().includes(query)
        );
    }, [patients, searchQuery]);

    // Computed - Filtered appointments (by date and search)
    const getFilteredAppointments = useCallback(() => {
        let filtered = appointments.filter(a => {
            const aptDate = new Date(a.date);
            return aptDate.toDateString() === selectedDate.toDateString();
        });

        if (selectedCabinetId) {
            filtered = filtered.filter(a => a.cabinetId === selectedCabinetId);
        }

        // Підсвічування за пошуком
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.map(apt => {
                const patient = patients.find(p => p.id === apt.patientId);
                const isHighlighted = patient?.fullName.toLowerCase().includes(query) ||
                    patient?.phone.includes(query);
                return { ...apt, isHighlighted };
            });
        }

        return filtered;
    }, [appointments, selectedDate, selectedCabinetId, searchQuery, patients]);

    // Get unique procedures with counts
    const getUniqueProcedures = useCallback(() => {
        const procedureCounts: Record<string, number> = {};
        appointments.forEach(apt => {
            if (apt.procedure) {
                procedureCounts[apt.procedure] = (procedureCounts[apt.procedure] || 0) + 1;
            }
        });
        return Object.entries(procedureCounts)
            .map(([procedure, count]) => ({ procedure, count }))
            .sort((a, b) => b.count - a.count);
    }, [appointments]);

    // Get appointments by procedure
    const getAppointmentsByProcedure = useCallback((procedure: string) => {
        return appointments.filter(apt => apt.procedure === procedure);
    }, [appointments]);

    // Get patients who have appointments for a specific procedure
    const getPatientsByProcedure = useCallback((procedure: string) => {
        const patientIds = new Set(
            appointments
                .filter(apt => apt.procedure === procedure)
                .map(apt => apt.patientId)
        );
        return patients.filter(p => patientIds.has(p.id));
    }, [appointments, patients]);

    const value: DataContextType = {
        patients,
        appointments,
        doctors,
        cabinets,
        notifications,
        searchQuery,
        selectedDate,
        selectedCabinetId,
        currentView,
        addPatient,
        updatePatient,
        deletePatient,
        getPatientById,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        getAppointmentsByDate,
        setSearchQuery,
        setSelectedDate,
        setSelectedCabinet,
        setCurrentView,
        addNotification,
        clearNotifications,
        clearAllData,
        getFilteredPatients,
        getFilteredAppointments,
        getUniqueProcedures,
        getAppointmentsByProcedure,
        getPatientsByProcedure,
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}
