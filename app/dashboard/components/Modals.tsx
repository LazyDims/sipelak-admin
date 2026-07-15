import React from 'react';
import { DocDetailModal } from './DocDetailModal';
import { ServiceModal } from './ServiceModal';
import { NewsModal } from './NewsModal';
import { FaqModal } from './FaqModal';
import { AdminModal } from './AdminModal';
import { DocPreviewModal } from './DocPreviewModal';

import type { 
  PengajuanDocument, 
  ServiceItem, 
  FaqItem, 
  NewsItem, 
  AdminAccount
} from '../../lib/db';

interface ModalsProps {
  // Modal visibility states
  docModalOpen: boolean;
  setDocModalOpen: (open: boolean) => void;
  serviceModalOpen: boolean;
  setServiceModalOpen: (open: boolean) => void;
  newsModalOpen: boolean;
  setNewsModalOpen: (open: boolean) => void;
  faqModalOpen: boolean;
  setFaqModalOpen: (open: boolean) => void;
  adminModalOpen: boolean;
  setAdminModalOpen: (open: boolean) => void;
  
  // Data states passed to modals
  selectedDoc: PengajuanDocument | null;
  docStatus: string;
  docStatusDetail: string;
  setDocStatusDetail: (val: string) => void;
  previewFile: { requirement: string; file_name: string; file_url: string } | null;
  setPreviewFile: (file: { requirement: string; file_name: string; file_url: string } | null) => void;
  
  currentService: Partial<ServiceItem>;
  setCurrentService: (service: Partial<ServiceItem>) => void;
  
  currentNews: Partial<NewsItem>;
  setCurrentNews: (news: Partial<NewsItem>) => void;
  
  currentFaq: Partial<FaqItem>;
  setCurrentFaq: (faq: Partial<FaqItem>) => void;
  
  currentAdmin: Partial<AdminAccount>;
  setCurrentAdmin: (admin: Partial<AdminAccount>) => void;
  
  // Event handlers
  handleDocStatusChange: (status: string) => void;
  handleUpdateDocStatus: () => void;
  handleSaveService: (e: React.FormEvent) => void;
  handleSaveNews: (e: React.FormEvent) => void;
  handleSaveFaq: (e: React.FormEvent) => void;
  handleSaveAdmin: (e: React.FormEvent) => void;
}

export const Modals: React.FC<ModalsProps> = ({
  docModalOpen,
  setDocModalOpen,
  serviceModalOpen,
  setServiceModalOpen,
  newsModalOpen,
  setNewsModalOpen,
  faqModalOpen,
  setFaqModalOpen,
  adminModalOpen,
  setAdminModalOpen,
  
  selectedDoc,
  docStatus,
  docStatusDetail,
  setDocStatusDetail,
  previewFile,
  setPreviewFile,
  
  currentService,
  setCurrentService,
  
  currentNews,
  setCurrentNews,
  
  currentFaq,
  setCurrentFaq,
  
  currentAdmin,
  setCurrentAdmin,
  
  handleDocStatusChange,
  handleUpdateDocStatus,
  handleSaveService,
  handleSaveNews,
  handleSaveFaq,
  handleSaveAdmin,
}) => {
  return (
    <>
      <DocDetailModal
        isOpen={docModalOpen}
        onClose={() => setDocModalOpen(false)}
        selectedDoc={selectedDoc}
        docStatus={docStatus}
        docStatusDetail={docStatusDetail}
        setDocStatusDetail={setDocStatusDetail}
        handleDocStatusChange={handleDocStatusChange}
        handleUpdateDocStatus={handleUpdateDocStatus}
        setPreviewFile={setPreviewFile}
      />

      <ServiceModal
        isOpen={serviceModalOpen}
        onClose={() => setServiceModalOpen(false)}
        currentService={currentService}
        setCurrentService={setCurrentService}
        handleSaveService={handleSaveService}
      />

      <NewsModal
        isOpen={newsModalOpen}
        onClose={() => setNewsModalOpen(false)}
        currentNews={currentNews}
        setCurrentNews={setCurrentNews}
        handleSaveNews={handleSaveNews}
      />

      <FaqModal
        isOpen={faqModalOpen}
        onClose={() => setFaqModalOpen(false)}
        currentFaq={currentFaq}
        setCurrentFaq={setCurrentFaq}
        handleSaveFaq={handleSaveFaq}
      />

      <AdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        currentAdmin={currentAdmin}
        setCurrentAdmin={setCurrentAdmin}
        handleSaveAdmin={handleSaveAdmin}
      />

      <DocPreviewModal
        isOpen={!!previewFile}
        onClose={() => setPreviewFile(null)}
        previewFile={previewFile}
        selectedDoc={selectedDoc}
      />
    </>
  );
};
