import { useMemo } from 'react';
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Clock } from 'lucide-react';
import { useData } from '../context/DataContext';

export function ReportsPage() {
    const { patients, appointments, doctors } = useData();

    // Calculate real statistics
    const stats = useMemo(() => {
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + 1);

        const todayAppointments = appointments.filter(apt => {
            const aptDate = new Date(apt.date);
            return aptDate.toDateString() === today.toDateString();
        });

        const weekAppointments = appointments.filter(apt => {
            const aptDate = new Date(apt.date);
            return aptDate >= startOfWeek && aptDate <= today;
        });

        // Average appointment duration (mock calculation based on time)
        const avgDuration = appointments.length > 0
            ? Math.round(appointments.reduce((sum, apt) => {
                const start = apt.startTime.split(':').map(Number);
                const end = apt.endTime.split(':').map(Number);
                return sum + ((end[0] * 60 + end[1]) - (start[0] * 60 + start[1]));
            }, 0) / appointments.length)
            : 45;

        return [
            {
                label: 'Пацієнтів сьогодні',
                value: String(todayAppointments.length),
                icon: Users,
                color: 'bg-blue-500',
                trend: '+12%',
                trendUp: true
            },
            {
                label: 'Записів на тиждень',
                value: String(weekAppointments.length),
                icon: Calendar,
                color: 'bg-green-500',
                trend: '+8%',
                trendUp: true
            },
            {
                label: 'Всього пацієнтів',
                value: String(patients.length),
                icon: DollarSign,
                color: 'bg-yellow-500',
                trend: '+3',
                trendUp: true
            },
            {
                label: 'Сер. час прийому',
                value: `${avgDuration} хв`,
                icon: Clock,
                color: 'bg-purple-500',
                trend: '-5 хв',
                trendUp: false
            },
        ];
    }, [patients, appointments]);

    // Calculate weekly data for chart
    const weeklyData = useMemo(() => {
        const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + 1);

        return days.map((day, index) => {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + index);

            const count = appointments.filter(apt => {
                const aptDate = new Date(apt.date);
                return aptDate.toDateString() === date.toDateString();
            }).length;

            return { day, count, date };
        });
    }, [appointments]);

    // Calculate procedure statistics from real data
    const procedureStats = useMemo(() => {
        const procedureCounts: Record<string, number> = {};

        appointments.forEach(apt => {
            if (apt.procedure) {
                procedureCounts[apt.procedure] = (procedureCounts[apt.procedure] || 0) + 1;
            }
        });

        const sorted = Object.entries(procedureCounts)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5);

        const maxCount = sorted[0]?.[1] || 1;

        return sorted.map(([name, count]) => ({
            name,
            count,
            percent: Math.round((count / maxCount) * 100)
        }));
    }, [appointments]);

    // Calculate doctor statistics
    const doctorStats = useMemo(() => {
        const doctorCounts: Record<string, number> = {};

        appointments.forEach(apt => {
            doctorCounts[apt.doctorId] = (doctorCounts[apt.doctorId] || 0) + 1;
        });

        return doctors.map(doc => ({
            id: doc.id,
            name: `${doc.lastName} ${doc.firstName.charAt(0)}.`,
            color: doc.color,
            count: doctorCounts[doc.id] || 0
        })).sort((a, b) => b.count - a.count);
    }, [appointments, doctors]);

    const maxWeekCount = Math.max(...weeklyData.map(d => d.count), 1);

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
                                <div className={`flex items-center gap-1 text-sm ${stat.trendUp ? 'text-green-500' : 'text-red-500'}`}>
                                    {stat.trendUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                                    {stat.trend}
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-500">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Weekly Bar Chart */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900">Записи по днях</h2>
                            <span className="text-sm text-gray-500">Цей тиждень</span>
                        </div>
                        <div className="h-64 flex items-end justify-between gap-2">
                            {weeklyData.map((item, idx) => (
                                <div key={idx} className="flex-1 flex flex-col items-center">
                                    <div className="w-full flex flex-col items-center justify-end h-48">
                                        <span className="text-sm font-medium text-gray-700 mb-2">
                                            {item.count}
                                        </span>
                                        <div
                                            className="w-full bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg transition-all hover:from-green-600 hover:to-green-500"
                                            style={{
                                                height: `${Math.max((item.count / maxWeekCount) * 100, 5)}%`,
                                                minHeight: item.count > 0 ? '20px' : '4px'
                                            }}
                                        />
                                    </div>
                                    <span className="text-xs text-gray-500 mt-2 font-medium">{item.day}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Popular Procedures */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900">Популярні процедури</h2>
                            <span className="text-sm text-gray-500">{procedureStats.length} процедур</span>
                        </div>
                        <div className="space-y-4">
                            {procedureStats.length === 0 ? (
                                <div className="text-center py-8 text-gray-400">
                                    <p>Немає даних про процедури</p>
                                </div>
                            ) : (
                                procedureStats.map((item, idx) => (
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
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Doctor Statistics */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Статистика лікарів</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {doctorStats.map((doctor) => (
                            <div
                                key={doctor.id}
                                className="flex items-center gap-4 p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
                            >
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                                    style={{ backgroundColor: doctor.color }}
                                >
                                    {doctor.name.split(' ')[0].charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <div className="font-medium text-gray-900">{doctor.name}</div>
                                    <div className="text-sm text-gray-500">{doctor.count} записів</div>
                                </div>
                                <div className="text-2xl font-bold text-gray-300">
                                    #{doctorStats.indexOf(doctor) + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
