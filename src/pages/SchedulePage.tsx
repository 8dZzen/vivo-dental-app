import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { TimeGrid } from '../components/schedule/TimeGrid';
import { NewAppointmentModal } from '../components/modals/NewAppointmentModal';
import { useData } from '../context/DataContext';
import type { Cabinet, Appointment } from '../types';

// Форматування дати українською
function formatDateUk(date: Date): string {
    const days = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'п\'ятниця', 'субота'];
    const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
        'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];

    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];

    return `${day} ${month}, ${dayName.charAt(0).toUpperCase() + dayName.slice(1)}`;
}

export function SchedulePage() {
    const {
        selectedDate,
        setSelectedDate,
        cabinets,
        selectedCabinetId,
        setSelectedCabinet,
        getFilteredAppointments
    } = useData();

    const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);
    const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
    const [defaultTime, setDefaultTime] = useState<string>('09:00');
    const [defaultCabinet, setDefaultCabinet] = useState<string>('');

    const handleEditAppointment = (appointment: Appointment) => {
        setEditingAppointment(appointment);
        setIsNewAppointmentOpen(true);
    };

    const handleCloseModal = () => {
        setIsNewAppointmentOpen(false);
        setEditingAppointment(null);
    };

    const appointments = getFilteredAppointments();

    const goToToday = () => setSelectedDate(new Date());

    const goToPrevDay = () => {
        const prev = new Date(selectedDate);
        prev.setDate(prev.getDate() - 1);
        setSelectedDate(prev);
    };

    const goToNextDay = () => {
        const next = new Date(selectedDate);
        next.setDate(next.getDate() + 1);
        setSelectedDate(next);
    };

    const isToday = selectedDate.toDateString() === new Date().toDateString();

    const handleEmptyCellClick = (hour: number, cabinetId: string) => {
        setDefaultTime(`${String(hour).padStart(2, '0')}:00`);
        setDefaultCabinet(cabinetId);
        setIsNewAppointmentOpen(true);
    };

    const handleNewAppointmentClick = () => {
        setDefaultTime('09:00');
        setDefaultCabinet(cabinets[0]?.id || '');
        setIsNewAppointmentOpen(true);
    };

    return (
        <div className="h-full flex flex-col p-4">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4">
                {/* Дата навігація */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={goToPrevDay}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        onClick={goToToday}
                        className={cn(
                            'px-4 py-1.5 rounded-lg text-sm font-medium transition-colors',
                            isToday
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-200 dark:hover:bg-slate-600'
                        )}
                    >
                        Сьогодні
                    </button>

                    <button
                        onClick={goToNextDay}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ChevronRight size={20} />
                    </button>

                    <span className={cn(
                        'text-lg font-medium',
                        isToday ? 'text-green-600 dark:text-green-400' : 'text-gray-700 dark:text-gray-200'
                    )}>
                        {formatDateUk(selectedDate)}
                    </span>
                </div>

                {/* Фільтр кабінетів */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setSelectedCabinet(null)}
                        className={cn(
                            'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                            !selectedCabinetId
                                ? 'bg-gray-800 text-white dark:bg-white dark:text-gray-900'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-200 dark:hover:bg-slate-600'
                        )}
                    >
                        Всі
                    </button>
                    {cabinets.map((cabinet: Cabinet) => (
                        <button
                            key={cabinet.id}
                            onClick={() => setSelectedCabinet(cabinet.id)}
                            className={cn(
                                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                                selectedCabinetId === cabinet.id
                                    ? 'text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-200 dark:hover:bg-slate-600'
                            )}
                            style={selectedCabinetId === cabinet.id ? { backgroundColor: '#4CAF50' } : {}}
                        >
                            {cabinet.name}
                        </button>
                    ))}

                    <button
                        onClick={handleNewAppointmentClick}
                        className="ml-2 p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </div>

            {/* Time Grid */}
            <TimeGrid
                appointments={appointments}
                cabinets={cabinets}
                selectedCabinetId={selectedCabinetId}
                onEmptyCellClick={handleEmptyCellClick}
                onEditAppointment={handleEditAppointment}
            />

            {/* New Appointment Modal */}
            <NewAppointmentModal
                isOpen={isNewAppointmentOpen}
                onClose={handleCloseModal}
                defaultDate={selectedDate}
                defaultTime={defaultTime}
                defaultCabinetId={defaultCabinet}
                appointment={editingAppointment}
            />
        </div>
    );
}
