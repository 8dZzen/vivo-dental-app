import { useState } from 'react';
import {
    User,
    Building,
    Bell,
    Palette,
    Shield,
    Database,
    ChevronRight,
    Moon,
    Sun,
    Globe,
    Clock,
    Volume2,
    VolumeX,
    Mail,
    MessageSquare,
    Save,
    Check
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useSettings } from '../context/SettingsContext';
import { useData } from '../context/DataContext';

const settingsSections = [
    { id: 'profile', label: 'Профіль', icon: User, description: 'Особиста інформація' },
    { id: 'clinic', label: 'Клініка', icon: Building, description: 'Налаштування клініки' },
    { id: 'notifications', label: 'Сповіщення', icon: Bell, description: 'Email та SMS' },
    { id: 'appearance', label: 'Зовнішній вигляд', icon: Palette, description: 'Тема та кольори' },
    { id: 'schedule', label: 'Розклад', icon: Clock, description: 'Налаштування розкладу' },
    { id: 'security', label: 'Безпека', icon: Shield, description: 'Пароль та доступ' },
    { id: 'data', label: 'Дані', icon: Database, description: 'Експорт та резервні копії' },
];

// Toggle Switch component
function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
    return (
        <button
            onClick={() => onChange(!enabled)}
            className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                enabled ? "bg-green-500" : "bg-gray-200"
            )}
        >
            <div className={cn(
                "w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow",
                enabled ? "left-6" : "left-0.5"
            )} />
        </button>
    );
}

export function SettingsPage() {
    const [activeSection, setActiveSection] = useState('profile');
    const [saved, setSaved] = useState(false);
    const settings = useSettings();
    const { addNotification } = useData();

    const handleSave = () => {
        setSaved(true);
        addNotification('Налаштування збережено', 'success');
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="h-full flex">
            {/* Sidebar */}
            <div className="w-72 bg-white border-r border-gray-200 p-4">
                <h1 className="text-xl font-bold text-gray-900 mb-6 px-3">Налаштування</h1>

                <nav className="space-y-1">
                    {settingsSections.map((section) => (
                        <button
                            key={section.id}
                            onClick={() => setActiveSection(section.id)}
                            className={cn(
                                "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all text-left",
                                activeSection === section.id
                                    ? "bg-green-50 text-green-700"
                                    : "text-gray-600 hover:bg-gray-50"
                            )}
                        >
                            <section.icon size={20} />
                            <div className="flex-1">
                                <div className="font-medium">{section.label}</div>
                                <div className="text-xs text-gray-400">{section.description}</div>
                            </div>
                            <ChevronRight size={16} className="text-gray-400" />
                        </button>
                    ))}
                </nav>
            </div>

            {/* Content */}
            <div className="flex-1 p-8 overflow-auto">
                <div className="max-w-2xl">
                    {/* Profile Section */}
                    {activeSection === 'profile' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Профіль</h2>

                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        КП
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold">Паньків Катерина Володимирівна</h3>
                                        <p className="text-gray-500">Стоматолог-терапевт</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm text-gray-500 block mb-1">Email</label>
                                        <input
                                            type="email"
                                            defaultValue="k.pankiv@vivodental.ua"
                                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-500 block mb-1">Телефон</label>
                                        <input
                                            type="tel"
                                            defaultValue="+380 67 123 4567"
                                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleSave}
                                className="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors flex items-center gap-2"
                            >
                                {saved ? <Check size={18} /> : <Save size={18} />}
                                {saved ? 'Збережено!' : 'Зберегти зміни'}
                            </button>
                        </div>
                    )}

                    {/* Clinic Section */}
                    {activeSection === 'clinic' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Клініка</h2>

                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6 space-y-4">
                                <div>
                                    <label className="text-sm text-gray-500 block mb-1">Назва клініки</label>
                                    <input
                                        type="text"
                                        value={settings.clinicName}
                                        onChange={(e) => settings.setClinicName(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500 block mb-1">Адреса</label>
                                    <input
                                        type="text"
                                        value={settings.clinicAddress}
                                        onChange={(e) => settings.setClinicAddress(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500 block mb-1">Телефон клініки</label>
                                    <input
                                        type="tel"
                                        value={settings.clinicPhone}
                                        onChange={(e) => settings.setClinicPhone(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleSave}
                                className="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors flex items-center gap-2"
                            >
                                {saved ? <Check size={18} /> : <Save size={18} />}
                                {saved ? 'Збережено!' : 'Зберегти зміни'}
                            </button>
                        </div>
                    )}

                    {/* Notifications Section */}
                    {activeSection === 'notifications' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Сповіщення</h2>

                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Mail size={20} className="text-gray-500" />
                                        <div>
                                            <div className="font-medium">Email сповіщення</div>
                                            <div className="text-sm text-gray-500">Отримувати нагадування на пошту</div>
                                        </div>
                                    </div>
                                    <ToggleSwitch
                                        enabled={settings.emailNotifications}
                                        onChange={settings.setEmailNotifications}
                                    />
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <MessageSquare size={20} className="text-gray-500" />
                                        <div>
                                            <div className="font-medium">SMS сповіщення</div>
                                            <div className="text-sm text-gray-500">Надсилати SMS пацієнтам</div>
                                        </div>
                                    </div>
                                    <ToggleSwitch
                                        enabled={settings.smsNotifications}
                                        onChange={settings.setSmsNotifications}
                                    />
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        {settings.soundEnabled ? <Volume2 size={20} className="text-gray-500" /> : <VolumeX size={20} className="text-gray-500" />}
                                        <div>
                                            <div className="font-medium">Звукові сповіщення</div>
                                            <div className="text-sm text-gray-500">Звук при нових сповіщеннях</div>
                                        </div>
                                    </div>
                                    <ToggleSwitch
                                        enabled={settings.soundEnabled}
                                        onChange={settings.setSoundEnabled}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Appearance Section */}
                    {activeSection === 'appearance' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Зовнішній вигляд</h2>

                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-6">
                                {/* Theme */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        {settings.isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
                                        <div>
                                            <div className="font-medium">Тема оформлення</div>
                                            <div className="text-sm text-gray-500">Оберіть кольорову схему</div>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        {(['light', 'dark', 'system'] as const).map((t) => (
                                            <button
                                                key={t}
                                                onClick={() => settings.setTheme(t)}
                                                className={cn(
                                                    "flex-1 px-4 py-3 rounded-lg border-2 transition-all",
                                                    settings.theme === t
                                                        ? "border-green-500 bg-green-50"
                                                        : "border-gray-200 hover:border-gray-300"
                                                )}
                                            >
                                                <div className="flex items-center justify-center gap-2">
                                                    {t === 'light' && <Sun size={18} />}
                                                    {t === 'dark' && <Moon size={18} />}
                                                    {t === 'system' && <Globe size={18} />}
                                                    <span className="font-medium">
                                                        {t === 'light' ? 'Світла' : t === 'dark' ? 'Темна' : 'Системна'}
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Language */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <Globe size={20} />
                                        <div>
                                            <div className="font-medium">Мова інтерфейсу</div>
                                            <div className="text-sm text-gray-500">Оберіть мову</div>
                                        </div>
                                    </div>
                                    <select
                                        value={settings.language}
                                        onChange={(e) => settings.setLanguage(e.target.value as 'uk' | 'en')}
                                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                    >
                                        <option value="uk">Українська</option>
                                        <option value="en">English</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Schedule Section */}
                    {activeSection === 'schedule' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Налаштування розкладу</h2>

                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Clock size={20} className="text-gray-500" />
                                        <div>
                                            <div className="font-medium">Початок робочого дня</div>
                                            <div className="text-sm text-gray-500">Час початку розкладу</div>
                                        </div>
                                    </div>
                                    <select
                                        value={settings.dayStartTime}
                                        onChange={(e) => settings.setDayStartTime(e.target.value as '07:00' | '08:00' | '09:00')}
                                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                    >
                                        <option value="07:00">07:00</option>
                                        <option value="08:00">08:00</option>
                                        <option value="09:00">09:00</option>
                                    </select>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <Clock size={20} className="text-gray-500" />
                                        <div>
                                            <div className="font-medium">Тривалість слоту</div>
                                            <div className="text-sm text-gray-500">Мінімальний інтервал запису</div>
                                        </div>
                                    </div>
                                    <select
                                        value={settings.slotDuration}
                                        onChange={(e) => settings.setSlotDuration(parseInt(e.target.value) as 15 | 30 | 60)}
                                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                    >
                                        <option value={15}>15 хвилин</option>
                                        <option value={30}>30 хвилин</option>
                                        <option value={60}>60 хвилин</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Security & Data - Still in development */}
                    {(activeSection === 'security' || activeSection === 'data') && (
                        <div className="flex items-center justify-center h-64">
                            <div className="text-center text-gray-400">
                                <div className="text-6xl mb-4">🚧</div>
                                <h3 className="text-lg font-medium text-gray-600 mb-2">В розробці</h3>
                                <p className="text-gray-400">Цей розділ буде доступний найближчим часом</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
