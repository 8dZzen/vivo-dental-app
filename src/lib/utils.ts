import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Форматування дати українською
export function formatDateUk(date: Date): string {
    const months = [
        'січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
        'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'
    ];
    const days = [
        'Неділя', 'Понеділок', 'Вівторок', 'Середа',
        'Четвер', "П'ятниця", 'Субота'
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const dayOfWeek = days[date.getDay()];

    return `${day} ${month}, ${dayOfWeek}`;
}

// Форматування короткої дати
export function formatShortDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
}

// Отримати ініціали з імені
export function getInitials(fullName: string): string {
    const parts = fullName.split(' ').filter(Boolean);
    if (parts.length === 0) return '??';
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
}

// Генерувати колір на основі імені
export function getAvatarColor(name: string): string {
    const colors = [
        '#4CAF50', '#2196F3', '#9C27B0', '#FF9800', '#E91E63',
        '#00BCD4', '#8BC34A', '#FF5722', '#673AB7', '#3F51B5'
    ];

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
}
