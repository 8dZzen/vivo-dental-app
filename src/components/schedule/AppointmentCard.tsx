import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';
import type { Appointment } from '../../types';
import { MoreHorizontal, Stethoscope, Clock, FileText, Edit, Trash2, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface AppointmentCardProps {
    appointment: Appointment;
    style?: React.CSSProperties;
    onClick?: () => void;
    onEdit?: () => void;
}

// Calculate card height in pixels
function getCardHeight(style?: React.CSSProperties): number {
    if (!style?.height) return 60;
    const h = String(style.height);
    return parseInt(h.replace('px', ''), 10) || 60;
}

// Tooltip Portal Component
function TooltipPortal({
    children,
    targetRef,
    isOpen
}: {
    children: React.ReactNode;
    targetRef: React.RefObject<HTMLDivElement | null>;
    isOpen: boolean;
}) {
    const [position, setPosition] = useState({ top: 0, left: 0 });

    useEffect(() => {
        if (isOpen && targetRef.current) {
            const rect = targetRef.current.getBoundingClientRect();
            // Position to the right of the card
            let left = rect.right + 8;
            let top = rect.top;

            // If tooltip would go off right edge, show on left
            if (left + 280 > window.innerWidth) {
                left = rect.left - 280 - 8;
            }

            // If tooltip would go off bottom edge, adjust
            if (top + 200 > window.innerHeight) {
                top = window.innerHeight - 220;
            }

            setPosition({ top, left });
        }
    }, [isOpen, targetRef]);

    if (!isOpen) return null;

    return createPortal(
        <div
            className="fixed z-[9999]"
            style={{ top: position.top, left: position.left }}
        >
            {children}
        </div>,
        document.body
    );
}

export function AppointmentCard({ appointment, style, onClick, onEdit }: AppointmentCardProps) {
    const { getPatientById, doctors, deleteAppointment, addNotification } = useData();
    const [showTooltip, setShowTooltip] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const patient = getPatientById(appointment.patientId);
    const doctor = doctors.find(d => d.id === appointment.doctorId);

    if (!patient) return null;

    const cardHeight = getCardHeight(style);
    const isCompact = cardHeight < 35; // Very short appointments only
    const isMedium = cardHeight >= 35 && cardHeight < 70; // Medium height

    const statusColors: Record<string, string> = {
        'confirmed': 'bg-green-500',
        'pending': 'bg-yellow-500',
        'cancelled': 'bg-red-500',
        'completed': 'bg-blue-500',
        'in-progress': 'bg-purple-500',
    };

    const statusLabels: Record<string, string> = {
        'confirmed': 'Підтверджено',
        'pending': 'Очікує',
        'cancelled': 'Скасовано',
        'completed': 'Завершено',
        'in-progress': 'В процесі',
    };

    const handleMouseEnter = () => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }
        setShowTooltip(true);
    };

    const handleMouseLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setShowTooltip(false);
            setShowMenu(false);
        }, 150); // Small delay to allow moving to tooltip
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm(`Видалити запис пацієнта ${patient.fullName}?`)) {
            deleteAppointment(appointment.id);
            addNotification(`Запис видалено: ${patient.fullName}`, 'warning');
        }
        setShowMenu(false);
        setShowTooltip(false);
    };

    const handleEditClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onEdit) {
            onEdit();
            setShowTooltip(false);
            setShowMenu(false);
        } else {
            addNotification('Функція редагування недоступна', 'error');
        }
    };

    return (
        <>
            <div
                ref={cardRef}
                onClick={onClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={cn(
                    'absolute left-1 right-1 rounded-lg overflow-visible cursor-pointer dynamic-bg',
                    'hover:shadow-lg hover:z-30 transition-all group border-l-4',
                    appointment.isHighlighted
                        ? 'ring-2 ring-green-400 ring-offset-2 shadow-lg shadow-green-500/30 z-20 scale-[1.02]'
                        : '',
                    isCompact ? 'px-2 py-0.5' : 'px-2 py-1.5'
                )}
                style={{
                    ...style,
                    backgroundColor: appointment.color || '#FFF9C4',
                    borderLeftColor: doctor?.color || '#4CAF50',
                    opacity: appointment.isHighlighted === false ? 0.4 : 1,
                }}
            >
                {/* Compact view for very short appointments (< 35px) */}
                {isCompact ? (
                    <div className="flex items-center gap-2 h-full">
                        <span className="text-[10px] text-gray-600 font-medium whitespace-nowrap">
                            {appointment.startTime}
                        </span>
                        <span className="font-semibold text-xs text-gray-900 truncate flex-1">
                            {patient.lastName} {patient.firstName?.charAt(0)}.
                        </span>
                    </div>
                ) : isMedium ? (
                    /* Medium view: 35-70px height */
                    <div className="flex flex-col justify-center h-full gap-0.5">
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-500 font-medium">
                                {appointment.startTime} - {appointment.endTime}
                            </span>
                            <span className="font-semibold text-xs text-gray-900 truncate">
                                {patient.lastName} {patient.firstName}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            {doctor && (
                                <span className="text-[10px] text-gray-500 truncate">
                                    Лікар: {doctor.lastName}
                                </span>
                            )}
                            <span className="text-[10px] text-gray-500 truncate">
                                {appointment.procedure}
                            </span>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Header з часом */}
                        <div className="flex items-center justify-between mb-0.5">
                            <span className="text-[10px] text-gray-600 font-medium">
                                {appointment.startTime} - {appointment.endTime}
                            </span>
                            <div className="relative">
                                <button
                                    className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-black/10 rounded transition-all"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowMenu(!showMenu);
                                    }}
                                >
                                    <MoreHorizontal size={14} className="text-gray-500" />
                                </button>

                                {/* Dropdown menu */}
                                {showMenu && (
                                    <div
                                        className="absolute right-0 top-full mt-1 w-36 bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden"
                                        onMouseEnter={handleMouseEnter}
                                        onMouseLeave={handleMouseLeave}
                                    >
                                        <button
                                            className="w-full px-3 py-2 text-left text-sm flex items-center gap-2 hover:bg-gray-50"
                                            onClick={handleEditClick}
                                        >
                                            <Edit size={14} />
                                            Редагувати
                                        </button>
                                        <button
                                            className="w-full px-3 py-2 text-left text-sm flex items-center gap-2 hover:bg-red-50 text-red-600"
                                            onClick={handleDelete}
                                        >
                                            <Trash2 size={14} />
                                            Видалити
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Ім'я пацієнта */}
                        <div className="font-semibold text-xs text-gray-900 truncate leading-tight">
                            {patient.fullName}
                        </div>

                        {/* Лікар */}
                        {doctor && (
                            <div className="text-[10px] text-gray-600 truncate">
                                Лікар: {doctor.lastName} {doctor.firstName?.charAt(0)}.
                            </div>
                        )}

                        {/* Процедура */}
                        <div className="text-[10px] text-gray-500 truncate mt-0.5">
                            {appointment.procedure}
                        </div>
                    </>
                )}

                {/* Статус індикатор */}
                <div className="absolute top-1.5 right-1.5">
                    <div className={cn(
                        'w-2 h-2 rounded-full',
                        statusColors[appointment.status] || 'bg-gray-400'
                    )} />
                </div>
            </div>

            {/* Tooltip Portal - renders outside the overflow container */}
            <TooltipPortal targetRef={cardRef} isOpen={showTooltip && !showMenu}>
                <div
                    className="w-72 bg-white rounded-xl shadow-2xl border border-gray-200 p-4 animate-scale-in"
                    onMouseEnter={handleMouseEnter} // Keep open when hovering tooltip
                    onMouseLeave={handleMouseLeave} // Close with delay when leaving tooltip
                >
                    {/* Patient info */}
                    <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-100">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold">
                            {patient.firstName?.charAt(0)}{patient.lastName?.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="font-semibold text-gray-900">{patient.fullName}</div>
                            <div className="text-sm text-gray-500">{patient.phone}</div>
                        </div>
                        <button
                            onClick={() => setShowTooltip(false)}
                            className="p-1 hover:bg-gray-100 rounded"
                        >
                            <X size={16} className="text-gray-400" />
                        </button>
                    </div>

                    {/* Details */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-3 text-sm">
                            <Clock size={16} className="text-gray-400" />
                            <span className="text-gray-700">
                                {appointment.startTime} - {appointment.endTime}
                            </span>
                        </div>

                        {doctor && (
                            <div className="flex items-center gap-3 text-sm">
                                <Stethoscope size={16} className="text-gray-400" />
                                <span className="text-gray-700">{doctor.fullName}</span>
                            </div>
                        )}

                        <div className="flex items-center gap-3 text-sm">
                            <FileText size={16} className="text-gray-400" />
                            <span className="text-gray-700">{appointment.procedure}</span>
                        </div>

                        <div className="flex items-center gap-3 text-sm pt-2 border-t border-gray-100">
                            <div className={cn(
                                'w-2.5 h-2.5 rounded-full',
                                statusColors[appointment.status] || 'bg-gray-400'
                            )} />
                            <span className="text-gray-700 font-medium">
                                {statusLabels[appointment.status] || appointment.status}
                            </span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                        <button
                            className="flex-1 py-2 px-3 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors"
                            onClick={handleEditClick}
                        >
                            Редагувати
                        </button>
                        <button
                            onClick={handleDelete}
                            className="py-2 px-3 border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium rounded-lg transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            </TooltipPortal>
        </>
    );
}
