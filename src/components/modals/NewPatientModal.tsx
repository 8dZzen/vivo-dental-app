import { useState } from 'react';
import { X, User, Phone, Calendar, Camera } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface NewPatientModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

export function NewPatientModal({ isOpen, onClose, onSuccess }: NewPatientModalProps) {
    const { addPatient } = useData();

    const [formData, setFormData] = useState({
        lastName: '',
        firstName: '',
        patronymic: '',
        birthDate: '',
        phone: '+380',
        email: '',
        address: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    if (!isOpen) return null;

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Прізвище обов\'язкове';
        }
        if (!formData.firstName.trim()) {
            newErrors.firstName = 'Ім\'я обов\'язкове';
        }
        if (!formData.phone || formData.phone.length < 10) {
            newErrors.phone = 'Введіть номер телефону';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        addPatient({
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            patronymic: formData.patronymic.trim() || undefined,
            birthDate: formData.birthDate ? new Date(formData.birthDate) : new Date(1990, 0, 1),
            phone: formData.phone,
            email: formData.email || undefined,
            address: formData.address || undefined,
        });

        // Reset form
        setFormData({
            lastName: '',
            firstName: '',
            patronymic: '',
            birthDate: '',
            phone: '+380',
            email: '',
            address: '',
        });
        setErrors({});

        onSuccess?.();
        onClose();
    };

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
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
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl mx-4 max-h-[90vh] overflow-hidden animate-scale-in">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-500 to-green-600">
                    <h2 className="text-xl font-semibold text-white">Новий пацієнт</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X size={20} className="text-white" />
                    </button>
                </div>

                {/* Content */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-140px)]">
                    {/* Фото */}
                    <div className="flex justify-center">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center border-4 border-white shadow-lg">
                                <User size={40} className="text-gray-400" />
                            </div>
                            <button
                                type="button"
                                className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-md transition-colors"
                            >
                                <Camera size={16} />
                            </button>
                        </div>
                    </div>

                    {/* ПІБ */}
                    <div className="grid grid-cols-1 gap-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                                Прізвище <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.lastName}
                                onChange={(e) => updateField('lastName', e.target.value)}
                                placeholder="Введіть прізвище"
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.lastName ? 'border-red-500' : 'border-gray-200'
                                    }`}
                            />
                            {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                                    Ім'я <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.firstName}
                                    onChange={(e) => updateField('firstName', e.target.value)}
                                    placeholder="Введіть ім'я"
                                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.firstName ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                />
                                {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                                    По батькові
                                </label>
                                <input
                                    type="text"
                                    value={formData.patronymic}
                                    onChange={(e) => updateField('patronymic', e.target.value)}
                                    placeholder="По батькові"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Дата народження та телефон */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
                                <Calendar size={16} />
                                Дата народження
                            </label>
                            <input
                                type="date"
                                value={formData.birthDate}
                                onChange={(e) => updateField('birthDate', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
                                <Phone size={16} />
                                Телефон <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => updateField('phone', e.target.value)}
                                placeholder="+380"
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.phone ? 'border-red-500' : 'border-gray-200'
                                    }`}
                            />
                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                            Email
                        </label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            placeholder="email@example.com"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                    </div>

                    {/* Адреса */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                            Адреса
                        </label>
                        <input
                            type="text"
                            value={formData.address}
                            onChange={(e) => updateField('address', e.target.value)}
                            placeholder="Місто, вулиця, будинок"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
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
                        Додати пацієнта
                    </button>
                </div>
            </div>
        </div>
    );
}
