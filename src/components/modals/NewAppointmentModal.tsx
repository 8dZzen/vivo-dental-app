import { useState } from 'react';
import { X, Calendar, Clock, User, Stethoscope } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useData } from '../../context/DataContext';
import type { Appointment } from '../../types';

interface NewAppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultDate?: Date;
    defaultTime?: string;
    defaultCabinetId?: string;
    appointment?: Appointment | null; // For editing
    onSuccess?: () => void;
}

export function NewAppointmentModal({
    isOpen,
    onClose,
    defaultDate,
    defaultTime,
    defaultCabinetId,
    appointment,
    onSuccess
}: NewAppointmentModalProps) {
    const { patients, doctors, cabinets, addAppointment, updateAppointment, selectedDate } = useData();

    // Initialize state from appointment (edit mode) or defaults (create mode)
    const isEditMode = !!appointment;

    const [selectedPatient, setSelectedPatient] = useState<string>('');
    const [selectedDoctor, setSelectedDoctor] = useState<string>(doctors[0]?.id || '');
    const [selectedCabinet, setSelectedCabinet] = useState<string>('');
    const [startTime, setStartTime] = useState<string>('09:00');
    const [endTime, setEndTime] = useState<string>('10:00');
    const [procedure, setProcedure] = useState<string>('Консультація');
    const [patientSearch, setPatientSearch] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Reset/Init form when modal opens or appointment changes
    useState(() => {
        if (appointment) {
            setSelectedPatient(appointment.patientId);
            const patient = patients.find(p => p.id === appointment.patientId);
            if (patient) setPatientSearch(patient.fullName);

            setSelectedDoctor(appointment.doctorId);
            setSelectedCabinet(appointment.cabinetId);
            setStartTime(appointment.startTime);
            setEndTime(appointment.endTime);
            setProcedure(appointment.procedure);
        } else {
            // Defaults
            setSelectedCabinet(defaultCabinetId || cabinets[0]?.id || '');
            setStartTime(defaultTime || '09:00');
            // Reset other fields if needed, but setState initial value handles it for first render.
            // For subsequent opens, we rely on the useEffect below.
        }
    });

    // Effect to update state when isOpen changes or appointment changes
    // This handles switching between Create and Edit modes and resetting form
    const [prevIsOpen, setPrevIsOpen] = useState(false);
    if (isOpen !== prevIsOpen) {
        setPrevIsOpen(isOpen);
        if (isOpen) {
            if (appointment) {
                // Edit mode
                setSelectedPatient(appointment.patientId);
                const patient = patients.find(p => p.id === appointment.patientId);
                if (patient) setPatientSearch(patient.fullName);
                else setPatientSearch(''); // Should imply loading or error if patient not found

                setSelectedDoctor(appointment.doctorId);
                setSelectedCabinet(appointment.cabinetId);
                setStartTime(appointment.startTime);
                setEndTime(appointment.endTime);
                setProcedure(appointment.procedure);
            } else {
                // Create mode
                setSelectedPatient('');
                setPatientSearch('');
                setSelectedDoctor(doctors[0]?.id || '');
                setSelectedCabinet(defaultCabinetId || cabinets[0]?.id || '');
                setStartTime(defaultTime || '09:00');

                // Recalculate end time for default start time
                const start = defaultTime || '09:00';
                const [h, m] = start.split(':').map(Number);
                const endH = h + 1;
                setEndTime(`${String(endH).padStart(2, '0')}:${String(m).padStart(2, '0')}`);

                setProcedure('Консультація');
            }
            setErrors({});
        }
    }

    if (!isOpen) return null;

    const date = appointment ? new Date(appointment.date) : (defaultDate || selectedDate);

    const filteredPatients = patients.filter(p =>
        p.fullName.toLowerCase().includes(patientSearch.toLowerCase()) ||
        p.cardNumber.includes(patientSearch) ||
        p.phone.includes(patientSearch)
    );

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!selectedPatient) {
            newErrors.patient = 'Оберіть пацієнта';
        }
        if (!selectedDoctor) {
            newErrors.doctor = 'Оберіть лікаря';
        }
        if (!startTime || !endTime) {
            newErrors.time = 'Вкажіть час';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        if (isEditMode && appointment) {
            updateAppointment(appointment.id, {
                patientId: selectedPatient,
                doctorId: selectedDoctor,
                cabinetId: selectedCabinet,
                date: date, // Keep original date or updated if we support date change (currently UI shows date but doesn't allow changing it easily in Edit mode?) 
                // Wait, date display is just `date`. If user wants to change date, they usually move the appointment or drag/drop (not implemented). 
                // For now we preserve date.
                startTime,
                endTime,
                procedure,
            });
        } else {
            addAppointment({
                patientId: selectedPatient,
                doctorId: selectedDoctor,
                cabinetId: selectedCabinet,
                date: date,
                startTime,
                endTime,
                procedure,
                status: 'confirmed',
                color: '#E3F2FD',
            });
        }

        onSuccess?.();
        onClose();
    };

    // Update end time when start time changes
    const handleStartTimeChange = (time: string) => {
        setStartTime(time);
        // Only auto-update end time in create mode or if end time is invalid?
        // Let's keep the auto-update behavior as convenience
        const [hours, mins] = time.split(':').map(Number);
        const endHours = hours + 1;
        if (endHours <= 20) {
            setEndTime(`${String(endHours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-hidden animate-scale-in">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Новий запис</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* Content */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-140px)]">
                    {/* Дата */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <Calendar size={16} />
                            Дата
                        </label>
                        <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-700">
                            {date.toLocaleDateString('uk-UA', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                        </div>
                    </div>

                    {/* Час */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                                <Clock size={16} />
                                Початок
                            </label>
                            <input
                                type="time"
                                value={startTime}
                                onChange={(e) => handleStartTimeChange(e.target.value)}
                                min="08:00"
                                max="19:00"
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                                Кінець
                            </label>
                            <input
                                type="time"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                min={startTime}
                                max="20:00"
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                    </div>

                    {/* Пацієнт */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <User size={16} />
                            Пацієнт <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Пошук пацієнта за ім'ям, телефоном..."
                            value={patientSearch}
                            onChange={(e) => setPatientSearch(e.target.value)}
                            className={cn(
                                "w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 mb-2",
                                errors.patient ? 'border-red-500' : 'border-gray-200'
                            )}
                        />
                        {errors.patient && <p className="text-red-500 text-xs mb-2">{errors.patient}</p>}

                        {patientSearch && (
                            <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-lg">
                                {filteredPatients.length === 0 ? (
                                    <div className="px-4 py-3 text-gray-500 text-center">Пацієнтів не знайдено</div>
                                ) : (
                                    filteredPatients.slice(0, 5).map(patient => (
                                        <button
                                            key={patient.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedPatient(patient.id);
                                                setPatientSearch(patient.fullName);
                                                setErrors(prev => ({ ...prev, patient: '' }));
                                            }}
                                            className={cn(
                                                "w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors",
                                                selectedPatient === patient.id && "bg-green-50"
                                            )}
                                        >
                                            <div className="font-medium text-gray-900">{patient.fullName}</div>
                                            <div className="text-sm text-gray-500">
                                                Картка: {patient.cardNumber} • {patient.phone}
                                            </div>
                                        </button>
                                    ))
                                )}
                            </div>
                        )}

                        {selectedPatient && !patientSearch.includes(patients.find(p => p.id === selectedPatient)?.fullName || '') && (
                            <div className="mt-2 px-3 py-2 bg-green-50 rounded-lg text-sm text-green-700">
                                Обрано: {patients.find(p => p.id === selectedPatient)?.fullName}
                            </div>
                        )}
                    </div>

                    {/* Лікар */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <Stethoscope size={16} />
                            Лікар
                        </label>
                        <select
                            value={selectedDoctor}
                            onChange={(e) => setSelectedDoctor(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                            {doctors.map(doctor => (
                                <option key={doctor.id} value={doctor.id}>
                                    {doctor.fullName} - {doctor.specialty}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Кабінет */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                            Кабінет
                        </label>
                        <div className="flex gap-2">
                            {cabinets.map(cabinet => (
                                <button
                                    key={cabinet.id}
                                    type="button"
                                    onClick={() => setSelectedCabinet(cabinet.id)}
                                    className={cn(
                                        "flex-1 px-4 py-3 rounded-lg border-2 transition-all",
                                        selectedCabinet === cabinet.id
                                            ? "border-green-500 bg-green-50"
                                            : "border-gray-200 hover:border-gray-300"
                                    )}
                                >
                                    {cabinet.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Процедура */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                            Процедура
                        </label>
                        <select
                            value={procedure}
                            onChange={(e) => setProcedure(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                            <option>Консультація</option>
                            <option>Профілактичний огляд</option>
                            <option>Гігієна порожнини рота</option>
                            <option>Лікування карієсу</option>
                            <option>Пломбування</option>
                            <option>Відбілювання</option>
                            <option>Видалення зуба</option>
                            <option>Протезування</option>
                            <option>Ортодонтія</option>
                        </select>
                    </div>
                </form>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2.5 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                        Скасувати
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
                    >
                        Створити запис
                    </button>
                </div>
            </div>
        </div>
    );
}
