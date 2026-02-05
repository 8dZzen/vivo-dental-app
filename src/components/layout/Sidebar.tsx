import { useState } from 'react';
import {
    Calendar,
    Users,
    BarChart3,
    Settings,
    Plus,
    HelpCircle,
    X,
    MessageCircle,
    Book,
    Phone,
    ExternalLink
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useData } from '../../context/DataContext';

interface SidebarProps {
    onNewPatientClick: () => void;
}

const menuItems = [
    { id: 'schedule', label: 'Розклад', icon: Calendar },
    { id: 'patients', label: 'Пацієнти', icon: Users },
    { id: 'reports', label: 'Звіти', icon: BarChart3 },
    { id: 'settings', label: 'Налаштування', icon: Settings },
] as const;

export function Sidebar({ onNewPatientClick }: SidebarProps) {
    const { currentView, setCurrentView, addNotification } = useData();
    const [showHelpModal, setShowHelpModal] = useState(false);

    const helpItems = [
        { icon: Book, label: 'Документація', description: 'Інструкції користувача' },
        { icon: MessageCircle, label: 'Чат підтримки', description: 'Онлайн допомога' },
        { icon: Phone, label: 'Телефон', description: '+380 44 123 4567' },
    ];

    const handleHelpClick = (item: typeof helpItems[0]) => {
        addNotification(`Відкрито: ${item.label}`, 'info');
        setShowHelpModal(false);
    };

    return (
        <>
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
                {/* Логотип */}
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-lg">V</span>
                        </div>
                        <div>
                            <h1 className="font-bold text-gray-900 text-lg">ViVo Dental</h1>
                            <p className="text-xs text-gray-500">ФОП Паньків К.В.</p>
                        </div>
                    </div>
                </div>

                {/* Кнопка "Новий пацієнт" */}
                <div className="p-4">
                    <button
                        onClick={onNewPatientClick}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
                    >
                        <Plus size={20} />
                        Новий пацієнт
                    </button>
                </div>

                {/* Навігаційне меню */}
                <nav className="flex-1 px-3 py-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentView === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => setCurrentView(item.id)}
                                className={cn(
                                    'w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all',
                                    isActive
                                        ? 'bg-green-50 text-green-700 font-medium shadow-sm'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                )}
                            >
                                <Icon size={20} className={isActive ? 'text-green-600' : ''} />
                                <span>{item.label}</span>
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-500" />
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* Допомога */}
                <div className="p-4 border-t border-gray-100">
                    <button
                        onClick={() => setShowHelpModal(true)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                        <HelpCircle size={20} />
                        <span>Допомога</span>
                        <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">6</span>
                    </button>
                </div>
            </aside>

            {/* Help Modal */}
            {showHelpModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-scale-in">
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                                    <HelpCircle size={20} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">Допомога</h2>
                                    <p className="text-sm text-gray-500">Оберіть спосіб зв'язку</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowHelpModal(false)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <X size={20} className="text-gray-400" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-4 space-y-2">
                            {helpItems.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleHelpClick(item)}
                                    className="w-full flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50/50 transition-all group"
                                >
                                    <div className="w-12 h-12 bg-gray-100 group-hover:bg-green-100 rounded-xl flex items-center justify-center transition-colors">
                                        <item.icon size={24} className="text-gray-600 group-hover:text-green-600" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <div className="font-medium text-gray-900">{item.label}</div>
                                        <div className="text-sm text-gray-500">{item.description}</div>
                                    </div>
                                    <ExternalLink size={18} className="text-gray-400 group-hover:text-green-500" />
                                </button>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-6 pt-2 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
                            <p className="text-center text-sm text-gray-500">
                                Час роботи підтримки: 9:00 - 18:00
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
