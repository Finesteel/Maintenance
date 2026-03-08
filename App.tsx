import React, { useEffect } from 'react';
import { 
    LucideRefreshCw, 
    LucideCloud 
} from 'lucide-react';
import { Tab } from './types';

// Components
import Dashboard from './components/Dashboard';
import MaintenanceLog from './components/MaintenanceLog';
import MachineStatus from './components/MachineStatus';
import MachineLogbookView from './components/MachineLogbookView';
import GeneralJobs from './components/GeneralJobs';
import Inventory from './components/Inventory';
import KnowledgeBase from './components/KnowledgeBase';
import Settings from './components/Settings';
import PasswordGate from './components/PasswordGate';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Hooks
import { useAppState } from './hooks/useAppState';

const App: React.FC = () => {
  const {
    activeTab, setActiveTab,
    isSidebarOpen, setSidebarOpen,
    isSettingsUnlocked, setIsSettingsUnlocked,
    isInitialLoad, isSyncing, syncError, isSupabaseConnected,
    records, setRecords, pmLogs, setPmLogs, bearingLogs, setBearingLogs,
    knowledgeEntries, inventory, setInventory,
    procurementOrders, inventoryTransactions,
    machines, machineImages, machineMetadata,
    systemConfig, technicians, stockAdmins,
    vendors, requesters, otherSections,
    orderedMachines,
    inventorySearch, setInventorySearch, jumpToRecordId, setJumpToRecordId, logFilter, setLogFilter,
    handleAddRecord, handleUpdateRecord, handleDeleteRecord, handleSaveKnowledge, handleDeleteKnowledge,
    handleAddPart, handleUpdatePart, handleDeletePart, handleStockTransaction, handleUpdateTransaction, handleDeleteTransaction,
    handleAddOrder, handleUpdateOrder, handleDeleteOrder, handleAddMachine, handleUpdateMachine, handleUpdateMachineCategory, handleDeleteMachine,
    handleUpdateSystemConfig, handleUpdateMachineImage, handleUpdateMachineMetadata,
    handleAddTech, handleUpdateTech, handleDeleteTech, handleAddStockAdmin, handleUpdateStockAdmin, handleDeleteStockAdmin,
    handleAddVendor, handleUpdateVendor, handleDeleteVendor, handleAddRequester, handleUpdateRequester, handleDeleteRequester,
    handleUpdateOtherSections, forceRefresh, handleExport, handleImport, handleReset, forcePush,
    faultAreas,
    SESSION_CLIENT_ID
  } = useAppState();

  // Security: Reset lock when moving away from Settings
  useEffect(() => {
      if (activeTab !== Tab.SETTINGS) {
          setIsSettingsUnlocked(false);
      }
      if (activeTab !== Tab.INVENTORY_LIST) {
          setInventorySearch('');
      }
  }, [activeTab]);

  const navigateToLog = (id: string) => { setJumpToRecordId(id); setActiveTab(Tab.LOGS); };
  const navigateToInventory = (search?: string) => { if (search) setInventorySearch(search); setActiveTab(Tab.INVENTORY_LIST); };

  const renderContent = () => {
      if (isInitialLoad) return (
        <div className="flex flex-col items-center justify-center h-full space-y-8 animate-pulse">
            <div className="relative"><LucideRefreshCw className="w-20 h-20 text-blue-100 animate-spin" /><LucideCloud className="w-10 h-10 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" /></div>
            <div className="text-center"><h2 className="text-lg font-black text-slate-800 uppercase tracking-widest mb-2">Finesteel OS Cloud Booting</h2><p className="text-sm font-bold text-slate-400">正在建立多设备实时加密隧道...</p></div>
        </div>
      );

      switch(activeTab) {
          case Tab.DASHBOARD: return <Dashboard records={records} machines={machines} systemConfig={systemConfig} technicians={technicians} inventory={inventory} inventoryTransactions={inventoryTransactions} onNavigateToLog={navigateToLog} />;
          case Tab.LOGS: return <MaintenanceLog records={records} inventory={inventory} onAddRecord={handleAddRecord} onUpdateRecord={handleUpdateRecord} onDeleteRecord={handleDeleteRecord} onAddToKnowledge={handleSaveKnowledge} highlightedRecordId={jumpToRecordId} initialMachineFilter={logFilter?.machine} initialAreaFilter={logFilter?.area} onClearInitialFilters={() => { setLogFilter(null); setJumpToRecordId(null); }} defaultView="internal" machines={machines} orderedMachines={orderedMachines} faultAreas={faultAreas} systemConfig={systemConfig} technicians={technicians} vendors={vendors} onAddMachine={handleAddMachine} onUpdateMachine={handleUpdateMachine} onDeleteMachine={handleDeleteMachine} onAddFaultArea={(val) => {}} onUpdateFaultArea={(old, newVal) => {}} onDeleteFaultArea={(val) => {}} onAddTechnician={handleAddTech} onUpdateTechnician={handleUpdateTech} onDeleteTechnician={handleDeleteTech} onAddVendor={handleAddVendor} onUpdateVendor={handleUpdateVendor} onDeleteVendor={handleDeleteVendor} />;
          case Tab.STATUS: return <MachineStatus pmLogs={pmLogs} setPmLogs={setPmLogs} bearingLogs={bearingLogs} setBearingLogs={setBearingLogs} records={records} machines={machines} systemConfig={systemConfig} inventory={inventory} machineImages={machineImages} machineMetadata={machineMetadata} onUpdateMachineMetadata={handleUpdateMachineMetadata} otherSections={otherSections} onUpdateOtherSections={handleUpdateOtherSections} onUpdateMachineImage={handleUpdateMachineImage} onUpdateSystemConfig={handleUpdateSystemConfig} onNavigateToLogs={(machine, area) => { setLogFilter({ machine, area }); setActiveTab(Tab.LOGS); }} onNavigateToLog={navigateToLog} onNavigateToInventory={navigateToInventory} onAddRecord={handleAddRecord} onUpdateRecord={handleUpdateRecord} onDeleteRecord={handleDeleteRecord} onAddMachine={handleAddMachine} onUpdateMachine={handleUpdateMachine} onUpdateMachineCategory={handleUpdateMachineCategory} onDeleteMachine={handleDeleteMachine} technicians={technicians} />;
          case Tab.LOGBOOK: return <MachineLogbookView pmLogs={pmLogs} setPmLogs={setPmLogs} bearingLogs={bearingLogs} setBearingLogs={setBearingLogs} records={records} machines={machines} machineImages={machineImages} machineMetadata={machineMetadata} onUpdateMachineMetadata={handleUpdateMachineMetadata} technicians={technicians} systemConfig={systemConfig} onUpdateMachineImage={handleUpdateMachineImage} onAddMachine={handleAddMachine} onUpdateMachine={handleUpdateMachine} onDeleteMachine={handleDeleteMachine} onNavigateToLog={navigateToLog} otherSections={otherSections} />;
          case Tab.JOBS: return <GeneralJobs records={records} onAddRecord={handleAddRecord} onUpdateRecord={handleUpdateRecord} onDeleteRecord={handleDeleteRecord} technicians={technicians} onAddTechnician={handleAddTech} onUpdateTechnician={handleUpdateTech} onDeleteTechnician={handleDeleteTech} inventory={inventory} onStockTransaction={handleStockTransaction} />;
          case Tab.INVENTORY_LIST: return <Inventory viewMode="INVENTORY" inventory={inventory} procurementOrders={procurementOrders} inventoryTransactions={inventoryTransactions} maintenanceRecords={records} onAddPart={handleAddPart} onUpdatePart={handleUpdatePart} onDeletePart={handleDeletePart} onAddOrder={handleAddOrder} onUpdateOrder={handleUpdateOrder} onDeleteOrder={handleDeleteOrder} onStockTransaction={handleStockTransaction} onUpdateTransaction={handleUpdateTransaction} onDeleteTransaction={handleDeleteTransaction} onNavigateToLog={navigateToLog} machines={machines} orderedMachines={orderedMachines} locations={faultAreas} systemConfig={systemConfig} vendors={vendors} requesters={requesters} technicians={stockAdmins} onAddVendor={handleAddVendor} onUpdateVendor={handleUpdateVendor} onDeleteVendor={handleDeleteVendor} onAddRequester={handleAddRequester} onUpdateRequester={handleUpdateRequester} onDeleteRequester={handleDeleteRequester} onAddTechnician={handleAddStockAdmin} onUpdateTechnician={handleUpdateStockAdmin} onDeleteTechnician={handleDeleteStockAdmin} />;
          case Tab.PURCHASE_LOG: return <Inventory viewMode="PROCUREMENT" inventory={inventory} procurementOrders={procurementOrders} inventoryTransactions={inventoryTransactions} maintenanceRecords={records} onAddPart={handleAddPart} onUpdatePart={handleUpdatePart} onDeletePart={handleDeletePart} onAddOrder={handleAddOrder} onUpdateOrder={handleUpdateOrder} onDeleteOrder={handleDeleteOrder} onStockTransaction={handleStockTransaction} onUpdateTransaction={handleUpdateTransaction} onDeleteTransaction={handleDeleteTransaction} onNavigateToLog={navigateToLog} machines={machines} orderedMachines={orderedMachines} locations={faultAreas} systemConfig={systemConfig} vendors={vendors} requesters={requesters} technicians={stockAdmins} onAddVendor={handleAddVendor} onUpdateVendor={handleUpdateVendor} onDeleteVendor={handleDeleteVendor} onAddRequester={handleAddRequester} onUpdateRequester={handleUpdateRequester} onDeleteRequester={handleDeleteRequester} onAddTechnician={handleAddStockAdmin} onUpdateTechnician={handleUpdateStockAdmin} onDeleteTechnician={handleDeleteStockAdmin} />;
          case Tab.STOCK_HISTORY: return <Inventory viewMode="TRANSACTIONS" inventory={inventory} procurementOrders={procurementOrders} inventoryTransactions={inventoryTransactions} maintenanceRecords={records} onAddPart={handleAddPart} onUpdatePart={handleUpdatePart} onDeletePart={handleDeletePart} onAddOrder={handleAddOrder} onUpdateOrder={handleUpdateOrder} onDeleteOrder={handleDeleteOrder} onStockTransaction={handleStockTransaction} onUpdateTransaction={handleUpdateTransaction} onDeleteTransaction={handleDeleteTransaction} onNavigateToLog={navigateToLog} machines={machines} orderedMachines={orderedMachines} locations={faultAreas} systemConfig={systemConfig} vendors={vendors} requesters={requesters} technicians={stockAdmins} onAddVendor={handleAddVendor} onUpdateVendor={handleUpdateVendor} onDeleteVendor={handleDeleteVendor} onAddRequester={handleAddRequester} onUpdateRequester={handleUpdateRequester} onDeleteRequester={handleDeleteRequester} onAddTechnician={handleAddStockAdmin} onUpdateTechnician={handleUpdateStockAdmin} onDeleteTechnician={handleDeleteStockAdmin} />;
          case Tab.KNOWLEDGE: return <KnowledgeBase entries={knowledgeEntries} inventory={inventory} onSave={handleSaveKnowledge} onDelete={handleDeleteKnowledge} machines={machines} orderedMachines={orderedMachines} systemConfig={systemConfig} onAddMachine={handleAddMachine} onUpdateMachine={handleUpdateMachine} onDeleteMachine={handleDeleteMachine} />;
          case Tab.SETTINGS: if (!isSettingsUnlocked) return <PasswordGate onUnlock={() => setIsSettingsUnlocked(true)} />; return <Settings onExport={handleExport} onImport={handleImport} onReset={handleReset} machines={machines} onAddMachine={handleAddMachine} onUpdateMachine={handleUpdateMachine} onDeleteMachine={handleDeleteMachine} stockAdmins={stockAdmins} onAddStockAdmin={handleAddStockAdmin} onUpdateStockAdmin={handleUpdateStockAdmin} onDeleteStockAdmin={handleDeleteStockAdmin} technicians={technicians} onAddTechnician={handleAddTech} onUpdateTechnician={handleUpdateTech} onDeleteTechnician={handleDeleteTech} records={records} inventory={inventory} onUpdateRecords={setRecords} onUpdateInventory={setInventory} onReconnect={forceRefresh} onForcePush={forcePush} />;
          default: return <Dashboard records={records} machines={machines} systemConfig={systemConfig} technicians={technicians} inventory={inventory} inventoryTransactions={inventoryTransactions} onNavigateToLog={navigateToLog} />;
      }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isSidebarOpen={isSidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        isSyncing={isSyncing} 
        isSupabaseConnected={isSupabaseConnected} 
        syncError={syncError} 
        SESSION_CLIENT_ID={SESSION_CLIENT_ID} 
        forceRefresh={forceRefresh} 
      />
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
          <Header activeTab={activeTab} setSidebarOpen={setSidebarOpen} />
          <div className="flex-1 overflow-auto p-4 md:p-8 bg-slate-50/50">{renderContent()}</div>
      </main>
    </div>
  );
};

export default App;
