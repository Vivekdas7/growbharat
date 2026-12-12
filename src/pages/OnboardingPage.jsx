import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Title from "../components/Title";
import { memberOnboardingChecklist } from "../data/careersData";

const FORMSPREE_ONBOARDING_ENDPOINT = "https://formspree.io/f/xeakanyj";

const SERVICE_OPTIONS = [
  "App Development",
  "Web & SaaS Platform",
  "UI/UX & Brand Design",
  "Social Media Marketing",
  "SEO & Performance Growth",
  "Content Creation",
];

const CLIENT_STEPS = [
  "Company Details",
  "Project Scope",
  "Timeline & Assets",
  "Kickoff Review",
];

const initialClientForm = {
  contactName: "",
  email: "",
  companyName: "",
  websiteUrl: "",
  services: ["Web & SaaS Platform"],
  projectSummary: "",
  timeline: "4–8 Weeks",
  budget: "₹1L – ₹3L / $1.5k – $4k",
  assetsUrl: "",
  commChannel: "Slack + Weekly Zoom",
};

const loadStoredJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const OnboardingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTrack =
    searchParams.get("track") === "member" ? "member" : "client";
  const [activeTrack, setActiveTrack] = useState(initialTrack);

  // Client Project Onboarding Wizard State
  const [step, setStep] = useState(0);
  const [clientForm, setClientForm] = useState(initialClientForm);
  const [isSubmittingClient, setIsSubmittingClient] = useState(false);
  const [completedKickoff, setCompletedKickoff] = useState(() =>
    loadStoredJSON("malvian_client_kickoff", null)
  );

  // New Member Onboarding State
  const [checkedTasks, setCheckedTasks] = useState(() =>
    loadStoredJSON("malvian_member_checklist", [])
  );
  const [isSubmittingMember, setIsSubmittingMember] = useState(false);
  const [memberProfile, setMemberProfile] = useState(() =>
    loadStoredJSON("malvian_member_profile", {
      offerLetterNumber: "",
      fullName: "",
      email: "",
      role: "Full-Stack Software Engineer",
      githubHandle: "",
      startDate: "",
      saved: false,
    })
  );

  const switchTrack = (track) => {
    setActiveTrack(track);
    setSearchParams(track === "member" ? { track: "member" } : {});
  };

  const toggleService = (service) => {
    setClientForm((prev) => {
      const exists = prev.services.includes(service);
      const next = exists
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service];
      return { ...prev, services: next };
    });
  };

  const handleClientInput = (e) => {
    const { name, value } = e.target;
    setClientForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateCurrentStep = () => {
    if (step === 0) {
      if (!clientForm.contactName.trim() || !clientForm.email.trim() || !clientForm.companyName.trim()) {
        toast.error("Please fill in your name, email, and company name.");
        return false;
      }
    }
    if (step === 1) {
      if (clientForm.services.length === 0 || !clientForm.projectSummary.trim()) {
        toast.error("Select at least one service and briefly describe your project goals.");
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (!validateCurrentStep()) return;
    setStep((prev) => Math.min(prev + 1, CLIENT_STEPS.length - 1));
  };

  const handleClientSubmit = async () => {
    setIsSubmittingClient(true);
    const kickoffSummary = {
      id: `ONB-${Date.now().toString().slice(-6)}`,
      ...clientForm,
      submittedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const payload = new FormData();
    payload.append("_subject", `Client Onboarding: ${clientForm.companyName}`);
    payload.append("onboarding_track", "Client Project Kickoff");
    payload.append("contact_name", clientForm.contactName);
    payload.append("email", clientForm.email);
    payload.append("company_name", clientForm.companyName);
    payload.append("website_url", clientForm.websiteUrl);
    payload.append("services", clientForm.services.join(", "));
    payload.append("project_summary", clientForm.projectSummary);
    payload.append("timeline", clientForm.timeline);
    payload.append("budget", clientForm.budget);
    payload.append("assets_url", clientForm.assetsUrl);
    payload.append("comm_channel", clientForm.commChannel);

    try {
      const response = await fetch(FORMSPREE_ONBOARDING_ENDPOINT, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setCompletedKickoff(kickoffSummary);
        try {
          localStorage.setItem("malvian_client_kickoff", JSON.stringify(kickoffSummary));
        } catch {
          // Ignore storage quota issues
        }
        toast.success("Project onboarding submitted! Your kickoff brief is ready.");
      } else {
        const data = await response.json().catch(() => null);
        if (data?.errors?.length) {
          toast.error(data.errors.map((err) => err.message).join(", "));
        } else {
          toast.error("Could not submit onboarding. Please check your details and try again.");
        }
      }
    } catch {
      toast.error("Network error while submitting onboarding. Please try again.");
    } finally {
      setIsSubmittingClient(false);
    }
  };

  const resetClientOnboarding = () => {
    setCompletedKickoff(null);
    setClientForm(initialClientForm);
    setStep(0);
    try {
      localStorage.removeItem("malvian_client_kickoff");
    } catch {
      // Ignore
    }
  };

  const toggleChecklistTask = (taskId) => {
    setCheckedTasks((prev) => {
      const updated = prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId];
      try {
        localStorage.setItem("malvian_member_checklist", JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const completionPercent = Math.round(
    (checkedTasks.length / memberOnboardingChecklist.length) * 100
  );

  const handleMemberProfileSave = async (e) => {
    e.preventDefault();
    if (!memberProfile.offerLetterNumber?.trim()) {
      toast.error("Please enter your Offer Letter Number.");
      return;
    }
    if (!memberProfile.fullName.trim() || !memberProfile.email?.trim()) {
      toast.error("Please enter your full name and email address.");
      return;
    }

    setIsSubmittingMember(true);

    const payload = new FormData();
    payload.append(
      "_subject",
      `New Member Onboarding: ${memberProfile.fullName.trim()} (${memberProfile.offerLetterNumber.trim()})`
    );
    payload.append("onboarding_track", "New Team Member Onboarding");
    payload.append("offer_letter_number", memberProfile.offerLetterNumber.trim());
    payload.append("full_name", memberProfile.fullName.trim());
    payload.append("email", memberProfile.email.trim());
    payload.append("assigned_role", memberProfile.role.trim());
    payload.append("github_handle", memberProfile.githubHandle.trim());
    payload.append("joining_date", memberProfile.startDate);
    payload.append("checklist_progress", `${completionPercent}%`);

    try {
      const response = await fetch(FORMSPREE_ONBOARDING_ENDPOINT, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        const savedProfile = {
          ...memberProfile,
          offerLetterNumber: memberProfile.offerLetterNumber.trim(),
          fullName: memberProfile.fullName.trim(),
          email: memberProfile.email.trim(),
          saved: true,
        };
        setMemberProfile(savedProfile);
        try {
          localStorage.setItem("malvian_member_profile", JSON.stringify(savedProfile));
        } catch {
          // Ignore
        }
        toast.success(`Onboarding submitted! Welcome aboard, ${savedProfile.fullName}!`);
      } else {
        const data = await response.json().catch(() => null);
        if (data?.errors?.length) {
          toast.error(data.errors.map((err) => err.message).join(", "));
        } else {
          toast.error("Could not submit onboarding profile. Please try again.");
        }
      }
    } catch {
      toast.error("Network error while submitting onboarding. Please try again.");
    } finally {
      setIsSubmittingMember(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-white pt-16 pb-20 px-4 sm:px-12 lg:px-24 xl:px-40 transition-colors">
      {/* Page Hero */}
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/60 mb-5">
          Malvian Technologies Onboarding Hub
        </span>

        <Title
          title="Seamless Onboarding Experience"
          desc="Whether you are launching a new digital product with us or joining our engineering & creative team, get started in minutes."
        />

        {/* Track Switcher Tabs */}
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 mt-2">
          <button
            type="button"
            onClick={() => switchTrack("client")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTrack === "client"
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
            }`}
          >
            Client Project Onboarding
          </button>
          <button
            type="button"
            onClick={() => switchTrack("member")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTrack === "member"
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
            }`}
          >
            New Team Member Onboarding
          </button>
        </div>
      </div>

      {/* TRACK 1: CLIENT PROJECT ONBOARDING */}
      {activeTrack === "client" && (
        <div className="max-w-4xl mx-auto mt-12">
          {completedKickoff ? (
            <div className="p-6 sm:p-10 rounded-3xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-gray-900/80 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    Kickoff Confirmed • {completedKickoff.id}
                  </span>
                  <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mt-2">
                    Welcome to Malvian Technologies, {completedKickoff.companyName}!
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Submitted on {completedKickoff.submittedAt}. Our project lead will schedule your discovery call within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetClientOnboarding}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-gray-300 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 cursor-pointer"
                >
                  Start New Onboarding
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-white dark:bg-gray-950 p-5 rounded-2xl border border-gray-100 dark:border-gray-800">
                <div>
                  <span className="text-xs text-gray-400">Primary Contact</span>
                  <p className="font-semibold">{completedKickoff.contactName} ({completedKickoff.email})</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Timeline & Budget</span>
                  <p className="font-semibold">{completedKickoff.timeline} • {completedKickoff.budget}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs text-gray-400">Selected Services</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {completedKickoff.services.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs text-gray-400">Project Summary</span>
                  <p className="text-gray-600 dark:text-gray-300 mt-0.5">{completedKickoff.projectSummary}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-10 rounded-3xl border border-gray-200/80 dark:border-gray-800 bg-slate-50/70 dark:bg-gray-900/60 shadow-sm">
              {/* Stepper Progress */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {CLIENT_STEPS.map((label, idx) => {
                  const isCurrent = idx === step;
                  const isDone = idx < step;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => idx < step && setStep(idx)}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all ${
                        isCurrent
                          ? "border-indigo-500 bg-white dark:bg-gray-950 shadow-sm"
                          : isDone
                          ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30 cursor-pointer"
                          : "border-gray-200 dark:border-gray-800 opacity-60"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isDone
                            ? "bg-emerald-500 text-white"
                            : isCurrent
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                        }`}
                      >
                        {isDone ? "✓" : idx + 1}
                      </span>
                      <span className="text-xs font-semibold truncate">{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Step 1: Company Details */}
              {step === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="contactName"
                      value={clientForm.contactName}
                      onChange={handleClientInput}
                      placeholder="e.g. Rohan Mehta"
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={clientForm.email}
                      onChange={handleClientInput}
                      placeholder="rohan@company.com"
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Company / Brand Name *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={clientForm.companyName}
                      onChange={handleClientInput}
                      placeholder="e.g. FinScale Labs"
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Existing Website or Social Link
                    </label>
                    <input
                      type="url"
                      name="websiteUrl"
                      value={clientForm.websiteUrl}
                      onChange={handleClientInput}
                      placeholder="https://yourcompany.com"
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Project Scope */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <label className="block mb-2 text-xs sm:text-sm font-semibold">
                      Select Services Needed *
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {SERVICE_OPTIONS.map((service) => {
                        const selected = clientForm.services.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                              selected
                                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                : "bg-white dark:bg-gray-950 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-indigo-400"
                            }`}
                          >
                            {selected ? "✓ " : "+ "}
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Project Vision & Key Deliverables *
                    </label>
                    <textarea
                      rows={4}
                      name="projectSummary"
                      value={clientForm.projectSummary}
                      onChange={handleClientInput}
                      placeholder="Describe what you want to build, target audience, and key features..."
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500 resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Timeline & Assets */}
              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Target Launch Window
                    </label>
                    <select
                      name="timeline"
                      value={clientForm.timeline}
                      onChange={handleClientInput}
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    >
                      <option value="2–4 Weeks (Sprint)">2–4 Weeks (Rapid Sprint)</option>
                      <option value="4–8 Weeks">4–8 Weeks</option>
                      <option value="2–3 Months">2–3 Months</option>
                      <option value="Ongoing Retainer">Ongoing Monthly Retainer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Estimated Budget Range
                    </label>
                    <select
                      name="budget"
                      value={clientForm.budget}
                      onChange={handleClientInput}
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    >
                      <option value="Under ₹1L / $1.5k">Under ₹1L / $1.5k</option>
                      <option value="₹1L – ₹3L / $1.5k – $4k">₹1L – ₹3L / $1.5k – $4k</option>
                      <option value="₹3L – ₹8L / $4k – $10k">₹3L – ₹8L / $4k – $10k</option>
                      <option value="₹8L+ / $10k+ Enterprise">₹8L+ / $10k+ Enterprise</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Brand Assets / Figma / Drive Link
                    </label>
                    <input
                      type="url"
                      name="assetsUrl"
                      value={clientForm.assetsUrl}
                      onChange={handleClientInput}
                      placeholder="https://figma.com/file/..."
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs sm:text-sm font-semibold">
                      Preferred Workspace Channel
                    </label>
                    <select
                      name="commChannel"
                      value={clientForm.commChannel}
                      onChange={handleClientInput}
                      className="w-full p-3.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                    >
                      <option value="Slack + Weekly Zoom">Slack + Weekly Zoom</option>
                      <option value="WhatsApp + Google Meet">WhatsApp + Google Meet</option>
                      <option value="Microsoft Teams + Email">Microsoft Teams + Email</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 4: Review & Confirm */}
              {step === 3 && (
                <div className="space-y-4 text-sm bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-200 dark:border-gray-800">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    Confirm Your Onboarding Brief
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-gray-400">Contact</span>
                      <p className="font-semibold">{clientForm.contactName}</p>
                      <p className="text-xs text-gray-500">{clientForm.email}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">Company</span>
                      <p className="font-semibold">{clientForm.companyName}</p>
                      <p className="text-xs text-gray-500">{clientForm.websiteUrl || "No URL provided"}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">Timeline & Budget</span>
                      <p className="font-semibold">{clientForm.timeline}</p>
                      <p className="text-xs text-gray-500">{clientForm.budget}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">Communication</span>
                      <p className="font-semibold">{clientForm.commChannel}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-gray-400">Services</span>
                      <p className="font-semibold">{clientForm.services.join(" • ")}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-gray-400">Project Summary</span>
                      <p className="text-gray-600 dark:text-gray-300 mt-0.5">{clientForm.projectSummary}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Wizard Footer Controls */}
              <div className="flex items-center justify-between gap-4 mt-8 pt-5 border-t border-gray-200/70 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
                  disabled={step === 0}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-700 disabled:opacity-40 cursor-pointer"
                >
                  Back
                </button>

                {step < CLIENT_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-7 py-3 rounded-xl text-sm font-semibold bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:scale-102 transition-all cursor-pointer"
                  >
                    Continue →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClientSubmit}
                    disabled={isSubmittingClient}
                    className="px-7 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-md hover:shadow-lg disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmittingClient ? "Confirming..." : "Complete Onboarding"}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TRACK 2: NEW MEMBER ONBOARDING */}
      {activeTrack === "member" && (
        <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Welcome Check-In Card */}
          <div className="lg:col-span-1 p-6 rounded-3xl border border-gray-200/80 dark:border-gray-800 bg-slate-50/70 dark:bg-gray-900/60 h-fit">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Team Check-In
            </span>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
              Your Profile Setup
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 mb-5">
              Joining Malvian Technologies? Register your details to unlock your Day-1 checklist.
            </p>

            <form onSubmit={handleMemberProfileSave} className="space-y-4">
              <div>
                <label className="block mb-1 text-xs font-semibold">
                  Offer Letter Number *
                </label>
                <input
                  type="text"
                  name="offerLetterNumber"
                  value={memberProfile.offerLetterNumber || ""}
                  onChange={(e) =>
                    setMemberProfile((p) => ({
                      ...p,
                      offerLetterNumber: e.target.value,
                      saved: false,
                    }))
                  }
                  placeholder="e.g. MLV-OFF-2026-042"
                  className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500 uppercase"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-semibold">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={memberProfile.fullName}
                  onChange={(e) =>
                    setMemberProfile((p) => ({ ...p, fullName: e.target.value, saved: false }))
                  }
                  placeholder="Your name"
                  className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-semibold">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={memberProfile.email || ""}
                  onChange={(e) =>
                    setMemberProfile((p) => ({ ...p, email: e.target.value, saved: false }))
                  }
                  placeholder="you@example.com"
                  className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-semibold">Assigned Role</label>
                <input
                  type="text"
                  name="role"
                  value={memberProfile.role}
                  onChange={(e) =>
                    setMemberProfile((p) => ({ ...p, role: e.target.value, saved: false }))
                  }
                  className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-semibold">GitHub / Figma Username</label>
                <input
                  type="text"
                  name="githubHandle"
                  value={memberProfile.githubHandle}
                  onChange={(e) =>
                    setMemberProfile((p) => ({ ...p, githubHandle: e.target.value, saved: false }))
                  }
                  placeholder="@username"
                  className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-semibold">Joining Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={memberProfile.startDate}
                  onChange={(e) =>
                    setMemberProfile((p) => ({ ...p, startDate: e.target.value, saved: false }))
                  }
                  className="w-full p-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 outline-none focus:border-indigo-500"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmittingMember}
                className="w-full py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-sm cursor-pointer hover:opacity-95 disabled:opacity-60 transition-opacity"
              >
                {isSubmittingMember
                  ? "Submitting..."
                  : memberProfile.saved
                  ? "Onboarding Submitted ✓"
                  : "Submit Onboarding Profile"}
              </button>
              {memberProfile.saved && memberProfile.offerLetterNumber && (
                <p className="text-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Verified Offer Letter: {memberProfile.offerLetterNumber}
                </p>
              )}
            </form>

            <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400">
              Looking for an open role instead?{" "}
              <Link to="/careers" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
                Browse Careers →
              </Link>
            </div>
          </div>

          {/* Right: Interactive Day-1 Checklist */}
          <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  First-Week Onboarding Checklist
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  {checkedTasks.length} of {memberOnboardingChecklist.length} milestones completed
                </p>
              </div>
              <span
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                  completionPercent === 100
                    ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                    : "bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300"
                }`}
              >
                {completionPercent}% Complete
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden mb-6">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#5044E5] to-[#38BDF8] transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>

            <div className="space-y-3">
              {memberOnboardingChecklist.map((item) => {
                const done = checkedTasks.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleChecklistTask(item.id)}
                    className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                      done
                        ? "border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20"
                        : "border-gray-200/80 dark:border-gray-800 bg-slate-50/50 dark:bg-gray-950/60 hover:border-indigo-300 dark:hover:border-indigo-700"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold shrink-0 border transition-colors ${
                        done
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900"
                      }`}
                    >
                      {done ? "✓" : ""}
                    </span>
                    <div className="flex-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {item.phase}
                      </span>
                      <h3
                        className={`text-sm sm:text-base font-bold mt-0.5 ${
                          done
                            ? "line-through text-gray-400 dark:text-gray-500"
                            : "text-gray-900 dark:text-white"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnboardingPage;

