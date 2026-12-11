import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../lib/api';
import { PageId } from '../types';

interface ClientOnboardingPageProps {
  onNavigate?: (page: PageId) => void;
  onSuccessReturn?: () => void;
}

export const ClientOnboardingPage: React.FC<ClientOnboardingPageProps> = ({
  onNavigate,
  onSuccessReturn,
}) => {
  const { user, userSubmissions, saveSubmissionToFirestore } = useAuth();
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    projectScope: 'Brand Strategy & Digital Flagship',
    cloudStorageLink: '',
    keyObjectives: '',
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  const [uploadedFiles, setUploadedFiles] = useState<
    { url: string; originalName: string; size: number }[]
  >([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsUploading(true);
    setErrorMsg('');

    try {
      for (let i = 0; i < e.target.files.length; i++) {
        const file = e.target.files[i];
        const res = await api.uploadFile(file);
        setUploadedFiles((prev) => [...prev, res]);
      }
    } catch (err: any) {
      setErrorMsg('Failed to upload file. Please verify size is under 25MB.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const briefText = `Key Objectives: ${formData.keyObjectives}. Cloud Link: ${formData.cloudStorageLink || 'None provided'}. Phone: ${formData.phone}`;
      const created = await api.submitBrief({
        type: 'client-onboarding',
        stage: 'launch',
        disciplines: [formData.projectScope],
        timeline: 'Immediate Project Onboarding',
        budgetRange: 'Retained Scope',
        name: formData.name,
        email: formData.email,
        company: formData.company,
        brief: briefText,
        files: uploadedFiles,
      });
      if (user) {
        await saveSubmissionToFirestore({
          id: created?.id,
          type: 'client-onboarding',
          stage: 'launch',
          disciplines: [formData.projectScope],
          timeline: 'Immediate Project Onboarding',
          budgetRange: 'Retained Scope',
          name: formData.name,
          email: formData.email,
          company: formData.company,
          brief: briefText,
          recommendedPackage: created?.recommendedPackage || formData.projectScope,
          estimatedBudget: created?.estimatedBudget || 'Retained Scope',
          turnaround: created?.turnaround || '4 - 6 Weeks',
        });
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Submission encountered an error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full flex flex-col bg-transparent">
      {/* Centered Header Section matching Packages Page */}
      <section className="relative w-full bg-[#FCF9F8]/65 py-16 md:py-24 px-6 lg:px-12 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E6F2F0] text-[#0F766E] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
            Client Onboarding
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] max-w-4xl tracking-tight mb-6 leading-[1.1]">
            Share your files.<br className="hidden sm:inline" />
            <span className="italic text-[#0F766E] font-normal">Start your sprint.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#545454] max-w-2xl leading-relaxed mb-8">
            Send your logos, brand assets, and project details in one place. Every submission goes straight to our studio leads at{' '}
            <a href="mailto:studio@okites.com" className="text-[#0F766E] font-semibold hover:text-[#E67E22] underline">
              studio@okites.com
            </a>.
          </p>

          <div className="w-full max-w-4xl bg-[#F0EDED] p-4 rounded-xl shadow-sm border border-[#2C2C2C]/5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">lock</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">Confidential &amp; NDA Safe</span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">cloud_upload</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">Up to 25MB per File</span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#E67E22] text-[18px]">mark_email_read</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">Routed to studio@okites.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto w-full py-12 lg:py-16 px-6 lg:px-12">
        {submitted ? (
          <div className="p-10 rounded-2xl bg-white border border-[#2C2C2C]/10 shadow-sm text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#E6F2F0] text-[#0F766E] flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">verified</span>
            </div>
            <div className="space-y-2">
              <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                Onboarding Details Received
              </h2>
              <p className="text-sm text-[#545454] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#2C2C2C]">{formData.name}</span>. Your brief and files for{' '}
                <span className="font-semibold text-[#2C2C2C]">{formData.company}</span> have been sent to{' '}
                <span className="font-semibold text-[#0F766E]">studio@okites.com</span>.
              </p>
            </div>
            <div className="p-4 bg-[#F7F4EE] rounded-xl text-xs text-[#545454] max-w-md mx-auto text-left space-y-1">
              <p className="font-semibold text-[#2C2C2C]">What Happens Next:</p>
              <p>• Our team reviews your assets and confirms your kickoff call within 24 hours.</p>
              <p>• Questions anytime? Write directly to studio@okites.com.</p>
            </div>
            <button
              onClick={() => {
                if (onSuccessReturn) onSuccessReturn();
                else if (onNavigate) onNavigate('home');
              }}
              className="px-6 py-2.5 rounded bg-[#0F766E] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#0c5c56] transition-colors cursor-pointer"
            >
              Return to Overview
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-8 sm:p-10 rounded-2xl bg-white border border-[#2C2C2C]/10 shadow-sm space-y-8"
          >
            {errorMsg && (
              <div className="p-3 rounded bg-red-50 text-red-700 text-xs border border-red-200">
                {errorMsg}
              </div>
            )}

            {/* Enterprise Information */}
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] block">
                01. Enterprise Credentials
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Apex Industrial"
                    className="w-full h-11 px-3.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                    Primary Point of Contact *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Bilal Haider"
                    className="w-full h-11 px-3.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="bilal@enterprise.com"
                    className="w-full h-11 px-3.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                    Contact Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full h-11 px-3.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                  />
                </div>
              </div>
            </div>

            {/* Scope Selection */}
            <div className="space-y-4 pt-4 border-t border-[#2C2C2C]/10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] block">
                02. Project Scope &amp; Deliverable Track
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  'Brand Strategy & Identity',
                  'Website Design & Development',
                  'AI-Powered Virtual Assistance',
                  'E-Commerce Store Solutions',
                  'Cinematic Video & VFX',
                  'Monthly Growth Retainer',
                ].map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setFormData({ ...formData, projectScope: scope })}
                    className={`p-3 rounded-lg border text-xs text-left transition-all ${
                      formData.projectScope === scope
                        ? 'bg-[#0F766E] text-white border-[#0F766E] font-medium'
                        : 'bg-white text-[#545454] border-[#2C2C2C]/10 hover:border-[#0F766E]/40'
                    }`}
                  >
                    {scope}
                  </button>
                ))}
              </div>
            </div>

            {/* Secure File Upload Zone */}
            <div className="space-y-4 pt-4 border-t border-[#2C2C2C]/10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] block">
                03. Secure Asset &amp; Brand Material Upload
              </span>
              <p className="text-xs text-[#545454]">
                Upload SVG/AI vector marks, high-resolution imagery, style guidelines, or product catalogs (Up to 25MB each).
              </p>

              <div className="border-2 border-dashed border-[#2C2C2C]/20 rounded-xl p-8 text-center bg-[#FCF9F8] hover:bg-[#F7F4EE] transition-colors relative">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isUploading}
                />
                <div className="space-y-2 pointer-events-none">
                  <span className="material-symbols-outlined text-3xl text-[#0F766E]">
                    cloud_upload
                  </span>
                  <p className="text-xs font-semibold text-[#2C2C2C]">
                    {isUploading ? 'Encrypting and uploading files...' : 'Drag & drop files here, or click to browse'}
                  </p>
                  <p className="text-[11px] text-[#545454]">
                    Supports PNG, JPG, PDF, SVG, AI, ZIP, EPS
                  </p>
                </div>
              </div>

              {/* Uploaded Files List */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-semibold text-[#2C2C2C] uppercase tracking-wider block">
                    Uploaded Files ({uploadedFiles.length}):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {uploadedFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-[#E6F2F0] border border-[#0F766E]/20 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <span className="material-symbols-outlined text-base text-[#0F766E]">
                            attachment
                          </span>
                          <span className="text-[#2C2C2C] font-medium truncate">
                            {file.originalName}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(idx)}
                          className="text-[#545454] hover:text-red-600 p-1"
                        >
                          <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Optional Cloud Link */}
              <div>
                <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                  Optional: External Cloud Folder (Figma / Google Drive / Dropbox link)
                </label>
                <input
                  type="url"
                  value={formData.cloudStorageLink}
                  onChange={(e) => setFormData({ ...formData, cloudStorageLink: e.target.value })}
                  placeholder="https://drive.google.com/drive/folders/..."
                  className="w-full h-11 px-3.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                />
              </div>

              {/* Strategic Objectives */}
              <div>
                <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                  Immediate Strategic Focus / Project Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.keyObjectives}
                  onChange={(e) => setFormData({ ...formData, keyObjectives: e.target.value })}
                  placeholder="Share any critical deadlines, target launch date, or specific market constraints..."
                  className="w-full p-3.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E] resize-none"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <span className="text-xs text-[#545454]">
                Protected under standard studio mutual NDA.
              </span>
              <button
                type="submit"
                disabled={isSubmitting || isUploading}
                className="px-8 py-3.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? 'Transmitting Package...' : 'Submit Onboarding Package'}
              </button>
            </div>
          </form>
        )}

        {user && userSubmissions.length > 0 && (
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-white border border-[#2C2C2C]/10 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#2C2C2C]/10 pb-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0F766E] block">
                  Synced Account Records
                </span>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C]">
                  Your Submitted Studio Briefs ({userSubmissions.length})
                </h3>
              </div>
              <span className="text-xs text-[#545454]">{user.email}</span>
            </div>

            <div className="space-y-3">
              {userSubmissions.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#FCF9F8] border border-[#2C2C2C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#2C2C2C]">
                        {item.recommendedPackage || item.stage}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#E6F2F0] text-[#0F766E]">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#545454] line-clamp-1">
                      {item.company ? `${item.company} — ` : ''}
                      {item.brief || item.disciplines?.join(', ')}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#545454] shrink-0">
                    {item.turnaround || item.timeline}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
