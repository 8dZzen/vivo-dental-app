// Типи даних для стоматологічного додатку ViVo Dental

export interface Doctor {
    id: string;
    firstName: string;
    lastName: string;
    patronymic?: string;
    fullName: string;
    specialty: string;
    avatar?: string;
    color: string;
}

export interface Patient {
    id: string;
    cardNumber: string;
    firstName: string;
    lastName: string;
    patronymic?: string;
    fullName: string;
    birthDate: Date;
    phone: string;
    email?: string;
    address?: string;
    lastVisit?: Date;
    messagesCount?: number;
    createdAt?: Date;
    isHighlighted?: boolean;
}

export type AppointmentStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'in-progress';

export interface Appointment {
    id: string;
    patientId: string;
    doctorId: string;
    cabinetId: string;
    date: Date;
    startTime: string; // "09:00"
    endTime: string;   // "10:00"
    procedure: string;
    status: AppointmentStatus;
    notes?: string;
    color?: string;
    isHighlighted?: boolean;
}

export interface Cabinet {
    id: string;
    name: string;
    color: string;
}

export interface Notification {
    id: string;
    message: string;
    type: 'success' | 'info' | 'warning' | 'error';
    createdAt: Date;
    read: boolean;
}

export interface TimeSlot {
    time: string;
    hour: number;
    minute: number;
}

export type ViewMode = 'day' | 'week' | 'month';

export type NavigationItem = {
    id: string;
    label: string;
    icon: string;
    path: string;
    badge?: number;
};

