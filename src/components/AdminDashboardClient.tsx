"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  BellRing,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  ImagePlus,
  Inbox,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import type {
  FaqItem,
  Lead,
  LeadStatus,
  LoginAlert,
  Project,
  ProjectCategory,
  ProjectStatus,
  Review,
  ReviewStatus,
} from "@/lib/types";
import { getStatusBadgeStyle } from "./ProjectCard";

const CATEGORIES: ProjectCategory[] = [
  "New Construction",
  "Extension / Dormer",
  "Gut Renovation",
  "Kitchen / Bath / Basement",
  "For Sale Property",
];

const STATUSES: ProjectStatus[] = [
  "New Construction",
  "In Progress",
  "Completed",
  "For Sale",
];

const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Scheduled", "Archived"];

function readFileAsCompressedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1280;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => resolve(String(reader.result));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

interface ProjectFormState {
  title: string;
  location: string;
  category: ProjectCategory;
  status: ProjectStatus;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  lotSize: string;
  price: string;
  buildType: string;
  timeline: string;
  completionPercent: string;
  coverImage: string;
  galleryText: string;
  highlightsText: string;
  description: string;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  location: "Elmont, NY 11003",
  category: "New Construction",
  status: "New Construction",
  bedrooms: "4",
  bathrooms: "3.5",
  sqft: "3,100 sq ft",
  lotSize: "50 x 100 ft",
  price: "",
  buildType: "Ground-Up Custom Build",
  timeline: "Active Build • Move-In 2027",
  completionPercent: "100",
  coverImage: "",
  galleryText: "",
  highlightsText:
    "Poured concrete foundation & structural steel framing\nCustom chef's quartz kitchen & spa bathrooms\nLicensed & insured K&F STAR INC craftsmanship",
  description: "",
};

function projectToFormState(p: Project): ProjectFormState {
  return {
    title: p.title,
    location: p.location,
    category: p.category,
    status: p.status,
    bedrooms: String(p.bedrooms),
    bathrooms: String(p.bathrooms),
    sqft: p.sqft,
    lotSize: p.lotSize,
    price: p.price || "",
    buildType: p.buildType,
    timeline: p.timeline,
    completionPercent: String(p.completionPercent),
    coverImage: p.coverImage,
    galleryText: p.gallery.join("\n"),
    highlightsText: (p.highlights || []).join("\n"),
    description: p.description,
  };
}

export type AdminTab =
  | "projects"
  | "add"
  | "leads"
  | "reviews"
  | "faqs"
  | "security";

const REVIEW_STATUSES: ReviewStatus[] = ["Pending", "Approved", "Hidden"];
const FAQ_CATEGORIES = [
  "Permits & Zoning",
  "Real Estate & Build",
  "Construction Timelines",
  "Pricing & Financing",
  "General",
];

export function AdminDashboardClient({
  initialTab = "projects",
}: {
  initialTab?: AdminTab;
}) {
  const [authMode, setAuthMode] = useState<"password" | "email">("password");
  const [pin, setPin] = useState("");
  const [loginEmail, setLoginEmail] = useState<string>(BRAND.email);
  const [emailOtpCode, setEmailOtpCode] = useState("");
  const [otpStep, setOtpStep] = useState<"request" | "verify">("request");
  const [otpDeliveryInfo, setOtpDeliveryInfo] = useState("");

  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [latestAlert, setLatestAlert] = useState<LoginAlert | null>(null);
  const [loginAlerts, setLoginAlerts] = useState<LoginAlert[]>([]);

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [projects, setProjects] = useState<Project[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState("");

  // Reviews Management state
  const [reviewFilter, setReviewFilter] = useState<"All" | ReviewStatus>("All");
  const [newReviewForm, setNewReviewForm] = useState({
    name: "",
    location: "Elmont, NY",
    project: "Custom New Construction",
    rating: "5",
    quote: "",
    status: "Approved" as ReviewStatus,
    featured: true,
  });
  const [savingNewReview, setSavingNewReview] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [savingEditReview, setSavingEditReview] = useState(false);

  // FAQs Management state
  const [newFaqForm, setNewFaqForm] = useState({
    question: "",
    answer: "",
    category: "Permits & Zoning",
    displayOrder: "",
    published: true,
  });
  const [savingNewFaq, setSavingNewFaq] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [savingEditFaq, setSavingEditFaq] = useState(false);

  // Change Password Form state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  // Email & Alert Settings Form state
  const [ownerEmailSetting, setOwnerEmailSetting] = useState<string>(BRAND.email);
  const [gmailAppPassword, setGmailAppPassword] = useState("");
  const [hasGmailAppPassword, setHasGmailAppPassword] = useState(false);
  const [smtpHostSetting, setSmtpHostSetting] = useState("");
  const [smtpPortSetting, setSmtpPortSetting] = useState("587");
  const [smtpUserSetting, setSmtpUserSetting] = useState("");
  const [smtpPassSetting, setSmtpPassSetting] = useState("");
  const [hasSmtpPass, setHasSmtpPass] = useState(false);
  const [webhookUrlSetting, setWebhookUrlSetting] = useState("");
  const [alertsEnabledSetting, setAlertsEnabledSetting] = useState(true);
  const [savingSecurity, setSavingSecurity] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [testEmailResult, setTestEmailResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // Add Project Form state
  const [addForm, setAddForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [savingAdd, setSavingAdd] = useState(false);

  // Edit Modal state
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editForm, setEditForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [savingEdit, setSavingEdit] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const fetchDashboardData = useCallback(async (token: string) => {
    setLoadingData(true);
    try {
      const [projRes, leadsRes, secRes, revRes, faqRes] = await Promise.all([
        fetch("/api/projects", { cache: "no-store" }),
        fetch("/api/leads", {
          headers: { "x-admin-token": token },
          cache: "no-store",
        }),
        fetch("/api/admin/security", {
          headers: { "x-admin-token": token },
          cache: "no-store",
        }),
        fetch("/api/reviews?all=1", {
          headers: { "x-admin-token": token },
          cache: "no-store",
        }),
        fetch("/api/faqs?all=1", {
          headers: { "x-admin-token": token },
          cache: "no-store",
        }),
      ]);
      if (leadsRes.status === 401) {
        sessionStorage.removeItem("kfstar_admin_token");
        setAuthToken(null);
        return;
      }
      if (projRes.ok) {
        const pData = await projRes.json();
        setProjects(pData.projects || []);
      }
      if (leadsRes.ok) {
        const lData = await leadsRes.json();
        setLeads(lData.leads || []);
      }
      if (revRes.ok) {
        const rData = await revRes.json();
        setReviews(rData.reviews || []);
      }
      if (faqRes.ok) {
        const fData = await faqRes.json();
        setFaqs(fData.faqs || []);
      }
      if (secRes.ok) {
        const sData = await secRes.json();
        if (sData.settings) {
          setOwnerEmailSetting(sData.settings.ownerEmail || BRAND.email);
          setHasGmailAppPassword(Boolean(sData.settings.hasGmailAppPassword));
          setSmtpHostSetting(sData.settings.smtpHost || "");
          setSmtpPortSetting(String(sData.settings.smtpPort || 587));
          setSmtpUserSetting(sData.settings.smtpUser || "");
          setHasSmtpPass(Boolean(sData.settings.hasSmtpPass));
          setWebhookUrlSetting(sData.settings.webhookUrl || "");
          setAlertsEnabledSetting(Boolean(sData.settings.alertsEnabled));
        }
        setLoginAlerts(sData.alerts || []);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("kfstar_admin_token");
    if (saved) {
      setAuthToken(saved);
      fetchDashboardData(saved);
    }
  }, [fetchDashboardData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated || !data.token) {
        setAuthError(data.error || "Invalid Owner Password");
        return;
      }
      sessionStorage.setItem("kfstar_admin_token", data.token);
      setAuthToken(data.token);
      setPin("");
      if (data.loginAlert) {
        setLatestAlert(data.loginAlert);
        showToast("Login Alert Triggered: " + data.loginAlert.message);
      }
      fetchDashboardData(data.token);
    } catch {
      setAuthError("Unable to verify password.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleRequestEmailCode(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setOtpDeliveryInfo("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/email-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", email: loginEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Unable to send verification code.");
        return;
      }
      setOtpStep("verify");
      setOtpDeliveryInfo(data.deliveryNote || "Verification code sent.");
    } catch {
      setAuthError("Unable to request verification code.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleVerifyEmailCode(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/email-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify",
          email: loginEmail,
          code: emailOtpCode,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated || !data.token) {
        setAuthError(data.error || "Invalid verification code.");
        return;
      }
      sessionStorage.setItem("kfstar_admin_token", data.token);
      setAuthToken(data.token);
      setEmailOtpCode("");
      setOtpStep("request");
      if (data.loginAlert) {
        setLatestAlert(data.loginAlert);
        showToast("Login Alert Triggered: " + data.loginAlert.message);
      }
      fetchDashboardData(data.token);
    } catch {
      setAuthError("Unable to verify code.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!authToken) return;
    setPasswordError("");

    if (newPassword.trim().length < 4) {
      setPasswordError("New password must be at least 4 characters.");
      return;
    }
    if (newPassword.trim() !== confirmPassword.trim()) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": authToken,
        },
        body: JSON.stringify({
          currentPin: currentPassword.trim(),
          newPin: newPassword.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPasswordError(data.error || "Unable to update password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showToast("Owner password updated successfully!");
    } catch {
      setPasswordError("Unable to update password.");
    } finally {
      setSavingPassword(false);
    }
  }

  async function handleSaveSecuritySettings(e: React.FormEvent) {
    e.preventDefault();
    if (!authToken) return;
    setSavingSecurity(true);
    setTestEmailResult(null);
    try {
      const res = await fetch("/api/admin/security", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": authToken,
        },
        body: JSON.stringify({
          ownerEmail: ownerEmailSetting,
          gmailAppPassword: gmailAppPassword.trim() || undefined,
          smtpHost: smtpHostSetting,
          smtpPort: Number(smtpPortSetting) || 587,
          smtpUser: smtpUserSetting,
          smtpPass: smtpPassSetting.trim() || undefined,
          webhookUrl: webhookUrlSetting,
          alertsEnabled: alertsEnabledSetting,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setHasGmailAppPassword(Boolean(data.settings?.hasGmailAppPassword));
        setHasSmtpPass(Boolean(data.settings?.hasSmtpPass));
        setGmailAppPassword("");
        setSmtpPassSetting("");
        showToast("Email login & login alert settings saved!");
      }
    } finally {
      setSavingSecurity(false);
    }
  }

  async function handleSendTestEmail() {
    if (!authToken) return;
    setTestingEmail(true);
    setTestEmailResult(null);
    try {
      const res = await fetch("/api/admin/security", {
        method: "POST",
        headers: { "x-admin-token": authToken },
      });
      const data = await res.json();
      if (!res.ok || !data.sent) {
        setTestEmailResult({
          ok: false,
          message: data.error || "Test email failed.",
        });
        return;
      }
      setTestEmailResult({
        ok: true,
        message: data.message || "Test email sent successfully!",
      });
      showToast("Test email delivered!");
    } catch {
      setTestEmailResult({
        ok: false,
        message: "Network error sending test email.",
      });
    } finally {
      setTestingEmail(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("kfstar_admin_token");
    setAuthToken(null);
    setLatestAlert(null);
    setProjects([]);
    setLeads([]);
  }

  async function handleQuickStatusChange(projectId: string, status: ProjectStatus) {
    if (!authToken) return;
    const completionPercent =
      status === "Completed" || status === "For Sale" ? 100 : undefined;
    const res = await fetch(`/api/projects/${projectId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": authToken,
      },
      body: JSON.stringify(
        completionPercent !== undefined ? { status, completionPercent } : { status }
      ),
    });
    if (res.ok) {
      const { project } = await res.json();
      setProjects((prev) => prev.map((p) => (p.id === projectId ? project : p)));
      showToast(`Updated "${project.title}" to ${status}`);
    }
  }

  async function handleDeleteProject(project: Project) {
    if (!authToken) return;
    if (!window.confirm(`Delete "${project.title}" from the live website?`)) {
      return;
    }
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "DELETE",
      headers: { "x-admin-token": authToken },
    });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      showToast(`Deleted "${project.title}"`);
    }
  }

  async function handleFileUploads(
    files: FileList | null,
    target: "add" | "edit"
  ) {
    if (!files || files.length === 0) return;
    const dataUrls = await Promise.all(
      Array.from(files).map((f) => readFileAsCompressedDataUrl(f))
    );

    if (target === "add") {
      setAddForm((prev) => {
        const existingGallery = prev.galleryText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        const combined = [...existingGallery, ...dataUrls];
        return {
          ...prev,
          coverImage: prev.coverImage || dataUrls[0],
          galleryText: combined.join("\n"),
        };
      });
    } else {
      setEditForm((prev) => {
        const existingGallery = prev.galleryText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        const combined = [...existingGallery, ...dataUrls];
        return {
          ...prev,
          coverImage: prev.coverImage || dataUrls[0],
          galleryText: combined.join("\n"),
        };
      });
    }
    showToast(`Added ${dataUrls.length} uploaded photo(s).`);
  }

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!authToken) return;
    setSavingAdd(true);
    try {
      const gallery = addForm.galleryText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const cover = addForm.coverImage.trim() || gallery[0];
      if (!cover) {
        alert("Please provide a Cover Image URL or upload at least one photo.");
        setSavingAdd(false);
        return;
      }
      const highlights = addForm.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": authToken,
        },
        body: JSON.stringify({
          title: addForm.title,
          location: addForm.location,
          neighborhood: addForm.location.split(",")[0].trim(),
          category: addForm.category,
          status: addForm.status,
          bedrooms: Number(addForm.bedrooms) || 0,
          bathrooms: Number(addForm.bathrooms) || 0,
          sqft: addForm.sqft,
          lotSize: addForm.lotSize,
          price: addForm.price.trim() || undefined,
          buildType: addForm.buildType,
          timeline: addForm.timeline,
          completionPercent: Number(addForm.completionPercent) || 100,
          coverImage: cover,
          gallery: gallery.length > 0 ? gallery : [cover],
          summary: addForm.description.slice(0, 190),
          description: addForm.description,
          highlights,
          featured: true,
        }),
      });
      if (res.ok) {
        const { project } = await res.json();
        setProjects((prev) => [project, ...prev]);
        setAddForm(EMPTY_FORM);
        setActiveTab("projects");
        showToast(`Published "${project.title}" live on the website!`);
      }
    } finally {
      setSavingAdd(false);
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!authToken || !editingProject) return;
    setSavingEdit(true);
    try {
      const gallery = editForm.galleryText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const cover = editForm.coverImage.trim() || gallery[0];
      const highlights = editForm.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch(`/api/projects/${editingProject.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": authToken,
        },
        body: JSON.stringify({
          title: editForm.title,
          location: editForm.location,
          neighborhood: editForm.location.split(",")[0].trim(),
          category: editForm.category,
          status: editForm.status,
          bedrooms: Number(editForm.bedrooms) || 0,
          bathrooms: Number(editForm.bathrooms) || 0,
          sqft: editForm.sqft,
          lotSize: editForm.lotSize,
          price: editForm.price.trim() || undefined,
          buildType: editForm.buildType,
          timeline: editForm.timeline,
          completionPercent: Number(editForm.completionPercent) || 0,
          coverImage: cover,
          gallery: gallery.length > 0 ? gallery : [cover],
          summary: editForm.description.slice(0, 190),
          description: editForm.description,
          highlights,
        }),
      });
      if (res.ok) {
        const { project } = await res.json();
        setProjects((prev) =>
          prev.map((p) => (p.id === project.id ? project : p))
        );
        setEditingProject(null);
        showToast(`Saved changes to "${project.title}"`);
      }
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleLeadStatusChange(leadId: string, status: LeadStatus) {
    if (!authToken) return;
    const res = await fetch(`/api/leads/${leadId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": authToken,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const { lead } = await res.json();
      setLeads((prev) => prev.map((l) => (l.id === leadId ? lead : l)));
      showToast(`Lead marked as ${status}`);
    }
  }

  async function handleDeleteLead(leadId: string) {
    if (!authToken) return;
    if (!window.confirm("Remove this lead inquiry?")) return;
    const res = await fetch(`/api/leads/${leadId}`, {
      method: "DELETE",
      headers: { "x-admin-token": authToken },
    });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      showToast("Lead removed");
    }
  }

  /* ---------- Reviews Management Handlers ---------- */

  async function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    if (!authToken) return;
    setSavingNewReview(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": authToken,
        },
        body: JSON.stringify({
          name: newReviewForm.name,
          location: newReviewForm.location,
          project: newReviewForm.project,
          rating: Number(newReviewForm.rating) || 5,
          quote: newReviewForm.quote,
          status: newReviewForm.status,
          featured: newReviewForm.featured,
        }),
      });
      if (res.ok) {
        const { review } = await res.json();
        setReviews((prev) => [review, ...prev]);
        setNewReviewForm({
          name: "",
          location: "Elmont, NY",
          project: "Custom New Construction",
          rating: "5",
          quote: "",
          status: "Approved",
          featured: true,
        });
        showToast(`Added review by ${review.name}`);
      }
    } finally {
      setSavingNewReview(false);
    }
  }

  async function handleUpdateReview(
    reviewId: string,
    updates: Partial<Review>,
    message?: string
  ) {
    if (!authToken) return;
    const res = await fetch(`/api/reviews/${reviewId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": authToken,
      },
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      const { review } = await res.json();
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? review : r)));
      if (message) showToast(message);
    }
  }

  async function handleSaveEditReview(e: React.FormEvent) {
    e.preventDefault();
    if (!editingReview) return;
    setSavingEditReview(true);
    try {
      await handleUpdateReview(
        editingReview.id,
        {
          name: editingReview.name,
          location: editingReview.location,
          project: editingReview.project,
          rating: editingReview.rating,
          quote: editingReview.quote,
          status: editingReview.status,
          featured: editingReview.featured,
        },
        `Updated review by ${editingReview.name}`
      );
      setEditingReview(null);
    } finally {
      setSavingEditReview(false);
    }
  }

  async function handleDeleteReview(review: Review) {
    if (!authToken) return;
    if (!window.confirm(`Delete review from "${review.name}"?`)) return;
    const res = await fetch(`/api/reviews/${review.id}`, {
      method: "DELETE",
      headers: { "x-admin-token": authToken },
    });
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== review.id));
      showToast("Review deleted");
    }
  }

  /* ---------- FAQs Management Handlers ---------- */

  async function handleAddFaq(e: React.FormEvent) {
    e.preventDefault();
    if (!authToken) return;
    setSavingNewFaq(true);
    try {
      const res = await fetch("/api/faqs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": authToken,
        },
        body: JSON.stringify({
          question: newFaqForm.question,
          answer: newFaqForm.answer,
          category: newFaqForm.category,
          displayOrder: Number(newFaqForm.displayOrder) || faqs.length + 1,
          published: newFaqForm.published,
        }),
      });
      if (res.ok) {
        const { faq } = await res.json();
        setFaqs((prev) =>
          [...prev, faq].sort((a, b) => a.displayOrder - b.displayOrder)
        );
        setNewFaqForm({
          question: "",
          answer: "",
          category: "Permits & Zoning",
          displayOrder: "",
          published: true,
        });
        showToast("FAQ added and synced to public site!");
      }
    } finally {
      setSavingNewFaq(false);
    }
  }

  async function handleUpdateFaq(
    faqId: string,
    updates: Partial<FaqItem>,
    message?: string
  ) {
    if (!authToken) return;
    const res = await fetch(`/api/faqs/${faqId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": authToken,
      },
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      const { faq } = await res.json();
      setFaqs((prev) =>
        prev
          .map((f) => (f.id === faqId ? faq : f))
          .sort((a, b) => a.displayOrder - b.displayOrder)
      );
      if (message) showToast(message);
    }
  }

  async function handleMoveFaq(index: number, direction: -1 | 1) {
    if (!authToken) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= faqs.length) return;
    const copy = [...faqs];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIndex, 0, moved);
    const orderedIds = copy.map((f) => f.id);
    setFaqs(copy.map((f, idx) => ({ ...f, displayOrder: idx + 1 })));
    const res = await fetch("/api/faqs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": authToken,
      },
      body: JSON.stringify({ orderedIds }),
    });
    if (res.ok) {
      const data = await res.json();
      setFaqs(data.faqs || copy);
      showToast("FAQ order updated");
    }
  }

  async function handleSaveEditFaq(e: React.FormEvent) {
    e.preventDefault();
    if (!editingFaq) return;
    setSavingEditFaq(true);
    try {
      await handleUpdateFaq(
        editingFaq.id,
        {
          question: editingFaq.question,
          answer: editingFaq.answer,
          category: editingFaq.category,
          displayOrder: Number(editingFaq.displayOrder) || 1,
          published: editingFaq.published,
        },
        "FAQ updated and synced to homepage!"
      );
      setEditingFaq(null);
    } finally {
      setSavingEditFaq(false);
    }
  }

  async function handleDeleteFaq(faq: FaqItem) {
    if (!authToken) return;
    if (!window.confirm(`Delete FAQ "${faq.question}"?`)) return;
    const res = await fetch(`/api/faqs/${faq.id}`, {
      method: "DELETE",
      headers: { "x-admin-token": authToken },
    });
    if (res.ok) {
      setFaqs((prev) =>
        prev
          .filter((f) => f.id !== faq.id)
          .map((item, idx) => ({ ...item, displayOrder: idx + 1 }))
      );
      showToast("FAQ deleted");
    }
  }

  // Owner Portal Login Gate (Password OR Email)
  if (!authToken) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="animate-scale-in rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E327C] text-[#FACC15]">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-5 text-center font-serif-brand text-2xl font-extrabold text-[#0F172A]">
            K&amp;F STAR INC Owner Portal
          </h1>
          <p className="mt-2 text-center text-sm text-slate-600">
            Sign in with your Owner Password or verified Email. Every login
            triggers an instant timestamped security alert.
          </p>

          {/* Auth Mode Toggle */}
          <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setAuthMode("password");
                setAuthError("");
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-extrabold uppercase transition ${
                authMode === "password"
                  ? "bg-[#1E327C] text-[#FACC15] shadow-sm"
                  : "text-slate-600 hover:text-[#1E327C]"
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>Password</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode("email");
                setAuthError("");
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-extrabold uppercase transition ${
                authMode === "email"
                  ? "bg-[#1E327C] text-[#FACC15] shadow-sm"
                  : "text-slate-600 hover:text-[#1E327C]"
              }`}
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Login via Email</span>
            </button>
          </div>

          {authError && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700">
              {authError}
            </div>
          )}

          {authMode === "password" ? (
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-700 uppercase">
                  Owner Password
                </label>
                <input
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter password..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-lg font-bold tracking-widest outline-none focus:border-[#1E327C]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E327C] px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#152459]"
              >
                {authLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <KeyRound className="h-4 w-4 text-[#FACC15]" />
                )}
                <span>Unlock Owner Dashboard</span>
              </button>

              <p className="rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-500 border border-slate-200">
                Authorized Owner Access Only • Protected Portal
              </p>
            </form>
          ) : otpStep === "request" ? (
            <form onSubmit={handleRequestEmailCode} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-700 uppercase">
                  Registered Owner Email
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="kfstarhomes@gmail.com"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold outline-none focus:border-[#1E327C]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3.5 text-sm font-extrabold text-[#0F172A] shadow transition hover:bg-[#EAB308]"
              >
                {authLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Mail className="h-4 w-4" />
                )}
                <span>Send 6-Digit Email Code</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyEmailCode} className="mt-5 space-y-4">
              {otpDeliveryInfo && (
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-[#1E327C]">
                  <p className="font-bold">{otpDeliveryInfo}</p>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-700 uppercase">
                  Enter 6-Digit Code Sent to {loginEmail}
                </label>
                <input
                  type="text"
                  required
                  value={emailOtpCode}
                  onChange={(e) => setEmailOtpCode(e.target.value)}
                  placeholder="6-digit code"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-lg font-bold tracking-[0.35em] outline-none focus:border-[#1E327C]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E327C] px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#152459]"
              >
                {authLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ShieldCheck className="h-4 w-4 text-[#FACC15]" />
                )}
                <span>Verify &amp; Unlock Portal</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOtpStep("request");
                  setEmailOtpCode("");
                }}
                className="w-full text-center text-xs font-semibold text-slate-500 hover:text-[#1E327C]"
              >
                ← Change email or resend code
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const newLeadsCount = leads.filter((l) => l.status === "New").length;
  const pendingReviewsCount = reviews.filter(
    (r) => r.status === "Pending"
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 top-24 z-50 flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-3 text-sm font-bold text-white shadow-xl border border-[#FACC15]">
          <CheckCircle2 className="h-4 w-4 text-[#FACC15]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Dashboard Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1E327C] p-6 text-white shadow-lg">
        <div>
          <span className="rounded bg-[#FACC15] px-2.5 py-0.5 text-[11px] font-black tracking-wider text-[#0F172A] uppercase">
            Owner Management Panel
          </span>
          <h1 className="mt-2 font-serif-brand text-2xl font-extrabold sm:text-3xl">
            Projects, Properties &amp; Leads Dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-200 sm:text-sm">
            Changes saved here immediately reflect live on the Homepage and{" "}
            <Link href="/projects" className="underline text-[#FACC15]">
              /projects
            </Link>{" "}
            portfolio.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:border-[#FACC15]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View Live Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-600"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Lock / Sign Out</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={() => setActiveTab("projects")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition ${
            activeTab === "projects"
              ? "bg-[#1E327C] text-[#FACC15] shadow"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Building2 className="h-4 w-4" />
          <span>Manage Projects ({projects.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("add")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition ${
            activeTab === "add"
              ? "bg-[#FACC15] text-[#0F172A] shadow"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Plus className="h-4 w-4" />
          <span>Add New Project / Property</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("leads")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition ${
            activeTab === "leads"
              ? "bg-[#1E327C] text-[#FACC15] shadow"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Inbox className="h-4 w-4" />
          <span>Submitted Leads ({leads.length})</span>
          {newLeadsCount > 0 && (
            <span className="rounded-full bg-[#FACC15] px-2 py-0.5 text-[11px] font-black text-[#0F172A]">
              {newLeadsCount} New
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition ${
            activeTab === "reviews"
              ? "bg-[#1E327C] text-[#FACC15] shadow"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Star className="h-4 w-4" />
          <span>Reviews ({reviews.length})</span>
          {pendingReviewsCount > 0 && (
            <span className="rounded-full bg-[#FACC15] px-2 py-0.5 text-[11px] font-black text-[#0F172A]">
              {pendingReviewsCount} Pending
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("faqs")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition ${
            activeTab === "faqs"
              ? "bg-[#1E327C] text-[#FACC15] shadow"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <HelpCircle className="h-4 w-4" />
          <span>FAQs &amp; Quick Answers ({faqs.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("security")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition ${
            activeTab === "security"
              ? "bg-[#1E327C] text-[#FACC15] shadow"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          <span>Security, Email &amp; Login Alerts ({loginAlerts.length})</span>
        </button>
      </div>

      {/* Immediate Login Alert Banner */}
      {latestAlert && (
        <div className="animate-fade-in-up mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#FACC15] bg-amber-50 p-4 text-[#0F172A] shadow-sm">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#1E327C] p-2.5 text-[#FACC15]">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-black tracking-wider text-[#1E327C] uppercase">
                Live Login Security Alert • {latestAlert.method} Login
              </p>
              <p className="mt-0.5 text-sm font-bold">{latestAlert.message}</p>
              <p className="mt-0.5 text-xs text-slate-600">
                Status: <strong>{latestAlert.alertStatus}</strong> • IP:{" "}
                {latestAlert.ip}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/13474219125?text=${encodeURIComponent(
                `[K&F STAR INC Security Alert] ${latestAlert.message} (IP: ${latestAlert.ip})`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Send WhatsApp Alert</span>
            </a>
            <button
              type="button"
              onClick={() => setLatestAlert(null)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-amber-100"
              aria-label="Dismiss login alert"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {loadingData ? (
        <div className="py-16 text-center text-sm text-slate-500">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#1E327C]" />
          <p className="mt-2">Loading owner data...</p>
        </div>
      ) : (
        <>
          {/* TAB 1: MANAGE PROJECTS */}
          {activeTab === "projects" && (
            <div className="mt-6 space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="h-24 w-32 shrink-0 rounded-xl object-cover border border-slate-200"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded border px-2 py-0.5 text-[10px] font-extrabold uppercase ${getStatusBadgeStyle(
                            project.status
                          )}`}
                        >
                          {project.status}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {project.category}
                        </span>
                        {project.price && (
                          <span className="rounded bg-[#FACC15]/30 px-2 py-0.5 text-xs font-extrabold text-[#0F172A]">
                            {project.price}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 text-base font-extrabold text-[#0F172A]">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {project.location} • {project.bedrooms} Bd /{" "}
                        {project.bathrooms} Ba • {project.sqft} •{" "}
                        {project.gallery.length} Photo(s)
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Change status for ${project.title}`}
                      value={project.status}
                      onChange={(e) =>
                        handleQuickStatusChange(
                          project.id,
                          e.target.value as ProjectStatus
                        )
                      }
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-[#0F172A]"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          Status: {s}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(project);
                        setEditForm(projectToFormState(project));
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#1E327C] hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>

                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project)}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: ADD NEW PROJECT / PROPERTY */}
          {activeTab === "add" && (
            <form
              onSubmit={handleCreateProject}
              className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A]">
                Add New Construction Project or Property Listing
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Publish a new build, active remodel, or property for sale directly to
                the live K&amp;F STAR INC showcase.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Project / Property Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={addForm.title}
                    onChange={(e) =>
                      setAddForm({ ...addForm, title: e.target.value })
                    }
                    placeholder="e.g., Elmont Custom 5-Bed Colonial New Build"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Location / Neighborhood *
                  </label>
                  <input
                    type="text"
                    required
                    value={addForm.location}
                    onChange={(e) =>
                      setAddForm({ ...addForm, location: e.target.value })
                    }
                    placeholder="Valley Stream, NY 11580"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Category
                  </label>
                  <select
                    value={addForm.category}
                    onChange={(e) =>
                      setAddForm({
                        ...addForm,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Status Ribbon
                  </label>
                  <select
                    value={addForm.status}
                    onChange={(e) =>
                      setAddForm({
                        ...addForm,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Price (Optional)
                  </label>
                  <input
                    type="text"
                    value={addForm.price}
                    onChange={(e) =>
                      setAddForm({ ...addForm, price: e.target.value })
                    }
                    placeholder="$1,450,000 or Custom Contract"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={addForm.bedrooms}
                    onChange={(e) =>
                      setAddForm({ ...addForm, bedrooms: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={addForm.bathrooms}
                    onChange={(e) =>
                      setAddForm({ ...addForm, bathrooms: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Sq. Ft.
                  </label>
                  <input
                    type="text"
                    value={addForm.sqft}
                    onChange={(e) =>
                      setAddForm({ ...addForm, sqft: e.target.value })
                    }
                    placeholder="3,200 sq ft"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Lot Size
                  </label>
                  <input
                    type="text"
                    value={addForm.lotSize}
                    onChange={(e) =>
                      setAddForm({ ...addForm, lotSize: e.target.value })
                    }
                    placeholder="50 x 100 ft"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Build Type Label
                  </label>
                  <input
                    type="text"
                    value={addForm.buildType}
                    onChange={(e) =>
                      setAddForm({ ...addForm, buildType: e.target.value })
                    }
                    placeholder="Ground-Up Custom Build"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Timeline / Completion %
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={addForm.timeline}
                      onChange={(e) =>
                        setAddForm({ ...addForm, timeline: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                    />
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={addForm.completionPercent}
                      onChange={(e) =>
                        setAddForm({
                          ...addForm,
                          completionPercent: e.target.value,
                        })
                      }
                      className="w-20 rounded-xl border border-slate-300 px-2.5 py-2.5 text-sm text-center"
                      title="Completion %"
                    />
                  </div>
                </div>

                {/* Photo Upload & URLs */}
                <div className="sm:col-span-2 lg:col-span-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A]">
                        <ImagePlus className="h-4 w-4 text-[#1E327C]" />
                        <span>Project Photos (Upload Files or Paste URLs)</span>
                      </p>
                      <p className="text-xs text-slate-500">
                        Upload directly from your computer/phone or paste Unsplash/web
                        image URLs (one per line for gallery).
                      </p>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1E327C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#152459]">
                      <Upload className="h-4 w-4 text-[#FACC15]" />
                      <span>Upload Photos</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleFileUploads(e.target.files, "add")}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                        Primary Cover Image URL *
                      </label>
                      <input
                        type="text"
                        value={addForm.coverImage}
                        onChange={(e) =>
                          setAddForm({ ...addForm, coverImage: e.target.value })
                        }
                        placeholder="https://images.unsplash.com/..."
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                        Additional Gallery Photo URLs (One Per Line)
                      </label>
                      <textarea
                        rows={3}
                        value={addForm.galleryText}
                        onChange={(e) =>
                          setAddForm({ ...addForm, galleryText: e.target.value })
                        }
                        placeholder="https://images.unsplash.com/photo-1..."
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Full Architectural Description *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={addForm.description}
                    onChange={(e) =>
                      setAddForm({ ...addForm, description: e.target.value })
                    }
                    placeholder="Describe the build specifications, layout, finishes, zoning, and neighborhood highlights..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Key Highlights (One Per Line)
                  </label>
                  <textarea
                    rows={3}
                    value={addForm.highlightsText}
                    onChange={(e) =>
                      setAddForm({ ...addForm, highlightsText: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={savingAdd}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-7 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-md hover:bg-[#EAB308]"
                >
                  {savingAdd ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  <span>Publish Project to Website</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: SUBMITTED LEADS */}
          {activeTab === "leads" && (
            <div className="mt-6 space-y-4">
              {leads.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                  No customer inquiries submitted yet.
                </div>
              ) : (
                leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase ${
                              lead.status === "New"
                                ? "bg-[#FACC15] text-[#0F172A]"
                                : lead.status === "Scheduled"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {lead.status}
                          </span>
                          <span className="text-xs font-bold text-[#1E327C]">
                            {lead.serviceType}
                          </span>
                          <span className="text-xs text-slate-400">
                            • {new Date(lead.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-extrabold text-[#0F172A]">
                          {lead.name}
                        </h3>
                        <div className="mt-1 flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
                          <a
                            href={`tel:${lead.phone}`}
                            className="inline-flex items-center gap-1 text-[#1E327C] hover:underline"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>{lead.phone}</span>
                          </a>
                          <a
                            href={`mailto:${lead.email}`}
                            className="inline-flex items-center gap-1 text-[#1E327C] hover:underline"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>{lead.email}</span>
                          </a>
                          <span>Location: {lead.propertyLocation}</span>
                          <span>Budget: {lead.budget}</span>
                          <span>Timeline: {lead.timeline}</span>
                        </div>
                        {lead.projectTitle && (
                          <p className="mt-2 text-xs font-bold text-[#1E327C]">
                            Property Reference: {lead.projectTitle}
                          </p>
                        )}
                        {lead.message && (
                          <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700 border border-slate-100">
                            {lead.message}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Lead status for ${lead.name}`}
                          value={lead.status}
                          onChange={(e) =>
                            handleLeadStatusChange(
                              lead.id,
                              e.target.value as LeadStatus
                            )
                          }
                          className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-[#0F172A]"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead.id)}
                          className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
                          title="Delete lead"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB: REVIEWS MANAGEMENT */}
          {activeTab === "reviews" && (
            <div className="mt-6 space-y-6">
              {/* Add Review Form */}
              <form
                onSubmit={handleAddReview}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                  Add New Client Review
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Only <strong>Approved</strong> reviews display publicly on the
                  homepage testimonials section.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Client Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newReviewForm.name}
                      onChange={(e) =>
                        setNewReviewForm({
                          ...newReviewForm,
                          name: e.target.value,
                        })
                      }
                      placeholder="e.g., Robert & Lisa D."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Location (City / Town) *
                    </label>
                    <input
                      type="text"
                      required
                      value={newReviewForm.location}
                      onChange={(e) =>
                        setNewReviewForm({
                          ...newReviewForm,
                          location: e.target.value,
                        })
                      }
                      placeholder="Elmont, NY"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Project Type *
                    </label>
                    <input
                      type="text"
                      required
                      value={newReviewForm.project}
                      onChange={(e) =>
                        setNewReviewForm({
                          ...newReviewForm,
                          project: e.target.value,
                        })
                      }
                      placeholder="Custom New Construction"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Rating (1–5)
                    </label>
                    <select
                      value={newReviewForm.rating}
                      onChange={(e) =>
                        setNewReviewForm({
                          ...newReviewForm,
                          rating: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} Star{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Status
                    </label>
                    <select
                      value={newReviewForm.status}
                      onChange={(e) =>
                        setNewReviewForm({
                          ...newReviewForm,
                          status: e.target.value as ReviewStatus,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    >
                      {REVIEW_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={newReviewForm.featured}
                        onChange={(e) =>
                          setNewReviewForm({
                            ...newReviewForm,
                            featured: e.target.checked,
                          })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-[#1E327C]"
                      />
                      <span>Feature on Homepage</span>
                    </label>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Review Text *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={newReviewForm.quote}
                      onChange={(e) =>
                        setNewReviewForm({
                          ...newReviewForm,
                          quote: e.target.value,
                        })
                      }
                      placeholder="Write the client testimonial..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={savingNewReview}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-extrabold text-[#0F172A] shadow hover:bg-[#EAB308]"
                  >
                    {savingNewReview ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    <span>Add Review</span>
                  </button>
                </div>
              </form>

              {/* Filter + Review List */}
              <div className="flex flex-wrap items-center gap-2">
                {(["All", ...REVIEW_STATUSES] as const).map((statusOpt) => (
                  <button
                    key={statusOpt}
                    type="button"
                    onClick={() => setReviewFilter(statusOpt)}
                    className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                      reviewFilter === statusOpt
                        ? "bg-[#1E327C] text-[#FACC15]"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {statusOpt} (
                    {statusOpt === "All"
                      ? reviews.length
                      : reviews.filter((r) => r.status === statusOpt).length}
                    )
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {reviews
                  .filter(
                    (r) => reviewFilter === "All" || r.status === reviewFilter
                  )
                  .map((review) => (
                    <div
                      key={review.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase ${
                                review.status === "Approved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : review.status === "Pending"
                                    ? "bg-[#FACC15] text-[#0F172A]"
                                    : "bg-slate-200 text-slate-700"
                              }`}
                            >
                              {review.status}
                            </span>
                            {review.featured && (
                              <span className="rounded-full bg-[#1E327C] px-2.5 py-0.5 text-[10px] font-extrabold text-[#FACC15] uppercase">
                                Featured
                              </span>
                            )}
                            <span className="inline-flex items-center gap-0.5">
                              {[...Array(5)].map((_, idx) => (
                                <Star
                                  key={idx}
                                  className={`h-3.5 w-3.5 ${
                                    idx < review.rating
                                      ? "fill-[#FACC15] text-[#FACC15]"
                                      : "text-slate-300"
                                  }`}
                                />
                              ))}
                            </span>
                            <span className="text-xs font-bold text-[#1E327C]">
                              {review.project} • {review.location}
                            </span>
                          </div>

                          <h3 className="mt-2 text-base font-extrabold text-[#0F172A]">
                            {review.name}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            &ldquo;{review.quote}&rdquo;
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {review.status !== "Approved" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateReview(
                                  review.id,
                                  { status: "Approved" },
                                  `Approved review by ${review.name}`
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Approve</span>
                            </button>
                          )}

                          {review.status !== "Hidden" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateReview(
                                  review.id,
                                  { status: "Hidden" },
                                  `Hidden review by ${review.name}`
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                            >
                              <EyeOff className="h-3.5 w-3.5" />
                              <span>Hide</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateReview(
                                review.id,
                                { featured: !review.featured },
                                review.featured
                                  ? "Removed featured badge"
                                  : "Featured on homepage"
                              )
                            }
                            className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold ${
                              review.featured
                                ? "bg-[#1E327C] text-[#FACC15]"
                                : "border border-slate-300 bg-white text-slate-700"
                            }`}
                          >
                            <Star className="h-3.5 w-3.5" />
                            <span>{review.featured ? "Featured" : "Feature"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setEditingReview({ ...review })}
                            className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#1E327C] hover:bg-slate-50"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteReview(review)}
                            className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
                            title="Delete review"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* TAB: FAQS & QUICK ANSWERS MANAGEMENT */}
          {activeTab === "faqs" && (
            <div className="mt-6 space-y-6">
              {/* Add New FAQ Form */}
              <form
                onSubmit={handleAddFaq}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                  Add New FAQ &amp; Quick Answer
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Published FAQs automatically sync to the Homepage accordion above
                  the estimate form and its <code>FAQPage</code> JSON-LD schema.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      FAQ Question *
                    </label>
                    <input
                      type="text"
                      required
                      value={newFaqForm.question}
                      onChange={(e) =>
                        setNewFaqForm({ ...newFaqForm, question: e.target.value })
                      }
                      placeholder="e.g., Do you assist with Town of Hempstead variances?"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Category
                    </label>
                    <select
                      value={newFaqForm.category}
                      onChange={(e) =>
                        setNewFaqForm({ ...newFaqForm, category: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    >
                      {FAQ_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Quick Answer *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={newFaqForm.answer}
                      onChange={(e) =>
                        setNewFaqForm({ ...newFaqForm, answer: e.target.value })
                      }
                      placeholder="Provide a concise, accurate answer..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                        Display Order
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={newFaqForm.displayOrder}
                        onChange={(e) =>
                          setNewFaqForm({
                            ...newFaqForm,
                            displayOrder: e.target.value,
                          })
                        }
                        placeholder={String(faqs.length + 1)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={newFaqForm.published}
                        onChange={(e) =>
                          setNewFaqForm({
                            ...newFaqForm,
                            published: e.target.checked,
                          })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-[#1E327C]"
                      />
                      <span>Published (Visible on Homepage)</span>
                    </label>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={savingNewFaq}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-extrabold text-[#0F172A] shadow hover:bg-[#EAB308]"
                  >
                    {savingNewFaq ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    <span>Add FAQ Item</span>
                  </button>
                </div>
              </form>

              {/* Existing FAQs List */}
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div
                    key={faq.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#1E327C] px-2 py-0.5 text-[11px] font-extrabold text-[#FACC15]">
                            #{faq.displayOrder}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                            {faq.category}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase ${
                              faq.published
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {faq.published ? "Published" : "Draft"}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-extrabold text-[#0F172A]">
                          {faq.question}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveFaq(idx, -1)}
                          className="rounded-xl border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                          title="Move Up"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === faqs.length - 1}
                          onClick={() => handleMoveFaq(idx, 1)}
                          className="rounded-xl border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                          title="Move Down"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateFaq(
                              faq.id,
                              { published: !faq.published },
                              faq.published
                                ? "Moved FAQ to Draft"
                                : "Published FAQ to Homepage"
                            )
                          }
                          className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold ${
                            faq.published
                              ? "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                              : "bg-emerald-600 text-white hover:bg-emerald-500"
                          }`}
                        >
                          {faq.published ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" />
                              <span>Set Draft</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" />
                              <span>Publish</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditingFaq({ ...faq })}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#1E327C] hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteFaq(faq)}
                          className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
                          title="Delete FAQ"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: SECURITY, EMAIL LOGIN & LOGIN ALERTS */}
          {activeTab === "security" && (
            <div className="mt-6 space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Change Password */}
                <form
                  onSubmit={handleChangePassword}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E327C] text-[#FACC15]">
                      <KeyRound className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                        Change Owner Password
                      </h2>
                      <p className="text-xs text-slate-600">
                        Update the password used to unlock the Owner Portal.
                      </p>
                    </div>
                  </div>

                  {passwordError && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                      {passwordError}
                    </div>
                  )}

                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
                        Current Password *
                      </label>
                      <input
                        type="password"
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Enter current password"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
                        New Password * (min. 4 characters)
                      </label>
                      <input
                        type="password"
                        required
                        minLength={4}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
                        Confirm New Password *
                      </label>
                      <input
                        type="password"
                        required
                        minLength={4}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="submit"
                      disabled={savingPassword}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-6 py-3 text-sm font-extrabold text-[#0F172A] shadow hover:bg-[#EAB308]"
                    >
                      {savingPassword ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ShieldCheck className="h-4 w-4" />
                      )}
                      <span>Save New Password</span>
                    </button>
                  </div>
                </form>

                {/* Email Login & Login Alert Settings */}
                <form
                  onSubmit={handleSaveSecuritySettings}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E327C] text-[#FACC15]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                        Email Login &amp; Login Alert Settings
                      </h2>
                      <p className="text-xs text-slate-600">
                        Configure where email login codes &amp; instant login alerts
                        are sent.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
                        Owner Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={ownerEmailSetting}
                        onChange={(e) => setOwnerEmailSetting(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
                        Gmail App Password{" "}
                        {hasGmailAppPassword ? "(Saved ✓)" : "(Required for Gmail SMTP)"}
                      </label>
                      <input
                        type="password"
                        value={gmailAppPassword}
                        onChange={(e) => setGmailAppPassword(e.target.value)}
                        placeholder={
                          hasGmailAppPassword
                            ? "Enter new 16-char App Password to replace"
                            : "16-character Google App Password"
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                      />
                      <p className="mt-1 text-[11px] text-slate-500">
                        Must be a <strong>16-character Google App Password</strong>{" "}
                        (not your regular Gmail login password).
                      </p>
                    </div>

                    {/* Optional Custom / Hostinger SMTP */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                      <p className="text-xs font-extrabold uppercase text-[#1E327C]">
                        Or Use Custom / Hostinger SMTP (Optional)
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={smtpHostSetting}
                          onChange={(e) => setSmtpHostSetting(e.target.value)}
                          placeholder="smtp.hostinger.com"
                          className="col-span-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#1E327C]"
                        />
                        <input
                          type="number"
                          value={smtpPortSetting}
                          onChange={(e) => setSmtpPortSetting(e.target.value)}
                          placeholder="465"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#1E327C]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={smtpUserSetting}
                          onChange={(e) => setSmtpUserSetting(e.target.value)}
                          placeholder="SMTP Username / Email"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#1E327C]"
                        />
                        <input
                          type="password"
                          value={smtpPassSetting}
                          onChange={(e) => setSmtpPassSetting(e.target.value)}
                          placeholder={
                            hasSmtpPass ? "Saved ✓ (leave blank)" : "SMTP Password"
                          }
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#1E327C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase text-slate-700">
                        Alert Webhook URL (Optional — Slack / Discord / Zapier / WhatsApp)
                      </label>
                      <input
                        type="url"
                        value={webhookUrlSetting}
                        onChange={(e) => setWebhookUrlSetting(e.target.value)}
                        placeholder="https://hooks.slack.com/... or webhook URL"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                      />
                    </div>

                    <label className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={alertsEnabledSetting}
                        onChange={(e) =>
                          setAlertsEnabledSetting(e.target.checked)
                        }
                        className="h-4 w-4 rounded border-slate-300 text-[#1E327C]"
                      />
                      <span>Send automatic alert message on every Owner Portal login</span>
                    </label>

                    {testEmailResult && (
                      <div
                        className={`rounded-xl border px-4 py-3 text-xs font-bold ${
                          testEmailResult.ok
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border-red-200 bg-red-50 text-red-700"
                        }`}
                      >
                        {testEmailResult.message}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      disabled={testingEmail}
                      onClick={handleSendTestEmail}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#1E327C] bg-white px-5 py-3 text-sm font-extrabold text-[#1E327C] hover:bg-slate-50"
                    >
                      {testingEmail ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Mail className="h-4 w-4" />
                      )}
                      <span>Send Test Email</span>
                    </button>

                    <button
                      type="submit"
                      disabled={savingSecurity}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1E327C] px-6 py-3 text-sm font-extrabold text-white shadow hover:bg-[#152459]"
                    >
                      {savingSecurity ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <BellRing className="h-4 w-4 text-[#FACC15]" />
                      )}
                      <span>Save Alert Settings</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Login Activity & Alert History */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ShieldAlert className="h-5 w-5 text-[#1E327C]" />
                    <h3 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                      Recent Login Alerts Log
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    {loginAlerts.length} recorded event(s)
                  </span>
                </div>

                {loginAlerts.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-500">
                    No login alerts recorded yet.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {loginAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                                alert.method === "Email"
                                  ? "bg-[#FACC15] text-[#0F172A]"
                                  : "bg-[#1E327C] text-white"
                              }`}
                            >
                              {alert.method} Login
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
                              <Clock className="h-3.5 w-3.5 text-[#1E327C]" />
                              {new Date(alert.timestamp).toLocaleString()}
                            </span>
                            <span className="text-xs text-slate-500">
                              • IP: {alert.ip}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                            {alert.message}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            Alert Status: <strong>{alert.alertStatus}</strong>
                          </p>
                        </div>

                        <a
                          href={`https://wa.me/13474219125?text=${encodeURIComponent(
                            `[K&F STAR INC Security Alert] ${alert.message}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp Alert</span>
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* Edit Review Modal */}
      {editingReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-sm">
          <div className="animate-scale-in w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                Edit Review: {editingReview.name}
              </h2>
              <button
                type="button"
                onClick={() => setEditingReview(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditReview} className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Client Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editingReview.name}
                    onChange={(e) =>
                      setEditingReview({ ...editingReview, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    value={editingReview.location}
                    onChange={(e) =>
                      setEditingReview({
                        ...editingReview,
                        location: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Project Type
                  </label>
                  <input
                    type="text"
                    required
                    value={editingReview.project}
                    onChange={(e) =>
                      setEditingReview({
                        ...editingReview,
                        project: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Rating &amp; Status
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={editingReview.rating}
                      onChange={(e) =>
                        setEditingReview({
                          ...editingReview,
                          rating: Number(e.target.value),
                        })
                      }
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} ★
                        </option>
                      ))}
                    </select>
                    <select
                      value={editingReview.status}
                      onChange={(e) =>
                        setEditingReview({
                          ...editingReview,
                          status: e.target.value as ReviewStatus,
                        })
                      }
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    >
                      {REVIEW_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={editingReview.featured}
                  onChange={(e) =>
                    setEditingReview({
                      ...editingReview,
                      featured: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-[#1E327C]"
                />
                <span>Featured on Homepage</span>
              </label>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                  Review Text
                </label>
                <textarea
                  rows={4}
                  required
                  value={editingReview.quote}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, quote: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingReview(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEditReview}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E327C] px-5 py-2 text-xs font-extrabold text-white"
                >
                  {savingEditReview && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  )}
                  <span>Save Review</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit FAQ Modal */}
      {editingFaq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-sm">
          <div className="animate-scale-in w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                Edit FAQ Item
              </h2>
              <button
                type="button"
                onClick={() => setEditingFaq(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditFaq} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                  Question
                </label>
                <input
                  type="text"
                  required
                  value={editingFaq.question}
                  onChange={(e) =>
                    setEditingFaq({ ...editingFaq, question: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Category
                  </label>
                  <select
                    value={editingFaq.category}
                    onChange={(e) =>
                      setEditingFaq({ ...editingFaq, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {FAQ_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editingFaq.displayOrder}
                    onChange={(e) =>
                      setEditingFaq({
                        ...editingFaq,
                        displayOrder: Number(e.target.value) || 1,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={editingFaq.published}
                  onChange={(e) =>
                    setEditingFaq({ ...editingFaq, published: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-[#1E327C]"
                />
                <span>Published (Visible on Homepage &amp; JSON-LD)</span>
              </label>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                  Quick Answer
                </label>
                <textarea
                  rows={4}
                  required
                  value={editingFaq.answer}
                  onChange={(e) =>
                    setEditingFaq({ ...editingFaq, answer: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingFaq(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEditFaq}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E327C] px-5 py-2 text-xs font-extrabold text-white"
                >
                  {savingEditFaq && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  )}
                  <span>Save FAQ</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-sm">
          <div className="animate-scale-in max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                Edit Project: {editingProject.title}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm({ ...editForm, title: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm({ ...editForm, location: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Price
                  </label>
                  <input
                    type="text"
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Category
                  </label>
                  <select
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Status
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Bedrooms / Bathrooms
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={editForm.bedrooms}
                      onChange={(e) =>
                        setEditForm({ ...editForm, bedrooms: e.target.value })
                      }
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                      type="number"
                      step="0.5"
                      value={editForm.bathrooms}
                      onChange={(e) =>
                        setEditForm({ ...editForm, bathrooms: e.target.value })
                      }
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Sq. Ft. &amp; Lot Size
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={editForm.sqft}
                      onChange={(e) =>
                        setEditForm({ ...editForm, sqft: e.target.value })
                      }
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={editForm.lotSize}
                      onChange={(e) =>
                        setEditForm({ ...editForm, lotSize: e.target.value })
                      }
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Cover Image URL
                  </label>
                  <input
                    type="text"
                    value={editForm.coverImage}
                    onChange={(e) =>
                      setEditForm({ ...editForm, coverImage: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold uppercase text-slate-700">
                      Gallery URLs (One Per Line)
                    </label>
                    <label className="cursor-pointer text-xs font-bold text-[#1E327C] hover:underline">
                      + Upload More Photos
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleFileUploads(e.target.files, "edit")}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <textarea
                    rows={3}
                    value={editForm.galleryText}
                    onChange={(e) =>
                      setEditForm({ ...editForm, galleryText: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Full Description
                  </label>
                  <textarea
                    rows={4}
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm({ ...editForm, description: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E327C] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#152459]"
                >
                  {savingEdit && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
