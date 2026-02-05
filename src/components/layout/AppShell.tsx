import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface AppShellProps {
    children: React.ReactNode;
    onNewPatientClick: () => void;
}

export function AppShell({ children, onNewPatientClick }: AppShellProps) {
    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar onNewPatientClick={onNewPatientClick} />
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
