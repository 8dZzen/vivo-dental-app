import { useState, useRef, useEffect } from 'react';
import {
    Search,
    Bell,
    Mail,
    Menu,
    Calendar,
    Users,
    Check,
    X,
    Settings,
    LogOut,
    User,
    ChevronRight
} from 'lucide-react';
import { cn, getInitials, getAvatarColor } from '../../lib/utils';
import { useData } from '../../context/DataContext';

interface HeaderProps {
    onShowAssistants?: () => void;
    onShowMessages?: () => void;
}

export function Header({ onShowAssistants, onShowMessages }: HeaderProps) {
    const {
        searchQuery,
        setSearchQuery,
        currentView,
        setCurrentView,
        doctors,
        notifications,
        clearNotifications
    } = useData();

    const currentDoctor = doctors[0]; // Паньків Катерина Володимирівна
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [showMessagesDropdown, setShowMessagesDropdown] = useState(false);
    const [showAssistantsDropdown, setShowAssistantsDropdown] = useState(false);

    const notificationsRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);
    const messagesRef = useRef<HTMLDivElement>(null);
    const assistantsRef = useRef<HTMLDivElement>(null);

    const unreadCount = notifications.filter(n => !n.read).length;

    // Messages mock data
    const messages = [
        { id: 1, from: 'Пацієнт Коваль О.', text: 'Дякую за прийом, все чудово!', time: '10:30', unread: true },
        { id: 2, from: 'Пацієнт Бондар І.', text: 'Хотіла уточнити час прийому...', time: '09:15', unread: true },
        { id: 3, from: 'Пацієнт Шевченко М.', text: 'Чи можна перенести запис?', time: '08:45', unread: false },
    ];

    // Assistants mock data
    const assistants = [
        { id: 1, name: 'Іваненко Тетяна', role: 'Асистент стоматолога', online: true },
        { id: 2, name: 'Петренко Марія', role: 'Медсестра', online: true },
        { id: 3, name: 'Сидорчук Ольга', role: 'Рецепціоніст', online: false },
    ];

    // Close dropdowns on click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
                setShowNotifications(false);
            }
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
                setShowProfileMenu(false);
            }
            if (messagesRef.current && !messagesRef.current.contains(e.target as Node)) {
                setShowMessagesDropdown(false);
            }
            if (assistantsRef.current && !assistantsRef.current.contains(e.target as Node)) {
                setShowAssistantsDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleNotificationClick = () => {
        setShowNotifications(!showNotifications);
        if (!showNotifications && unreadCount > 0) {
            clearNotifications();
        }
    };

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
            {/* Ліва частина - вкладки */}
            <div className="flex items-center gap-4">
                <nav className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setCurrentView('schedule')}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                            currentView === 'schedule'
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-600 hover:text-gray-900"
                        )}
                    >
                        <Calendar size={16} />
                        Врачі та пацієнти
                    </button>

                    {/* Асистенти dropdown */}
                    <div className="relative" ref={assistantsRef}>
                        <button
                            onClick={() => setShowAssistantsDropdown(!showAssistantsDropdown)}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                                showAssistantsDropdown
                                    ? "bg-white text-gray-900 shadow-sm"
                                    : "text-gray-600 hover:text-gray-900"
                            )}
                        >
                            <Users size={16} />
                            Асистенти
                        </button>

                        {showAssistantsDropdown && (
                            <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden animate-scale-in">
                                <div className="px-4 py-3 border-b border-gray-100">
                                    <h3 className="font-semibold text-gray-900">Асистенти</h3>
                                </div>
                                <div className="py-2">
                                    {assistants.map(assistant => (
                                        <div key={assistant.id} className="px-4 py-3 hover:bg-gray-50 flex items-center gap-3">
                                            <div className="relative">
                                                <div
                                                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-medium text-sm"
                                                    style={{ backgroundColor: getAvatarColor(assistant.name) }}
                                                >
                                                    {getInitials(assistant.name)}
                                                </div>
                                                <div className={cn(
                                                    "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white",
                                                    assistant.online ? "bg-green-500" : "bg-gray-400"
                                                )} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-medium text-gray-900 text-sm">{assistant.name}</div>
                                                <div className="text-xs text-gray-500">{assistant.role}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </nav>
            </div>

            {/* Права частина - пошук та профіль */}
            <div className="flex items-center gap-4">
                {/* Пошук */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder={currentView === 'patients' ? "Пошук пацієнта..." : "Пошук..."}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-gray-200 rounded"
                        >
                            <X size={14} className="text-gray-400" />
                        </button>
                    )}
                </div>

                {/* Іконки */}
                <div className="flex items-center gap-2">
                    {/* Users/Assistants quick button */}
                    <button
                        onClick={() => setShowAssistantsDropdown(!showAssistantsDropdown)}
                        className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <Users size={20} />
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
                    </button>

                    {/* Notifications dropdown */}
                    <div className="relative" ref={notificationsRef}>
                        <button
                            onClick={handleNotificationClick}
                            className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {showNotifications && (
                            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden animate-scale-in">
                                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                                    <h3 className="font-semibold text-gray-900">Сповіщення</h3>
                                    {notifications.length > 0 && (
                                        <button
                                            onClick={clearNotifications}
                                            className="text-xs text-green-600 hover:underline"
                                        >
                                            Прочитати всі
                                        </button>
                                    )}
                                </div>

                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="px-4 py-8 text-center text-gray-400">
                                            <Bell size={32} className="mx-auto mb-2 opacity-50" />
                                            <p>Немає сповіщень</p>
                                        </div>
                                    ) : (
                                        notifications.slice(0, 10).map(notification => (
                                            <div
                                                key={notification.id}
                                                className={cn(
                                                    "px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors",
                                                    !notification.read && "bg-green-50/50"
                                                )}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className={cn(
                                                        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                                                        notification.type === 'success' && "bg-green-100 text-green-600",
                                                        notification.type === 'info' && "bg-blue-100 text-blue-600",
                                                        notification.type === 'warning' && "bg-yellow-100 text-yellow-600",
                                                        notification.type === 'error' && "bg-red-100 text-red-600"
                                                    )}>
                                                        <Check size={16} />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm text-gray-800">{notification.message}</p>
                                                        <p className="text-xs text-gray-400 mt-0.5">
                                                            {notification.createdAt.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Messages dropdown */}
                    <div className="relative" ref={messagesRef}>
                        <button
                            onClick={() => setShowMessagesDropdown(!showMessagesDropdown)}
                            className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <Mail size={20} />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">80</span>
                        </button>

                        {showMessagesDropdown && (
                            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden animate-scale-in">
                                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                                    <h3 className="font-semibold text-gray-900">Повідомлення</h3>
                                    <button className="text-xs text-green-600 hover:underline">
                                        Показати всі
                                    </button>
                                </div>

                                <div className="max-h-80 overflow-y-auto">
                                    {messages.map(msg => (
                                        <div
                                            key={msg.id}
                                            className={cn(
                                                "px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors",
                                                msg.unread && "bg-blue-50/50"
                                            )}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-medium text-sm">
                                                    {msg.from.split(' ')[1]?.charAt(0) || 'П'}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-medium text-sm text-gray-900">{msg.from}</span>
                                                        <span className="text-xs text-gray-400">{msg.time}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-600 truncate">{msg.text}</p>
                                                </div>
                                                {msg.unread && (
                                                    <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2" />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="px-4 py-3 border-t border-gray-100 bg-gray-50">
                                    <button className="w-full text-sm text-green-600 hover:text-green-700 font-medium">
                                        Переглянути всі повідомлення
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Профіль лікаря + бургер меню */}
                <div className="relative flex items-center gap-3 pl-4 border-l border-gray-200" ref={profileRef}>
                    <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white font-medium text-sm cursor-pointer"
                        style={{ backgroundColor: getAvatarColor(currentDoctor.fullName) }}
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                    >
                        {getInitials(currentDoctor.fullName)}
                    </div>
                    <button
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <Menu size={20} />
                    </button>

                    {/* Profile menu dropdown */}
                    {showProfileMenu && (
                        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden animate-scale-in">
                            <div className="px-4 py-4 border-b border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-medium"
                                        style={{ backgroundColor: getAvatarColor(currentDoctor.fullName) }}
                                    >
                                        {getInitials(currentDoctor.fullName)}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">{currentDoctor.fullName}</div>
                                        <div className="text-sm text-gray-500">{currentDoctor.specialty}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="py-2">
                                <button
                                    onClick={() => {
                                        setCurrentView('settings');
                                        setShowProfileMenu(false);
                                    }}
                                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-gray-50 text-gray-700"
                                >
                                    <User size={18} />
                                    <span className="flex-1">Мій профіль</span>
                                    <ChevronRight size={16} className="text-gray-400" />
                                </button>
                                <button
                                    onClick={() => {
                                        setCurrentView('settings');
                                        setShowProfileMenu(false);
                                    }}
                                    className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-gray-50 text-gray-700"
                                >
                                    <Settings size={18} />
                                    <span className="flex-1">Налаштування</span>
                                    <ChevronRight size={16} className="text-gray-400" />
                                </button>
                            </div>

                            <div className="py-2 border-t border-gray-100">
                                <button className="w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-red-50 text-red-600">
                                    <LogOut size={18} />
                                    <span>Вийти</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
