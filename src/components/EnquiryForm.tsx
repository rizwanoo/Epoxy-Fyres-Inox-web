import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Paperclip, X } from 'lucide-react';
import { BorderlessCta } from './BorderlessCta';
import { BRAND_PROFILE } from '../data/flooringData';

interface PhotoPreview {
  name: string;
  dataUrl: string;
}

interface SubmissionResult {
  status: 'sent' | 'pending_smtp_config';
  referenceId: string;
  message: string;
}

export const EnquiryForm: React.FC = () => {
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [flooringType, setFlooringType] = useState<string>('Metallic Epoxy');
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [areaSqm, setAreaSqm] = useState('');
  const [description, setDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);

  const fetchToken = async () => {
    try {
      const res = await fetch('/api/csrf-token');
      if (res.ok) {
        const data = (await res.json()) as { token?: string };
        if (data.token) setCsrfToken(data.token);
      }
    } catch {
      // Handled gracefully on submit if unavailable
    }
  };

  useEffect(() => {
    fetchToken();
  }, []);

  const handlePhotoSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const nextErrors = { ...fieldErrors };
    delete nextErrors.photos;

    if (photos.length + files.length > 3) {
      setFieldErrors({ ...nextErrors, photos: 'Maximum of 3 project photographs allowed.' });
      event.target.value = '';
      return;
    }

    const loaded: PhotoPreview[] = [];
    for (const file of files) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setFieldErrors({ ...nextErrors, photos: 'Please upload JPEG, PNG, or WebP images only.' });
        event.target.value = '';
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setFieldErrors({ ...nextErrors, photos: 'Each photograph must be under 2 MB.' });
        event.target.value = '';
        return;
      }
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      loaded.push({ name: file.name, dataUrl });
    }

    setFieldErrors(nextErrors);
    setPhotos((prev) => [...prev, ...loaded]);
    event.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateClientSide = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    if (!/^[+0-9()\-\s]{6,30}$/.test(phone.trim())) errors.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
    if (location.trim().length < 2) errors.location = 'Please enter your project city or region.';
    if (!areaSqm || Number.isNaN(Number(areaSqm)) || Number(areaSqm) <= 0) {
      errors.areaSqm = 'Enter approximate floor area in m² (greater than 0).';
    }
    if (description.trim().length < 10) {
      errors.description = 'Please describe your concrete surface and goals (min 10 characters).';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmissionResult(null);

    if (!validateClientSide()) {
      setFormError('Please correct the highlighted fields below.');
      return;
    }

    setIsSubmitting(true);
    try {
      let activeToken = csrfToken;
      if (!activeToken) {
        const tokenRes = await fetch('/api/csrf-token');
        if (tokenRes.ok) {
          const tokenData = (await tokenRes.json()) as { token?: string };
          activeToken = tokenData.token || '';
          setCsrfToken(activeToken);
        }
      }

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': activeToken,
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          location: location.trim(),
          flooringType,
          propertyType,
          areaSqm: areaSqm.trim(),
          description: description.trim(),
          companyWebsite,
          photos,
        }),
      });

      const data = (await response.json()) as {
        status?: 'sent' | 'pending_smtp_config';
        referenceId?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error || 'Unable to process enquiry. Please try again.');
        if (response.status === 403) {
          await fetchToken();
        }
        return;
      }

      setSubmissionResult({
        status: data.status || 'pending_smtp_config',
        referenceId: data.referenceId || 'EFI-VERIFIED',
        message: data.message || 'Enquiry validated.',
      });
    } catch {
      setFormError('Network error while submitting enquiry. Please check your connection or message @epoxyfyresinox on Instagram.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full bg-transparent border-b border-[#B9C2CB] focus:border-[#2459A6] py-3 text-sm sm:text-base text-[#1E2730] placeholder:text-[#77838F]/75 focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputBaseClass}
          />
          {fieldErrors.fullName && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
            Phone *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Contact phone number"
            className={inputBaseClass}
          />
          {fieldErrors.phone && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
            Email *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className={inputBaseClass}
          />
          {fieldErrors.email && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="location" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
            Project Location *
          </label>
          <input
            id="location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City / Suburb / Region"
            className={inputBaseClass}
          />
          {fieldErrors.location && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.location}</p>}
        </div>

        <div>
          <label htmlFor="flooringType" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
            Flooring Type *
          </label>
          <select
            id="flooringType"
            value={flooringType}
            onChange={(e) => setFlooringType(e.target.value)}
            className={`${inputBaseClass} cursor-pointer`}
          >
            {BRAND_PROFILE.suppliedServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {fieldErrors.flooringType && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.flooringType}</p>}
        </div>

        <div>
          <span className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F] mb-3">
            Environment *
          </span>
          <div className="flex items-center gap-8 py-1.5">
            {(['Residential', 'Commercial'] as const).map((option) => (
              <label key={option} className="inline-flex items-center gap-2.5 cursor-pointer text-sm sm:text-base text-[#1E2730]">
                <input
                  type="radio"
                  name="propertyType"
                  value={option}
                  checked={propertyType === option}
                  onChange={() => setPropertyType(option)}
                  className="w-4 h-4 accent-[#2459A6]"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {fieldErrors.propertyType && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.propertyType}</p>}
        </div>

        <div>
          <label htmlFor="areaSqm" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
            Approximate Floor Area (m²) *
          </label>
          <input
            id="areaSqm"
            type="number"
            min="1"
            step="any"
            required
            value={areaSqm}
            onChange={(e) => setAreaSqm(e.target.value)}
            placeholder="e.g. 65"
            className={`${inputBaseClass} tabular-nums`}
          />
          {fieldErrors.areaSqm && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.areaSqm}</p>}
        </div>

        <div>
          <label htmlFor="projectPhotos" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
            Optional Project Photographs (Max 3, under 2 MB each)
          </label>
          <label
            htmlFor="projectPhotos"
            className="mt-2.5 inline-flex items-center gap-2 text-sm font-medium text-[#2459A6] hover:text-[#1E2730] cursor-pointer py-1.5"
          >
            <Paperclip className="w-4 h-4" aria-hidden="true" />
            <span>Attach concrete slab or space photographs</span>
          </label>
          <input
            id="projectPhotos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handlePhotoSelect}
            className="sr-only"
          />
          {fieldErrors.photos && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.photos}</p>}
        </div>
      </div>

      {photos.length > 0 && (
        <div className="flex flex-wrap gap-6 pt-2">
          {photos.map((photo, index) => (
            <div key={`${photo.name}-${index}`} className="flex items-center gap-3">
              <img
                src={photo.dataUrl}
                alt={photo.name}
                className="w-16 h-12 object-cover bg-[#EDF1F4]"
              />
              <div className="text-xs text-[#303B46]">
                <p className="max-w-[140px] truncate font-medium">{photo.name}</p>
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="inline-flex items-center gap-1 text-[#77838F] hover:text-red-700 mt-0.5"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div>
        <label htmlFor="description" className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#77838F]">
          Project Description *
        </label>
        <textarea
          id="description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe existing floor condition, desired finish (e.g. metallic epoxy or diamond polished concrete), and target timeline..."
          className={`${inputBaseClass} resize-y`}
        />
        {fieldErrors.description && <p className="text-xs text-red-700 mt-1.5">{fieldErrors.description}</p>}
      </div>

      {formError && (
        <div role="alert" className="py-3 border-t border-b border-red-300 text-sm text-red-800">
          {formError}
        </div>
      )}

      {submissionResult && (
        <div
          role="status"
          className="py-5 border-t border-b border-[#2459A6]/40 bg-[#EDF1F4]/60 px-4 space-y-2"
        >
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1E2730]">
            {submissionResult.status === 'sent' ? (
              <CheckCircle2 className="w-4 h-4 text-[#2459A6] shrink-0" aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 text-[#2459A6] shrink-0" aria-hidden="true" />
            )}
            <span>
              {submissionResult.status === 'sent'
                ? `Enquiry Transmitted · Reference ${submissionResult.referenceId}`
                : `Validated & Logged · Reference ${submissionResult.referenceId} (SMTP Email Configuration Pending)`}
            </span>
          </div>
          <p className="text-sm text-[#303B46] leading-relaxed">{submissionResult.message}</p>
          <div className="pt-1">
            <BorderlessCta
              label="MESSAGE @EPOXYFYRESINOX ON INSTAGRAM"
              href={BRAND_PROFILE.instagramUrl}
              external
              tone="cobalt"
            />
          </div>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <BorderlessCta
          type="submit"
          label={isSubmitting ? 'VALIDATING ENQUIRY...' : 'SUBMIT PROJECT ENQUIRY'}
          tone="cobalt"
          disabled={isSubmitting}
        />
        <p className="text-xs text-[#77838F]">
          Protected by CSRF token validation, rate limiting, and configurable SMTP transport.
        </p>
      </div>
    </form>
  );
};
