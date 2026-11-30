'use client';

// ─── Store Info Form ──────────────────────────────────────────────────────────
// Left-column form for collecting store information used in policy generation.
// Validates required fields only when the user clicks Generate.

import { useState } from 'react';
import { Store, Wand2 } from 'lucide-react';
import type { StoreInfo } from '@/app/lib/policies';
import { AGENT_ENABLED } from '@/app/lib/agent';

const JURISDICTIONS = [
  'United States (California)',
  'United States (Other)',
  'European Union (GDPR)',
  'United Kingdom',
  'Canada',
  'Australia',
];

const INPUT_CLASS =
  'w-full h-10 px-3 bg-surface border border-border-subtle rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary focus:outline-none transition-shadow text-sm';

const INPUT_ERROR_CLASS =
  'w-full h-10 px-3 bg-surface border border-red-400 rounded-lg focus:ring-2 focus:ring-red-300 focus:border-red-400 focus:outline-none transition-shadow text-sm';

// ─── Validators ────────────────────────────────────────────────────────────────

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

// Validation rules: each required field can have a format check beyond emptiness
type ValidationRule = { key: keyof StoreInfo; label: string; validate?: (v: string) => string | null };

const VALIDATION_RULES: ValidationRule[] = [
  { key: 'storeName', label: 'Store Name' },
  {
    key: 'storeUrl',
    label: 'Website URL',
    validate: (v) => (isValidUrl(v) ? null : 'Please enter a valid URL (e.g. https://example.com)'),
  },
  {
    key: 'email',
    label: 'Support Email',
    validate: (v) => (EMAIL_RE.test(v) ? null : 'Please enter a valid email address'),
  },
];

interface StoreInfoFormProps {
  storeInfo: StoreInfo;
  onStoreInfoChange: (info: StoreInfo) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export default function StoreInfoForm({
  storeInfo,
  onStoreInfoChange,
  onGenerate,
  isLoading,
}: StoreInfoFormProps) {
  // Track validation errors per field — only populated after clicking Generate
  const [validationErrors, setValidationErrors] = useState<Partial<Record<keyof StoreInfo, string>>>({});

  const update = (field: keyof StoreInfo, value: string) => {
    onStoreInfoChange({ ...storeInfo, [field]: value });
    // Clear error for this field once user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleClickGenerate = () => {
    const errors: Partial<Record<keyof StoreInfo, string>> = {};

    for (const rule of VALIDATION_RULES) {
      const value = storeInfo[rule.key].trim();
      if (value === '') {
        errors[rule.key] = `${rule.label} is required`;
      } else if (rule.validate) {
        const formatError = rule.validate(value);
        if (formatError) errors[rule.key] = formatError;
      }
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    // All valid — clear any stale errors and generate
    setValidationErrors({});
    onGenerate();
  };

  const hasErrors = Object.keys(validationErrors).length > 0;

  return (
    <div id="store-form" className="bg-white border border-border-subtle rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-primary mb-6 flex items-center gap-2">
        <Store size={20} className="text-secondary" />
        1. Store Information
      </h2>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        {/* Store Name */}
        <div>
          <label className="block text-xs font-medium text-on-surface mb-1.5" htmlFor="store-name">
            Store Name <span className="text-red-500">*</span>
          </label>
          <input
            id="store-name"
            type="text"
            placeholder="e.g. Acme Corp"
            value={storeInfo.storeName}
            onChange={(e) => update('storeName', e.target.value)}
            className={validationErrors.storeName ? INPUT_ERROR_CLASS : INPUT_CLASS}
          />
          {validationErrors.storeName && (
            <p className="text-xs text-red-500 mt-1">{validationErrors.storeName}</p>
          )}
        </div>

        {/* Website URL */}
        <div>
          <label className="block text-xs font-medium text-on-surface mb-1.5" htmlFor="store-url">
            Website URL <span className="text-red-500">*</span>
          </label>
          <input
            id="store-url"
            type="url"
            placeholder="https://www.example.com"
            value={storeInfo.storeUrl}
            onChange={(e) => update('storeUrl', e.target.value)}
            className={validationErrors.storeUrl ? INPUT_ERROR_CLASS : INPUT_CLASS}
          />
          {validationErrors.storeUrl && (
            <p className="text-xs text-red-500 mt-1">{validationErrors.storeUrl}</p>
          )}
        </div>

        {/* Support Email */}
        <div>
          <label
            className="block text-xs font-medium text-on-surface mb-1.5"
            htmlFor="contact-email"
          >
            Support Email <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="support@example.com"
            value={storeInfo.email}
            onChange={(e) => update('email', e.target.value)}
            className={validationErrors.email ? INPUT_ERROR_CLASS : INPUT_CLASS}
          />
          {validationErrors.email && (
            <p className="text-xs text-red-500 mt-1">{validationErrors.email}</p>
          )}
        </div>

        {/* Jurisdiction */}
        <div>
          <label
            className="block text-xs font-medium text-on-surface mb-1.5"
            htmlFor="jurisdiction"
          >
            Governing Jurisdiction
          </label>
          <select
            id="jurisdiction"
            value={storeInfo.jurisdiction}
            onChange={(e) => update('jurisdiction', e.target.value)}
            className={`${INPUT_CLASS} text-on-surface`}
          >
            {JURISDICTIONS.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
        </div>

        {/* Return Address (Optional) */}
        <div>
          <label
            className="block text-xs font-medium text-on-surface mb-1.5"
            htmlFor="return-address"
          >
            Return Address <span className="text-text-muted font-normal">(Optional)</span>
          </label>
          <textarea
            id="return-address"
            placeholder="123 Commerce St..."
            rows={3}
            value={storeInfo.returnAddress}
            onChange={(e) => update('returnAddress', e.target.value)}
            className="w-full p-3 bg-surface border border-border-subtle rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary focus:outline-none transition-shadow resize-none text-sm"
          />
        </div>

        {/* Generate Button */}
        <button
          type="button"
          onClick={handleClickGenerate}
          disabled={isLoading}
          className="w-full h-11 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-gray-800 transition-colors mt-2 flex justify-center items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              {AGENT_ENABLED ? 'Generating with AI...' : 'Generating...'}
            </>
          ) : (
            <>
              <Wand2 size={16} />
              Generate Policy Text
            </>
          )}
        </button>

        {hasErrors && (
          <p className="text-xs text-red-500 text-center">
            Please correct the highlighted fields above
          </p>
        )}
      </form>
    </div>
  );
}
