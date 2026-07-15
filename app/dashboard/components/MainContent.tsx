import React from 'react';
import { OverviewTab } from './OverviewTab';
import { PengajuanTab } from './PengajuanTab';
import { ServicesTab } from './ServicesTab';
import { NewsTab } from './NewsTab';
import { FaqsTab } from './FaqsTab';
import { ContactTab, StatistikItem, AlurItem } from './ContactTab';
import { AdminsTab } from './AdminsTab';

import type { 
  PengajuanDocument, 
  ServiceItem, 
  FaqItem, 
  NewsItem, 
  ContactInfo, 
  AdminAccount
} from '../../lib/db';

interface MainContentProps {
  activeTab: string;
  adminUser: AdminAccount | null;
  pengajuan: PengajuanDocument[];
  contact: ContactInfo | null;
  services: ServiceItem[];
  faqs: FaqItem[];
  news: NewsItem[];
  admins: AdminAccount[];
  statistik: StatistikItem[];
  alur: AlurItem[];
  setContact: (c: ContactInfo) => void;
  setStatistik: (s: StatistikItem[]) => void;
  setAlur: (a: AlurItem[]) => void;
  setActiveTab: (tab: 'dashboard' | 'pengajuan' | 'services' | 'news' | 'faqs' | 'contact' | 'admins') => void;
  handleOpenDocModal: (doc: PengajuanDocument) => void;
  handleOpenServiceModal: (service?: ServiceItem) => void;
  handleDeleteService: (id: string) => void;
  handleOpenNewsModal: (item?: NewsItem) => void;
  handleDeleteNews: (id: string) => void;
  handleOpenFaqModal: (item?: FaqItem) => void;
  handleDeleteFaq: (id: string) => void;
  handleSaveContact: (e: React.FormEvent) => void;
  handleUpdateStat: (stat: StatistikItem) => void;
  handleUpdateAlur: (step: AlurItem) => void;
  handleOpenAdminModal: (adm?: AdminAccount) => void;
  handleDeleteAdmin: (id: string) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  activeTab,
  adminUser,
  pengajuan,
  contact,
  services,
  faqs,
  news,
  admins,
  statistik,
  alur,
  setContact,
  setStatistik,
  setAlur,
  setActiveTab,
  handleOpenDocModal,
  handleOpenServiceModal,
  handleDeleteService,
  handleOpenNewsModal,
  handleDeleteNews,
  handleOpenFaqModal,
  handleDeleteFaq,
  handleSaveContact,
  handleUpdateStat,
  handleUpdateAlur,
  handleOpenAdminModal,
  handleDeleteAdmin,
}) => {
  if (!adminUser) return null;

  switch (activeTab) {
    case 'dashboard':
      return (
        <OverviewTab
          adminUser={adminUser}
          pengajuan={pengajuan}
          contact={contact}
          services={services}
          faqs={faqs}
          news={news}
          setActiveTab={setActiveTab}
          handleOpenDocModal={handleOpenDocModal}
        />
      );
    case 'pengajuan':
      return (
        <PengajuanTab
          pengajuan={pengajuan}
          handleOpenDocModal={handleOpenDocModal}
        />
      );
    case 'services':
      return (
        <ServicesTab
          services={services}
          handleOpenServiceModal={handleOpenServiceModal}
          handleDeleteService={handleDeleteService}
        />
      );
    case 'news':
      return (
        <NewsTab
          news={news}
          handleOpenNewsModal={handleOpenNewsModal}
          handleDeleteNews={handleDeleteNews}
        />
      );
    case 'faqs':
      return (
        <FaqsTab
          faqs={faqs}
          handleOpenFaqModal={handleOpenFaqModal}
          handleDeleteFaq={handleDeleteFaq}
        />
      );
    case 'contact':
      return contact ? (
        <ContactTab
          contact={contact}
          setContact={setContact}
          statistik={statistik}
          setStatistik={setStatistik}
          alur={alur}
          setAlur={setAlur}
          handleSaveContact={handleSaveContact}
          handleUpdateStat={handleUpdateStat}
          handleUpdateAlur={handleUpdateAlur}
        />
      ) : null;
    case 'admins':
      return adminUser.role === 'Super Admin' ? (
        <AdminsTab
          admins={admins}
          adminUser={adminUser}
          handleOpenAdminModal={handleOpenAdminModal}
          handleDeleteAdmin={handleDeleteAdmin}
        />
      ) : null;
    default:
      return null;
  }
};
