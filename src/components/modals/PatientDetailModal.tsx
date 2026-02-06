import { useState, useEffect } from 'react';
import { X, User, Phone, Calendar, Mail, MapPin, Clock, FileText, Edit, Trash2, Save, ArrowLeft } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { DatePicker } from '../ui/DatePicker';
import type { Patient } from '../../types';

interface PatientDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    patient: Patient | null;
}

export function PatientDetailModal({ isOpen, onClose, patient }: PatientDetailModalProps) {
    const { appointments, doctors, deletePatient, updatePatient, addNotification } = useData();
    const [isEditMode, setIsEditMode] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        lastName: '',
        firstName: '',
        patronymic: '',
        phone: '',
        email: '',
        address: '',
        birthDate: ''
    });

    // Reset form when patient changes or modal opens
    useEffect(() => {
        if (patient) {
            setFormData({
                lastName: patient.lastName,
                firstName: patient.firstName,
                patronymic: patient.patronymic || '',
                phone: patient.phone,
                email: patient.email || '',
                address: patient.address || '',
                birthDate: patient.birthDate ? new Date(patient.birthDate).toISOString().split('T')[0] : ''
            });
            setIsEditMode(false);
        }
    }, [patient, isOpen]);

    if (!isOpen || !patient) return null;

    // Get patient's appointments
    const patientAppointments = appointments
        .filter(apt => apt.patientId === patient.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Format date
    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('uk-UA', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    // Calculate age
    const calculateAge = (birthDate: Date) => {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    };

    const handleDelete = () => {
        if (confirm(`Видалити пацієнта ${patient.fullName}?`)) {
            deletePatient(patient.id);
            addNotification(`Пацієнта ${patient.fullName} видалено`, 'warning');
            onClose();
        }
    };

    const handleSave = () => {
        updatePatient(patient.id, {
            lastName: formData.lastName,
            firstName: formData.firstName,
            patronymic: formData.patronymic || undefined,
            phone: formData.phone,
            email: formData.email || undefined,
            address: formData.address || undefined,
            birthDate: new Date(formData.birthDate)
        });
        addNotification('Дані пацієнта оновлено', 'success');
        setIsEditMode(false);
    };

    const handleInputChange = (field: keyof typeof formData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleCancel = () => {
        // Reset form data to original patient values
        setFormData({
            lastName: patient.lastName,
            firstName: patient.firstName,
            patronymic: patient.patronymic || '',
            phone: patient.phone,
            email: patient.email || '',
            address: patient.address || '',
            birthDate: patient.birthDate ? new Date(patient.birthDate).toISOString().split('T')[0] : ''
        });
        setIsEditMode(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden animate-scale-in">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-slate-700 bg-gradient-to-r from-blue-500 to-blue-600">
                    <h2 className="text-xl font-semibold text-white">
                        {isEditMode ? 'Редагування пацієнта' : 'Картка пацієнта'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X size={20} className="text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                    {isEditMode ? (
                        /* Edit Mode Form */
                        <div className="space-y-4">
                            {/* Name fields */}
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Прізвище *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.lastName}
                                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Ім'я *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.firstName}
                                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        По батькові
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.patronymic}
                                        onChange={(e) => handleInputChange('patronymic', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                    />
                                </div>
                            </div>

                            {/* Birth date */}
                            <div>
                                <DatePicker
                                    label="Дата народження"
                                    value={formData.birthDate}
                                    onChange={(val) => handleInputChange('birthDate', val)}
                                    required
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Телефон *
                                </label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => handleInputChange('phone', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                />
                            </div>

                            {/* Address */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Адреса
                                </label>
                                <input
                                    type="text"
                                    value={formData.address}
                                    onChange={(e) => handleInputChange('address', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                />
                            </div>
                        </div>
                    ) : (
                        /* View Mode */
                        <>
                            {/* Patient Info Header */}
                            <div className="flex items-start gap-5 mb-6">
                                <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                                    <User size={36} className="text-blue-500 dark:text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                        {patient.fullName}
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        Картка № {patient.cardNumber}
                                    </p>
                                    <div className="flex items-center gap-4 mt-3">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                                            <Calendar size={14} />
                                            {calculateAge(patient.birthDate)} років
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm">
                                            <Clock size={14} />
                                            {patientAppointments.length} записів
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                                    <Phone size={18} className="text-gray-400" />
                                    <div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400">Телефон</div>
                                        <div className="font-medium text-gray-900 dark:text-white">{patient.phone}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                                    <Calendar size={18} className="text-gray-400" />
                                    <div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400">Дата народження</div>
                                        <div className="font-medium text-gray-900 dark:text-white">
                                            {formatDate(patient.birthDate)}
                                        </div>
                                    </div>
                                </div>
                                {patient.email && (
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                                        <Mail size={18} className="text-gray-400" />
                                        <div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Email</div>
                                            <div className="font-medium text-gray-900 dark:text-white">{patient.email}</div>
                                        </div>
                                    </div>
                                )}
                                {patient.address && (
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                                        <MapPin size={18} className="text-gray-400" />
                                        <div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Адреса</div>
                                            <div className="font-medium text-gray-900 dark:text-white">{patient.address}</div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Appointments History */}
                            <div>
                                <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                                    <FileText size={16} />
                                    Історія записів
                                </h4>
                                {patientAppointments.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                        <Clock size={32} className="mx-auto mb-2 opacity-50" />
                                        <p>Записів немає</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2 max-h-48 overflow-y-auto">
                                        {patientAppointments.slice(0, 10).map(apt => {
                                            const doctor = doctors.find(d => d.id === apt.doctorId);
                                            const isPast = new Date(apt.date) < new Date();
                                            return (
                                                <div
                                                    key={apt.id}
                                                    className={`flex items-center justify-between p-3 rounded-lg border ${isPast
                                                        ? 'bg-gray-50 dark:bg-slate-700/50 border-gray-200 dark:border-slate-600'
                                                        : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className="w-1 h-10 rounded-full"
                                                            style={{ backgroundColor: doctor?.color || '#4CAF50' }}
                                                        />
                                                        <div>
                                                            <div className="font-medium text-gray-900 dark:text-white text-sm">
                                                                {apt.procedure}
                                                            </div>
                                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                                {doctor?.lastName} {doctor?.firstName?.charAt(0)}.
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                            {formatDate(apt.date)}
                                                        </div>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                                            {apt.startTime} - {apt.endTime}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {patientAppointments.length > 10 && (
                                            <div className="text-center text-sm text-gray-500 dark:text-gray-400 py-2">
                                                +{patientAppointments.length - 10} ще записів
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800">
                    {isEditMode ? (
                        <>
                            <button
                                onClick={handleCancel}
                                className="flex items-center gap-2 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            >
                                <ArrowLeft size={16} />
                                Назад
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
                            >
                                <Save size={16} />
                                Зберегти
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={handleDelete}
                                className="flex items-center gap-2 px-4 py-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                                <Trash2 size={16} />
                                Видалити
                            </button>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={onClose}
                                    className="px-5 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                >
                                    Закрити
                                </button>
                                <button
                                    onClick={() => setIsEditMode(true)}
                                    className="flex items-center gap-2 px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
                                >
                                    <Edit size={16} />
                                    Редагувати
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

