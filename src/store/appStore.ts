// Zustand store для стану додатку ViVo Dental

import { create } from 'zustand';
import type { Doctor, Patient, Appointment, Cabinet } from '../types';
import { doctors, patients, appointments, cabinets, getAppointmentsByDate } from '../data/mockData';

interface AppState {
    // Дані
    doctors: Doctor[];
    patients: Patient[];
    appointments: Appointment[];
    cabinets: Cabinet[];

    // UI стан
    selectedDate: Date;
    selectedCabinetId: string | null;
    selectedDoctorId: string | null;
    currentView: 'schedule' | 'patients' | 'reports' | 'settings';
    searchQuery: string;

    // Дії
    setSelectedDate: (date: Date) => void;
    setSelectedCabinet: (cabinetId: string | null) => void;
    setSelectedDoctor: (doctorId: string | null) => void;
    setCurrentView: (view: AppState['currentView']) => void;
    setSearchQuery: (query: string) => void;

    // Селектори
    getAppointmentsForSelectedDate: () => Appointment[];
    getFilteredPatients: () => Patient[];
}

export const useAppStore = create<AppState>((set, get) => ({
    // Ініціалізація даних
    doctors,
    patients,
    appointments,
    cabinets,

    // Початковий стан UI
    selectedDate: new Date(),
    selectedCabinetId: null,
    selectedDoctorId: null,
    currentView: 'schedule',
    searchQuery: '',

    // Дії
    setSelectedDate: (date) => set({ selectedDate: date }),
    setSelectedCabinet: (cabinetId) => set({ selectedCabinetId: cabinetId }),
    setSelectedDoctor: (doctorId) => set({ selectedDoctorId: doctorId }),
    setCurrentView: (view) => set({ currentView: view }),
    setSearchQuery: (query) => set({ searchQuery: query }),

    // Селектори
    getAppointmentsForSelectedDate: () => {
        const state = get();
        let filtered = getAppointmentsByDate(state.selectedDate);

        if (state.selectedCabinetId) {
            filtered = filtered.filter(apt => apt.cabinetId === state.selectedCabinetId);
        }

        if (state.selectedDoctorId) {
            filtered = filtered.filter(apt => apt.doctorId === state.selectedDoctorId);
        }

        return filtered;
    },

    getFilteredPatients: () => {
        const state = get();
        const query = state.searchQuery.toLowerCase().trim();

        if (!query) return state.patients;

        return state.patients.filter(patient =>
            patient.fullName.toLowerCase().includes(query) ||
            patient.phone.includes(query) ||
            patient.cardNumber.includes(query)
        );
    },
}));
