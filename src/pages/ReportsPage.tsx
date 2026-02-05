import { BarChart3, TrendingUp, Users, Calendar, DollarSign, Clock } from 'lucide-react';

export function ReportsPage() {
    const stats = [
        { label: 'Пацієнтів сьогодні', value: '12', icon: Users, color: 'bg-blue-500' },
        { label: 'Записів на тиждень', value: '48', icon: Calendar, color: 'bg-green-500' },
        { label: 'Середній чек', value: '₴1,250', icon: DollarSign, color: 'bg-yellow-500' },
        { label: 'Середній час прийому', value: '45 хв', icon: Clock, color: 'bg-purple-500' },
    ];

    return (
        <div className="h-full p-6 overflow-auto">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Звіти</h1>
                    <p className="text-gray-600">Аналітика та статистика вашої клініки</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                                    <stat.icon size={24} className="text-white" />
                                </div>
                                <TrendingUp size={20} className="text-green-500" />
                            </div>
                            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-500">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Charts Placeholder */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900">Записи по днях</h2>
                            <select className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm">
                                <option>Цей тиждень</option>
                                <option>Цей місяць</option>
                                <option>Цей рік</option>
                            </select>
                        </div>
                        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                            <div className="text-center text-gray-400">
                                <BarChart3 size={48} className="mx-auto mb-2 opacity-50" />
                                <p>Графік буде доступний в наступній версії</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900">Популярні процедури</h2>
                            <button className="text-sm text-green-600 hover:underline">Детальніше</button>
                        </div>
                        <div className="space-y-4">
                            {[
                                { name: 'Огляд', count: 45, percent: 100 },
                                { name: 'Чистка', count: 32, percent: 71 },
                                { name: 'Лікування карієсу', count: 28, percent: 62 },
                                { name: 'Видалення', count: 15, percent: 33 },
                                { name: 'Протезування', count: 8, percent: 18 },
                            ].map((item, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-700">{item.name}</span>
                                        <span className="text-gray-500">{item.count} записів</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-green-500 rounded-full transition-all"
                                            style={{ width: `${item.percent}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
