import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Title from "../components/Title";
import { openPositions } from "../data/careersData";

const FORMSPREE_CAREERS_ENDPOINT = "https://formspree.io/f/xaejevzv";
const DEPARTMENTS = ["All", ...new Set(openPositions.map((job) => job.department))];
const ACTIVE_POSITIONS = openPositions.filter((job) => job.isActive);

const initialFormState = {
  role: ACTIVE_POSITIONS[0]?.title || "Open / General Application",
  name: "",
  email: "",
  phone: "",
  location: "",
  experience: "1–2 Years",
  portfolioUrl: "",
  resumeLink: "",
  coverNote: "",
};

const loadSavedApplications = () => {
  try {
    const raw = localStorage.getItem("malvian_career_applications");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const CareersPage = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedRoleId, setExpandedRoleId] = useState(
    ACTIVE_POSITIONS[0]?.id || openPositions[0].id
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState(null);
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedApps, setSubmittedApps] = useState(loadSavedApplications);

  // Lock background scroll & allow Escape key to close the application popup
  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const filteredPositions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return openPositions
      .filter((job) => {
        const matchesDept =
          selectedDepartment === "All" || job.department === selectedDepartment;
        const matchesStatus =
          statusFilter === "All" ||
          (statusFilter === "Active" && job.isActive) ||
          (statusFilter === "Closed" && !job.isActive);
        const matchesQuery =
          !query ||
          job.title.toLowerCase().includes(query) ||
          job.summary.toLowerCase().includes(query) ||
          job.tags.some((tag) => tag.toLowerCase().includes(query));
        return matchesDept && matchesStatus && matchesQuery;
      })
      .sort((a, b) => Number(Boolean(b.isActive)) - Number(Boolean(a.isActive)));
  }, [selectedDepartment, statusFilter, searchQuery]);

  const openApplicationPopup = (roleTitle) => {
    setSubmittedReceipt(null);
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    setIsModalOpen(true);
  };

  const closeApplicationPopup = () => {
    setIsModalOpen(false);
    setSubmittedReceipt(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const saveApplicationLocally = (entry) => {
    const updated = [entry, ...submittedApps].slice(0, 10);
    setSubmittedApps(updated);
    try {
      localStorage.setItem("malvian_career_applications", JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Please fill in your name and email address.");
      return;
    }
    if (!formData.resumeLink.trim()) {
      toast.error("Please provide your public Google Drive resume link.");
      return;
    }

    setIsSubmitting(true);

    const payload = new FormData();
    payload.append("_subject", `Career Application: ${formData.role}`);
    payload.append("role", formData.role);
    payload.append("name", formData.name.trim());
    payload.append("email", formData.email.trim());
    payload.append("phone", formData.phone.trim());
    payload.append("location", formData.location.trim());
    payload.append("experience", formData.experience);
    payload.append("portfolio_url", formData.portfolioUrl.trim());
    payload.append("resume_link", formData.resumeLink.trim());
    payload.append("cover_note", formData.coverNote.trim());

    try {
      const response = await fetch(FORMSPREE_CAREERS_ENDPOINT, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        const applicationRecord = {
          id: `APP-${Date.now().toString().slice(-6)}`,
          role: formData.role,
          name: formData.name.trim(),
          email: formData.email.trim(),
          experience: formData.experience,
          resumeLink: formData.resumeLink.trim(),
          submittedAt: new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          status: "Submitted",
        };

        saveApplicationLocally(applicationRecord);
        setSubmittedReceipt(applicationRecord);
        toast.success(`Application submitted for ${formData.role}!`);
        setFormData((prev) => ({
          ...initialFormState,
          role: prev.role,
        }));
      } else {
        const data = await response.json().catch(() => null);
        if (data?.errors?.length) {
          toast.error(data.errors.map((err) => err.message).join(", "));
        } else {
          toast.error("Could not submit application. Please check your details and try again.");
        }
      }
    } catch {
      toast.error("Network error while submitting application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-white pt-16 pb-20 px-4 sm:px-12 lg:px-24 xl:px-40 transition-colors">
      {/* Header Banner */}
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 mb-5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          {ACTIVE_POSITIONS.length} Active {ACTIVE_POSITIONS.length === 1 ? "Opening" : "Openings"} Now • Remote &amp; Hybrid
        </span>

        <Title
          title="Build the future with Malvian Technologies"
          desc="Join a fast-moving team of engineers, designers, and growth strategists crafting high-impact digital products."
        />

        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <button
            type="button"
            onClick={() => openApplicationPopup("Open / General Application")}
            className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-md hover:shadow-lg hover:scale-102 transition-all cursor-pointer"
          >
            Submit General Application
          </button>
          <Link
            to="/onboarding?track=member"
            className="px-6 py-3 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:border-indigo-400 transition-all"
          >
            New Hire Onboarding →
          </Link>
        </div>
      </div>

      {/* Culture Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-6xl mx-auto mt-12">
        {[
          {
            label: "Remote-First Culture",
            desc: "Flexible async workflows designed for deep focus and real ownership.",
          },
          {
            label: "High-Impact Shipping",
            desc: "Work directly on live SaaS platforms, mobile apps, and modern brand launches.",
          },
          {
            label: "Rapid Growth Track",
            desc: "Mentorship, learning stipends, and clear paths from intern to lead engineer.",
          },
        ].map((perk) => (
          <div
            key={perk.label}
            className="p-5 rounded-2xl border border-gray-100 dark:border-gray-800/80 bg-slate-50/70 dark:bg-gray-900/50"
          >
            <h3 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">
              {perk.label}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
              {perk.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="max-w-6xl mx-auto mt-14 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((dept) => {
              const active = selectedDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-sm"
                      : "bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <div className="w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search roles or skills (e.g. Android)..."
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/70 outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
            />
          </div>
        </div>

        {/* Status Filter & Active Count Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200/70 dark:border-gray-800">
            {[
              { id: "All", label: `All Roles (${openPositions.length})` },
              { id: "Active", label: `Active Only (${ACTIVE_POSITIONS.length})` },
              {
                id: "Closed",
                label: `Inactive (${openPositions.length - ACTIVE_POSITIONS.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  statusFilter === tab.id
                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xs"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
            <span className="inline-flex w-2 h-2 rounded-full bg-emerald-500" />
            Highlighted roles are actively accepting applications.
          </p>
        </div>
      </div>

      {/* Open Roles List */}
      <div className="max-w-6xl mx-auto mt-6 space-y-4">
        {filteredPositions.length === 0 ? (
          <div className="text-center py-12 px-6 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
            <p className="text-base font-semibold text-gray-700 dark:text-gray-300">
              No matching roles found.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Reset filters or pitch your skills using our Open / General Application popup.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedDepartment("All");
                  setStatusFilter("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2 rounded-full text-xs font-semibold border border-gray-300 dark:border-gray-700 cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => openApplicationPopup("Open / General Application")}
                className="px-5 py-2 rounded-full text-xs font-semibold bg-indigo-600 text-white cursor-pointer"
              >
                Apply Anyway
              </button>
            </div>
          </div>
        ) : (
          filteredPositions.map((job) => {
            const isExpanded = expandedRoleId === job.id;
            const isActive = Boolean(job.isActive);
            return (
              <div
                key={job.id}
                className={`rounded-2xl p-5 sm:p-6 transition-all ${
                  isActive
                    ? "border-2 border-emerald-400/90 dark:border-emerald-500/70 bg-gradient-to-br from-emerald-50/50 via-white to-indigo-50/30 dark:from-emerald-950/25 dark:via-gray-900 dark:to-gray-900 shadow-md ring-1 ring-emerald-500/15"
                    : "border border-gray-200/80 dark:border-gray-800 bg-slate-50/60 dark:bg-gray-900/40 opacity-75"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {isActive ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-300/70 dark:border-emerald-700/60">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                          </span>
                          Active • Hiring Now
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gray-200/80 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                          Inactive • Closed
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300">
                        {job.department}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                        {job.type}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                        {job.location}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      {job.title}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
                      {job.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-slate-100 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedRoleId(isExpanded ? null : job.id)
                      }
                      className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      {isExpanded ? "Hide Details" : "Role Details"}
                    </button>
                    {isActive ? (
                      <button
                        type="button"
                        onClick={() => openApplicationPopup(job.title)}
                        className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white hover:opacity-95 transition-all cursor-pointer shadow-sm"
                      >
                        Apply Now
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                      >
                        Closed
                      </button>
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                        What You&apos;ll Do
                      </h4>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-400 list-disc pl-5">
                        {job.responsibilities.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                        What We Look For
                      </h4>
                      <ul className="space-y-2 text-gray-600 dark:text-gray-400 list-disc pl-5">
                        {job.requirements.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                      <p className="mt-4 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        Experience: {job.experience} • {job.compensation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Recent Submitted Applications Tracker */}
      {submittedApps.length > 0 && (
        <div className="max-w-6xl mx-auto mt-12 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">
            Your Submitted Applications
          </h3>
          <div className="space-y-3">
            {submittedApps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {app.role}{" "}
                    <span className="text-xs font-normal text-gray-400">
                      ({app.id})
                    </span>
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {app.name} • {app.experience} • Submitted {app.submittedAt}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {app.resumeLink && (
                    <a
                      href={app.resumeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      View Resume ↗
                    </a>
                  )}
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300">
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* JOB APPLICATION POPUP MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={closeApplicationPopup}
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-apply-modal-title"
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  Malvian Technologies Careers
                </span>
                <h2
                  id="job-apply-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mt-1"
                >
                  Apply for Opening
                </h2>
              </div>
              <button
                type="button"
                onClick={closeApplicationPopup}
                aria-label="Close application popup"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 text-lg font-bold cursor-pointer transition-colors"
              >
                ×
              </button>
            </div>

            {submittedReceipt ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
                  Application Received!
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                  Thank you, <span className="font-semibold">{submittedReceipt.name}</span>. Your application for{" "}
                  <span className="font-semibold">{submittedReceipt.role}</span> ({submittedReceipt.id}) has been sent to our hiring team.
                </p>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto break-all">
                  <span className="font-semibold text-gray-700 dark:text-gray-200 block mb-1">
                    Submitted Resume Link:
                  </span>
                  {submittedReceipt.resumeLink}
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeApplicationPopup}
                    className="px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white cursor-pointer"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedReceipt(null)}
                    className="px-6 py-2.5 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-700 cursor-pointer"
                  >
                    Apply for Another Role
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                {/* Role Selector */}
                <div className="sm:col-span-2">
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Position Applying For *
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white outline-none focus:border-indigo-500"
                    required
                  >
                    {ACTIVE_POSITIONS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title} (Active • {job.department})
                      </option>
                    ))}
                    <option value="Open / General Application">
                      Open / General Application (Pitch Your Own Role)
                    </option>
                  </select>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Experience */}
                <div>
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Experience Level
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500"
                  >
                    <option value="Student / Fresher">Student / Fresher</option>
                    <option value="0–1 Year">0–1 Year</option>
                    <option value="1–2 Years">1–2 Years</option>
                    <option value="2–4 Years">2–4 Years</option>
                    <option value="4+ Years">4+ Years</option>
                  </select>
                </div>

                {/* Portfolio / GitHub / LinkedIn */}
                <div>
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Portfolio / GitHub / LinkedIn URL *
                  </label>
                  <input
                    type="url"
                    name="portfolioUrl"
                    value={formData.portfolioUrl}
                    onChange={handleInputChange}
                    placeholder="https://github.com/username"
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500"
                    required
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Current City / Timezone
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Bengaluru, IST"
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Google Drive Resume Instructions + Link Field */}
                <div className="sm:col-span-2 space-y-2.5">
                  <div className="p-3.5 rounded-2xl border border-indigo-200/80 dark:border-indigo-900/70 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs text-gray-700 dark:text-gray-300">
                    <p className="font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                      How to attach your Resume (Google Drive Public Link):
                    </p>
                    <ol className="list-decimal pl-4 space-y-0.5 leading-relaxed">
                      <li>Upload your resume (PDF) to <strong>Google Drive</strong>.</li>
                      <li>Click <strong>Share</strong> → change General Access from Restricted to <strong>&ldquo;Anyone with the link&rdquo;</strong> (Public / Viewer).</li>
                      <li>Copy the shareable link and paste it in the Resume Link field below.</li>
                    </ol>
                  </div>

                  <div>
                    <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Public Google Drive Resume Link *
                    </label>
                    <input
                      type="url"
                      name="resumeLink"
                      value={formData.resumeLink}
                      onChange={handleInputChange}
                      placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
                      className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500"
                      required
                    />
                  </div>
                </div>

                {/* Cover Note */}
                <div className="sm:col-span-2">
                  <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Why Malvian Technologies? (Projects or Pitch) *
                  </label>
                  <textarea
                    rows={3}
                    name="coverNote"
                    value={formData.coverNote}
                    onChange={handleInputChange}
                    placeholder="Tell us about something you built, designed, or scaled..."
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 outline-none focus:border-indigo-500 resize-none"
                    required
                  />
                </div>

                {/* Modal Footer Actions */}
                <div className="sm:col-span-2 flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeApplicationPopup}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-7 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-md hover:shadow-lg disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersPage;
