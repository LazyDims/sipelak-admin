import { NextResponse } from 'next/server';
import { getDb, saveDb } from '../../../lib/db';
import type { PengajuanDocument, ServiceItem, FaqItem, NewsItem, ContactInfo, AdminAccount, UserProfile } from '../../../lib/db';

// Helper to set CORS headers
function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

// Handle OPTIONS preflight requests
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: corsHeaders(),
  });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const db = getDb();
  const route = slug.join('/');

  // 1. GET ALL PENGAJUAN (Admin list)
  if (route === 'pengajuan') {
    return NextResponse.json(db.pengajuan, { headers: corsHeaders() });
  }

  // 2. GET PENGAJUAN BY USER ID
  if (slug[0] === 'pengajuan' && slug[1] === 'user' && slug[2]) {
    const userId = slug[2];
    const userDocs = db.pengajuan.filter(d => d.user_id === userId);
    // Sort by created_at descending
    userDocs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return NextResponse.json(userDocs, { headers: corsHeaders() });
  }

  // 3. GET PENGAJUAN BY CODE (Tracking status)
  if (slug[0] === 'pengajuan' && slug[1] === 'code' && slug[2]) {
    const code = slug[2].trim().toLowerCase();
    const doc = db.pengajuan.find(d => d.code.toLowerCase() === code);
    if (!doc) {
      return NextResponse.json({ error: 'Pengajuan tidak ditemukan' }, { status: 404, headers: corsHeaders() });
    }
    return NextResponse.json(doc, { headers: corsHeaders() });
  }

  // 4. GET SERVICES (Layanan CRUD)
  if (route === 'services') {
    return NextResponse.json(db.services, { headers: corsHeaders() });
  }

  // 5. GET FAQS (FAQ CRUD)
  if (route === 'faqs') {
    return NextResponse.json(db.faqs, { headers: corsHeaders() });
  }

  // 6. GET NEWS (Berita CRUD)
  if (route === 'news') {
    // Sort news by date descending
    const sortedNews = [...db.news].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return NextResponse.json(sortedNews, { headers: corsHeaders() });
  }

  // 7. GET CONTACT INFO
  if (route === 'contact') {
    return NextResponse.json(db.contact, { headers: corsHeaders() });
  }

  // 8. GET ADMIN ACCOUNTS
  if (route === 'admins') {
    // Remove password before sending to frontend for security
    const secureAdmins = db.admins.map(({ password, ...rest }) => rest);
    return NextResponse.json(secureAdmins, { headers: corsHeaders() });
  }

  // 9. GET STATISTIK
  if (route === 'statistik') {
    return NextResponse.json(db.statistik, { headers: corsHeaders() });
  }

  // 10. GET ALUR
  if (route === 'alur') {
    return NextResponse.json(db.alur, { headers: corsHeaders() });
  }

  return NextResponse.json({ error: 'Not Found' }, { status: 404, headers: corsHeaders() });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const db = getDb();
  const route = slug.join('/');
  let body: any;
  try {
    body = await request.json();
  } catch (e) {
    body = {};
  }

  // 1. AUTH USER SIGN UP
  if (route === 'auth/signup') {
    const { email, password, nama_lengkap, nik, phone } = body;
    if (db.profiles.some(u => u.email === email)) {
      return NextResponse.json({ error: 'Email sudah terdaftar.' }, { status: 400, headers: corsHeaders() });
    }
    if (db.profiles.some(u => u.nik === nik)) {
      return NextResponse.json({ error: 'NIK sudah terdaftar.' }, { status: 400, headers: corsHeaders() });
    }

    const newUserId = `user-${Math.floor(1000 + Math.random() * 9000)}`;
    const newProfile: UserProfile = {
      id: newUserId,
      email,
      nama_lengkap,
      nik,
      phone,
      created_at: new Date().toISOString()
    };

    // Storing passwords in profiles array for simple demo auth (outside production scope)
    const newAuthProfile = { ...newProfile, password };
    
    db.profiles.push(newAuthProfile as any); // Cast for mock simplicity
    saveDb(db);

    return NextResponse.json({ user: newProfile }, { headers: corsHeaders() });
  }

  // 2. AUTH USER SIGN IN
  if (route === 'auth/signin') {
    const { email, password } = body;
    const profile: any = db.profiles.find((p: any) => p.email === email && p.password === password);
    if (!profile) {
      return NextResponse.json({ error: 'Email atau kata sandi salah.' }, { status: 400, headers: corsHeaders() });
    }

    // Extract password and send back profile
    const { password: _, ...secureProfile } = profile;
    return NextResponse.json({ user: secureProfile, profile: secureProfile }, { headers: corsHeaders() });
  }

  // 3. ADMIN LOGIN
  if (route === 'auth/admin-login') {
    const { email, password } = body;
    const admin = db.admins.find(a => (a.email === email || a.username === email) && a.password === password);
    if (!admin) {
      return NextResponse.json({ error: 'Email/Username atau password salah.' }, { status: 400, headers: corsHeaders() });
    }

    const { password: _, ...secureAdmin } = admin;
    return NextResponse.json({ admin: secureAdmin }, { headers: corsHeaders() });
  }

  // 4. CREATE PENGAJUAN (SUBMISSION)
  if (route === 'pengajuan') {
    const { nik, nama, phone, email, alamat, rt, rw, service_type, service_title, user_id, document_name, document_url } = body;
    const code = `SPLK-${Math.floor(10000 + Math.random() * 90000)}`;
    
    const newDoc: PengajuanDocument = {
      id: `doc-${Math.floor(10000 + Math.random() * 90000)}`,
      code,
      user_id: user_id || 'mock-anonymous',
      nik,
      nama,
      service_type,
      service_title,
      phone,
      email,
      alamat,
      rt,
      rw,
      status: 'Verifikasi Berkas',
      status_detail: 'Berkas pengajuan Anda telah diterima dan sedang diperiksa oleh petugas verifikator kecamatan.',
      created_at: new Date().toISOString(),
      document_name: document_name || 'berkas_persyaratan.pdf',
      document_url: document_url || ''
    };

    db.pengajuan.push(newDoc);
    saveDb(db);

    return NextResponse.json(newDoc, { headers: corsHeaders() });
  }

  // 5. CREATE SERVICE (Layanan CRUD)
  if (route === 'services') {
    const { title, description, requirements } = body;
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    if (db.services.some(s => s.id === id)) {
      return NextResponse.json({ error: 'Layanan dengan nama serupa sudah ada.' }, { status: 400, headers: corsHeaders() });
    }

    const newService: ServiceItem = {
      id,
      title,
      description,
      requirements: requirements || []
    };

    db.services.push(newService);
    saveDb(db);

    return NextResponse.json(newService, { headers: corsHeaders() });
  }

  // 6. CREATE FAQ (FAQ CRUD)
  if (route === 'faqs') {
    const { question, answer } = body;
    const newFaq: FaqItem = {
      id: `faq-${Math.floor(1000 + Math.random() * 9000)}`,
      question,
      answer
    };

    db.faqs.push(newFaq);
    saveDb(db);

    return NextResponse.json(newFaq, { headers: corsHeaders() });
  }

  // 7. CREATE NEWS (Berita CRUD)
  if (route === 'news') {
    const { title, category, content } = body;
    const newNews: NewsItem = {
      id: `news-${Math.floor(1000 + Math.random() * 9000)}`,
      title,
      category,
      content,
      created_at: new Date().toISOString()
    };

    db.news.push(newNews);
    saveDb(db);

    return NextResponse.json(newNews, { headers: corsHeaders() });
  }

  // 8. CREATE ADMIN ACCOUNT
  if (route === 'admins') {
    const { email, username, nama, role, password } = body;
    if (db.admins.some(a => a.email === email || a.username === username)) {
      return NextResponse.json({ error: 'Email atau Username admin sudah terdaftar.' }, { status: 400, headers: corsHeaders() });
    }

    const newAdmin: AdminAccount = {
      id: `admin-${Math.floor(1000 + Math.random() * 9000)}`,
      email,
      username,
      nama,
      role,
      password: password || 'admin123',
      created_at: new Date().toISOString()
    };

    db.admins.push(newAdmin);
    saveDb(db);

    const { password: _, ...secureAdmin } = newAdmin;
    return NextResponse.json(secureAdmin, { headers: corsHeaders() });
  }

  return NextResponse.json({ error: 'Not Found' }, { status: 404, headers: corsHeaders() });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const db = getDb();
  const route = slug.join('/');
  let body: any;
  try {
    body = await request.json();
  } catch (e) {
    body = {};
  }

  // 1. UPDATE PENGAJUAN BY ID (Admin change status)
  if (slug[0] === 'pengajuan' && slug[1]) {
    const id = slug[1];
    const index = db.pengajuan.findIndex(d => d.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Pengajuan tidak ditemukan.' }, { status: 404, headers: corsHeaders() });
    }

    const doc = db.pengajuan[index];
    const { status, status_detail } = body;
    
    doc.status = status;
    doc.status_detail = status_detail;
    if (status === 'Siap Diambil') {
      doc.verified_at = new Date().toISOString();
    }

    db.pengajuan[index] = doc;
    saveDb(db);

    return NextResponse.json(doc, { headers: corsHeaders() });
  }

  // 2. UPDATE SERVICE (Layanan CRUD)
  if (slug[0] === 'services' && slug[1]) {
    const id = slug[1];
    const index = db.services.findIndex(s => s.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Layanan tidak ditemukan.' }, { status: 404, headers: corsHeaders() });
    }

    const { title, description, requirements } = body;
    db.services[index] = {
      ...db.services[index],
      title: title || db.services[index].title,
      description: description || db.services[index].description,
      requirements: requirements || db.services[index].requirements
    };

    saveDb(db);
    return NextResponse.json(db.services[index], { headers: corsHeaders() });
  }

  // 3. UPDATE FAQ (FAQ CRUD)
  if (slug[0] === 'faqs' && slug[1]) {
    const id = slug[1];
    const index = db.faqs.findIndex(f => f.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'FAQ tidak ditemukan.' }, { status: 404, headers: corsHeaders() });
    }

    const { question, answer } = body;
    db.faqs[index] = {
      ...db.faqs[index],
      question: question || db.faqs[index].question,
      answer: answer || db.faqs[index].answer
    };

    saveDb(db);
    return NextResponse.json(db.faqs[index], { headers: corsHeaders() });
  }

  // 4. UPDATE NEWS (Berita CRUD)
  if (slug[0] === 'news' && slug[1]) {
    const id = slug[1];
    const index = db.news.findIndex(n => n.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Berita tidak ditemukan.' }, { status: 404, headers: corsHeaders() });
    }

    const { title, category, content } = body;
    db.news[index] = {
      ...db.news[index],
      title: title || db.news[index].title,
      category: category || db.news[index].category,
      content: content || db.news[index].content
    };

    saveDb(db);
    return NextResponse.json(db.news[index], { headers: corsHeaders() });
  }

  // 5. UPDATE CONTACT INFO
  if (route === 'contact') {
    db.contact = {
      ...db.contact,
      phone: body.phone || db.contact.phone,
      email: body.email || db.contact.email,
      alamat: body.alamat || db.contact.alamat,
      camat_nama: body.camat_nama || db.contact.camat_nama,
      camat_nip: body.camat_nip || db.contact.camat_nip
    };

    saveDb(db);
    return NextResponse.json(db.contact, { headers: corsHeaders() });
  }

  // 6. UPDATE ADMIN
  if (slug[0] === 'admins' && slug[1]) {
    const id = slug[1];
    const index = db.admins.findIndex(a => a.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Admin tidak ditemukan.' }, { status: 404, headers: corsHeaders() });
    }

    const { email, username, nama, role, password } = body;
    db.admins[index] = {
      ...db.admins[index],
      email: email || db.admins[index].email,
      username: username || db.admins[index].username,
      nama: nama || db.admins[index].nama,
      role: role || db.admins[index].role,
      password: password || db.admins[index].password
    };

    saveDb(db);
    const { password: _, ...secureAdmin } = db.admins[index];
    return NextResponse.json(secureAdmin, { headers: corsHeaders() });
  }

  // 7. UPDATE STATISTIK
  if (slug[0] === 'statistik' && slug[1]) {
    const id = parseInt(slug[1]);
    const index = db.statistik.findIndex(s => s.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Statistik tidak ditemukan.' }, { status: 404, headers: corsHeaders() });
    }

    const { value, label, description, color_class } = body;
    db.statistik[index] = {
      ...db.statistik[index],
      value: value !== undefined ? value : db.statistik[index].value,
      label: label !== undefined ? label : db.statistik[index].label,
      description: description !== undefined ? description : db.statistik[index].description,
      color_class: color_class !== undefined ? color_class : db.statistik[index].color_class
    };

    saveDb(db);
    return NextResponse.json(db.statistik[index], { headers: corsHeaders() });
  }

  // 8. UPDATE ALUR
  if (slug[0] === 'alur' && slug[1]) {
    const id = parseInt(slug[1]);
    const index = db.alur.findIndex(a => a.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Alur tidak ditemukan.' }, { status: 404, headers: corsHeaders() });
    }

    const { step_number, title, description, icon_name } = body;
    db.alur[index] = {
      ...db.alur[index],
      step_number: step_number !== undefined ? step_number : db.alur[index].step_number,
      title: title !== undefined ? title : db.alur[index].title,
      description: description !== undefined ? description : db.alur[index].description,
      icon_name: icon_name !== undefined ? icon_name : db.alur[index].icon_name
    };

    saveDb(db);
    return NextResponse.json(db.alur[index], { headers: corsHeaders() });
  }

  return NextResponse.json({ error: 'Not Found' }, { status: 404, headers: corsHeaders() });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const db = getDb();

  // 1. DELETE SERVICE
  if (slug[0] === 'services' && slug[1]) {
    const id = slug[1];
    db.services = db.services.filter(s => s.id !== id);
    saveDb(db);
    return NextResponse.json({ success: true }, { headers: corsHeaders() });
  }

  // 2. DELETE FAQ
  if (slug[0] === 'faqs' && slug[1]) {
    const id = slug[1];
    db.faqs = db.faqs.filter(f => f.id !== id);
    saveDb(db);
    return NextResponse.json({ success: true }, { headers: corsHeaders() });
  }

  // 3. DELETE NEWS
  if (slug[0] === 'news' && slug[1]) {
    const id = slug[1];
    db.news = db.news.filter(n => n.id !== id);
    saveDb(db);
    return NextResponse.json({ success: true }, { headers: corsHeaders() });
  }

  // 4. DELETE ADMIN
  if (slug[0] === 'admins' && slug[1]) {
    const id = slug[1];
    // Don't allow deleting the last admin
    if (db.admins.length <= 1) {
      return NextResponse.json({ error: 'Tidak dapat menghapus admin terakhir.' }, { status: 400, headers: corsHeaders() });
    }
    db.admins = db.admins.filter(a => a.id !== id);
    saveDb(db);
    return NextResponse.json({ success: true }, { headers: corsHeaders() });
  }

  return NextResponse.json({ error: 'Not Found' }, { status: 404, headers: corsHeaders() });
}
