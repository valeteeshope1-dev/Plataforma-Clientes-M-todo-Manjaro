import React, { useState } from 'react';
import { 
  X, 
  Settings, 
  Link as LinkIcon, 
  FolderPlus, 
  Users, 
  BarChart3, 
  Download, 
  Plus, 
  Trash2, 
  Edit3, 
  Copy, 
  Check, 
  ExternalLink, 
  Send, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  Save, 
  RefreshCw,
  FileText,
  Lock,
  Unlock,
  Headphones,
  Salad,
  Flame,
  Gift,
  UploadCloud,
  FileCheck,
  CheckCircle2
} from 'lucide-react';
import { MaterialItem, MaterialCategory, FileType, ClientAccess, DownloadLog, PortalSettings } from '../types';
import { generateClientToken } from '../utils/storage';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  materials: MaterialItem[];
  clients: ClientAccess[];
  logs: DownloadLog[];
  settings: PortalSettings;
  appUrl: string;
  onSaveMaterials: (materials: MaterialItem[]) => void;
  onSaveClients: (clients: ClientAccess[]) => void;
  onSaveSettings: (settings: PortalSettings) => void;
  onTestLink: (email: string, name?: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  materials,
  clients,
  logs,
  settings,
  appUrl,
  onSaveMaterials,
  onSaveClients,
  onSaveSettings,
  onTestLink
}) => {
  const [activeTab, setActiveTab] = useState<'links' | 'storage' | 'clients' | 'metrics' | 'settings'>('links');
  
  // Link Generator State
  const [targetEmail, setTargetEmail] = useState('');
  const [targetName, setTargetName] = useState('');
  const [batchEmails, setBatchEmails] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Material Form State
  const [editingMaterial, setEditingMaterial] = useState<MaterialItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Client Form State
  const [newClientEmail, setNewClientEmail] = useState('');
  const [newClientName, setNewClientName] = useState('');

  // Settings State
  const [formSettings, setFormSettings] = useState<PortalSettings>(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  if (!isOpen) return null;

  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : appUrl;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleGenerateLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetEmail.trim()) return;

    const email = targetEmail.trim();
    const name = targetName.trim();
    const token = generateClientToken(email);
    
    const params = new URLSearchParams();
    params.set('email', email);
    if (name) params.set('name', name);
    params.set('token', token);

    const fullUrl = `${currentOrigin}/?${params.toString()}`;
    setGeneratedLink(fullUrl);

    // Register client in storage
    const exists = clients.some(c => c.email.toLowerCase() === email.toLowerCase());
    if (!exists) {
      const newClient: ClientAccess = {
        id: 'cli-' + Math.random().toString(36).substring(2, 9),
        name: name || 'Aluno VIP',
        email,
        token,
        createdAt: new Date().toISOString(),
        downloadsCount: 0,
        downloadedItemIds: [],
        status: 'active',
        notes: 'Gerado no Painel do Produtor'
      };
      onSaveClients([newClient, ...clients]);
    }
  };

  // Materials CRUD
  const handleDeleteMaterial = (id: string) => {
    if (confirm('Tem certeza que deseja remover este material da lista de downloads?')) {
      const updated = materials.filter(m => m.id !== id);
      onSaveMaterials(updated);
    }
  };

  const handleSaveMaterialForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMaterial) return;

    if (isAddingNew) {
      onSaveMaterials([editingMaterial, ...materials]);
    } else {
      const updated = materials.map(m => m.id === editingMaterial.id ? editingMaterial : m);
      onSaveMaterials(updated);
    }

    setEditingMaterial(null);
    setIsAddingNew(false);
  };

  const handleCreateNewMaterial = () => {
    const newItem: MaterialItem = {
      id: 'mat-' + Date.now().toString(36),
      title: 'Novo E-book / Material Método Manjaro',
      subtitle: 'Guia complementar de alimentação e saciedade',
      category: 'protocolo',
      type: 'pdf',
      fileSize: '3.5 MB',
      pagesOrDuration: '24 Páginas',
      description: 'Descrição do material para os alunos.',
      coverGradient: 'from-purple-700 to-indigo-950',
      iconName: 'BookOpen',
      badge: 'NOVO',
      downloadCount: 0,
      tags: ['Novo', 'Material', 'Manjaro'],
      lastUpdated: 'Adicionado Recentemente',
      chapters: [
        {
          title: 'Capítulo 1: Introdução ao Módulo',
          content: 'Conteúdo explicativo deste novo material para leitura online e download.'
        }
      ]
    };
    setEditingMaterial(newItem);
    setIsAddingNew(true);
  };

  // Settings Save
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(formSettings);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  // Export JSON Backup
  const handleExportBackup = () => {
    const backupData = {
      exportDate: new Date().toISOString(),
      portalTitle: settings.portalTitle,
      materials,
      clients,
      logs,
      settings
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_metodo_manjaro_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0D1222] border border-purple-500/40 rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Top Header */}
        <div className="p-5 bg-gradient-to-r from-purple-950 via-[#11162B] to-indigo-950 border-b border-purple-500/30 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center">
              <Settings className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white">
                  Painel do Produtor & Armazenamento
                </h2>
                <span className="text-[10px] font-black uppercase bg-purple-600/30 text-purple-200 border border-purple-500/40 px-2 py-0.5 rounded-lg">
                  Área Administrativa
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Gerencie arquivos de download, gere links para envio no e-mail e monitore acessos dos alunos.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-5 pt-3 bg-[#080B14] border-b border-purple-500/20 flex items-center gap-2 overflow-x-auto">
          
          <button
            onClick={() => { setActiveTab('links'); setEditingMaterial(null); }}
            className={`py-2.5 px-4 rounded-t-xl text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'links'
                ? 'border-purple-400 text-purple-300 bg-[#141A2E]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <LinkIcon className="w-4 h-4 text-purple-400" />
            <span>1. Gerar Links para E-mail</span>
          </button>

          <button
            onClick={() => { setActiveTab('storage'); setEditingMaterial(null); }}
            className={`py-2.5 px-4 rounded-t-xl text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'storage'
                ? 'border-purple-400 text-purple-300 bg-[#141A2E]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FolderPlus className="w-4 h-4 text-purple-400" />
            <span>2. Acervo de Arquivos ({materials.length})</span>
          </button>

          <button
            onClick={() => { setActiveTab('clients'); setEditingMaterial(null); }}
            className={`py-2.5 px-4 rounded-t-xl text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'clients'
                ? 'border-purple-400 text-purple-300 bg-[#141A2E]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4 text-purple-400" />
            <span>3. Lista de Alunos ({clients.length})</span>
          </button>

          <button
            onClick={() => { setActiveTab('metrics'); setEditingMaterial(null); }}
            className={`py-2.5 px-4 rounded-t-xl text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'metrics'
                ? 'border-purple-400 text-purple-300 bg-[#141A2E]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-purple-400" />
            <span>4. Histórico & Logs ({logs.length})</span>
          </button>

          <button
            onClick={() => { setActiveTab('settings'); setEditingMaterial(null); }}
            className={`py-2.5 px-4 rounded-t-xl text-xs font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'settings'
                ? 'border-purple-400 text-purple-300 bg-[#141A2E]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Settings className="w-4 h-4 text-purple-400" />
            <span>5. Configurações</span>
          </button>

        </div>

        {/* Tab Contents Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#0D1222] text-white">
          
          {/* TAB 1: Link Generator for Email marketing */}
          {activeTab === 'links' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              
              <div className="bg-purple-950/40 border border-purple-500/30 rounded-2xl p-4 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-yellow-300 shrink-0 mt-0.5" />
                <div className="text-xs text-purple-200">
                  <strong className="text-white block font-bold">Como funciona a entrega por e-mail:</strong>
                  Ao enviar o link com a tag <code className="bg-black/40 px-1.5 py-0.5 rounded text-yellow-300 font-mono">?email=cliente@email.com&name=Nome</code>, o aluno entra direto na área de downloads liberada sem precisar de senha complexa.
                </div>
              </div>

              {/* Single Generator Form */}
              <form onSubmit={handleGenerateLink} className="bg-[#080B14] border border-purple-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
                <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-purple-400" />
                  Gerar Link Individual para um Aluno
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      E-mail do Membro / Aluno:
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="exemplo@gmail.com"
                      value={targetEmail}
                      onChange={(e) => setTargetEmail(e.target.value)}
                      className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Nome do Membro (Opcional):
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Maria Silva"
                      value={targetName}
                      onChange={(e) => setTargetName(e.target.value)}
                      className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black uppercase text-xs tracking-wider shadow-lg shadow-purple-600/30 transition-all hover:scale-[1.01]"
                >
                  Gerar Link de Acesso Oficial
                </button>
              </form>

              {/* Generated Result Box */}
              {generatedLink && (
                <div className="bg-[#141A2E] border border-purple-500/40 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Link Pronto para Envio!
                    </span>
                    <button
                      onClick={() => onTestLink(targetEmail, targetName)}
                      className="text-xs text-purple-300 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Testar Acesso como este Aluno
                    </button>
                  </div>

                  <div className="bg-[#080B14] p-3 rounded-xl border border-purple-500/30 flex items-center justify-between gap-2">
                    <input
                      type="text"
                      readOnly
                      value={generatedLink}
                      className="w-full bg-transparent text-xs font-mono text-purple-200 focus:outline-none truncate"
                    />
                    <button
                      onClick={() => copyToClipboard(generatedLink, 'link-direct')}
                      className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shrink-0 transition-all"
                    >
                      {copiedKey === 'link-direct' ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>
                </div>
              )}

              {/* Universal Platform Variable Tag */}
              <div className="bg-[#080B14] border border-purple-500/30 rounded-2xl p-5 space-y-3">
                <h4 className="text-xs font-black uppercase text-purple-300">
                  Tag Dinâmica para Automações (ActiveCampaign / Kiwify / Hotmart / Mailchimp)
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Basta colocar este link no botão de entrega do seu e-mail automático. A plataforma substituirá automaticamente as tags de nome e e-mail:
                </p>
                <div className="bg-[#141A2E] p-3 rounded-xl border border-purple-500/30 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-yellow-300 truncate">
                    {currentOrigin}/?email=%EMAIL%&name=%NOME%
                  </span>
                  <button
                    onClick={() => copyToClipboard(`${currentOrigin}/?email=%EMAIL%&name=%NOME%`, 'tag-auto')}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shrink-0"
                  >
                    {copiedKey === 'tag-auto' ? 'Copiado!' : 'Copiar Tag'}
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Materials Storage & Management */}
          {activeTab === 'storage' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-white">Acervo de Materiais para Download</h3>
                  <p className="text-xs text-slate-400">Adicione novos e-books, cardápios, áudios ou links externos.</p>
                </div>
                <button
                  onClick={handleCreateNewMaterial}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar Novo Material</span>
                </button>
              </div>

              {/* Editing or adding material form */}
              {editingMaterial && (
                <form onSubmit={handleSaveMaterialForm} className="bg-[#080B14] border border-purple-500/40 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-purple-500/20">
                    <h4 className="text-sm font-bold text-purple-300">
                      {isAddingNew ? 'Cadastrar Novo Material' : `Editando: ${editingMaterial.title}`}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setEditingMaterial(null)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Cancelar
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Título:</label>
                      <input
                        type="text"
                        required
                        value={editingMaterial.title}
                        onChange={(e) => setEditingMaterial({ ...editingMaterial, title: e.target.value })}
                        className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Subtítulo:</label>
                      <input
                        type="text"
                        value={editingMaterial.subtitle}
                        onChange={(e) => setEditingMaterial({ ...editingMaterial, subtitle: e.target.value })}
                        className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Categoria:</label>
                      <select
                        value={editingMaterial.category}
                        onChange={(e) => setEditingMaterial({ ...editingMaterial, category: e.target.value as any })}
                        className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="protocolo">Protocolo Oficial</option>
                        <option value="cardapios">Cardápios 21 Dias</option>
                        <option value="shots">Shots & Termogênicos</option>
                        <option value="planilhas">Planilhas & Hábitos</option>
                        <option value="audios">Áudios & Reprogramação</option>
                        <option value="bonus">Super Bônus</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Tipo:</label>
                      <select
                        value={editingMaterial.type}
                        onChange={(e) => setEditingMaterial({ ...editingMaterial, type: e.target.value as any })}
                        className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="pdf">PDF E-book</option>
                        <option value="audio">Áudio MP3</option>
                        <option value="sheet">Planilha</option>
                        <option value="link">Link Externo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Tamanho do Arquivo:</label>
                      <input
                        type="text"
                        value={editingMaterial.fileSize}
                        onChange={(e) => setEditingMaterial({ ...editingMaterial, fileSize: e.target.value })}
                        className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Link de Download Externo (Opcional - Google Drive/Dropbox):</label>
                    <input
                      type="url"
                      placeholder="https://drive.google.com/..."
                      value={editingMaterial.downloadUrl || ''}
                      onChange={(e) => setEditingMaterial({ ...editingMaterial, downloadUrl: e.target.value })}
                      className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingMaterial(null)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-[#141A2E] text-slate-300"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30"
                    >
                      Salvar Material
                    </button>
                  </div>
                </form>
              )}

              {/* Materials List Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {materials.map((mat) => (
                  <div key={mat.id} className="bg-[#080B14] border border-purple-500/20 rounded-2xl p-4 flex items-center justify-between gap-3">
                    <div className="space-y-1 truncate">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 uppercase">
                          {mat.category}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">{mat.fileSize}</span>
                      </div>
                      <h4 className="font-bold text-sm text-white truncate">{mat.title}</h4>
                      <p className="text-xs text-slate-400 truncate">{mat.subtitle}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => { setEditingMaterial(mat); setIsAddingNew(false); }}
                        className="p-2 rounded-xl bg-[#141A2E] hover:bg-purple-950 text-purple-300 transition-colors"
                        title="Editar Material"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMaterial(mat.id)}
                        className="p-2 rounded-xl bg-[#141A2E] hover:bg-rose-950 text-rose-400 transition-colors"
                        title="Excluir Material"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 3: Clients List */}
          {activeTab === 'clients' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-white">Alunos com Acesso Homologado</h3>
                <span className="text-xs text-purple-300">{clients.length} alunos cadastrados</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-purple-500/20 rounded-2xl overflow-hidden">
                  <thead className="bg-[#080B14] text-purple-300 font-bold uppercase tracking-wider">
                    <tr>
                      <th className="p-3">Aluno</th>
                      <th className="p-3">E-mail</th>
                      <th className="p-3">Downloads</th>
                      <th className="p-3">Data de Acesso</th>
                      <th className="p-3 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-500/10 bg-[#0D1222]">
                    {clients.map((cli) => (
                      <tr key={cli.id} className="hover:bg-[#141A2E] transition-colors">
                        <td className="p-3 font-bold text-white">{cli.name}</td>
                        <td className="p-3 text-purple-200 font-mono">{cli.email}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 font-bold border border-emerald-500/30">
                            {cli.downloadsCount || 0} baixados
                          </span>
                        </td>
                        <td className="p-3 text-slate-400">{new Date(cli.createdAt).toLocaleDateString('pt-BR')}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => onTestLink(cli.email, cli.name)}
                            className="px-2.5 py-1 rounded-lg bg-purple-600/30 hover:bg-purple-600 text-purple-200 text-[11px] font-bold"
                          >
                            Acessar como Aluno
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: Metrics and Logs */}
          {activeTab === 'metrics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#080B14] border border-purple-500/30 rounded-2xl p-5 text-center">
                  <span className="text-xs uppercase font-bold text-purple-400">Total de Downloads</span>
                  <p className="text-3xl font-black text-white mt-1">{logs.length}</p>
                </div>
                <div className="bg-[#080B14] border border-purple-500/30 rounded-2xl p-5 text-center">
                  <span className="text-xs uppercase font-bold text-purple-400">Alunos Ativos</span>
                  <p className="text-3xl font-black text-emerald-400 mt-1">{clients.length}</p>
                </div>
                <div className="bg-[#080B14] border border-purple-500/30 rounded-2xl p-5 text-center">
                  <span className="text-xs uppercase font-bold text-purple-400">Materiais Cadastrados</span>
                  <p className="text-3xl font-black text-yellow-300 mt-1">{materials.length}</p>
                </div>
              </div>

              {/* Logs Stream */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase text-purple-300">Histórico de Downloads Recentes</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {logs.slice(0, 15).map((log) => (
                    <div key={log.id} className="bg-[#080B14] border border-purple-500/20 rounded-xl p-3 text-xs flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white">{log.clientName}</span>{' '}
                        <span className="text-slate-400">({log.clientEmail}) baixou</span>{' '}
                        <strong className="text-purple-300">{log.materialTitle}</strong>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(log.timestamp).toLocaleTimeString('pt-BR')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Settings & Backup */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-5 max-w-2xl mx-auto">
              
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp de Suporte aos Alunos:</label>
                <input
                  type="text"
                  value={formSettings.supportWhatsApp}
                  onChange={(e) => setFormSettings({ ...formSettings, supportWhatsApp: e.target.value })}
                  className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                  placeholder="+55 11 98765-4321"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Link do Grupo VIP de Alunos:</label>
                <input
                  type="url"
                  value={formSettings.vipCommunityUrl}
                  onChange={(e) => setFormSettings({ ...formSettings, vipCommunityUrl: e.target.value })}
                  className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                  placeholder="https://chat.whatsapp.com/..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Texto da Barra Superior de Avisos:</label>
                <input
                  type="text"
                  value={formSettings.announcementText}
                  onChange={(e) => setFormSettings({ ...formSettings, announcementText: e.target.value })}
                  className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="pt-3 border-t border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#141A2E] hover:bg-slate-800 text-purple-200 border border-purple-500/30 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar Backup em JSON</span>
                </button>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-purple-600/30 flex items-center justify-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{settingsSaved ? 'Configurações Salvas!' : 'Salvar Alterações'}</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
