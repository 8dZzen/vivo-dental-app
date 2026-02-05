import { useMemo } from 'react';
import { Search, Plus, ArrowUpDown } from 'lucide-react';
import { PatientRow } from '../components/patients/PatientRow';
import { useData } from '../context/DataContext';
import type { Patient } from '../types';

interface PatientsPageProps {
    onNewPatientClick?: () => void;
}

export function PatientsPage({ onNewPatientClick }: PatientsPageProps) {
    const { searchQuery, setSearchQuery, getFilteredPatients } = useData();

    const filteredPatients = getFilteredPatients();

    // Групування за алфавітом
    const patientsByLetter = useMemo(() => {
        const grouped: Record<string, Patient[]> = {};

        filteredPatients.forEach((patient: Patient) => {
            const letter = patient.lastName.charAt(0).toUpperCase();
            if (!grouped[letter]) {
                grouped[letter] = [];
            }
            grouped[letter].push(patient);
        });

        // Сортуємо ключі алфавітно
        const sortedKeys = Object.keys(grouped).sort((a, b) =>
            a.localeCompare(b, 'uk')
        );

        return { grouped, sortedKeys };
    }, [filteredPatients]);

    return (
        <div className="h-full flex flex-col">
            {/* Tabs */}
            <div className="flex items-center gap-4 px-6 py-3 border-b border-gray-200 bg-white">
                <button className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg font-medium">
                    <span className="text-lg">👥</span>
                    Пацієнти
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                    <span className="text-lg">🔍</span>
                    Пошук етапів
                </button>
            </div>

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
                        <button className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                            <ArrowUpDown size={16} />
                            <span className="text-sm">За алфавітом</span>
                        </button>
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
                                        onClick={() => console.log('Open patient:', patient.id)}
                                        isHighlighted={patient.isHighlighted}
                                    />
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* FAB - Add Patient */}
            <button
                onClick={onNewPatientClick}
                className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 z-40"
            >
                <Plus size={24} />
            </button>
        </div>
    );
}
