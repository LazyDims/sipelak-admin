import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { 
  PengajuanDocument, 
  ServiceItem, 
  FaqItem, 
  NewsItem, 
  ContactInfo, 
  AdminAccount
} from '../../lib/db';
import type { StatistikItem, AlurItem } from '../components/ContactTab';
import { adminApiService } from '../../lib/supabaseService';

export function useDashboard() {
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
  const [statistik, setStatistik] = useState<StatistikItem[]>([]);
  const [alur, setAlur] = useState<AlurItem[]>([]);

  // Modal States
  const [selectedDoc, setSelectedDoc] = useState<PengajuanDocument | null>(null);
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [docStatus, setDocStatus] = useState<string>('Verifikasi Berkas');
  const [docStatusDetail, setDocStatusDetail] = useState('');
  const [previewFile, setPreviewFile] = useState<{ requirement: string; file_name: string; file_url: string } | null>(null);
  
  // CRUD Active states passed to modals
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [currentService, setCurrentService] = useState<Partial<ServiceItem>>({ title: '', description: '', requirements: [] });

  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [currentNews, setCurrentNews] = useState<Partial<NewsItem>>({ title: '', category: 'Layanan', content: '' });

  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [currentFaq, setCurrentFaq] = useState<Partial<FaqItem>>({ question: '', answer: '' });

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
  }, []);

  const fetchDbData = async () => {
    setLoading(true);
    try {
      const [pRes, sRes, nRes, fRes, cRes, aRes, statRes, alurRes] = await Promise.all([
        adminApiService.pengajuan.getAll(),
        adminApiService.services.getAll(),
        adminApiService.news.getAll(),
        adminApiService.faqs.getAll(),
        adminApiService.contact.get(),
        adminApiService.admins.getAll(),
        adminApiService.statistik.getAll(),
        adminApiService.alur.getAll()
      ]);

      setPengajuan(pRes.data);
      setServices(sRes.data);
      setNews(nRes.data);
      setFaqs(fRes.data);
      setContact(cRes.data);
      setAdmins(aRes.data);
      setStatistik(statRes.data);
      setAlur(alurRes.data);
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
      const { success, error } = await adminApiService.pengajuan.updateStatus(
        selectedDoc.id,
        docStatus,
        docStatusDetail
      );
      if (success) {
        setDocModalOpen(false);
        fetchDbData();
      } else {
        alert(error?.message || "Gagal memperbarui status pengajuan");
      }
    } catch (e) {
      console.error(e);
    }
  };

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
    setServiceModalOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { success, error } = await adminApiService.services.save(currentService);
      if (success) {
        setServiceModalOpen(false);
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menyimpan layanan.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus layanan ini?')) return;
    try {
      const { success, error } = await adminApiService.services.delete(id);
      if (success) {
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menghapus layanan.');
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
    try {
      const { success, error } = await adminApiService.news.save(currentNews);
      if (success) {
        setNewsModalOpen(false);
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menyimpan berita.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus pengumuman ini?')) return;
    try {
      const { success, error } = await adminApiService.news.delete(id);
      if (success) {
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menghapus berita.');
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
    try {
      const { success, error } = await adminApiService.faqs.save(currentFaq);
      if (success) {
        setFaqModalOpen(false);
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menyimpan FAQ.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteFaq = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus FAQ ini?')) return;
    try {
      const { success, error } = await adminApiService.faqs.delete(id);
      if (success) {
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menghapus FAQ.');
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
    if (!contact) return;
    try {
      const { success, error } = await adminApiService.contact.save(contact);
      if (success) {
        alert('Informasi kontak berhasil disimpan.');
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menyimpan kontak.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateStat = async (statItem: StatistikItem) => {
    try {
      const { success, error } = await adminApiService.statistik.save(statItem);
      if (success) {
        alert(`Statistik "${statItem.label}" berhasil diperbarui.`);
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal memperbarui statistik.');
      }
    } catch (e) {
      console.error(e);
      alert('Terjadi kesalahan saat memperbarui statistik.');
    }
  };

  const handleUpdateAlur = async (alurItem: AlurItem) => {
    try {
      const { success, error } = await adminApiService.alur.save(alurItem);
      if (success) {
        alert(`Langkah alur "${alurItem.title}" berhasil diperbarui.`);
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal memperbarui alur.');
      }
    } catch (e) {
      console.error(e);
      alert('Terjadi kesalahan saat memperbarui alur.');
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
    try {
      const { success, error } = await adminApiService.admins.save(currentAdmin);
      if (success) {
        setAdminModalOpen(false);
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menyimpan admin.');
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
      const { success, error } = await adminApiService.admins.delete(id);
      if (success) {
        fetchDbData();
      } else {
        alert(error?.message || 'Gagal menghapus admin.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return {
    adminUser,
    activeTab,
    setActiveTab,
    sidebarOpen,
    setSidebarOpen,
    loading,
    fetchDbData,
    handleLogout,
    
    // DB Data States
    pengajuan,
    services,
    news,
    faqs,
    contact,
    setContact,
    admins,
    statistik,
    setStatistik,
    alur,
    setAlur,

    // Modal states and handlers
    selectedDoc,
    setSelectedDoc,
    docModalOpen,
    setDocModalOpen,
    docStatus,
    setDocStatus,
    docStatusDetail,
    setDocStatusDetail,
    previewFile,
    setPreviewFile,
    handleOpenDocModal,
    handleUpdateDocStatus,
    handleDocStatusChange,

    serviceModalOpen,
    setServiceModalOpen,
    currentService,
    setCurrentService,
    handleOpenServiceModal,
    handleSaveService,
    handleDeleteService,

    newsModalOpen,
    setNewsModalOpen,
    currentNews,
    setCurrentNews,
    handleOpenNewsModal,
    handleSaveNews,
    handleDeleteNews,

    faqModalOpen,
    setFaqModalOpen,
    currentFaq,
    setCurrentFaq,
    handleOpenFaqModal,
    handleSaveFaq,
    handleDeleteFaq,

    handleSaveContact,
    handleUpdateStat,
    handleUpdateAlur,

    adminModalOpen,
    setAdminModalOpen,
    currentAdmin,
    setCurrentAdmin,
    handleOpenAdminModal,
    handleSaveAdmin,
    handleDeleteAdmin
  };
}
