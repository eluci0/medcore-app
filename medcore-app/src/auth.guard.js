// src/auth.guard.js
import { supabase, isSupabaseConfigured } from './supabase.client.js';
import { STORAGE_KEYS, readStorage } from './config.js';

const DEFAULT_SETTINGS = {
  classroom_url: 'https://classroom.google.com',
  max_admins: 4
};

const DEFAULT_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Osteología Craneal y Base del Cráneo',
    body: 'Publicado por Silguero · Repasa agujeros de la base, fosas craneales y simulador de examen.',
    created_at: 'Hoy'
  },
  {
    id: 'ann-2',
    title: 'Sesión en Vivo: Miembro Superior e Inferior',
    body: 'Publicado por Lucio · Revisión de articulaciones, inserciones y guías de estudio en Google Classroom.',
    created_at: 'Ayer'
  }
];

function getLocalSessionUser() {
  const sessionId = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (!sessionId) return null;
  const users = readStorage(STORAGE_KEYS.USERS, []);
  return users.find(u => u.id === sessionId) || null;
}

export function isAccessExpired(profile) {
  if (!profile) return true;
  if (profile.role === 'admin') return false;
  if (profile.expires_at) {
    return new Date(profile.expires_at) <= new Date();
  }
  return Number(profile.daysRemaining ?? 0) <= 0;
}

export async function enforceStudentAccess() {
  let profile = null;
  let settings = readStorage(STORAGE_KEYS.CONTENT, {}).settings || DEFAULT_SETTINGS;
  let announcements = readStorage(STORAGE_KEYS.CONTENT, {}).announcements || DEFAULT_ANNOUNCEMENTS;

  if (isSupabaseConfigured()) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      window.location.replace('./index.html');
      return null;
    }

    const { data: dbProfile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();

    if (error || !dbProfile) {
      window.location.replace('./index.html');
      return null;
    }
    profile = dbProfile;

    const { data: dbSettings } = await supabase.from('settings').select('*').limit(1).single();
    if (dbSettings) settings = dbSettings;

    const { data: dbAnn } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false });
    if (dbAnn) announcements = dbAnn;
  } else {
    profile = getLocalSessionUser();
    if (!profile) {
      window.location.replace('./index.html');
      return null;
    }
  }

  if (isAccessExpired(profile)) {
    alert('Tu membresía temporal ha expirado. Renueva tu plan Mensual, Parcial o Semestral en la portada.');
    window.location.replace('./index.html#planes');
    return null;
  }

  return { profile, settings, announcements };
}

export async function enforceAdminAccess() {
  const sessionData = await enforceStudentAccess();
  if (!sessionData) return null;

  if (sessionData.profile.role !== 'admin') {
    window.location.replace('./aula.html');
    return null;
  }

  return sessionData.profile;
}

export async function logoutAndRedirect() {
  if (isSupabaseConfigured()) {
    await supabase.auth.signOut();
  }
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  window.location.replace('./index.html');
}