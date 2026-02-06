import { useMemo, useState } from 'react';
import { Search, Plus, ArrowUpDown, ChevronRight, ArrowLeft, ChevronDown } from 'lucide-react';
import { PatientRow } from '../components/patients/PatientRow';
import { PatientDetailModal } from '../components/modals/PatientDetailModal';
import { useData } from '../context/DataContext';
import type { Patient } from '../types';
import { cn } from '../lib/utils';

type SortOption = 'alphabet-asc' | 'alphabet-desc' | 'lastVisit-desc' | 'lastVisit-asc' | 'created-desc' | 'created-asc';

const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'alphabet-asc', label: 'За алфавітом (А-Я)' },
    { value: 'alphabet-desc', label: 'За алфавітом (Я-А)' },
    { value: 'lastVisit-desc', label: 'За останнім візитом (нові)' },
    { value: 'lastVisit-asc', label: 'За останнім візитом (старі)' },
    { value: 'created-desc', label: 'За датою додавання (нові)' },
    { value: 'created-asc', label: 'За датою додавання (старі)' },
];

interface PatientsPageProps {
    onNewPatientClick?: () => void;
}

export function PatientsPage({ onNewPatientClick }: PatientsPageProps) {
    const {
        searchQuery,
        setSearchQuery,
        getFilteredPatients,
        getUniqueProcedures,
        getPatientsByProcedure,
        getAppointmentsByProcedure
    } = useData();

    const [activeTab, setActiveTab] = useState<'patients' | 'stages'>('patients');
    const [stageSearchQuery, setStageSearchQuery] = useState('');
    const [selectedProcedure, setSelectedProcedure] = useState<string | null>(null);
    const [sortBy, setSortBy] = useState<SortOption>('alphabet-asc');
    const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

    const filteredPatients = getFilteredPatients();
    const procedures = getUniqueProcedures();

    // Filter procedures by search query
    const filteredProcedures = useMemo(() => {
        if (!stageSearchQuery.trim()) return procedures;
        const query = stageSearchQuery.toLowerCase();
        return procedures.filter(p => p.procedure.toLowerCase().includes(query));
    }, [procedures, stageSearchQuery]);

    // Get patients for selected procedure
    const patientsForProcedure = useMemo(() => {
        if (!selectedProcedure) return [];
        return getPatientsByProcedure(selectedProcedure);
    }, [selectedProcedure, getPatientsByProcedure]);

    // Get appointments for selected procedure (for additional info)
    const appointmentsForProcedure = useMemo(() => {
        if (!selectedProcedure) return [];
        return getAppointmentsByProcedure(selectedProcedure);
    }, [selectedProcedure, getAppointmentsByProcedure]);

    // Sort patients based on selected sort option
    const sortedPatients = useMemo(() => {
        const patients = [...filteredPatients];

        switch (sortBy) {
            case 'alphabet-asc':
                return patients.sort((a, b) => a.lastName.localeCompare(b.lastName, 'uk'));
            case 'alphabet-desc':
                return patients.sort((a, b) => b.lastName.localeCompare(a.lastName, 'uk'));
            case 'lastVisit-desc':
                return patients.sort((a, b) => {
                    const dateA = a.lastVisit ? new Date(a.lastVisit).getTime() : 0;
                    const dateB = b.lastVisit ? new Date(b.lastVisit).getTime() : 0;
                    return dateB - dateA;
                });
            case 'lastVisit-asc':
                return patients.sort((a, b) => {
                    const dateA = a.lastVisit ? new Date(a.lastVisit).getTime() : 0;
                    const dateB = b.lastVisit ? new Date(b.lastVisit).getTime() : 0;
                    return dateA - dateB;
                });
            case 'created-desc':
                return patients.sort((a, b) => {
                    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                    return dateB - dateA;
                });
            case 'created-asc':
                return patients.sort((a, b) => {
                    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                    return dateA - dateB;
                });
            default:
                return patients;
        }
    }, [filteredPatients, sortBy]);

    // Групування за алфавітом (only for alphabet sort modes)
    const patientsByLetter = useMemo(() => {
        const isAlphabetSort = sortBy === 'alphabet-asc' || sortBy === 'alphabet-desc';

        if (!isAlphabetSort) {
            // For non-alphabet sorts, return single group with all patients
            return { grouped: { '': sortedPatients }, sortedKeys: [''] };
        }

        const grouped: Record<string, Patient[]> = {};

        sortedPatients.forEach((patient: Patient) => {
            const letter = patient.lastName.charAt(0).toUpperCase();
            if (!grouped[letter]) {
                grouped[letter] = [];
            }
            grouped[letter].push(patient);
        });

        // Сортуємо ключі алфавітно
        const sortedKeys = Object.keys(grouped).sort((a, b) =>
            sortBy === 'alphabet-desc'
                ? b.localeCompare(a, 'uk')
                : a.localeCompare(b, 'uk')
        );

        return { grouped, sortedKeys };
    }, [sortedPatients, sortBy]);

    // Procedure icons based on name
    const getProcedureIcon = (procedure: string) => {
        if (procedure.includes('Пломб')) return '🦷';
        if (procedure.includes('Відбіл')) return '✨';
        if (procedure.includes('Консульт')) return '💬';
        if (procedure.includes('Гігієн')) return '🪥';
        if (procedure.includes('Видален')) return '🔧';
        if (procedure.includes('Протез')) return '🦷';
        if (procedure.includes('Імплант')) return '⚙️';
        if (procedure.includes('Ортодонт')) return '😁';
        if (procedure.includes('Рентген')) return '📷';
        if (procedure.includes('Коронк')) return '👑';
        if (procedure.includes('карієс')) return '🩺';
        if (procedure.includes('ясен')) return '🩹';
        if (procedure.includes('Чистк')) return '🧹';
        return '📋';
    };

    return (
        <div className="h-full flex flex-col">
            {/* Tabs */}
            <div className="flex items-center gap-4 px-6 py-3 border-b border-gray-200 bg-white">
                <button
                    onClick={() => {
                        setActiveTab('patients');
                        setSelectedProcedure(null);
                    }}
                    className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors",
                        activeTab === 'patients'
                            ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : "text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-slate-700"
                    )}
                >
                    <span className="text-lg">👥</span>
                    Пацієнти
                </button>
                <button
                    onClick={() => {
                        setActiveTab('stages');
                        setSelectedProcedure(null);
                    }}
                    className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors",
                        activeTab === 'stages'
                            ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : "text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-slate-700"
                    )}
                >
                    <span className="text-lg">🔍</span>
                    Пошук етапів
                </button>
            </div>

            {activeTab === 'patients' ? (
                <>
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-gray-100 bg-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-xl font-semibold text-gray-900">Пацієнти</h1>
                                <p className="text-sm text-gray-500 mt-0.5">
                                    {filteredPatients.length} пацієнтів
                                    {searchQuery && ` за запитом "${searchQuery}"`}
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                {/* Пошук */}
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="Пошук за ім'ям або телефоном..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-10 pr-4 py-2 w-72 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>

                                {/* Сортування */}
                                <div className="relative">
                                    <button
                                        onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                                        className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-700 rounded-lg"
                                    >
                                        <ArrowUpDown size={16} />
                                        <span className="text-sm">
                                            {sortOptions.find(o => o.value === sortBy)?.label || 'Сортування'}
                                        </span>
                                        <ChevronDown size={14} className={cn("transition-transform", isSortDropdownOpen && "rotate-180")} />
                                    </button>

                                    {isSortDropdownOpen && (
                                        <>
                                            {/* Backdrop to close dropdown */}
                                            <div
                                                className="fixed inset-0 z-40"
                                                onClick={() => setIsSortDropdownOpen(false)}
                                            />
                                            {/* Dropdown menu */}
                                            <div className="absolute right-0 top-full mt-1 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 py-1 z-50">
                                                {sortOptions.map((option) => (
                                                    <button
                                                        key={option.value}
                                                        onClick={() => {
                                                            setSortBy(option.value);
                                                            setIsSortDropdownOpen(false);
                                                        }}
                                                        className={cn(
                                                            "w-full px-4 py-2 text-left text-sm transition-colors",
                                                            sortBy === option.value
                                                                ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                                                : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-700"
                                                        )}
                                                    >
                                                        {option.label}
                                                    </button>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Patient List */}
                    <div className="flex-1 overflow-auto bg-white">
                        {patientsByLetter.sortedKeys.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-40 text-gray-500">
                                <span className="text-4xl mb-2">🔍</span>
                                <p>Пацієнтів не знайдено</p>
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        className="mt-2 text-green-600 hover:underline text-sm"
                                    >
                                        Очистити пошук
                                    </button>
                                )}
                            </div>
                        ) : (
                            patientsByLetter.sortedKeys.map((letter) => (
                                <div key={letter}>
                                    {/* Letter Header */}
                                    <div className="sticky top-0 px-4 py-2 bg-gray-50 border-b border-gray-100 z-10">
                                        <span className="font-semibold text-gray-700">{letter}</span>
                                        <span className="text-sm text-gray-400 ml-2">
                                            ({patientsByLetter.grouped[letter].length})
                                        </span>
                                    </div>

                                    {/* Patients in this group */}
                                    <div className="divide-y divide-gray-100">
                                        {patientsByLetter.grouped[letter].map((patient: Patient) => (
                                            <PatientRow
                                                key={patient.id}
                                                patient={patient}
                                                onClick={() => setSelectedPatient(patient)}
                                                isHighlighted={patient.isHighlighted}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </>
            ) : (
                <>
                    {/* Stages Header */}
                    <div className="px-6 py-4 border-b border-gray-100 bg-white">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {selectedProcedure && (
                                    <button
                                        onClick={() => setSelectedProcedure(null)}
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        <ArrowLeft size={20} className="text-gray-600" />
                                    </button>
                                )}
                                <div>
                                    <h1 className="text-xl font-semibold text-gray-900">
                                        {selectedProcedure || 'Пошук етапів'}
                                    </h1>
                                    <p className="text-sm text-gray-500 mt-0.5">
                                        {selectedProcedure
                                            ? `${patientsForProcedure.length} пацієнтів, ${appointmentsForProcedure.length} записів`
                                            : `${procedures.length} процедур`
                                        }
                                    </p>
                                </div>
                            </div>

                            {!selectedProcedure && (
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="Пошук процедури..."
                                        value={stageSearchQuery}
                                        onChange={(e) => setStageSearchQuery(e.target.value)}
                                        className="pl-10 pr-4 py-2 w-72 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Stages List or Patients for Selected Procedure */}
                    <div className="flex-1 overflow-auto bg-white">
                        {selectedProcedure ? (
                            // Show patients for selected procedure
                            patientsForProcedure.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-40 text-gray-500">
                                    <span className="text-4xl mb-2">🔍</span>
                                    <p>Пацієнтів не знайдено</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-100">
                                    {patientsForProcedure.map((patient) => (
                                        <PatientRow
                                            key={patient.id}
                                            patient={patient}
                                            onClick={() => setSelectedPatient(patient)}
                                        />
                                    ))}
                                </div>
                            )
                        ) : (
                            // Show procedures list
                            filteredProcedures.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-40 text-gray-500">
                                    <span className="text-4xl mb-2">🔍</span>
                                    <p>Процедур не знайдено</p>
                                    {stageSearchQuery && (
                                        <button
                                            onClick={() => setStageSearchQuery('')}
                                            className="mt-2 text-green-600 hover:underline text-sm"
                                        >
                                            Очистити пошук
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-100">
                                    {filteredProcedures.map(({ procedure, count }) => (
                                        <button
                                            key={procedure}
                                            onClick={() => setSelectedProcedure(procedure)}
                                            className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-left"
                                        >
                                            <div className="flex items-center gap-4">
                                                <span className="text-2xl">{getProcedureIcon(procedure)}</span>
                                                <div>
                                                    <div className="font-medium text-gray-900">{procedure}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {count} {count === 1 ? 'запис' : count < 5 ? 'записи' : 'записів'}
                                                    </div>
                                                </div>
                                            </div>
                                            <ChevronRight size={20} className="text-gray-400" />
                                        </button>
                                    ))}
                                </div>
                            )
                        )}
                    </div>
                </>
            )}

            {/* FAB - Add Patient */}
            <button
                onClick={onNewPatientClick}
                className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 z-40"
            >
                <Plus size={24} />
            </button>

            {/* Patient Detail Modal */}
            <PatientDetailModal
                isOpen={selectedPatient !== null}
                onClose={() => setSelectedPatient(null)}
                patient={selectedPatient}
            />
        </div>
    );
}
