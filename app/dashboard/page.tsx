'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  ClipboardList, 
  Newspaper, 
  HelpCircle, 
  Contact, 
  ShieldAlert, 
  LogOut, 
  Menu, 
  X, 
  Check, 
  Search, 
  Eye, 
  Edit3, 
  Trash2, 
  Plus, 
  Info, 
  RefreshCw, 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  UserCheck, 
  Calendar,
  AlertTriangle
} from 'lucide-react';

interface UserProfile {
  id: string;
  email: string;
  nama_lengkap: string;
  nik: string;
  phone: string;
}

interface PengajuanDocument {
  id: string;
  code: string;
  user_id: string;
  nik: string;
  nama: string;
  service_type: string;
  service_title: string;
  phone: string;
  email: string;
  alamat: string;
  rt: string;
  rw: string;
  status: 'Verifikasi Berkas' | 'Sedang Diproses' | 'Siap Diambil' | 'Ditolak';
  status_detail: string;
  created_at: string;
  document_url?: string;
  verified_at?: string;
  document_name?: string;
}

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  requirements: string[];
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface NewsItem {
  id: string;
  title: string;
  category: 'Layanan' | 'Pengumuman' | 'Kegiatan';
  content: string;
  created_at: string;
}

interface ContactInfo {
  phone: string;
  email: string;
  alamat: string;
  camat_nama: string;
  camat_nip: string;
}

interface AdminAccount {
  id: string;
  email: string;
  username: string;
  nama: string;
  role: 'Super Admin' | 'Verifikator' | 'Petugas Pelayanan';
  password?: string;
  created_at: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [adminUser, setAdminUser] = useState<AdminAccount | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pengajuan' | 'services' | 'news' | 'faqs' | 'contact' | 'admins'>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Database Data States
  const [pengajuan, setPengajuan] = useState<PengajuanDocument[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [admins, setAdmins] = useState<AdminAccount[]>([]);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Verifikasi Berkas' | 'Sedang Diproses' | 'Siap Diambil' | 'Ditolak'>('all');

  // Modal States
  const [selectedDoc, setSelectedDoc] = useState<PengajuanDocument | null>(null);
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [docStatus, setDocStatus] = useState<string>('Verifikasi Berkas');
  const [docStatusDetail, setDocStatusDetail] = useState('');
  
  // Service CRUD States
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [currentService, setCurrentService] = useState<Partial<ServiceItem>>({ title: '', description: '', requirements: [] });
  const [newRequirement, setNewRequirement] = useState('');

  // News CRUD States
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [currentNews, setCurrentNews] = useState<Partial<NewsItem>>({ title: '', category: 'Layanan', content: '' });

  // FAQ CRUD States
  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [currentFaq, setCurrentFaq] = useState<Partial<FaqItem>>({ question: '', answer: '' });

  // Admin CRUD States
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<Partial<AdminAccount>>({ nama: '', email: '', username: '', role: 'Verifikator', password: '' });

  // Load Admin User Session and DB on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('sipelak_admin_user');
    if (!storedUser) {
      router.replace('/login');
      return;
    }
    setAdminUser(JSON.parse(storedUser));
    fetchDbData();
  }, [router]);

  const fetchDbData = async () => {
    setLoading(true);
    try {
      const [pRes, sRes, nRes, fRes, cRes, aRes] = await Promise.all([
        fetch('/api/mock/pengajuan'),
        fetch('/api/mock/services'),
        fetch('/api/mock/news'),
        fetch('/api/mock/faqs'),
        fetch('/api/mock/contact'),
        fetch('/api/mock/admins')
      ]);

      const [pData, sData, nData, fData, cData, aData] = await Promise.all([
        pRes.json(),
        sRes.json(),
        nRes.json(),
        fRes.json(),
        cRes.json(),
        aRes.json()
      ]);

      setPengajuan(pData);
      setServices(sData);
      setNews(nData);
      setFaqs(fData);
      setContact(cData);
      setAdmins(aData);
    } catch (e) {
      console.error("Error loading database:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('sipelak_admin_user');
    router.replace('/login');
  };

  // ------------------------------------------------------------------------
  // Pengajuan Handlers
  // ------------------------------------------------------------------------
  const handleOpenDocModal = (doc: PengajuanDocument) => {
    setSelectedDoc(doc);
    setDocStatus(doc.status);
    setDocStatusDetail(doc.status_detail);
    setDocModalOpen(true);
  };

  const handleUpdateDocStatus = async () => {
    if (!selectedDoc) return;
    try {
      const res = await fetch(`/api/mock/pengajuan/${selectedDoc.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: docStatus, status_detail: docStatusDetail })
      });
      if (res.ok) {
        setDocModalOpen(false);
        fetchDbData();
      } else {
        alert("Gagal memperbarui status pengajuan");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Helper to get default status description
  const handleDocStatusChange = (status: string) => {
    setDocStatus(status);
    switch (status) {
      case 'Verifikasi Berkas':
        setDocStatusDetail('Berkas pengajuan Anda telah diterima dan sedang diperiksa oleh petugas verifikator kecamatan.');
        break;
      case 'Sedang Diproses':
        setDocStatusDetail('Berkas pengajuan telah terverifikasi lengkap. Dokumen fisik sedang dalam proses pencetakan dan penandatanganan elektronik oleh Camat.');
        break;
      case 'Siap Diambil':
        setDocStatusDetail('Dokumen administrasi Anda telah selesai diterbitkan dan siap diambil. Silakan datang ke loket pelayanan dengan membawa KK asli.');
        break;
      case 'Ditolak':
        setDocStatusDetail('Pengajuan ditolak karena berkas persyaratan tidak lengkap atau tidak sesuai. Silakan lakukan pengajuan ulang.');
        break;
    }
  };

  // ------------------------------------------------------------------------
  // Service CRUD Handlers
  // ------------------------------------------------------------------------
  const handleOpenServiceModal = (service?: ServiceItem) => {
    if (service) {
      setCurrentService(service);
    } else {
      setCurrentService({ title: '', description: '', requirements: [] });
    }
    setNewRequirement('');
    setServiceModalOpen(true);
  };

  const handleAddRequirement = () => {
    if (!newRequirement.trim()) return;
    const reqs = currentService.requirements ? [...currentService.requirements, newRequirement.trim()] : [newRequirement.trim()];
    setCurrentService({ ...currentService, requirements: reqs });
    setNewRequirement('');
  };

  const handleRemoveRequirement = (index: number) => {
    const reqs = currentService.requirements ? [...currentService.requirements] : [];
    reqs.splice(index, 1);
    setCurrentService({ ...currentService, requirements: reqs });
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = !!currentService.id;
    const url = isEdit ? `/api/mock/services/${currentService.id}` : '/api/mock/services';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentService)
      });
      if (res.ok) {
        setServiceModalOpen(false);
        fetchDbData();
      } else {
        const err = await res.json();
        alert(err.error || 'Gagal menyimpan layanan.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus layanan ini?')) return;
    try {
      const res = await fetch(`/api/mock/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchDbData();
      } else {
        alert('Gagal menghapus layanan.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ------------------------------------------------------------------------
  // News CRUD Handlers
  // ------------------------------------------------------------------------
  const handleOpenNewsModal = (item?: NewsItem) => {
    if (item) {
      setCurrentNews(item);
    } else {
      setCurrentNews({ title: '', category: 'Layanan', content: '' });
    }
    setNewsModalOpen(true);
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = !!currentNews.id;
    const url = isEdit ? `/api/mock/news/${currentNews.id}` : '/api/mock/news';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentNews)
      });
      if (res.ok) {
        setNewsModalOpen(false);
        fetchDbData();
      } else {
        alert('Gagal menyimpan berita.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus pengumuman ini?')) return;
    try {
      const res = await fetch(`/api/mock/news/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchDbData();
      } else {
        alert('Gagal menghapus berita.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ------------------------------------------------------------------------
  // FAQ CRUD Handlers
  // ------------------------------------------------------------------------
  const handleOpenFaqModal = (item?: FaqItem) => {
    if (item) {
      setCurrentFaq(item);
    } else {
      setCurrentFaq({ question: '', answer: '' });
    }
    setFaqModalOpen(true);
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = !!currentFaq.id;
    const url = isEdit ? `/api/mock/faqs/${currentFaq.id}` : '/api/mock/faqs';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentFaq)
      });
      if (res.ok) {
        setFaqModalOpen(false);
        fetchDbData();
      } else {
        alert('Gagal menyimpan FAQ.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteFaq = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus FAQ ini?')) return;
    try {
      const res = await fetch(`/api/mock/faqs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchDbData();
      } else {
        alert('Gagal menghapus FAQ.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ------------------------------------------------------------------------
  // Contact Info Settings Handler
  // ------------------------------------------------------------------------
  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/mock/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact)
      });
      if (res.ok) {
        alert('Informasi kontak berhasil disimpan.');
        fetchDbData();
      } else {
        alert('Gagal menyimpan kontak.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ------------------------------------------------------------------------
  // Admin CRUD Handlers
  // ------------------------------------------------------------------------
  const handleOpenAdminModal = (adm?: AdminAccount) => {
    if (adm) {
      setCurrentAdmin(adm);
    } else {
      setCurrentAdmin({ nama: '', email: '', username: '', role: 'Verifikator', password: '' });
    }
    setAdminModalOpen(true);
  };

  const handleSaveAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = !!currentAdmin.id;
    const url = isEdit ? `/api/mock/admins/${currentAdmin.id}` : '/api/mock/admins';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentAdmin)
      });
      if (res.ok) {
        setAdminModalOpen(false);
        fetchDbData();
      } else {
        const err = await res.json();
        alert(err.error || 'Gagal menyimpan admin.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteAdmin = async (id: string) => {
    if (id === adminUser?.id) {
      alert('Anda tidak dapat menghapus akun Anda sendiri.');
      return;
    }
    if (!confirm('Apakah Anda yakin ingin menghapus akun admin ini?')) return;
    try {
      const res = await fetch(`/api/mock/admins/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchDbData();
      } else {
        const err = await res.json();
        alert(err.error || 'Gagal menghapus admin.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ------------------------------------------------------------------------
  // Filter & Search Logic for Submissions Table
  // ------------------------------------------------------------------------
  const filteredSubmissions = pengajuan.filter(doc => {
    const matchesSearch = 
      doc.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.nik.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.code.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Sort submissions by creation time descending (latest first)
  filteredSubmissions.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  // Statistics counters
  const totalCount = pengajuan.length;
  const pendingCount = pengajuan.filter(d => d.status === 'Verifikasi Berkas').length;
  const processingCount = pengajuan.filter(d => d.status === 'Sedang Diproses').length;
  const completedCount = pengajuan.filter(d => d.status === 'Siap Diambil').length;
  const rejectedCount = pengajuan.filter(d => d.status === 'Ditolak').length;

  // Formatting Date function
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('id-ID', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }) + ' WIB';
    } catch (e) {
      return isoString;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Verifikasi Berkas':
        return <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-600/10 ring-inset">Verifikasi Berkas</span>;
      case 'Sedang Diproses':
        return <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/10 ring-inset">Sedang Diproses</span>;
      case 'Siap Diambil':
        return <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-semibold text-green-700 ring-1 ring-green-600/20 ring-inset">Siap Diambil</span>;
      case 'Ditolak':
        return <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-600/10 ring-inset">Ditolak</span>;
      default:
        return <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-semibold text-gray-600 ring-1 ring-gray-500/10 ring-inset">{status}</span>;
    }
  };

  if (!adminUser) return null;

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800 antialiased">
      
      {/* ------------------------------------------------------------------------
         SIDEBAR (Left Navigation)
         ------------------------------------------------------------------------ */}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-800 bg-slate-900 text-slate-300 transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Brand / Logo Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md shadow-blue-500/20">
              <Award size={20} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-wider">SIPELAK</h2>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Admin Panel</p>
            </div>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
          <button 
            onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard size={18} />
            Dashboard Ringkasan
          </button>
          
          <button 
            onClick={() => { setActiveTab('pengajuan'); setSidebarOpen(false); }}
            className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${activeTab === 'pengajuan' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <div className="flex items-center gap-3">
              <ClipboardList size={18} />
              Manajemen Pengajuan
            </div>
            {pendingCount > 0 && (
              <span className="flex h-5 items-center justify-center rounded-full bg-amber-500 px-1.5 text-[10px] font-bold text-slate-900 ring-2 ring-slate-900">
                {pendingCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => { setActiveTab('services'); setSidebarOpen(false); }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${activeTab === 'services' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <FileText size={18} />
            Jenis Layanan
          </button>

          <button 
            onClick={() => { setActiveTab('news'); setSidebarOpen(false); }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${activeTab === 'news' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Newspaper size={18} />
            Berita & Pengumuman
          </button>

          <button 
            onClick={() => { setActiveTab('faqs'); setSidebarOpen(false); }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${activeTab === 'faqs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <HelpCircle size={18} />
            FAQ Pertanyaan
          </button>

          <button 
            onClick={() => { setActiveTab('contact'); setSidebarOpen(false); }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${activeTab === 'contact' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Contact size={18} />
            Profil & Kontak
          </button>

          {adminUser.role === 'Super Admin' && (
            <button 
              onClick={() => { setActiveTab('admins'); setSidebarOpen(false); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${activeTab === 'admins' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' : 'hover:bg-slate-800 hover:text-white'}`}
            >
              <ShieldAlert size={18} />
              Akun Admin
            </button>
          )}
        </nav>

        {/* Sidebar Footer (Admin Session Info) */}
        <div className="border-t border-slate-800 bg-slate-950 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-blue-400 font-bold border border-slate-700">
              {adminUser.nama.substring(0, 2).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-semibold text-white truncate">{adminUser.nama}</h4>
              <p className="text-xs text-slate-400 truncate">{adminUser.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-800 py-2 text-xs font-semibold text-red-400 border border-slate-700/50 hover:bg-red-950 hover:text-red-300 hover:border-red-900 transition duration-200"
          >
            <LogOut size={14} />
            Keluar Sesi
          </button>
        </div>
      </aside>

      {/* ------------------------------------------------------------------------
         MAIN WORKSPACE CONTENT AREA
         ------------------------------------------------------------------------ */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-slate-500 hover:text-slate-800" onClick={() => setSidebarOpen(true)}>
              <Menu size={22} />
            </button>
            
            {/* Dynamic Breadcrumbs */}
            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-500">
              <span className="text-slate-400">SIPELAK</span>
              <span>/</span>
              <span className="text-slate-800 font-bold capitalize">
                {activeTab === 'services' ? 'Jenis Layanan' : activeTab === 'faqs' ? 'FAQ' : activeTab === 'contact' ? 'Informasi Kontak & Profil' : activeTab === 'admins' ? 'Akun Admin' : activeTab}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5">
              <Calendar size={13} className="text-slate-400" />
              <span>{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            
            <button 
              onClick={fetchDbData}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition duration-200"
              title="Perbarui Data"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </header>

        {/* WORKSPACE CONTENT BODY */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          
          {loading && (
            <div className="flex h-96 items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-slate-500">
                <svg className="animate-spin h-7 w-7 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-sm font-semibold">Sinkronisasi Database...</span>
              </div>
            </div>
          )}

          {!loading && (
            <>
              {/* ====================================================================
                 PANEL 1: DASHBOARD SUMMARY
                 ==================================================================== */}
              {activeTab === 'dashboard' && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Title Welcome */}
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Halo, {adminUser.nama}!</h1>
                    <p className="text-slate-500 text-sm mt-1">Selamat datang kembali di sistem pengolahan administrasi Kecamatan Cerdas. Berikut ringkasan dokumen hari ini.</p>
                  </div>

                  {/* Summary widgets grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Pengajuan</span>
                      <div className="flex items-baseline justify-between mt-4">
                        <span className="text-3xl font-extrabold text-slate-900">{totalCount}</span>
                        <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">Berkas</span>
                      </div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm shadow-amber-500/5 flex flex-col justify-between">
                      <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider">Menunggu</span>
                      <div className="flex items-baseline justify-between mt-4">
                        <span className="text-3xl font-extrabold text-amber-600">{pendingCount}</span>
                        <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Antrean</span>
                      </div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-blue-200 shadow-sm shadow-blue-500/5 flex flex-col justify-between">
                      <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider">Diproses</span>
                      <div className="flex items-baseline justify-between mt-4">
                        <span className="text-3xl font-extrabold text-blue-600">{processingCount}</span>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Pengerjaan</span>
                      </div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-green-200 shadow-sm shadow-green-500/5 flex flex-col justify-between">
                      <span className="text-xs font-semibold text-green-500 uppercase tracking-wider">Selesai</span>
                      <div className="flex items-baseline justify-between mt-4">
                        <span className="text-3xl font-extrabold text-green-600">{completedCount}</span>
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">Selesai</span>
                      </div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-red-200 shadow-sm shadow-red-500/5 flex flex-col justify-between col-span-2 lg:col-span-1">
                      <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">Ditolak</span>
                      <div className="flex items-baseline justify-between mt-4">
                        <span className="text-3xl font-extrabold text-red-600">{rejectedCount}</span>
                        <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">Ditolak</span>
                      </div>
                    </div>
                  </div>

                  {/* Secondary widgets */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Recent Submissions */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden lg:col-span-2">
                      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <h3 className="font-bold text-slate-900">Pengajuan Terbaru</h3>
                        <button onClick={() => setActiveTab('pengajuan')} className="text-xs font-bold text-blue-600 hover:text-blue-700">Lihat Semua &rarr;</button>
                      </div>
                      <div className="divide-y divide-slate-100 overflow-x-auto">
                        {pengajuan.length === 0 ? (
                          <div className="p-8 text-center text-slate-400 text-sm">Belum ada pengajuan masuk.</div>
                        ) : (
                          pengajuan.slice(0, 5).map((doc) => (
                            <div key={doc.id} className="p-4 px-6 flex items-center justify-between hover:bg-slate-50 transition duration-150">
                              <div className="flex items-center gap-4 min-w-0">
                                <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                  <FileText size={18} />
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <h4 className="font-bold text-sm text-slate-800 truncate">{doc.nama}</h4>
                                    <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.2 rounded shrink-0">{doc.code}</span>
                                  </div>
                                  <p className="text-xs text-slate-400 mt-0.5 truncate">{doc.service_title}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                {getStatusBadge(doc.status)}
                                <button 
                                  onClick={() => handleOpenDocModal(doc)}
                                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition duration-150"
                                >
                                  <Eye size={16} />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Quick Stats & District Profile Summary */}
                    <div className="space-y-6">
                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                        <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3">Profil Kecamatan</h3>
                        {contact && (
                          <div className="space-y-3.5 text-sm">
                            <div className="flex items-start gap-3">
                              <MapPin size={18} className="text-slate-400 shrink-0 mt-0.5" />
                              <div>
                                <h5 className="font-bold text-slate-400 text-xs uppercase tracking-wider">Alamat Kantor</h5>
                                <p className="text-slate-600 font-medium leading-relaxed mt-0.5">{contact.alamat}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <UserCheck size={18} className="text-slate-400 shrink-0 mt-0.5" />
                              <div>
                                <h5 className="font-bold text-slate-400 text-xs uppercase tracking-wider">Camat Resmi</h5>
                                <p className="text-slate-800 font-bold mt-0.5">{contact.camat_nama}</p>
                                <p className="text-xs text-slate-400 font-medium">NIP: {contact.camat_nip}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Phone size={16} className="text-slate-400 shrink-0" />
                              <div>
                                <span className="text-slate-600 font-medium">{contact.phone}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Mail size={16} className="text-slate-400 shrink-0" />
                              <div>
                                <span className="text-slate-600 font-medium truncate block max-w-[200px]">{contact.email}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* CRUD items quick indicators */}
                      <div className="bg-slate-900 text-slate-400 p-5 rounded-xl border border-slate-800 flex items-center justify-between shadow-sm">
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Informasi Publik</h4>
                          <div className="flex gap-4 text-xs font-bold text-white mt-1">
                            <span>{services.length} Layanan</span>
                            <span>&bull;</span>
                            <span>{faqs.length} FAQ</span>
                            <span>&bull;</span>
                            <span>{news.length} Berita</span>
                          </div>
                        </div>
                        <Award size={36} className="text-blue-500/25" />
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* ====================================================================
                 PANEL 2: MANAJEMEN PENGAJUAN (SUBMISSIONS)
                 ==================================================================== */}
              {activeTab === 'pengajuan' && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Panel Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h1 className="text-xl font-bold text-slate-900">Daftar Pengajuan Warga</h1>
                      <p className="text-sm text-slate-500 mt-1">Kelola permohonan berkas kependudukan warga secara real time.</p>
                    </div>
                  </div>

                  {/* Filter Toolbar & Search */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    {/* Search Bar */}
                    <div className="relative max-w-sm w-full">
                      <Search size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="Cari NAMA, NIK, atau KODE..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 py-2 pr-4 pl-10 text-xs font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* Status filter tabs */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                      <button 
                        onClick={() => setStatusFilter('all')} 
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${statusFilter === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600 bg-slate-100 hover:bg-slate-200'}`}
                      >
                        Semua ({totalCount})
                      </button>
                      <button 
                        onClick={() => setStatusFilter('Verifikasi Berkas')} 
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${statusFilter === 'Verifikasi Berkas' ? 'bg-amber-500 text-slate-900' : 'text-amber-700 bg-amber-50 hover:bg-amber-100/70'}`}
                      >
                        Verifikasi ({pendingCount})
                      </button>
                      <button 
                        onClick={() => setStatusFilter('Sedang Diproses')} 
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${statusFilter === 'Sedang Diproses' ? 'bg-blue-600 text-white' : 'text-blue-700 bg-blue-50 hover:bg-blue-100/70'}`}
                      >
                        Diproses ({processingCount})
                      </button>
                      <button 
                        onClick={() => setStatusFilter('Siap Diambil')} 
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${statusFilter === 'Siap Diambil' ? 'bg-green-600 text-white' : 'text-green-700 bg-green-50 hover:bg-green-100/70'}`}
                      >
                        Selesai ({completedCount})
                      </button>
                      <button 
                        onClick={() => setStatusFilter('Ditolak')} 
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${statusFilter === 'Ditolak' ? 'bg-red-600 text-white' : 'text-red-700 bg-red-50 hover:bg-red-100/70'}`}
                      >
                        Ditolak ({rejectedCount})
                      </button>
                    </div>
                  </div>

                  {/* Submissions Table card */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                            <th className="px-6 py-4">Kode / Tanggal</th>
                            <th className="px-6 py-4">Pemohon</th>
                            <th className="px-6 py-4">Layanan</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                          {filteredSubmissions.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="text-center py-10 text-slate-400 font-medium">Tidak ada pengajuan yang sesuai filter.</td>
                            </tr>
                          ) : (
                            filteredSubmissions.map((doc) => (
                              <tr key={doc.id} className="hover:bg-slate-50/50 transition">
                                <td className="px-6 py-4">
                                  <div className="font-bold text-slate-900">{doc.code}</div>
                                  <div className="text-[10px] text-slate-400 font-semibold mt-0.5">{formatDate(doc.created_at)}</div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="font-bold text-slate-900">{doc.nama}</div>
                                  <div className="text-xs text-slate-400 font-medium mt-0.5">NIK: {doc.nik}</div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="font-semibold text-slate-700">{doc.service_title}</div>
                                </td>
                                <td className="px-6 py-4">
                                  {getStatusBadge(doc.status)}
                                </td>
                                <td className="px-6 py-4 text-right">
                                  <button 
                                    onClick={() => handleOpenDocModal(doc)}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-100 hover:text-blue-700 transition"
                                  >
                                    <Eye size={13} />
                                    Verifikasi Berkas
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* ====================================================================
                 PANEL 3: CRUD SERVICES (LAYANAN)
                 ==================================================================== */}
              {activeTab === 'services' && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Panel Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-slate-900">Manajemen Jenis Layanan</h1>
                      <p className="text-sm text-slate-500 mt-1">Kelola jenis layanan administrasi kecamatan dan syarat dokumen pengajuannya.</p>
                    </div>
                    <button 
                      onClick={() => handleOpenServiceModal()}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
                    >
                      <Plus size={16} />
                      Tambah Layanan
                    </button>
                  </div>

                  {/* Services Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((s) => (
                      <div key={s.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="font-extrabold text-base text-slate-900">{s.title}</h3>
                            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-wider">ID: {s.id}</span>
                          </div>
                          <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>
                          
                          <div className="space-y-1.5 pt-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Berkas Persyaratan:</h5>
                            <ul className="space-y-1 text-xs font-semibold text-slate-600">
                              {s.requirements.map((req, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <Check size={13} className="text-green-500 mt-0.5 shrink-0" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mt-auto">
                          <button 
                            onClick={() => handleOpenServiceModal(s)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                          >
                            <Edit3 size={13} />
                            Ubah
                          </button>
                          <button 
                            onClick={() => handleDeleteService(s.id)}
                            className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* ====================================================================
                 PANEL 4: CRUD NEWS (BERITA & PENGUMUMAN)
                 ==================================================================== */}
              {activeTab === 'news' && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Panel Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-slate-900">Manajemen Berita & Pengumuman</h1>
                      <p className="text-sm text-slate-500 mt-1">Publikasikan pengumuman penting atau berita layanan untuk warga.</p>
                    </div>
                    <button 
                      onClick={() => handleOpenNewsModal()}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
                    >
                      <Plus size={16} />
                      Tambah Pengumuman
                    </button>
                  </div>

                  {/* News list table card */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                            <th className="px-6 py-4">Kategori / Tanggal</th>
                            <th className="px-6 py-4">Judul Informasi</th>
                            <th className="px-6 py-4">Isi Konten Ringkas</th>
                            <th className="px-6 py-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                          {news.length === 0 ? (
                            <tr>
                              <td colSpan={4} className="text-center py-10 text-slate-400 font-medium">Belum ada pengumuman yang diterbitkan.</td>
                            </tr>
                          ) : (
                            news.map((item) => (
                              <tr key={item.id} className="hover:bg-slate-50/50 transition">
                                <td className="px-6 py-4 shrink-0">
                                  <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${item.category === 'Layanan' ? 'bg-blue-50 text-blue-700 ring-blue-600/10' : item.category === 'Pengumuman' ? 'bg-amber-50 text-amber-700 ring-amber-600/10' : 'bg-green-50 text-green-700 ring-green-600/10'}`}>{item.category}</span>
                                  <div className="text-[10px] text-slate-400 font-semibold mt-1">{formatDate(item.created_at)}</div>
                                </td>
                                <td className="px-6 py-4 max-w-xs">
                                  <div className="font-bold text-slate-900 leading-normal truncate">{item.title}</div>
                                </td>
                                <td className="px-6 py-4 max-w-sm">
                                  <p className="text-slate-500 text-xs truncate leading-normal">{item.content}</p>
                                </td>
                                <td className="px-6 py-4 text-right whitespace-nowrap">
                                  <div className="flex items-center justify-end gap-2">
                                    <button 
                                      onClick={() => handleOpenNewsModal(item)}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition"
                                    >
                                      <Edit3 size={13} />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteNews(item.id)}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition"
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* ====================================================================
                 PANEL 5: CRUD FAQS
                 ==================================================================== */}
              {activeTab === 'faqs' && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Panel Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-slate-900">Manajemen Pertanyaan Umum (FAQ)</h1>
                      <p className="text-sm text-slate-500 mt-1">Kelola daftar tanya jawab yang tampil pada portal layanan masyarakat.</p>
                    </div>
                    <button 
                      onClick={() => handleOpenFaqModal()}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
                    >
                      <Plus size={16} />
                      Tambah FAQ
                    </button>
                  </div>

                  {/* FAQ List cards */}
                  <div className="space-y-4">
                    {faqs.length === 0 ? (
                      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-sm">Belum ada FAQ terdaftar.</div>
                    ) : (
                      faqs.map((f) => (
                        <div key={f.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-slate-300 transition duration-150 flex flex-col md:flex-row justify-between items-start gap-4">
                          <div className="space-y-2 text-left">
                            <h3 className="font-extrabold text-sm text-slate-900 flex items-start gap-2">
                              <HelpCircle size={18} className="text-blue-500 shrink-0 mt-0.5" />
                              <span>{f.question}</span>
                            </h3>
                            <p className="text-slate-500 text-xs font-semibold leading-relaxed pl-7">{f.answer}</p>
                          </div>
                          
                          <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                            <button 
                              onClick={() => handleOpenFaqModal(f)}
                              className="inline-flex h-8.5 px-3 items-center gap-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-700 transition"
                            >
                              <Edit3 size={13} />
                              Ubah
                            </button>
                            <button 
                              onClick={() => handleDeleteFaq(f.id)}
                              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                </div>
              )}

              {/* ====================================================================
                 PANEL 6: INFORMASI KONTAK & PROFIL
                 ==================================================================== */}
              {activeTab === 'contact' && contact && (
                <div className="max-w-2xl bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6 animate-fade-in">
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">Pengaturan Profil & Informasi Kontak</h1>
                    <p className="text-sm text-slate-500 mt-1">Data kontak ini akan otomatis memperbarui tampilan footer dan detail surat pada portal warga.</p>
                  </div>

                  <form onSubmit={handleSaveContact} className="space-y-5">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Nomor WhatsApp Pelayanan</label>
                      <input 
                        type="text" 
                        required
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email Instansi</label>
                      <input 
                        type="email" 
                        required
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Alamat Kantor Kecamatan</label>
                      <textarea 
                        required
                        rows={3}
                        value={contact.alamat}
                        onChange={(e) => setContact({ ...contact, alamat: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Nama Camat / Kepala</label>
                        <input 
                          type="text" 
                          required
                          value={contact.camat_nama}
                          onChange={(e) => setContact({ ...contact, camat_nama: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">NIP Camat</label>
                        <input 
                          type="text" 
                          required
                          value={contact.camat_nip}
                          onChange={(e) => setContact({ ...contact, camat_nip: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
                    >
                      Simpan Profil Kecamatan
                    </button>
                  </form>
                </div>
              )}

              {/* ====================================================================
                 PANEL 7: CRUD ADMIN ACCOUNTS
                 ==================================================================== */}
              {activeTab === 'admins' && adminUser.role === 'Super Admin' && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Panel Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-slate-900">Manajemen Akun Admin</h1>
                      <p className="text-sm text-slate-500 mt-1">Kelola otorisasi akun admin (Super Admin, Verifikator, Petugas Pelayanan).</p>
                    </div>
                    <button 
                      onClick={() => handleOpenAdminModal()}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
                    >
                      <Plus size={16} />
                      Tambah Admin
                    </button>
                  </div>

                  {/* Admin lists card table */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                            <th className="px-6 py-4">Nama Lengkap</th>
                            <th className="px-6 py-4">Username / Email</th>
                            <th className="px-6 py-4">Otoritas Role</th>
                            <th className="px-6 py-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                          {admins.map((adm) => (
                            <tr key={adm.id} className="hover:bg-slate-50/50 transition">
                              <td className="px-6 py-4">
                                <div className="font-bold text-slate-900">{adm.nama}</div>
                                <div className="text-[10px] text-slate-400 font-semibold mt-0.5">Dibuat: {formatDate(adm.created_at)}</div>
                              </td>
                              <td className="px-6 py-4">
                                <div className="font-semibold text-slate-800">{adm.username}</div>
                                <div className="text-xs text-slate-400 font-medium mt-0.5">{adm.email}</div>
                              </td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${adm.role === 'Super Admin' ? 'bg-red-50 text-red-700 ring-red-600/10' : adm.role === 'Verifikator' ? 'bg-blue-50 text-blue-700 ring-blue-600/10' : 'bg-gray-50 text-gray-700 ring-gray-600/10'}`}>{adm.role}</span>
                              </td>
                              <td className="px-6 py-4 text-right whitespace-nowrap">
                                <div className="flex items-center justify-end gap-2">
                                  <button 
                                    onClick={() => handleOpenAdminModal(adm)}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition"
                                  >
                                    <Edit3 size={13} />
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteAdmin(adm.id)}
                                    disabled={adm.id === adminUser.id}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 transition"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

            </>
          )}

        </main>
      </div>

      {/* ====================================================================
         MODAL 1: VERIFIKASI & DETAIL PENGAJUAN (SUBMISSION MODAL)
         ==================================================================== */}
      {docModalOpen && selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float" style={{ animationDuration: '0s' }}>
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Verifikasi Pengajuan Berkas</h3>
                <p className="text-slate-400 text-xs mt-0.5">Kode Registrasi: <strong>{selectedDoc.code}</strong></p>
              </div>
              <button onClick={() => setDocModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
              {/* Applicant Profile */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5">Data Identitas Pemohon</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-sm">
                  <div>
                    <span className="text-slate-400 font-semibold block text-xs">Nama Lengkap</span>
                    <span className="font-bold text-slate-800 mt-0.5 block">{selectedDoc.nama}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block text-xs">NIK</span>
                    <span className="font-bold text-slate-800 mt-0.5 block">{selectedDoc.nik}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block text-xs">Nomor WhatsApp</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">{selectedDoc.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block text-xs">Alamat Email</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">{selectedDoc.email}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-400 font-semibold block text-xs">Alamat Tinggal</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block leading-normal">{selectedDoc.alamat}, RT {selectedDoc.rt} / RW {selectedDoc.rw}</span>
                  </div>
                </div>
              </div>

              {/* Service Requested */}
              <div className="space-y-3 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Layanan Yang Diajukan</h4>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-blue-900">{selectedDoc.service_title}</span>
                  <span className="text-slate-400 text-xs font-bold">{formatDate(selectedDoc.created_at)}</span>
                </div>
              </div>

              {/* Uploaded Documents Attachment */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5">Berkas Lampiran Persyaratan</h4>
                <div className="flex items-center justify-between p-3.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100/50 transition">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-blue-100 rounded-lg text-blue-600">
                      <FileText size={20} />
                    </div>
                    <div>
                      <span className="font-bold text-xs text-slate-800 block">{selectedDoc.document_name || 'berkas_persyaratan.pdf'}</span>
                      <span className="text-[10px] text-slate-400 font-bold">PDF / Scan Dokumen Asli (2.4 MB)</span>
                    </div>
                  </div>
                  
                  {/* Action Link for Attachment */}
                  <a 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); alert("Membuka berkas " + (selectedDoc.document_name || 'berkas_persyaratan.pdf')); }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                  >
                    <Eye size={14} />
                    <span>Lihat Berkas</span>
                  </a>
                </div>
              </div>

              {/* Status Verification Form */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5">Perubahan Status Verifikasi</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Status Pengajuan</label>
                    <select
                      value={docStatus}
                      onChange={(e) => handleDocStatusChange(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm font-semibold outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="Verifikasi Berkas">Verifikasi Berkas</option>
                      <option value="Sedang Diproses">Sedang Diproses</option>
                      <option value="Siap Diambil">Siap Diambil (Selesai)</option>
                      <option value="Ditolak">Ditolak</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Catatan & Keterangan Petugas (Ditampilkan ke Warga)</label>
                  <textarea
                    rows={4}
                    value={docStatusDetail}
                    onChange={(e) => setDocStatusDetail(e.target.value)}
                    placeholder="Masukkan penjelasan alasan status terbaru..."
                    className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setDocModalOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button 
                type="button" 
                onClick={handleUpdateDocStatus}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10"
              >
                Simpan & Update Status
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
         MODAL 2: EDIT / ADD SERVICE (LAYANAN MODAL)
         ==================================================================== */}
      {serviceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSaveService} className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float" style={{ animationDuration: '0s' }}>
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-base">{currentService.id ? 'Ubah Jenis Layanan' : 'Tambah Jenis Layanan Baru'}</h3>
              <button type="button" onClick={() => setServiceModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Judul Layanan Administrasi</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Akta Kelahiran"
                  value={currentService.title || ''}
                  onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Deskripsi Pelayanan</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Deskripsikan secara singkat prosedur atau fungsi layanan ini..."
                  value={currentService.description || ''}
                  onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Requirement List Editor */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Daftar Dokumen Persyaratan</label>
                
                {/* Inputs for adding new requirements */}
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Contoh: Fotokopi KK Orang Tua"
                    value={newRequirement}
                    onChange={(e) => setNewRequirement(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-200 py-2 px-3 text-xs outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddRequirement}
                    className="rounded-lg bg-blue-600 px-3.5 text-xs font-bold text-white hover:bg-blue-700 transition"
                  >
                    Tambah
                  </button>
                </div>

                {/* Requirements badges */}
                <div className="border border-slate-100 rounded-lg p-3 bg-slate-50 space-y-1.5 max-h-40 overflow-y-auto">
                  {(!currentService.requirements || currentService.requirements.length === 0) ? (
                    <span className="text-xs text-slate-400 font-medium block text-center py-2">Belum ada berkas syarat yang dimasukkan.</span>
                  ) : (
                    currentService.requirements.map((req, i) => (
                      <div key={i} className="flex items-center justify-between gap-3 bg-white p-2 rounded border border-slate-200 text-xs font-semibold text-slate-700">
                        <span>{req}</span>
                        <button 
                          type="button" 
                          onClick={() => handleRemoveRequirement(i)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setServiceModalOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button 
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10"
              >
                Simpan Layanan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
         MODAL 3: EDIT / ADD NEWS (BERITA MODAL)
         ==================================================================== */}
      {newsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSaveNews} className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float" style={{ animationDuration: '0s' }}>
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-base">{currentNews.id ? 'Ubah Informasi Berita' : 'Tambah Pengumuman Terkini'}</h3>
              <button type="button" onClick={() => setNewsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Judul Berita / Pengumuman</label>
                <input 
                  type="text" 
                  required
                  placeholder="Masukkan judul pengumuman..."
                  value={currentNews.title || ''}
                  onChange={(e) => setCurrentNews({ ...currentNews, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Kategori Publikasi</label>
                <select
                  value={currentNews.category || 'Layanan'}
                  onChange={(e) => setCurrentNews({ ...currentNews, category: e.target.value as any })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm font-semibold outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Layanan">Layanan</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Kegiatan">Kegiatan</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Detail Isi Pengumuman</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="Ketik konten artikel secara lengkap di sini..."
                  value={currentNews.content || ''}
                  onChange={(e) => setCurrentNews({ ...currentNews, content: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setNewsModalOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button 
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10"
              >
                Terbitkan Berita
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
         MODAL 4: EDIT / ADD FAQ (FAQ MODAL)
         ==================================================================== */}
      {faqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSaveFaq} className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float" style={{ animationDuration: '0s' }}>
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-base">{currentFaq.id ? 'Ubah Pertanyaan FAQ' : 'Tambah Pertanyaan FAQ Baru'}</h3>
              <button type="button" onClick={() => setFaqModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Pertanyaan (Question)</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Berapa biaya pengurusan KK?"
                  value={currentFaq.question || ''}
                  onChange={(e) => setCurrentFaq({ ...currentFaq, question: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Jawaban Resmi (Answer)</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Ketik jawaban penjelasan resmi di sini..."
                  value={currentFaq.answer || ''}
                  onChange={(e) => setCurrentFaq({ ...currentFaq, answer: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setFaqModalOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button 
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10"
              >
                Simpan FAQ
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
         MODAL 5: EDIT / ADD ADMIN (ADMIN ACCOUNT MODAL)
         ==================================================================== */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSaveAdmin} className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float" style={{ animationDuration: '0s' }}>
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-base">{currentAdmin.id ? 'Ubah Akun Admin' : 'Tambah Akun Admin Baru'}</h3>
              <button type="button" onClick={() => setAdminModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Nama Lengkap Admin</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Irfan Kurniawan"
                  value={currentAdmin.nama || ''}
                  onChange={(e) => setCurrentAdmin({ ...currentAdmin, nama: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Username Admin</label>
                  <input 
                    type="text" 
                    required
                    placeholder="contoh: irfan_k"
                    value={currentAdmin.username || ''}
                    onChange={(e) => setCurrentAdmin({ ...currentAdmin, username: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email Admin</label>
                  <input 
                    type="email" 
                    required
                    placeholder="irfan@sipelak.go.id"
                    value={currentAdmin.email || ''}
                    onChange={(e) => setCurrentAdmin({ ...currentAdmin, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Tingkat Hak Otoritas (Role)</label>
                  <select
                    value={currentAdmin.role || 'Verifikator'}
                    onChange={(e) => setCurrentAdmin({ ...currentAdmin, role: e.target.value as any })}
                    className="w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm font-semibold outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="Super Admin">Super Admin</option>
                    <option value="Verifikator">Verifikator</option>
                    <option value="Petugas Pelayanan">Petugas Pelayanan</option>
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Kata Sandi (Password)</label>
                  <input 
                    type="password" 
                    required={!currentAdmin.id}
                    placeholder={currentAdmin.id ? 'Kosongkan jika tidak diubah' : '••••••••'}
                    onChange={(e) => setCurrentAdmin({ ...currentAdmin, password: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setAdminModalOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button 
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10"
              >
                Simpan Admin
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
