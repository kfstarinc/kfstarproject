import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { BRAND } from "./brand";
import {
  SEED_FAQS,
  SEED_LEADS,
  SEED_PROJECTS,
  SEED_REVIEWS,
} from "./seed-data";
import type {
  AlertSettings,
  FaqItem,
  Lead,
  LoginAlert,
  Project,
  Review,
} from "./types";

interface PendingOtp {
  email: string;
  code: string;
  expiresAt: string;
}

interface StoreData {
  adminPin?: string;
  alertSettings?: AlertSettings;
  adminSessions?: string[];
  pendingOtp?: PendingOtp | null;
  loginAlerts?: LoginAlert[];
  projects: Project[];
  leads: Lead[];
  reviews?: Review[];
  faqs?: FaqItem[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

export const DEFAULT_ADMIN_PIN = process.env.ADMIN_PIN || "4142";
export const DEFAULT_OWNER_EMAIL =
  process.env.OWNER_EMAIL || BRAND.email;

async function ensureStore(): Promise<StoreData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const data: StoreData = {
      adminPin:
        typeof parsed.adminPin === "string" && parsed.adminPin.trim()
          ? parsed.adminPin.trim()
          : DEFAULT_ADMIN_PIN,
      alertSettings: {
        ownerEmail:
          parsed.alertSettings?.ownerEmail?.trim() || DEFAULT_OWNER_EMAIL,
        gmailAppPassword: parsed.alertSettings?.gmailAppPassword || "",
        smtpHost: parsed.alertSettings?.smtpHost || "",
        smtpPort: parsed.alertSettings?.smtpPort || 587,
        smtpUser: parsed.alertSettings?.smtpUser || "",
        smtpPass: parsed.alertSettings?.smtpPass || "",
        webhookUrl: parsed.alertSettings?.webhookUrl || "",
        alertsEnabled:
          typeof parsed.alertSettings?.alertsEnabled === "boolean"
            ? parsed.alertSettings.alertsEnabled
            : true,
      },
      adminSessions: Array.isArray(parsed.adminSessions)
        ? parsed.adminSessions
        : [],
      pendingOtp: parsed.pendingOtp || null,
      loginAlerts: Array.isArray(parsed.loginAlerts) ? parsed.loginAlerts : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : SEED_PROJECTS,
      leads: Array.isArray(parsed.leads) ? parsed.leads : SEED_LEADS,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : SEED_REVIEWS,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : SEED_FAQS,
    };
    return data;
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const initial: StoreData = {
      adminPin: DEFAULT_ADMIN_PIN,
      alertSettings: {
        ownerEmail: DEFAULT_OWNER_EMAIL,
        gmailAppPassword: "",
        webhookUrl: "",
        alertsEnabled: true,
      },
      adminSessions: [],
      pendingOtp: null,
      loginAlerts: [],
      projects: SEED_PROJECTS,
      leads: SEED_LEADS,
      reviews: SEED_REVIEWS,
      faqs: SEED_FAQS,
    };
    await fs.writeFile(STORE_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

async function writeStore(data: StoreData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getAdminPin(): Promise<string> {
  const store = await ensureStore();
  return store.adminPin || DEFAULT_ADMIN_PIN;
}

export async function verifyAdminPin(
  pin: string | null | undefined
): Promise<boolean> {
  if (!pin) return false;
  const activePin = await getAdminPin();
  return pin.trim() === activePin;
}

export async function createAdminSession(): Promise<string> {
  const store = await ensureStore();
  const token = crypto.randomBytes(24).toString("hex");
  const existing = Array.isArray(store.adminSessions)
    ? store.adminSessions
    : [];
  store.adminSessions = [token, ...existing].slice(0, 10);
  await writeStore(store);
  return token;
}

export async function verifyAdminRequest(
  pin: string | null | undefined,
  token: string | null | undefined
): Promise<boolean> {
  if (await verifyAdminPin(pin)) return true;
  if (!token || !token.trim()) return false;
  const store = await ensureStore();
  return (store.adminSessions || []).includes(token.trim());
}

export async function updateAdminPin(
  currentPin: string,
  newPin: string,
  bypassCurrentCheck = false
): Promise<{ ok: boolean; error?: string }> {
  const store = await ensureStore();
  const activePin = store.adminPin || DEFAULT_ADMIN_PIN;
  if (!bypassCurrentCheck && currentPin.trim() !== activePin) {
    return { ok: false, error: "Current password is incorrect." };
  }
  const trimmedNew = newPin.trim();
  if (trimmedNew.length < 4) {
    return {
      ok: false,
      error: "New password must be at least 4 characters long.",
    };
  }
  store.adminPin = trimmedNew;
  await writeStore(store);
  return { ok: true };
}

export async function getAlertSettings(): Promise<AlertSettings> {
  const store = await ensureStore();
  return (
    store.alertSettings || {
      ownerEmail: DEFAULT_OWNER_EMAIL,
      gmailAppPassword: "",
      webhookUrl: "",
      alertsEnabled: true,
    }
  );
}

export async function updateAlertSettings(
  updates: Partial<AlertSettings>
): Promise<AlertSettings> {
  const store = await ensureStore();
  const current = await getAlertSettings();
  const next: AlertSettings = {
    ownerEmail: updates.ownerEmail?.trim() || current.ownerEmail,
    gmailAppPassword:
      updates.gmailAppPassword !== undefined
        ? updates.gmailAppPassword.replace(/\s+/g, "").trim()
        : current.gmailAppPassword,
    smtpHost:
      updates.smtpHost !== undefined
        ? updates.smtpHost.trim()
        : current.smtpHost,
    smtpPort:
      typeof updates.smtpPort === "number" && updates.smtpPort > 0
        ? updates.smtpPort
        : current.smtpPort || 587,
    smtpUser:
      updates.smtpUser !== undefined
        ? updates.smtpUser.trim()
        : current.smtpUser,
    smtpPass:
      updates.smtpPass !== undefined
        ? updates.smtpPass.trim()
        : current.smtpPass,
    webhookUrl:
      updates.webhookUrl !== undefined
        ? updates.webhookUrl.trim()
        : current.webhookUrl,
    alertsEnabled:
      typeof updates.alertsEnabled === "boolean"
        ? updates.alertsEnabled
        : current.alertsEnabled,
  };
  store.alertSettings = next;
  await writeStore(store);
  return next;
}

export async function issueEmailOtp(
  email: string
): Promise<{ ok: boolean; code?: string; ownerEmail?: string; error?: string }> {
  const store = await ensureStore();
  const settings = await getAlertSettings();
  const normalizedInput = email.trim().toLowerCase();
  const normalizedOwner = settings.ownerEmail.trim().toLowerCase();

  if (!normalizedInput || normalizedInput !== normalizedOwner) {
    return {
      ok: false,
      error: `Email does not match the registered owner email (${settings.ownerEmail}).`,
    };
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  store.pendingOtp = {
    email: settings.ownerEmail,
    code,
    expiresAt,
  };
  await writeStore(store);
  return { ok: true, code, ownerEmail: settings.ownerEmail };
}

export async function verifyEmailOtp(
  email: string,
  code: string
): Promise<{ ok: boolean; error?: string }> {
  const store = await ensureStore();
  const pending = store.pendingOtp;
  if (!pending) {
    return {
      ok: false,
      error: "No verification code requested. Please request a new code.",
    };
  }
  if (new Date(pending.expiresAt).getTime() < Date.now()) {
    store.pendingOtp = null;
    await writeStore(store);
    return {
      ok: false,
      error: "Verification code expired. Please request a new code.",
    };
  }
  if (
    email.trim().toLowerCase() !== pending.email.trim().toLowerCase() ||
    code.trim() !== pending.code
  ) {
    return { ok: false, error: "Invalid verification code." };
  }

  store.pendingOtp = null;
  await writeStore(store);
  return { ok: true };
}

export async function recordLoginAlert(
  alert: Omit<LoginAlert, "id">
): Promise<LoginAlert> {
  const store = await ensureStore();
  const entry: LoginAlert = {
    ...alert,
    id: `alert-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
  };
  store.loginAlerts = [entry, ...(store.loginAlerts || [])].slice(0, 50);
  await writeStore(store);
  return entry;
}

export async function getLoginAlerts(): Promise<LoginAlert[]> {
  const store = await ensureStore();
  return store.loginAlerts || [];
}

export async function getProjects(): Promise<Project[]> {
  const store = await ensureStore();
  return [...store.projects].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  const store = await ensureStore();
  return store.projects.find((p) => p.id === id);
}

export async function createProject(
  input: Omit<Project, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<Project> {
  const store = await ensureStore();
  const now = new Date().toISOString();
  const baseSlug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  const id =
    input.id && input.id.trim()
      ? input.id.trim()
      : `${baseSlug || "project"}-${Date.now().toString(36)}`;

  const gallery =
    input.gallery && input.gallery.length > 0
      ? input.gallery
      : [input.coverImage];

  const newProject: Project = {
    ...input,
    id,
    gallery,
    createdAt: now,
    updatedAt: now,
  };

  store.projects.unshift(newProject);
  await writeStore(store);
  return newProject;
}

export async function updateProject(
  id: string,
  updates: Partial<Omit<Project, "id" | "createdAt">>
): Promise<Project | null> {
  const store = await ensureStore();
  const idx = store.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const updated: Project = {
    ...store.projects[idx],
    ...updates,
    id,
    updatedAt: new Date().toISOString(),
  };
  if (!updated.gallery || updated.gallery.length === 0) {
    updated.gallery = [updated.coverImage];
  }
  store.projects[idx] = updated;
  await writeStore(store);
  return updated;
}

export async function deleteProject(id: string): Promise<boolean> {
  const store = await ensureStore();
  const nextProjects = store.projects.filter((p) => p.id !== id);
  if (nextProjects.length === store.projects.length) return false;
  store.projects = nextProjects;
  await writeStore(store);
  return true;
}

export async function getLeads(): Promise<Lead[]> {
  const store = await ensureStore();
  return [...store.leads].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createLead(
  input: Omit<Lead, "id" | "status" | "createdAt">
): Promise<Lead> {
  const store = await ensureStore();
  const lead: Lead = {
    ...input,
    id: `lead-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    status: "New",
    createdAt: new Date().toISOString(),
  };
  store.leads.unshift(lead);
  await writeStore(store);
  return lead;
}

export async function updateLeadStatus(
  id: string,
  status: Lead["status"]
): Promise<Lead | null> {
  const store = await ensureStore();
  const idx = store.leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  store.leads[idx] = { ...store.leads[idx], status };
  await writeStore(store);
  return store.leads[idx];
}

export async function deleteLead(id: string): Promise<boolean> {
  const store = await ensureStore();
  const nextLeads = store.leads.filter((l) => l.id !== id);
  if (nextLeads.length === store.leads.length) return false;
  store.leads = nextLeads;
  await writeStore(store);
  return true;
}

/* ---------- Reviews CRUD ---------- */

export async function getReviews(): Promise<Review[]> {
  const store = await ensureStore();
  const list = store.reviews || SEED_REVIEWS;
  return [...list].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export async function getApprovedReviews(): Promise<Review[]> {
  const all = await getReviews();
  return all.filter((r) => r.status === "Approved");
}

export async function createReview(
  input: Omit<Review, "id" | "createdAt">
): Promise<Review> {
  const store = await ensureStore();
  const list = store.reviews || [...SEED_REVIEWS];
  const review: Review = {
    ...input,
    rating: Math.max(1, Math.min(5, Math.round(Number(input.rating) || 5))),
    id: `review-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  store.reviews = [review, ...list];
  await writeStore(store);
  return review;
}

export async function updateReview(
  id: string,
  updates: Partial<Omit<Review, "id" | "createdAt">>
): Promise<Review | null> {
  const store = await ensureStore();
  const list = store.reviews || [...SEED_REVIEWS];
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const updated: Review = {
    ...list[idx],
    ...updates,
    id,
    rating:
      updates.rating !== undefined
        ? Math.max(1, Math.min(5, Math.round(Number(updates.rating) || 5)))
        : list[idx].rating,
  };
  list[idx] = updated;
  store.reviews = list;
  await writeStore(store);
  return updated;
}

export async function deleteReview(id: string): Promise<boolean> {
  const store = await ensureStore();
  const list = store.reviews || [...SEED_REVIEWS];
  const next = list.filter((r) => r.id !== id);
  if (next.length === list.length) return false;
  store.reviews = next;
  await writeStore(store);
  return true;
}

/* ---------- FAQs CRUD ---------- */

export async function getFaqs(): Promise<FaqItem[]> {
  const store = await ensureStore();
  const list = store.faqs || SEED_FAQS;
  return [...list].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getPublishedFaqs(): Promise<FaqItem[]> {
  const all = await getFaqs();
  return all.filter((f) => f.published);
}

export async function createFaq(
  input: Omit<FaqItem, "id" | "updatedAt">
): Promise<FaqItem> {
  const store = await ensureStore();
  const list = store.faqs || [...SEED_FAQS];
  const maxOrder = list.reduce((max, item) => Math.max(max, item.displayOrder), 0);
  const faq: FaqItem = {
    ...input,
    displayOrder: Number(input.displayOrder) || maxOrder + 1,
    id: `faq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    updatedAt: new Date().toISOString(),
  };
  store.faqs = [...list, faq].sort((a, b) => a.displayOrder - b.displayOrder);
  await writeStore(store);
  return faq;
}

export async function updateFaq(
  id: string,
  updates: Partial<Omit<FaqItem, "id">>
): Promise<FaqItem | null> {
  const store = await ensureStore();
  const list = store.faqs || [...SEED_FAQS];
  const idx = list.findIndex((f) => f.id === id);
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    ...updates,
    id,
    displayOrder:
      updates.displayOrder !== undefined
        ? Number(updates.displayOrder)
        : list[idx].displayOrder,
    updatedAt: new Date().toISOString(),
  };
  store.faqs = [...list].sort((a, b) => a.displayOrder - b.displayOrder);
  await writeStore(store);
  return store.faqs.find((f) => f.id === id) || null;
}

export async function reorderFaqs(orderedIds: string[]): Promise<FaqItem[]> {
  const store = await ensureStore();
  const list = store.faqs || [...SEED_FAQS];
  const map = new Map(list.map((f) => [f.id, f]));
  const reordered: FaqItem[] = [];
  orderedIds.forEach((id, idx) => {
    const found = map.get(id);
    if (found) {
      reordered.push({ ...found, displayOrder: idx + 1 });
      map.delete(id);
    }
  });
  let nextOrder = reordered.length + 1;
  map.forEach((rest) => {
    reordered.push({ ...rest, displayOrder: nextOrder++ });
  });
  store.faqs = reordered;
  await writeStore(store);
  return reordered;
}

export async function deleteFaq(id: string): Promise<boolean> {
  const store = await ensureStore();
  const list = store.faqs || [...SEED_FAQS];
  const next = list.filter((f) => f.id !== id);
  if (next.length === list.length) return false;
  store.faqs = next.map((item, idx) => ({ ...item, displayOrder: idx + 1 }));
  await writeStore(store);
  return true;
}
