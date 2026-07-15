import { createClient } from '@supabase/supabase-js';
import type { 
  PengajuanDocument, 
  ServiceItem, 
  FaqItem, 
  NewsItem, 
  ContactInfo, 
  AdminAccount 
} from './db';
import type { StatistikItem, AlurItem } from '../dashboard/components/ContactTab';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';

export const isSupabaseConfigured = !!(
  supabaseUrl && 
  supabaseKey && 
  !supabaseUrl.includes('placeholder')
);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseKey)
  : null;

// Check if browser has an active authenticated Supabase session
export async function checkSupabaseAuth(): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return !!session;
  } catch {
    return false;
  }
}

// Helper to login via mock API
async function fallbackLogin(emailOrUsername: string, password: string) {
  try {
    const res = await fetch('/api/mock/auth/admin-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: emailOrUsername, password }),
    });
    const data = await res.json();
    if (res.ok) {
      return { admin: data.admin, error: null };
    } else {
      return { admin: null, error: { message: data.error } };
    }
  } catch (e: any) {
    return { admin: null, error: e };
  }
}

export const adminApiService = {
  // 1. Auth / Login
  async login(emailOrUsername: string, password: string): Promise<{ admin: AdminAccount | null; error: any }> {
    if (isSupabaseConfigured && supabase) {
      try {
        let email = emailOrUsername;
        
        // If it's a username, check public.admins to find their matching user email prefix
        if (!emailOrUsername.includes('@')) {
          const { data: matchedAdmin, error: findError } = await supabase
            .from('admins')
            .select('id, username')
            .eq('username', emailOrUsername)
            .maybeSingle();

          if (findError || !matchedAdmin) {
            // Fallback to username check in mock API just in case they are testing local credentials
            return fallbackLogin(emailOrUsername, password);
          }
          
          email = `${emailOrUsername}@sipelak.go.id`;
        }

        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (authError) {
          // Fallback to mock API login if Supabase auth fails (allows developer access to local db)
          return fallbackLogin(emailOrUsername, password);
        }

        // Fetch profile details from public.admins
        const { data: adminData, error: adminError } = await supabase
          .from('admins')
          .select('*')
          .eq('id', authData.user.id)
          .maybeSingle();

        if (adminError || !adminData) {
          await supabase.auth.signOut();
          return fallbackLogin(emailOrUsername, password);
        }

        const adminProfile: AdminAccount = {
          id: adminData.id,
          email: authData.user.email || '',
          username: adminData.username,
          nama: adminData.nama,
          role: adminData.role,
          password: '', // do not expose
          created_at: adminData.created_at
        };

        return { admin: adminProfile, error: null };
      } catch (e: any) {
        return fallbackLogin(emailOrUsername, password);
      }
    }

    return fallbackLogin(emailOrUsername, password);
  },

  // 2. Submissions (Pengajuan)
  pengajuan: {
    async getAll(): Promise<{ data: PengajuanDocument[]; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('pengajuan')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data) {
          return { data, error: null };
        }
      }
      const res = await fetch('/api/mock/pengajuan');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: [], error: { message: 'Gagal mengambil data pengajuan' } };
    },

    async updateStatus(id: string, status: string, statusDetail: string): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('pengajuan')
          .update({ 
            status, 
            status_detail: statusDetail,
            verified_at: status === 'Siap Diambil' || status === 'Ditolak' ? new Date().toISOString() : null
          })
          .eq('id', id)
          .select();
        if (!error && data && data.length > 0) return { success: true, error: null };
      }
      const res = await fetch(`/api/mock/pengajuan/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, status_detail: statusDetail })
      });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal update status' } };
    }
  },

  // 3. Services
  services: {
    async getAll(): Promise<{ data: ServiceItem[]; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .order('created_at', { ascending: true });
        if (!error && data) {
          return { data, error: null };
        }
      }
      const res = await fetch('/api/mock/services');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: [], error: { message: 'Gagal mengambil data layanan' } };
    },
    async save(service: Partial<ServiceItem>): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const isEdit = !!service.id;
        if (isEdit) {
          const { data, error } = await supabase
            .from('services')
            .update({
              title: service.title,
              description: service.description,
              requirements: service.requirements
            })
            .eq('id', service.id)
            .select();
          if (!error && data && data.length > 0) return { success: true, error: null };
        } else {
          const id = service.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `service-${Date.now()}`;
          const { error } = await supabase
            .from('services')
            .insert([{
              id,
              title: service.title,
              description: service.description,
              requirements: service.requirements
            }]);
          if (!error) return { success: true, error: null };
        }
      }
      const isEdit = !!service.id;
      const url = isEdit ? `/api/mock/services/${service.id}` : '/api/mock/services';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(service)
      });
      return { success: res.ok, error: res.ok ? null : await res.json() };
    },
    async delete(id: string): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { error } = await supabase
          .from('services')
          .delete()
          .eq('id', id);
        if (!error) return { success: true, error: null };
      }
      const res = await fetch(`/api/mock/services/${id}`, { method: 'DELETE' });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menghapus layanan' } };
    }
  },

  // 4. News
  news: {
    async getAll(): Promise<{ data: NewsItem[]; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('news')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data) {
          return { data, error: null };
        }
      }
      const res = await fetch('/api/mock/news');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: [], error: { message: 'Gagal mengambil berita' } };
    },
    async save(newsItem: Partial<NewsItem>): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const isEdit = !!newsItem.id;
        if (isEdit) {
          const { data, error } = await supabase
            .from('news')
            .update({
              title: newsItem.title,
              category: newsItem.category,
              content: newsItem.content
            })
            .eq('id', newsItem.id)
            .select();
          if (!error && data && data.length > 0) return { success: true, error: null };
        } else {
          const id = `news-${Date.now()}`;
          const { error } = await supabase
            .from('news')
            .insert([{
              id,
              title: newsItem.title,
              category: newsItem.category,
              content: newsItem.content
            }]);
          if (!error) return { success: true, error: null };
        }
      }
      const isEdit = !!newsItem.id;
      const url = isEdit ? `/api/mock/news/${newsItem.id}` : '/api/mock/news';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newsItem)
      });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menyimpan berita' } };
    },
    async delete(id: string): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { error } = await supabase
          .from('news')
          .delete()
          .eq('id', id);
        if (!error) return { success: true, error: null };
      }
      const res = await fetch(`/api/mock/news/${id}`, { method: 'DELETE' });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menghapus berita' } };
    }
  },

  // 5. FAQs
  faqs: {
    async getAll(): Promise<{ data: FaqItem[]; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('faqs')
          .select('*')
          .order('created_at', { ascending: true });
        if (!error && data) {
          return { data, error: null };
        }
      }
      const res = await fetch('/api/mock/faqs');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: [], error: { message: 'Gagal mengambil FAQ' } };
    },
    async save(faq: Partial<FaqItem>): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const isEdit = !!faq.id;
        if (isEdit) {
          const { data, error } = await supabase
            .from('faqs')
            .update({
              question: faq.question,
              answer: faq.answer
            })
            .eq('id', faq.id)
            .select();
          if (!error && data && data.length > 0) return { success: true, error: null };
        } else {
          const id = `faq-${Date.now()}`;
          const { error } = await supabase
            .from('faqs')
            .insert([{
              id,
              question: faq.question,
              answer: faq.answer
            }]);
          if (!error) return { success: true, error: null };
        }
      }
      const isEdit = !!faq.id;
      const url = isEdit ? `/api/mock/faqs/${faq.id}` : '/api/mock/faqs';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(faq)
      });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menyimpan FAQ' } };
    },
    async delete(id: string): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { error } = await supabase
          .from('faqs')
          .delete()
          .eq('id', id);
        if (!error) return { success: true, error: null };
      }
      const res = await fetch(`/api/mock/faqs/${id}`, { method: 'DELETE' });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menghapus FAQ' } };
    }
  },

  // 6. Contact
  contact: {
    async get(): Promise<{ data: ContactInfo | null; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('contact')
          .select('*')
          .eq('id', 1)
          .maybeSingle();
        if (!error && data) {
          return { data, error: null };
        }
      }
      const res = await fetch('/api/mock/contact');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: null, error: { message: 'Gagal mengambil kontak' } };
    },
    async save(contactInfo: ContactInfo): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { error } = await supabase
          .from('contact')
          .upsert([{ id: 1, ...contactInfo }]);
        if (!error) return { success: true, error: null };
      }
      const res = await fetch('/api/mock/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactInfo)
      });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menyimpan kontak' } };
    }
  },

  // 7. Statistik
  statistik: {
    async getAll(): Promise<{ data: StatistikItem[]; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('statistik')
          .select('*')
          .order('id', { ascending: true });
        if (!error && data) {
          return { data: data as StatistikItem[], error: null };
        }
      }
      const res = await fetch('/api/mock/statistik');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: [], error: { message: 'Gagal mengambil statistik' } };
    },
    async save(statItem: StatistikItem): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { error } = await supabase
          .from('statistik')
          .upsert([statItem]);
        if (!error) return { success: true, error: null };
      }
      const res = await fetch(`/api/mock/statistik/${statItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(statItem)
      });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menyimpan statistik' } };
    }
  },

  // 8. Alur
  alur: {
    async getAll(): Promise<{ data: AlurItem[]; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('alur')
          .select('*')
          .order('id', { ascending: true });
        if (!error && data) {
          return { data: data as AlurItem[], error: null };
        }
      }
      const res = await fetch('/api/mock/alur');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: [], error: { message: 'Gagal mengambil alur' } };
    },
    async save(alurItem: AlurItem): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { error } = await supabase
          .from('alur')
          .upsert([alurItem]);
        if (!error) return { success: true, error: null };
      }
      const res = await fetch(`/api/mock/alur/${alurItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alurItem)
      });
      return { success: res.ok, error: res.ok ? null : { message: 'Gagal menyimpan alur' } };
    }
  },

  // 9. Admins
  admins: {
    async getAll(): Promise<{ data: AdminAccount[]; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { data, error } = await supabase
          .from('admins')
          .select('*')
          .order('created_at', { ascending: true });
        if (!error && data) {
          const mappedAdmins = data.map(adm => ({
            id: adm.id,
            email: `${adm.username}@sipelak.go.id`,
            username: adm.username,
            nama: adm.nama,
            role: adm.role,
            password: '',
            created_at: adm.created_at
          }));
          return { data: mappedAdmins, error: null };
        }
      }
      const res = await fetch('/api/mock/admins');
      if (res.ok) return { data: await res.json(), error: null };
      return { data: [], error: { message: 'Gagal mengambil admin' } };
    },
    async save(admin: Partial<AdminAccount>): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const isEdit = !!admin.id;
        if (isEdit) {
          const { data, error } = await supabase
            .from('admins')
            .update({
              username: admin.username,
              nama: admin.nama,
              role: admin.role
            })
            .eq('id', admin.id)
            .select();
          if (!error && data && data.length > 0) return { success: true, error: null };
        } else {
          try {
            const { error: signUpError } = await supabase.auth.signUp({
              email: admin.email || `${admin.username}@sipelak.go.id`,
              password: admin.password || 'admin123',
              options: {
                data: {
                  username: admin.username,
                  nama: admin.nama,
                  role: admin.role
                }
              }
            });
            if (signUpError) return { success: false, error: signUpError };
            return { success: true, error: null };
          } catch (err: any) {
            return { success: false, error: err };
          }
        }
      }
      const isEdit = !!admin.id;
      const url = isEdit ? `/api/mock/admins/${admin.id}` : '/api/mock/admins';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(admin)
      });
      return { success: res.ok, error: res.ok ? null : await res.json() };
    },
    async delete(id: string): Promise<{ success: boolean; error: any }> {
      const isAuthed = await checkSupabaseAuth();
      if (isAuthed && supabase) {
        const { error } = await supabase
          .from('admins')
          .delete()
          .eq('id', id);
        if (!error) return { success: true, error: null };
      }
      const res = await fetch(`/api/mock/admins/${id}`, { method: 'DELETE' });
      return { success: res.ok, error: res.ok ? null : await res.json() };
    }
  }
};
