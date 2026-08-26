/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Flame, 
  Leaf, 
  BookOpen, 
  HelpCircle 
} from 'lucide-react';

import { MaterialItem, MaterialCategory, PortalSettings, ClientAccess, DownloadLog } from './types';
import { 
  getStoredMaterials, 
  saveStoredMaterials, 
  getStoredSettings, 
  saveStoredSettings, 
  getStoredClients, 
  saveStoredClients, 
  getStoredLogs, 
  recordDownloadLog,
  getClientDownloadedItems,
  saveClientDownloadedItem,
  getStoredCompletedDays,
  saveStoredCompletedDays,
  getStoredCurrentDay,
  saveStoredCurrentDay
} from './utils/storage';
import { generateMaterialPDF } from './utils/pdfGenerator';

import { DarkSidebar } from './components/DarkSidebar';
import { DarkHeader } from './components/DarkHeader';
import { GoalTrackCarousel } from './components/GoalTrackCarousel';
import { ProgressWaveChart } from './components/ProgressWaveChart';
import { MethodDashboardWidgets } from './components/MethodDashboardWidgets';
import { DarkMaterialsSection } from './components/DarkMaterialsSection';
import { ScheduleModal } from './components/ScheduleModal';
import { MaterialModal } from './components/MaterialModal';
import { ProteinCalculatorModal } from './components/ProteinCalculatorModal';
import { CertificateModal } from './components/CertificateModal';
import { AdminPanel } from './components/AdminPanel';
import { LoginModal } from './components/LoginModal';
import { EmailTemplatesModal } from './components/EmailTemplatesModal';

export default function App() {
  // State
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [settings, setSettings] = useState<PortalSettings>(getStoredSettings());
  const [clients, setClients] = useState<ClientAccess[]>([]);
  const [logs, setLogs] = useState<DownloadLog[]>([]);
  
  // User Session State
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [downloadedItems, setDownloadedItems] = useState<string[]>([]);
  const [completedDays, setCompletedDays] = useState<number[]>(getStoredCompletedDays());
  const [currentDay, setCurrentDay] = useState<number>(getStoredCurrentDay()); // Default to saved Day or Day 8
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Filter & Search State
  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory>('todos');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Modals
  const [activeMaterial, setActiveMaterial] = useState<MaterialItem | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState<boolean>(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState<boolean>(false);
  const [isEmailTemplatesOpen, setIsEmailTemplatesOpen] = useState<boolean>(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState<boolean>(false);

  // Initialize Data & URL Query Parameters
  useEffect(() => {
    const loadedMaterials = getStoredMaterials();
    const loadedSettings = getStoredSettings();
    const loadedClients = getStoredClients();
    const loadedLogs = getStoredLogs();
    const loadedDownloads = getClientDownloadedItems();

    setMaterials(loadedMaterials);
    setSettings(loadedSettings);
    setClients(loadedClients);
    setLogs(loadedLogs);
    setDownloadedItems(loadedDownloads);

    // Detect URL params from email link: ?email=...&name=...&token=...&admin=true
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const emailParam = urlParams.get('email') || urlParams.get('access');
      const nameParam = urlParams.get('name');
      const adminParam = urlParams.get('admin');

      if (emailParam) {
        setUserEmail(emailParam);
        if (nameParam) setUserName(nameParam);
      } else {
        setUserEmail('aluna@evoluafit.com');
        setUserName('Aluna VIP');
      }

      if (adminParam === 'true' || adminParam === '1') {
        setIsAdmin(true);
      }
    }
  }, []);

  // Download Trigger Handler
  const handleDownload = (material: MaterialItem) => {
    // 1. Confetti effect
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.75 },
      colors: ['#25e69e', '#12c481', '#06b6d4', '#f59e0b', '#ffffff']
    });

    // 2. Mark item as downloaded
    const updatedDownloads = saveClientDownloadedItem(material.id);
    setDownloadedItems(updatedDownloads);

    // 3. Record log
    recordDownloadLog(
      userEmail || 'aluna@evoluafit.com',
      userName || 'Aluna VIP',
      material.id,
      material.title
    );

    // 4. Download file
    if (material.downloadUrl && material.downloadUrl.trim().startsWith('http')) {
      window.open(material.downloadUrl, '_blank');
    } else {
      generateMaterialPDF(material, userEmail || undefined, userName || undefined);
    }
  };

  const handleOpenMaterialByCategory = (category: string) => {
    const matched = materials.find(m => m.category === category);
    if (matched) {
      setActiveMaterial(matched);
    } else {
      setSelectedCategory(category as MaterialCategory);
      setActiveTab('materiais');
    }
  };

  const handleSelectTab = (tab: string) => {
    if (tab === 'plan') {
      setIsScheduleOpen(true);
      return;
    }
    if (tab === 'progress') {
      setActiveTab('dashboard');
      setTimeout(() => {
        const el = document.getElementById('evolucao-section');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return;
    }
    if (tab === 'community') {
      if (settings.vipCommunityUrl) {
        window.open(settings.vipCommunityUrl, '_blank');
      } else {
        alert('Comunidade exclusiva de alunas liberada.');
      }
      return;
    }
    setActiveTab(tab);
  };

  const handleLogin = (email: string, name?: string) => {
    setUserEmail(email);
    if (name) setUserName(name);
  };

  const handleLogout = () => {
    setUserEmail(null);
    setUserName(null);
  };

  const handleToggleDayCompletion = (day: number) => {
    let updated: number[];
    if (completedDays.includes(day)) {
      updated = completedDays.filter(d => d !== day);
    } else {
      updated = [...completedDays, day].sort((a, b) => a - b);
      confetti({
        particleCount: 60,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#25e69e', '#06b6d4', '#f59e0b', '#ffffff']
      });
    }
    setCompletedDays(updated);
    saveStoredCompletedDays(updated);
  };

  const handleSelectProtocolDay = (day: number) => {
    setCurrentDay(day);
    saveStoredCurrentDay(day);
  };

  const handlePrevDay = () => {
    const next = Math.max(1, currentDay - 1);
    setCurrentDay(next);
    saveStoredCurrentDay(next);
  };

  const handleNextDay = () => {
    const next = Math.min(25, currentDay + 1);
    setCurrentDay(next);
    saveStoredCurrentDay(next);
  };

  const handleSaveMaterials = (newMaterials: MaterialItem[]) => {
    setMaterials(newMaterials);
    saveStoredMaterials(newMaterials);
  };

  const handleSaveClients = (newClients: ClientAccess[]) => {
    setClients(newClients);
    saveStoredClients(newClients);
  };

  const handleSaveSettings = (newSettings: PortalSettings) => {
    setSettings(newSettings);
    saveStoredSettings(newSettings);
  };

  return (
    <div className="min-h-screen bg-[#031510] text-slate-100 flex flex-col font-sans antialiased selection:bg-[#25e69e] selection:text-[#031d15]">
      
      {/* Top Header matching "Evolua Fit" dark header with date/day switcher */}
      <DarkHeader
        settings={settings}
        userName={userName}
        userEmail={userEmail}
        currentDay={currentDay}
        onPrevDay={handlePrevDay}
        onNextDay={handleNextDay}
        onLogout={handleLogout}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onSelectTab={handleSelectTab}
      />

      {/* Main Layout: Left Dark Nav Sidebar + Central Dashboard Content */}
      <div className="flex-1 flex flex-row w-full">
        
        {/* Left Dark Sidebar with Icons */}
        <DarkSidebar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          totalMaterials={materials.length}
          downloadedCount={downloadedItems.length}
        />

        {/* Central Dashboard & Materials Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 overflow-y-auto max-w-[1550px]">
          
          {activeTab === 'materiais' ? (
            /* Dedicated View: ONLY the Materials Library */
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#051c15] p-5 sm:p-6 rounded-3xl border border-[#0d3b2f] shadow-xl">
                <div>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="text-xs font-bold text-[#25e69e] hover:text-emerald-300 flex items-center gap-1.5 mb-2 transition-colors group"
                  >
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    <span>Voltar ao Painel Principal</span>
                  </button>
                  <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Central de Materiais & Downloads
                  </h1>
                  <p className="text-xs sm:text-sm text-emerald-300/80 font-medium">
                    Acesse, leia e baixe seus guias oficiais, receitas, cardápios, planilhas e áudios do Método 20 Dias.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-xl bg-[#08291f] text-emerald-300 border border-[#10483a] text-xs font-bold">
                    {materials.length} Materiais Disponíveis
                  </span>
                </div>
              </div>

              {/* Central Dedicated Section: Purchased Materials Hub */}
              <div id="materiais-section">
                <DarkMaterialsSection
                  materials={materials}
                  downloadedItems={downloadedItems}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  onOpenReader={(mat) => setActiveMaterial(mat)}
                  onDownload={handleDownload}
                />
              </div>
            </div>
          ) : (
            /* Standard Dashboard View (Full Overview) */
            <>
              {/* Top Primary Block: GOAL / Build Muscles Horizontal Scroll Carousel */}
              <GoalTrackCarousel
                onOpenMaterialByCategory={handleOpenMaterialByCategory}
                onOpenCalculator={() => setIsCalculatorOpen(true)}
              />

              {/* Evolution & Performance Chart Section */}
              <div id="evolucao-section">
                <ProgressWaveChart
                  onOpenCalculator={() => setIsCalculatorOpen(true)}
                />
              </div>

              {/* Central Dedicated Section: Purchased Materials Hub */}
              <div id="materiais-section">
                <DarkMaterialsSection
                  materials={materials}
                  downloadedItems={downloadedItems}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  onOpenReader={(mat) => setActiveMaterial(mat)}
                  onDownload={handleDownload}
                />
              </div>

              {/* 3 Bottom Widgets (Nutrition Checklist, Lifestyle Metrics, Goals & Habits) */}
              <MethodDashboardWidgets
                onOpenCalculator={() => setIsCalculatorOpen(true)}
                onOpenShots={() => handleOpenMaterialByCategory('shots')}
              />
            </>
          )}

        </main>

      </div>

      {/* Clean Bottom Footer */}
      <footer className="bg-[#020e0a] border-t border-[#092b22] text-emerald-400/60 text-xs py-4 px-6">
        <div className="max-w-[1550px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span className="font-bold text-emerald-200">
            EVOLUA FIT • Central Oficial do Aluno
          </span>
          <span className="text-[11px] text-emerald-400/50">
            Acesso vitalício e ilimitado aos seus e-books e materiais.
          </span>
        </div>
      </footer>

      {/* Modals */}
      <MaterialModal
        material={activeMaterial}
        userEmail={userEmail}
        userName={userName}
        onClose={() => setActiveMaterial(null)}
        onDownload={handleDownload}
      />

      <ScheduleModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        onOpenMaterial={() => handleOpenMaterialByCategory('protocolo')}
        currentDay={currentDay}
        completedDays={completedDays}
        onToggleDayCompletion={handleToggleDayCompletion}
        onSelectDay={handleSelectProtocolDay}
      />

      <ProteinCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        userName={userName}
      />

      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        userName={userName}
        userEmail={userEmail}
        completedCount={downloadedItems.length}
        totalCount={materials.length}
      />

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        materials={materials}
        clients={clients}
        settings={settings}
        logs={logs}
        onSaveMaterials={handleSaveMaterials}
        onSaveClients={handleSaveClients}
        onSaveSettings={handleSaveSettings}
        onTestLink={(email, name) => {
          setUserEmail(email);
          if (name) setUserName(name);
          setIsAdminOpen(false);
        }}
        onOpenEmailTemplates={() => setIsEmailTemplatesOpen(true)}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
      />

      <EmailTemplatesModal
        isOpen={isEmailTemplatesOpen}
        onClose={() => setIsEmailTemplatesOpen(false)}
        settings={settings}
      />

    </div>
  );
}
