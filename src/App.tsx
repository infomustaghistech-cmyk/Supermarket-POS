import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Toast } from './components/Toast';
import { ReceiptModal } from './components/ReceiptModal';

import { LoginView } from './components/views/LoginView';
import { DashboardView } from './components/views/DashboardView';
import { PosTillView } from './components/views/PosTillView';
import { ProductsView } from './components/views/ProductsView';
import { PurchasingView } from './components/views/PurchasingView';
import { PromotionsView } from './components/views/PromotionsView';
import { CustomersView } from './components/views/CustomersView';
import { BranchesView } from './components/views/BranchesView';
import { VatReportView } from './components/views/VatReportView';
import { UsersRbacView } from './components/views/UsersRbacView';
import { AggregatorsView } from './components/views/AggregatorsView';
import { SettingsView } from './components/views/SettingsView';

const MainContent: React.FC = () => {
  const { activeView, isLoggedIn } = useApp();

  if (!isLoggedIn) {
    return (
      <>
        <LoginView />
        <Toast />
      </>
    );
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'pos-till':
        return <PosTillView />;
      case 'products':
        return <ProductsView />;
      case 'purchasing':
        return <PurchasingView />;
      case 'promotions':
        return <PromotionsView />;
      case 'customers':
        return <CustomersView />;
      case 'branches':
        return <BranchesView />;
      case 'vat-reports':
        return <VatReportView />;
      case 'users-rbac':
        return <UsersRbacView />;
      case 'aggregators':
        return <AggregatorsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  // If in POS Till Kiosk mode, hide sidebar for maximum screen area
  if (activeView === 'pos-till') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 p-6 overflow-hidden">{renderView()}</main>
        <ReceiptModal />
        <Toast />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />
      <div className="flex flex-1 min-h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {renderView()}
        </main>
      </div>
      <ReceiptModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
