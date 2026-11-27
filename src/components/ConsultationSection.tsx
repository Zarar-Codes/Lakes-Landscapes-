import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS_INFO, PROJECT_TYPE_OPTIONS } from '../data/lakesData';

interface ConsultationSectionProps {
  selectedProjectType: string;
  referenceNote: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  projectType: string;
  description: string;
  preferredDate: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  location?: string;
  description?: string;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  selectedProjectType,
  referenceNote,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    projectType: selectedProjectType || PROJECT_TYPE_OPTIONS[0],
    description: '',
    preferredDate: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedProjectType) {
      setForm((prev) => ({
        ...prev,
        projectType: selectedProjectType,
      }));
    }
  }, [selectedProjectType]);

  useEffect(() => {
    if (referenceNote) {
      setForm((prev) => ({
        ...prev,
        description: prev.description
          ? prev.description
          : `Interested in work similar to ${referenceNote}.`,
      }));
    }
  }, [referenceNote]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (form.location.trim().length < 2) {
      next.location = 'Please enter your town, region, or postal code.';
    }
    if (form.description.trim().length < 10) {
      next.description = 'Please share a brief overview of your project (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const buildSummaryText = () =>
    [
      `Consultation Request — Lakes Landscapes`,
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Location / Postal Code: ${form.location.trim()}`,
      `Project Type: ${form.projectType}`,
      form.preferredDate ? `Preferred Consultation Date: ${form.preferredDate}` : null,
      `Project Details: ${form.description.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Free Consultation Request — ${form.projectType}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 08 — SERVICE AREA */}
      <section
        id="service-area"
        aria-labelledby="service-area-heading"
        className="py-24 bg-[#F4F4F4] border-t border-[#E1E1E1]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left: Heading + Regional Coverage Cards */}
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-wider text-[#3D7252] mb-3">
                Service Coverage
              </p>
              <h2
                id="service-area-heading"
                className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#080808] leading-[1.15] mb-5"
              >
                Proudly Serving Ajax and Surrounding Communities.
              </h2>
              <p className="text-base text-[#5F6360] leading-relaxed mb-10 max-w-2xl">
                Lakes Landscapes is based in Ajax, Ontario. Our crew serves residential property
                owners across the following regions for hardscape construction, stonework, and
                complete outdoor landscaping projects.
              </p>

              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E1E1E1] pt-8">
                {BUSINESS_INFO.serviceAreas.map((area, idx) => (
                  <div
                    key={area.name}
                    className="pb-6 border-b border-[#E1E1E1]"
                  >
                    <div className="flex items-baseline gap-2.5 mb-1.5">
                      <span className="text-xs font-mono tabular-nums text-[#3D7252]">
                        0{idx + 1}.
                      </span>
                      <h3 className="text-lg font-semibold text-[#080808]">
                        {area.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[#5F6360] leading-relaxed">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Minimal Architectural Corridor Diagram (Brand Colors, Verified Regions Only) */}
            <div className="lg:col-span-5 bg-white border border-[#E1E1E1] rounded-lg p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs text-[#5F6360] pb-4 border-b border-[#E1E1E1] mb-6">
                <span className="font-mono text-[#00471C] font-medium">
                  Southern Ontario Coverage
                </span>
                <span>Base: Ajax, ON</span>
              </div>

              <svg
                viewBox="0 0 420 270"
                className="w-full h-auto"
                role="img"
                aria-label="Schematic regional map showing Lakes Landscapes home base in Ajax, Ontario serving Peel, Toronto GTA, York, Durham Region, Northumberland, and Peterborough"
              >
                {/* Lake Ontario architectural water band */}
                <path
                  d="M0 218 Q 110 198, 220 202 T 420 184 L 420 270 L 0 270 Z"
                  fill="#B7C9BE"
                  fillOpacity="0.45"
                />
                <text
                  x="210"
                  y="246"
                  textAnchor="middle"
                  fill="#3D7252"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="2"
                >
                  LAKE ONTARIO
                </text>

                {/* Regional Corridor Connecting Lines */}
                <g stroke="#3D7252" strokeWidth="1.25" strokeDasharray="4 4" opacity="0.6">
                  <line x1="218" y1="176" x2="62" y2="178" />
                  <line x1="218" y1="176" x2="128" y2="172" />
                  <line x1="218" y1="176" x2="152" y2="108" />
                  <line x1="218" y1="176" x2="236" y2="128" />
                  <line x1="218" y1="176" x2="342" y2="154" />
                  <line x1="218" y1="176" x2="328" y2="74" />
                </g>

                {/* Region Nodes */}
                {[
                  { x: 62, y: 178, label: 'Peel', dy: -12 },
                  { x: 128, y: 172, label: 'Toronto GTA', dy: -12 },
                  { x: 152, y: 108, label: 'York', dy: -12 },
                  { x: 236, y: 128, label: 'Durham Region', dy: -12 },
                  { x: 342, y: 154, label: 'Northumberland', dy: -12 },
                  { x: 328, y: 74, label: 'Peterborough', dy: -12 },
                ].map((node) => (
                  <g key={node.label}>
                    <circle cx={node.x} cy={node.y} r="4.5" fill="#3D7252" />
                    <text
                      x={node.x}
                      y={node.y + node.dy}
                      textAnchor="middle"
                      fill="#080808"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="DM Sans, sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}

                {/* Ajax Headquarters Marker */}
                <circle cx="218" cy="176" r="14" fill="#FCB614" fillOpacity="0.24" />
                <circle cx="218" cy="176" r="6.5" fill="#00471C" stroke="#FCB614" strokeWidth="2.5" />
                <text
                  x="218"
                  y="196"
                  textAnchor="middle"
                  fill="#00471C"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Ajax (Home Base)
                </text>
              </svg>

              <div className="mt-6 pt-5 border-t border-[#E1E1E1] flex items-center justify-between text-xs text-[#5F6360]">
                <span>Not sure if your property is within range?</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#00471C] hover:underline whitespace-nowrap"
                >
                  Ask Olly
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — HIGH-CONVERSION CONSULTATION CTA & FORM */}
      <section
        id="consultation"
        aria-labelledby="consultation-heading"
        className="py-24 lg:py-28 bg-[#00471C] text-white"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Value-Led Consultation Copy + Direct Contact */}
            <div className="lg:col-span-5">
              <p className="text-xs font-mono tracking-wider text-[#FCB614] mb-3">
                Free Consultation
              </p>
              <h2
                id="consultation-heading"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-white leading-[1.12] mb-5"
              >
                Have an Outdoor Project in Mind? Let&apos;s Plan It.
              </h2>
              <p className="text-base text-[#B7C9BE] leading-relaxed mb-8">
                Whether you&apos;re considering a new interlocking patio, a retaining wall, a natural
                stone feature, or a complete outdoor improvement, start with a straightforward
                conversation about your ideas.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <a
                  href="#consultation-form"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#080808] bg-[#FCB614] hover:bg-[#e5a40e] rounded-md transition-colors whitespace-nowrap"
                >
                  Book Your Free Consultation
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#FCB614]" aria-hidden="true" />
                  <span>
                    Call {BUSINESS_INFO.contactPerson} — {BUSINESS_INFO.phoneDisplay}
                  </span>
                </a>
              </div>

              {/* Verified Contact Info Block */}
              <div className="border-t border-white/15 pt-8 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#FCB614] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#B7C9BE]">Direct Phone ({BUSINESS_INFO.contactPerson})</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-white font-medium hover:text-[#FCB614] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FCB614] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#B7C9BE]">Email</p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="text-white font-medium hover:text-[#FCB614] transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FCB614] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#B7C9BE]">Location</p>
                    <p className="text-white font-medium">
                      {BUSINESS_INFO.location} · Established {BUSINESS_INFO.established}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Validated Consultation Form */}
            <div className="lg:col-span-7 bg-white text-[#080808] rounded-xl p-7 sm:p-9 lg:p-10 shadow-xl">
              {submitted ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-[#00471C]">
                    <div className="w-10 h-10 rounded-full bg-[#B7C9BE]/40 flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 text-[#00471C]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#080808]">
                        Consultation Enquiry Prepared
                      </h3>
                      <p className="text-sm text-[#5F6360]">
                        Your details have been validated and formatted for {BUSINESS_INFO.contactPerson}.
                      </p>
                    </div>
                  </div>

                  {/* Honest Backend Integration Notice */}
                  <div className="bg-[#F4F4F4] border border-[#E1E1E1] rounded-lg p-4 text-sm text-[#080808] space-y-2">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 text-[#00471C] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <p className="text-xs sm:text-sm text-[#5F6360] leading-relaxed">
                        <strong className="text-[#080808]">Delivery note:</strong> This website is
                        currently running as a standalone frontend without a connected form-delivery
                        backend (such as an SMTP endpoint or form service). To send your enquiry to{' '}
                        <span className="text-[#080808] font-medium">{BUSINESS_INFO.email}</span>{' '}
                        right now, use the button below or call Olly at{' '}
                        <span className="text-[#080808] font-medium">{BUSINESS_INFO.phoneDisplay}</span>.
                      </p>
                    </div>
                  </div>

                  {/* Structured Summary Preview */}
                  <div className="border border-[#E1E1E1] rounded-lg p-5 text-sm space-y-2">
                    <div className="flex justify-between gap-4 border-b border-[#E1E1E1] pb-2">
                      <span className="text-[#5F6360]">Name</span>
                      <span className="font-medium text-right">{form.fullName}</span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#E1E1E1] pb-2">
                      <span className="text-[#5F6360]">Contact</span>
                      <span className="font-medium text-right">
                        {form.phone} · {form.email}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#E1E1E1] pb-2">
                      <span className="text-[#5F6360]">Location</span>
                      <span className="font-medium text-right">{form.location}</span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#E1E1E1] pb-2">
                      <span className="text-[#5F6360]">Project Type</span>
                      <span className="font-medium text-right">{form.projectType}</span>
                    </div>
                    {form.preferredDate && (
                      <div className="flex justify-between gap-4 border-b border-[#E1E1E1] pb-2">
                        <span className="text-[#5F6360]">Preferred Date</span>
                        <span className="font-medium text-right">{form.preferredDate}</span>
                      </div>
                    )}
                    <div className="pt-1">
                      <span className="text-[#5F6360] block mb-1">Project Notes</span>
                      <p className="text-[#080808] leading-relaxed">{form.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#080808] border border-[#E1E1E1] hover:bg-[#F4F4F4] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copied ? 'Copied Details' : 'Copy Enquiry Details'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-sm font-medium text-[#3D7252] hover:text-[#00471C] underline underline-offset-4 px-2 py-2 cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  id="consultation-form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="pb-4 border-b border-[#E1E1E1]">
                    <h3 className="text-xl font-semibold text-[#080808]">
                      Request Your Free Consultation
                    </h3>
                    <p className="text-sm text-[#5F6360] mt-1">
                      Tell us a little about your property and what you would like to build.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#080808] mb-1.5"
                      >
                        Full Name <span className="text-[#00471C]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F4]/60 border border-[#D9D9D9] rounded-md text-[#080808] placeholder:text-[#5F6360]/70 focus:bg-white focus:border-[#00471C] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#080808] mb-1.5"
                      >
                        Email Address <span className="text-[#00471C]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F4]/60 border border-[#D9D9D9] rounded-md text-[#080808] placeholder:text-[#5F6360]/70 focus:bg-white focus:border-[#00471C] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#080808] mb-1.5"
                      >
                        Phone Number <span className="text-[#00471C]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="416-555-0199"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F4]/60 border border-[#D9D9D9] rounded-md text-[#080808] placeholder:text-[#5F6360]/70 focus:bg-white focus:border-[#00471C] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block text-sm font-medium text-[#080808] mb-1.5"
                      >
                        Project Location or Postal Code{' '}
                        <span className="text-[#00471C]">*</span>
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        required
                        autoComplete="postal-code"
                        value={form.location}
                        onChange={(e) => {
                          setForm({ ...form, location: e.target.value });
                          if (errors.location) setErrors({ ...errors, location: undefined });
                        }}
                        placeholder="e.g. Ajax, L1S 2A1"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F4]/60 border border-[#D9D9D9] rounded-md text-[#080808] placeholder:text-[#5F6360]/70 focus:bg-white focus:border-[#00471C] focus:outline-none"
                      />
                      {errors.location && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.location}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-sm font-medium text-[#080808] mb-1.5"
                      >
                        Type of Project
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm({ ...form, projectType: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F4]/60 border border-[#D9D9D9] rounded-md text-[#080808] focus:bg-white focus:border-[#00471C] focus:outline-none"
                      >
                        {PROJECT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-medium text-[#080808] mb-1.5"
                      >
                        Preferred Consultation Date{' '}
                        <span className="text-xs font-normal text-[#5F6360]">(Optional)</span>
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) =>
                          setForm({ ...form, preferredDate: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F4]/60 border border-[#D9D9D9] rounded-md text-[#080808] focus:bg-white focus:border-[#00471C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-[#080808] mb-1.5"
                    >
                      Brief Project Description <span className="text-[#00471C]">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      required
                      value={form.description}
                      onChange={(e) => {
                        setForm({ ...form, description: e.target.value });
                        if (errors.description) setErrors({ ...errors, description: undefined });
                      }}
                      placeholder="Describe your front yard, backyard, patio, retaining wall, or driveway goals..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F4]/60 border border-[#D9D9D9] rounded-md text-[#080808] placeholder:text-[#5F6360]/70 focus:bg-white focus:border-[#00471C] focus:outline-none resize-y"
                    />
                    {errors.description && (
                      <p className="text-xs text-red-700 mt-1" role="alert">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Book Your Free Consultation</span>
                    </button>
                    <p className="text-xs text-[#5F6360]">
                      Direct response from {BUSINESS_INFO.contactPerson} · No obligation
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
