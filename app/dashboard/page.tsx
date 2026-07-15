'use client';

import { useDashboard } from './hooks/useDashboard';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { MainContent } from './components/MainContent';
import { Modals } from './components/Modals';

export default function Dashboard() {
  const dashboardState = useDashboard();
  const { 
    adminUser, 
    activeTab, 
    sidebarOpen, 
    setSidebarOpen, 
    loading, 
    fetchDbData, 
    pengajuan 
  } = dashboardState;

  if (!adminUser) return null;

  const pendingCount = pengajuan.filter(d => d.status === 'Verifikasi Berkas').length;

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800 antialiased">
      
      {/* SIDEBAR (Left Navigation) */}
      <Sidebar 
        adminUser={adminUser}
        activeTab={activeTab}
        setActiveTab={dashboardState.setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        pendingCount={pendingCount}
        handleLogout={dashboardState.handleLogout}
      />

      {/* MAIN WORKSPACE CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        
        {/* TOPBAR */}
        <Topbar 
          activeTab={activeTab}
          setSidebarOpen={setSidebarOpen}
          loading={loading}
          fetchDbData={fetchDbData}
        />

        {/* WORKSPACE CONTENT BODY */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          {loading ? (
            <div className="flex h-96 items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-slate-500">
                <svg className="animate-spin h-7 w-7 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-sm font-semibold">Sinkronisasi Database...</span>
              </div>
            </div>
          ) : (
            <MainContent {...dashboardState} />
          )}
        </main>
      </div>

      {/* MODALS AREA */}
      <Modals {...dashboardState} />

    </div>
  );
}
