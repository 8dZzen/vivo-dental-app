import { cn, getInitials, getAvatarColor } from '../../lib/utils';
import type { Patient } from '../../types';
import { MessageCircle, Phone, Calendar } from 'lucide-react';

interface PatientRowProps {
    patient: Patient;
    onClick?: () => void;
    isHighlighted?: boolean;
}

export function PatientRow({ patient, onClick, isHighlighted }: PatientRowProps) {
    const calculateAge = (birthDate: Date): number => {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    };

    const formatPhone = (phone: string): string => {
        return phone;
    };

    return (
        <div
            onClick={onClick}
            className={cn(
                "flex items-center gap-4 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors",
                isHighlighted && "bg-green-50 hover:bg-green-100"
            )}
        >
            {/* Avatar */}
            <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-medium text-sm flex-shrink-0"
                style={{ backgroundColor: getAvatarColor(patient.fullName) }}
            >
                {getInitials(patient.fullName)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <h3 className="font-medium text-gray-900 truncate">{patient.fullName}</h3>
                    {patient.messagesCount && patient.messagesCount > 0 && (
                        <span className="flex items-center gap-1 text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                            <MessageCircle size={10} />
                            {patient.messagesCount}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                        <Phone size={12} />
                        {formatPhone(patient.phone)}
                    </span>
                    <span>•</span>
                    <span>{calculateAge(patient.birthDate)} років</span>
                </div>
            </div>

            {/* Card number */}
            <div className="text-right flex-shrink-0">
                <div className="text-sm font-medium text-gray-700">
                    Картка #{patient.cardNumber}
                </div>
                {patient.lastVisit && (
                    <div className="text-xs text-gray-400 flex items-center gap-1 justify-end">
                        <Calendar size={10} />
                        {new Date(patient.lastVisit).toLocaleDateString('uk-UA')}
                    </div>
                )}
            </div>
        </div>
    );
}
