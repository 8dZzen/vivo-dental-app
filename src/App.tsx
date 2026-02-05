import { useState } from 'react';
import { DataProvider } from './context/DataContext';
import { SettingsProvider } from './context/SettingsContext';
import { AppShell } from './components/layout/AppShell';
import { SchedulePage } from './pages/SchedulePage';
import { PatientsPage } from './pages/PatientsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { NewPatientModal } from './components/modals/NewPatientModal';
import { ToastContainer, useToast } from './components/ui/Toast';
import { useData } from './context/DataContext';
import './index.css';

function AppContent() {
  const { currentView } = useData();
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);
  const { toasts, removeToast, success } = useToast();

  const handleNewPatientSuccess = () => {
    success('Пацієнта успішно додано!');
  };

  const renderPage = () => {
    switch (currentView) {
      case 'schedule':
        return <SchedulePage />;
      case 'patients':
        return <PatientsPage onNewPatientClick={() => setIsNewPatientModalOpen(true)} />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <SchedulePage />;
    }
  };

  return (
    <>
      <AppShell onNewPatientClick={() => setIsNewPatientModalOpen(true)}>
        {renderPage()}
      </AppShell>

      {/* Modals */}
      <NewPatientModal
        isOpen={isNewPatientModalOpen}
        onClose={() => setIsNewPatientModalOpen(false)}
        onSuccess={handleNewPatientSuccess}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
}

function App() {
  return (
    <SettingsProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </SettingsProvider>
  );
}

export default App;
