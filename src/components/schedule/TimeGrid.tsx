import { useEffect, useState } from 'react';
import { cn } from '../../lib/utils';
import type { Appointment, Cabinet } from '../../types';
import { AppointmentCard } from './AppointmentCard';
import { useData } from '../../context/DataContext';

interface TimeGridProps {
    appointments: Appointment[];
    cabinets: Cabinet[];
    selectedCabinetId?: string | null;
    onAppointmentClick?: (appointment: Appointment) => void;
    onEmptyCellClick?: (hour: number, cabinetId: string) => void;
    onEditAppointment?: (appointment: Appointment) => void;
}

const HOUR_HEIGHT = 60; // pixels per hour
const START_HOUR = 8;
const END_HOUR = 20;

// Генеруємо часові слоти
const timeSlots = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => {
    const hour = START_HOUR + i;
    return {
        hour,
        label: `${String(hour).padStart(2, '0')}:00`,
    };
});

function parseTime(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours + minutes / 60;
}

function getAppointmentStyle(appointment: Appointment): React.CSSProperties {
    const startTime = parseTime(appointment.startTime);
    const endTime = parseTime(appointment.endTime);
    const duration = endTime - startTime;

    const top = (startTime - START_HOUR) * HOUR_HEIGHT + 40; // +40 for headers
    const height = Math.max(duration * HOUR_HEIGHT - 4, 30); // minimum 30px

    return {
        top: `${top}px`,
        height: `${height}px`,
    };
}

export function TimeGrid({
    appointments,
    cabinets,
    selectedCabinetId,
    onAppointmentClick,
    onEmptyCellClick,
    onEditAppointment
}: TimeGridProps) {
    const { doctors } = useData();
    const [currentTime, setCurrentTime] = useState(new Date());

    // Оновлювати поточний час
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000); // оновлювати щохвилини

        return () => clearInterval(interval);
    }, []);

    // Позиція маркера часу
    const currentHour = currentTime.getHours() + currentTime.getMinutes() / 60;
    const showTimeMarker = currentHour >= START_HOUR && currentHour <= END_HOUR;
    const timeMarkerPosition = showTimeMarker
        ? (currentHour - START_HOUR) * HOUR_HEIGHT + 40
        : null;

    // Фільтрувати кабінети якщо вибрано конкретний
    const displayCabinets = selectedCabinetId
        ? cabinets.filter(c => c.id === selectedCabinetId)
        : cabinets;

    // Групувати записи по кабінетах
    const appointmentsByCabinet = displayCabinets.reduce((acc, cabinet) => {
        acc[cabinet.id] = appointments.filter(apt => apt.cabinetId === cabinet.id);
        return acc;
    }, {} as Record<string, Appointment[]>);

    const gridHeight = (END_HOUR - START_HOUR) * HOUR_HEIGHT + 40;

    // Check if time slot is occupied
    const isSlotOccupied = (hour: number, cabinetId: string) => {
        const cabinetAppts = appointmentsByCabinet[cabinetId] || [];
        return cabinetAppts.some(apt => {
            const startHour = parseTime(apt.startTime);
            const endHour = parseTime(apt.endTime);
            return hour >= startHour && hour < endHour;
        });
    };

    return (
        <div className="flex-1 overflow-auto bg-white rounded-lg border border-gray-200">
            <div className="flex relative" style={{ minHeight: `${gridHeight}px` }}>
                {/* Колонка з часом */}
                <div className="w-16 flex-shrink-0 border-r border-gray-200 bg-gray-50">
                    <div className="h-[40px] border-b border-gray-200" /> {/* Header spacer */}
                    {timeSlots.map(({ hour, label }) => (
                        <div
                            key={hour}
                            className="h-[60px] px-2 text-right text-xs text-gray-400 flex items-start justify-end"
                            style={{ transform: 'translateY(-8px)' }}
                        >
                            {label}
                        </div>
                    ))}
                </div>

                {/* Маркер поточного часу - тільки в лівій частині */}
                {timeMarkerPosition !== null && (
                    <div
                        className="absolute left-0 w-16 z-30 flex items-center justify-end pr-1"
                        style={{ top: `${timeMarkerPosition}px` }}
                    >
                        <span className="text-xs font-medium text-red-500 bg-white px-1 rounded">
                            {currentTime.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                )}

                {/* Колонки кабінетів */}
                <div className="flex-1 flex relative">
                    {/* Лінія поточного часу */}
                    {timeMarkerPosition !== null && (
                        <div
                            className="absolute left-0 right-0 flex items-center z-20 pointer-events-none"
                            style={{ top: `${timeMarkerPosition}px` }}
                        >
                            <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-white shadow-sm -ml-1.5" />
                            <div className="flex-1 h-[2px] bg-red-500 opacity-60" />
                        </div>
                    )}

                    {displayCabinets.map((cabinet, idx) => {
                        const cabinetAppointments = appointmentsByCabinet[cabinet.id] || [];
                        // Знайти головного лікаря для кабінету
                        const mainDoctor = cabinetAppointments.length > 0
                            ? doctors.find(d => d.id === cabinetAppointments[0].doctorId)
                            : null;

                        return (
                            <div
                                key={cabinet.id}
                                className={cn(
                                    'flex-1 min-w-[280px] relative',
                                    idx < displayCabinets.length - 1 && 'border-r border-gray-200'
                                )}
                            >
                                {/* Header кабінету */}
                                <div
                                    className="h-[40px] border-b border-gray-200 px-3 flex flex-col justify-center sticky top-0 z-10 dynamic-bg"
                                    style={{ backgroundColor: cabinet.color }}
                                >
                                    <span className="text-xs text-gray-600">{cabinet.name}</span>
                                    {mainDoctor && (
                                        <span className="text-sm font-medium text-gray-800 truncate">
                                            {mainDoctor.fullName}
                                        </span>
                                    )}
                                </div>

                                {/* Часові слоти (фон) - клікабельні */}
                                <div className="relative">
                                    {timeSlots.map(({ hour }) => {
                                        const occupied = isSlotOccupied(hour, cabinet.id);
                                        return (
                                            <div
                                                key={hour}
                                                onClick={() => !occupied && onEmptyCellClick?.(hour, cabinet.id)}
                                                className={cn(
                                                    "h-[60px] border-b border-gray-100 transition-colors",
                                                    !occupied && onEmptyCellClick && "hover:bg-green-50/50 dark:hover:bg-green-900/20 cursor-pointer group"
                                                )}
                                            >
                                                {!occupied && onEmptyCellClick && (
                                                    <div className="opacity-0 group-hover:opacity-100 h-full flex items-center justify-center transition-opacity">
                                                        <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">
                                                            + Додати запис
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Записи */}
                                {
                                    cabinetAppointments.map((appointment) => (
                                        <AppointmentCard
                                            key={appointment.id}
                                            appointment={appointment}
                                            style={getAppointmentStyle(appointment)}
                                            onClick={() => onAppointmentClick?.(appointment)}
                                            onEdit={() => onEditAppointment?.(appointment)}
                                        />
                                    ))
                                }
                            </div>
                        );
                    })}
                </div>
            </div>
        </div >
    );
}
