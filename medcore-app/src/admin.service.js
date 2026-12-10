// src/admin.service.js
import { supabase, isSupabaseConfigured } from './supabase.client.js';
import { STORAGE_KEYS, MEMBERSHIP_PLANS, readStorage, writeStorage } from './config.js';
import { isCurrentUserAdmin } from './auth.service.js';

const DEFAULT_TEAM_SLOTS = [
  {
    slot_number: 1,
    name: 'Lucio',
    title: 'Fundador · Instructor Titular',
    specialty: 'Osteología, Miembro Superior e Inferior',
    is_founder: true,
    active: true,
    verified: true,
    pfp_url: ''
  },
  {
    slot_number: 2,
    name: 'Silguero',
    title: 'Fundador · Instructor Titular',
    specialty: 'Neuroanatomía, Cabeza y Cuello',
    is_founder: true,
    active: true,
    verified: true,
    pfp_url: ''
  },
  {
    slot_number: 3,
    name: '',
    title: 'Instructor / Admin #3',
    specialty: 'Espacio disponible',
    is_founder: false,
    active: false,
    verified: true,
    pfp_url: ''
  },
  {
    slot_number: 4,
    name: '',
    title: 'Instructor / Admin #4',
    specialty: 'Espacio disponible',
    is_founder: false,
    active: false,
    verified: true,
    pfp_url: ''
  }
];

function showToast(message) {
  const toast = document.getElementById('admin-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function getRemainingDays(profile) {
  if (profile.role === 'admin') return Infinity;
  if (profile.expires_at) {
    const diff = Math.ceil((new Date(profile.expires_at) - new Date()) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }
  return Math.max(0, Number(profile.daysRemaining ?? 0));
}

function computeNextExpiration(currentProfile, extraDays) {
  const baseDate = currentProfile.expires_at && new Date(currentProfile.expires_at) > new Date()
    ? new Date(currentProfile.expires_at)
    : new Date();
  baseDate.setDate(baseDate.getDate() + Number(extraDays));
  return baseDate.toISOString();
}

export async function initAdminConsole(adminProfile) {
  if (!isCurrentUserAdmin() && adminProfile?.role !== 'admin') {
    window.location.replace('./aula.html');
    return;
  }

  bindAdminNavigation();
  bindSearchAndForms();
  await refreshAdminDashboard();
}

function bindAdminNavigation() {
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const sections = ['students', 'team', 'content'];

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.adminTab;
      sections.forEach(sec => {
        document.getElementById(`admin-sec-${sec}`)?.classList.toggle('hidden', sec !== target);
      });
      tabBtns.forEach(b => {
        const active = b === btn;
        b.className = active
          ? 'admin-tab-btn px-4 py-2.5 rounded-xl bg-obsidian text-white text-xs font-semibold transition-all'
          : 'admin-tab-btn px-4 py-2.5 rounded-xl bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 text-xs font-semibold transition-all';
      });
    });
  });
}

async function loadAdminState() {
  if (isSupabaseConfigured()) {
    const [{ data: profiles }, { data: payments }, { data: slots }, { data: settings }, { data: announcements }] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('payments').select('*').eq('status', 'pending').order('created_at', { ascending: false }),
      supabase.from('team_slots').select('*').order('slot_number', { ascending: true }),
      supabase.from('settings').select('*').limit(1).single(),
      supabase.from('announcements').select('*').order('created_at', { ascending: false })
    ]);

    return {
      users: profiles || [],
      pendingPayments: payments || [],
      teamSlots: (slots && slots.length) ? slots : structuredClone(DEFAULT_TEAM_SLOTS),
      settings: settings || { classroom_url: 'https://classroom.google.com' },
      announcements: announcements || []
    };
  }

  const users = readStorage(STORAGE_KEYS.USERS, []);
  const content = readStorage(STORAGE_KEYS.CONTENT, {
    classroom_url: 'https://classroom.google.com',
    pendingPayments: [],
    announcements: []
  });
  const teamSlots = readStorage(STORAGE_KEYS.ADMINS, DEFAULT_TEAM_SLOTS);

  return {
    users,
    pendingPayments: content.pendingPayments || [],
    teamSlots,
    settings: { classroom_url: content.classroom_url || 'https://classroom.google.com' },
    announcements: content.announcements || []
  };
}

export async function refreshAdminDashboard() {
  const state = await loadAdminState();
  renderKPIs(state);
  renderPendingPayments(state.pendingPayments);
  renderUsersTable(state.users);
  renderTeamSlots(state.teamSlots);
  renderContentSettings(state.settings, state.announcements);
  if (window.lucide) lucide.createIcons();
}

function renderKPIs({ users, pendingPayments, teamSlots }) {
  const students = users.filter(u => u.role !== 'admin');
  const activeStudents = students.filter(u => getRemainingDays(u) > 0);
  const activeAdmins = teamSlots.filter(s => s.active).length;

  document.getElementById('kpi-total-students').textContent = students.length;
  document.getElementById('kpi-active-students').textContent = activeStudents.length;
  document.getElementById('kpi-pending-payments').textContent = pendingPayments.length;
  document.getElementById('kpi-admin-count').textContent = `${activeAdmins} / 4`;
}

function renderPendingPayments(payments) {
  const card = document.getElementById('pending-payments-card');
  const list = document.getElementById('pending-payments-list');
  if (!card || !list) return;

  if (!payments.length) {
    card.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  card.classList.remove('hidden');
  list.innerHTML = payments.map(p => `
    <div class="bg-white p-4 rounded-2xl border border-amber-200 flex items-center justify-between gap-4">
      <div class="text-xs">
        <p class="font-bold text-obsidian">${p.user_name || p.user_email}</p>
        <p class="text-gray-500 font-mono mt-0.5">Plan ${p.plan} · $${p.amount_mxn} MXN · ${p.method}</p>
      </div>
      <button type="button" data-approve-payment="${p.id}" data-user-id="${p.user_id}" data-plan="${p.plan}"
        class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs shrink-0">
        Aprobar
      </button>
    </div>
  `).join('');

  list.querySelectorAll('[data-approve-payment]').forEach(btn => {
    btn.addEventListener('click', async () => {
      await approvePaymentRequest(btn.dataset.approvePayment, btn.dataset.userId, btn.dataset.plan);
    });
  });
}

async function approvePaymentRequest(paymentId, userId, planId) {
  const planMeta = MEMBERSHIP_PLANS[planId] || MEMBERSHIP_PLANS.Parcial;

  if (isSupabaseConfigured()) {
    const { data: target } = await supabase.from('profiles').select('*').eq('id', userId).single();
    const nextExp = computeNextExpiration(target || {}, planMeta.days);
    await supabase.from('profiles').update({ plan: planMeta.id, expires_at: nextExp }).eq('id', userId);
    await supabase.from('payments').update({ status: 'approved' }).eq('id', paymentId);
  } else {
    const users = readStorage(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === userId);
    if (idx !== -1) {
      users[idx].plan = planMeta.id;
      users[idx].daysRemaining = Number(users[idx].daysRemaining || 0) + planMeta.days;
      writeStorage(STORAGE_KEYS.USERS, users);
    }
    const content = readStorage(STORAGE_KEYS.CONTENT, {});
    content.pendingPayments = (content.pendingPayments || []).filter(p => p.id !== paymentId);
    writeStorage(STORAGE_KEYS.CONTENT, content);
  }

  showToast(`Pago aprobado: +${planMeta.days} días (${planMeta.label}).`);
  await refreshAdminDashboard();
}

function renderUsersTable(users) {
  const tbody = document.getElementById('admin-users-tbody');
  if (!tbody) return;

  const q = (document.getElementById('admin-search-input')?.value || '').toLowerCase().trim();
  const filtered = users.filter(u =>
    (u.name || '').toLowerCase().includes(q) ||
    (u.email || '').toLowerCase().includes(q) ||
    (u.plan || '').toLowerCase().includes(q)
  );

  tbody.innerHTML = filtered.map(u => {
    const isAdmin = u.role === 'admin';
    const days = getRemainingDays(u);
    const initials = (u.name || 'MC').slice(0, 2).toUpperCase();
    const avatar = u.pfp_url
      ? `<img src="${u.pfp_url}" alt="${u.name}" class="w-9 h-9 rounded-full object-cover border border-gray-200">`
      : `<div class="w-9 h-9 rounded-full bg-obsidian text-white flex items-center justify-center font-bold text-xs">${initials}</div>`;

    const statusBadge = isAdmin
      ? '<span class="font-mono font-bold text-obsidian">Ilimitado</span>'
      : days > 0
        ? `<span class="font-mono font-bold text-emerald-700">${days} días</span>`
        : '<span class="font-mono font-bold text-arterial">0 días (Vencido)</span>';

    const actionButtons = isAdmin
      ? '<span class="font-mono text-[11px] text-gray-400">Administrador</span>'
      : `
        <button type="button" data-grant-days="30" data-uid="${u.id}" class="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-obsidian hover:text-white font-mono text-[11px] font-semibold transition">+30d</button>
        <button type="button" data-grant-days="50" data-uid="${u.id}" class="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-arterial hover:text-white font-mono text-[11px] font-semibold transition">+50d</button>
        <button type="button" data-grant-days="180" data-uid="${u.id}" class="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-venous hover:text-white font-mono text-[11px] font-semibold transition">+180d</button>
        <button type="button" data-expire-uid="${u.id}" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-200 text-clinical font-mono text-[11px] font-semibold transition">Vencer</button>
      `;

    return `
      <tr class="hover:bg-ivory/70 transition">
        <td class="py-3.5 px-5">
          <div class="flex items-center gap-3">
            ${avatar}
            <div>
              <p class="font-bold text-obsidian">${u.name}</p>
              <p class="font-mono text-[11px] text-gray-500">${u.email}</p>
            </div>
          </div>
        </td>
        <td class="py-3.5 px-4">
          <span class="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${isAdmin ? 'bg-red-50 text-arterial border border-red-200' : 'bg-gray-100 text-gray-700'}">
            ${isAdmin ? 'Admin' : 'Estudiante'}
          </span>
        </td>
        <td class="py-3.5 px-4 font-semibold text-gray-700">${u.plan || 'Parcial'}</td>
        <td class="py-3.5 px-4">${statusBadge}</td>
        <td class="py-3.5 px-5 text-right space-x-1">${actionButtons}</td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('[data-grant-days]').forEach(btn => {
    btn.addEventListener('click', () => grantExtraDays(btn.dataset.uid, Number(btn.dataset.grantDays)));
  });
  tbody.querySelectorAll('[data-expire-uid]').forEach(btn => {
    btn.addEventListener('click', () => expireStudentAccess(btn.dataset.expireUid));
  });
}

async function grantExtraDays(userId, extraDays) {
  if (isSupabaseConfigured()) {
    const { data: target } = await supabase.from('profiles').select('*').eq('id', userId).single();
    const nextExp = computeNextExpiration(target || {}, extraDays);
    await supabase.from('profiles').update({ expires_at: nextExp }).eq('id', userId);
  } else {
    const users = readStorage(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === userId);
    if (idx !== -1) {
      users[idx].daysRemaining = Math.max(0, Number(users[idx].daysRemaining || 0)) + extraDays;
      writeStorage(STORAGE_KEYS.USERS, users);
    }
  }
  showToast(`Se agregaron +${extraDays} días de acceso.`);
  await refreshAdminDashboard();
}

async function expireStudentAccess(userId) {
  if (isSupabaseConfigured()) {
    await supabase.from('profiles').update({ expires_at: new Date().toISOString() }).eq('id', userId);
  } else {
    const users = readStorage(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === userId);
    if (idx !== -1) {
      users[idx].daysRemaining = 0;
      writeStorage(STORAGE_KEYS.USERS, users);
    }
  }
  showToast('Membresía marcada como vencida.');
  await refreshAdminDashboard();
}

function renderTeamSlots(slots) {
  const grid = document.getElementById('admin-slots-grid');
  if (!grid) return;

  grid.innerHTML = slots.slice(0, 4).map(slot => `
    <form data-slot-form="${slot.slot_number}" class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
      <div class="flex items-center justify-between">
        <span class="font-mono text-xs font-bold uppercase text-arterial">Lugar #${slot.slot_number} ${slot.is_founder ? '· Fundador' : ''}</span>
        <label class="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
          <input type="checkbox" name="active" ${slot.active ? 'checked' : ''} class="accent-obsidian">
          <span>Visible en Portada</span>
        </label>
      </div>

      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-gray-700 mb-1">Nombre</label>
          <input type="text" name="name" value="${slot.name || ''}" placeholder="Ej. Nombre del instructor" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs">
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-700 mb-1">Cargo / Rol</label>
          <input type="text" name="title" value="${slot.title || ''}" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs">
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-700 mb-1">Áreas / Especialidad</label>
        <input type="text" name="specialty" value="${slot.specialty || ''}" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs">
      </div>

      <button type="submit" class="w-full py-2.5 rounded-xl bg-obsidian hover:bg-neutral-800 text-white font-semibold text-xs transition">
        Guardar Lugar #${slot.slot_number}
      </button>
    </form>
  `).join('');

  grid.querySelectorAll('[data-slot-form]').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const slotNumber = Number(form.dataset.slotForm);
      const payload = {
        slot_number: slotNumber,
        name: form.elements.name.value.trim(),
        title: form.elements.title.value.trim(),
        specialty: form.elements.specialty.value.trim(),
        active: form.elements.active.checked && Boolean(form.elements.name.value.trim()),
        verified: true
      };

      if (isSupabaseConfigured()) {
        await supabase.from('team_slots').upsert(payload, { onConflict: 'slot_number' });
      } else {
        const current = readStorage(STORAGE_KEYS.ADMINS, DEFAULT_TEAM_SLOTS);
        const updated = current.map(s => (s.slot_number === slotNumber ? { ...s, ...payload } : s));
        writeStorage(STORAGE_KEYS.ADMINS, updated);
      }

      showToast(`Lugar #${slotNumber} actualizado.`);
      await refreshAdminDashboard();
    });
  });
}

function renderContentSettings(settings, announcements) {
  const urlInput = document.getElementById('input-classroom-url');
  if (urlInput) urlInput.value = settings.classroom_url || 'https://classroom.google.com';

  const list = document.getElementById('admin-announcements-list');
  if (!list) return;

  list.innerHTML = announcements.map(a => `
    <div class="p-4 rounded-2xl bg-ivory border border-gray-200 flex items-start justify-between gap-4">
      <div class="text-xs">
        <p class="font-bold text-obsidian">${a.title}</p>
        <p class="text-gray-600 mt-1">${a.body}</p>
      </div>
      <button type="button" data-delete-ann="${a.id}" class="text-xs font-semibold text-arterial hover:underline shrink-0">
        Eliminar
      </button>
    </div>
  `).join('');

  list.querySelectorAll('[data-delete-ann]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.deleteAnn;
      if (isSupabaseConfigured()) {
        await supabase.from('announcements').delete().eq('id', id);
      } else {
        const content = readStorage(STORAGE_KEYS.CONTENT, {});
        content.announcements = (content.announcements || []).filter(item => item.id !== id);
        writeStorage(STORAGE_KEYS.CONTENT, content);
      }
      showToast('Anuncio eliminado.');
      await refreshAdminDashboard();
    });
  });
}

function bindSearchAndForms() {
  document.getElementById('admin-search-input')?.addEventListener('input', async () => {
    const state = await loadAdminState();
    renderUsersTable(state.users);
  });

  document.getElementById('form-classroom-url')?.addEventListener('submit', async e => {
    e.preventDefault();
    const url = document.getElementById('input-classroom-url').value.trim();

    if (isSupabaseConfigured()) {
      await supabase.from('settings').upsert({ id: 1, classroom_url: url, max_admins: 4 });
    } else {
      const content = readStorage(STORAGE_KEYS.CONTENT, {});
      content.classroom_url = url;
      writeStorage(STORAGE_KEYS.CONTENT, content);
    }

    showToast('Enlace de Google Classroom guardado.');
  });

  document.getElementById('form-new-announcement')?.addEventListener('submit', async e => {
    e.preventDefault();
    const title = document.getElementById('ann-title').value.trim();
    const author = document.getElementById('ann-author').value;
    const rawBody = document.getElementById('ann-body').value.trim();
    const body = `Publicado por ${author} · ${rawBody}`;

    if (isSupabaseConfigured()) {
      await supabase.from('announcements').insert({ title, body });
    } else {
      const content = readStorage(STORAGE_KEYS.CONTENT, { announcements: [] });
      content.announcements = [
        { id: `ann-${Date.now()}`, title, body, created_at: 'Hoy' },
        ...(content.announcements || [])
      ];
      writeStorage(STORAGE_KEYS.CONTENT, content);
    }

    e.target.reset();
    showToast('Anuncio publicado en el Aula Virtual.');
    await refreshAdminDashboard();
  });
}