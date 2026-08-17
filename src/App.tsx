/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Flame, 
  Heart, 
  HelpCircle,
  ExternalLink,
  MessageCircle,
  Leaf,
  Lock,
  Zap,
  ArrowRight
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
  saveClientDownloadedItem
} from './utils/storage';
import { generateMaterialPDF } from './utils/pdfGenerator';

import { Header } from './components/Header';
import { BannerHero } from './components/BannerHero';
import { MaterialCard } from './components/MaterialCard';
import { MaterialModal } from './components/MaterialModal';
import { ProteinCalculatorModal } from './components/ProteinCalculatorModal';
import { CertificateModal } from './components/CertificateModal';
import { AdminPanel } from './components/AdminPanel';
import { LoginModal } from './components/LoginModal';
import { EmailTemplatesModal } from './components/EmailTemplatesModal';
import { PainPointsSection } from './components/PainPointsSection';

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
        // Default initial state for student portal
        setUserEmail('membro@metodomanjaro.com');
        setUserName('Membro VIP');
      }

      if (adminParam === 'true' || adminParam === '1') {
        setIsAdmin(true);
      }
    }
  }, []);

  // Filter materials based on search and category
  const filteredMaterials = useMemo(() => {
    return materials.filter(item => {
      const matchesCategory = selectedCategory === 'todos' || item.category === selectedCategory;
      const matchesSearch = !searchTerm.trim() || 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [materials, selectedCategory, searchTerm]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<MaterialCategory, number> = {
      todos: materials.length,
      protocolo: 0,
      cardapios: 0,
      shots: 0,
      planilhas: 0,
      audios: 0,
      bonus: 0
    };

    materials.forEach(m => {
      if (counts[m.category] !== undefined) {
        counts[m.category] += 1;
      }
    });

    return counts;
  }, [materials]);

  // Download Trigger Handler
  const handleDownload = (material: MaterialItem) => {
    // 1. Confetti effect
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.75 },
      colors: ['#A855F7', '#9333EA', '#FACC15', '#EA580C', '#10B981']
    });

    // 2. Mark item as downloaded
    const updatedDownloads = saveClientDownloadedItem(material.id);
    setDownloadedItems(updatedDownloads);

    // 3. Record log
    recordDownloadLog(
      userEmail || 'aluno@metodomanjaro.com',
      userName || 'Aluno VIP',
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

  // Download all official materials button handler
  const handleDownloadPrimary = () => {
    const primary = materials.find(m => m.category === 'protocolo') || materials[0];
    if (primary) {
      handleDownload(primary);
    }
  };

  const scrollToMaterials = () => {
    const el = document.getElementById('materiais-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Login handler
  const handleLogin = (email: string, name?: string) => {
    setUserEmail(email);
    if (name) setUserName(name);
    
    const exists = clients.some(c => c.email.toLowerCase() === email.toLowerCase());
    if (!exists) {
      const newClient: ClientAccess = {
        id: 'cli-' + Date.now(),
        name: name || 'Aluno VIP',
        email,
        token: 'MANJ-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
        createdAt: new Date().toISOString(),
        downloadsCount: 0,
        downloadedItemIds: [],
        status: 'active'
      };
      const updatedClients = [newClient, ...clients];
      setClients(updatedClients);
      saveStoredClients(updatedClients);
    }
  };

  const handleLogout = () => {
    setUserEmail(null);
    setUserName(null);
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

  const handleTestLink = (email: string, name?: string) => {
    setUserEmail(email);
    if (name) setUserName(name);
    setIsAdminOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-slate-100 flex flex-col selection:bg-purple-600 selection:text-white font-sans antialiased">
      
      {/* Header with Exact Brand Palette */}
      <Header
        settings={settings}
        userEmail={userEmail}
        userName={userName}
        isAdmin={isAdmin}
        downloadedCount={downloadedItems.length}
        totalMaterials={materials.length}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenCertificate={() => setIsCertificateOpen(true)}
        onOpenEmailTemplates={() => setIsEmailTemplatesOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        
        {/* Banner Hero with Live Countdown, Promo & Search */}
        <BannerHero
          settings={settings}
          userEmail={userEmail}
          userName={userName}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          categoryCounts={categoryCounts}
          onDownloadAllPdf={handleDownloadPrimary}
          onScrollToMaterials={scrollToMaterials}
        />

        {/* Materials Grid Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
          
          {/* Section Header */}
          <div className="flex items-center justify-between pb-4 border-b border-purple-500/20 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
              <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">
                Acervo de Downloads Liberados
              </h2>
            </div>

            <span className="text-xs text-purple-300 font-bold bg-purple-950/60 px-3 py-1 rounded-full border border-purple-500/30">
              {downloadedItems.length} de {materials.length} salvos
            </span>
          </div>

          {/* Cards Grid */}
          {filteredMaterials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMaterials.map((material) => (
                <MaterialCard
                  key={material.id}
                  material={material}
                  isDownloaded={downloadedItems.includes(material.id)}
                  onOpenReader={(mat) => setActiveMaterial(mat)}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#0D1222] border border-purple-500/30 rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4 shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-[#141A2E] mx-auto flex items-center justify-center text-purple-400">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white">Nenhum material encontrado</h3>
              <p className="text-xs text-slate-400">
                Não encontramos nenhum arquivo com o termo "{searchTerm}". Tente buscar por "cardápio", "shot", "receita" ou selecione "Todos os Materiais".
              </p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory('todos'); }}
                className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-md shadow-purple-600/30"
              >
                Limpar Filtros
              </button>
            </div>
          )}

        </section>

        {/* Pain Points / 6 Obstacles Section from Landing Page */}
        <PainPointsSection onExploreMaterials={scrollToMaterials} />

      </main>

      {/* Footer */}
      <footer className="bg-[#05070E] border-t border-purple-500/20 text-slate-400 text-xs py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="font-black text-white tracking-tight">MÉTODO MANJARO NATURAL 25 DIAS</span>
            <span className="text-purple-300 font-semibold">• Central de Armazenamento e Entrega</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <button onClick={() => setIsAdminOpen(true)} className="hover:text-purple-300 font-semibold transition-colors">
              Painel do Produtor
            </button>
            <span>•</span>
            <button onClick={() => setIsEmailTemplatesOpen(true)} className="hover:text-purple-300 font-semibold transition-colors">
              Modelos de E-mail
            </button>
            <span>•</span>
            <span className="text-slate-500">© 2026 Todos os direitos reservados</span>
          </div>

        </div>
      </footer>

      {/* Interactive In-App Reader / Audio Player Modal */}
      <MaterialModal
        material={activeMaterial}
        userEmail={userEmail}
        userName={userName}
        onClose={() => setActiveMaterial(null)}
        onDownload={handleDownload}
      />

      {/* Protein & Metabolic Goal Calculator Modal */}
      <ProteinCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertificateOpen}
        userEmail={userEmail}
        userName={userName}
        downloadedCount={downloadedItems.length}
        totalMaterials={materials.length}
        onClose={() => setIsCertificateOpen(false)}
      />

      {/* Producer Admin & Email Dispatch Link Generator Panel */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        materials={materials}
        clients={clients}
        logs={logs}
        settings={settings}
        appUrl={typeof window !== 'undefined' ? window.location.origin : 'https://metodomanjaro.com'}
        onSaveMaterials={handleSaveMaterials}
        onSaveClients={handleSaveClients}
        onSaveSettings={handleSaveSettings}
        onTestLink={handleTestLink}
      />

      {/* Email Identification / Login Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
      />

      {/* Ready-to-use Email & WhatsApp Templates Modal */}
      <EmailTemplatesModal
        isOpen={isEmailTemplatesOpen}
        onClose={() => setIsEmailTemplatesOpen(false)}
        appUrl={typeof window !== 'undefined' ? window.location.origin : 'https://metodomanjaro.com'}
      />

    </div>
  );
}
