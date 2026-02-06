import { useState, useRef, useEffect } from 'react';
import { format, isValid, parse, startOfMonth, endOfMonth, eachDayOfInterval, getDay, setYear, setMonth, getDate, getYear, getMonth } from 'date-fns';
import { uk } from 'date-fns/locale';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface DatePickerProps {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    className?: string;
    required?: boolean;
}

export function DatePicker({ value, onChange, label, className, required }: DatePickerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Current view date (for navigation)
    const [viewDate, setViewDate] = useState(() => {
        if (value && isValid(new Date(value))) return new Date(value);
        return new Date();
    });

    // Close when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Sync viewDate with value when value changes externally
    useEffect(() => {
        if (value && isValid(new Date(value))) {
            setViewDate(new Date(value));
        }
    }, [value]);

    const handleDateSelect = (date: Date) => {
        onChange(format(date, 'yyyy-MM-dd'));
        setIsOpen(false);
    };

    const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setViewDate(setMonth(viewDate, parseInt(e.target.value)));
    };

    const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setViewDate(setYear(viewDate, parseInt(e.target.value)));
    };

    const toggleOpen = () => setIsOpen(!isOpen);

    // Generate days
    const monthStart = startOfMonth(viewDate);
    const monthEnd = endOfMonth(viewDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Padding days (Mon starts at 1 in UK locale, date-fns returns 0 for Sun, 1 for Mon... wait, getDay returns 0-6 Sun-Sat)
    // We want Mon-Sun.
    // Mon(1) -> 0 padding
    // Tue(2) -> 1 padding
    // ...
    // Sun(0) -> 6 padding
    const startDayOfWeek = getDay(monthStart); // 0 (Sun) to 6 (Sat)
    const paddingDays = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

    const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
    const months = [
        'Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень',
        'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'
    ];

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 120 }, (_, i) => currentYear - i); // 120 years back

    const formattedDisplayValue = value && isValid(new Date(value))
        ? format(new Date(value), 'dd.MM.yyyy', { locale: uk })
        : '';

    return (
        <div className={cn("relative", className)} ref={containerRef}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {label} {required && '*'}
                </label>
            )}

            <div
                onClick={toggleOpen}
                className={cn(
                    "w-full px-3 py-2 border rounded-lg flex items-center justify-between cursor-pointer transition-all",
                    "bg-white dark:bg-slate-700 dark:text-white",
                    isOpen ? "ring-2 ring-blue-500 border-transparent" : "border-gray-300 dark:border-slate-600 hover:border-gray-400",
                    !formattedDisplayValue && "text-gray-400"
                )}
            >
                <span className="flex items-center gap-2">
                    <CalendarIcon size={18} className="text-gray-400" />
                    {formattedDisplayValue || 'Оберіть дату'}
                </span>
            </div>

            {isOpen && (
                <div className="absolute z-50 mt-1 w-[320px] bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 p-4 animate-in fade-in zoom-in-95 duration-200">
                    {/* Header */}
                    <div className="flex gap-2 mb-4">
                        <div className="relative flex-1">
                            <select
                                value={getMonth(viewDate)}
                                onChange={handleMonthChange}
                                className="w-full appearance-none pl-3 pr-8 py-1.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer text-gray-900 dark:text-white"
                            >
                                {months.map((m, i) => (
                                    <option key={m} value={i}>{m}</option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                        </div>
                        <div className="relative flex-1">
                            <select
                                value={getYear(viewDate)}
                                onChange={handleYearChange}
                                className="w-full appearance-none pl-3 pr-8 py-1.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer text-gray-900 dark:text-white"
                            >
                                {years.map((y) => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {weekDays.map(d => (
                            <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">
                                {d}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: paddingDays }).map((_, i) => (
                            <div key={`empty-${i}`} />
                        ))}
                        {days.map(day => {
                            const isSelected = value && format(new Date(value), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd');
                            const isToday = format(new Date(), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd');

                            return (
                                <button
                                    key={day.toString()}
                                    onClick={() => handleDateSelect(day)}
                                    className={cn(
                                        "h-9 w-9 rounded-lg flex items-center justify-center text-sm transition-all",
                                        isSelected
                                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                                            : isToday
                                                ? "text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-900/20"
                                                : "hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300"
                                    )}
                                >
                                    {getDate(day)}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
