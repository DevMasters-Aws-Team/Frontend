import React, { useState } from 'react';
import { X, Plus, Check, AlertTriangle, Server, Wifi, WifiOff, Loader2 } from 'lucide-react';

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onServiceAdded: (service: any) => void;
}

interface FormData {
  title: string;
  name: string;
  endpoint: string;
  baseUrl: string;
  logGroup: string;
}

interface ValidationState {
  status: 'idle' | 'validating' | 'valid' | 'invalid';
  message: string;
  suggestion: string;
  statusCode?: number;
  latencyMs?: number;
}

export const AddServiceModal: React.FC<AddServiceModalProps> = ({ isOpen, onClose, onServiceAdded }) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    name: '',
    endpoint: '',
    baseUrl: 'http://localhost:8000',
    logGroup: '',
  });
  const [validation, setValidation] = useState<ValidationState>({
    status: 'idle',
    message: '',
    suggestion: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleValidateEndpoint = async () => {
    if (!formData.endpoint) {
      setValidation({ status: 'invalid', message: 'Endpoint is required', suggestion: 'Enter an endpoint path' });
      return;
    }

    setValidation({ status: 'validating', message: 'Validating endpoint...', suggestion: '' });

    try {
      const response = await fetch('/api/services/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: formData.endpoint,
          baseUrl: formData.baseUrl || undefined,
        }),
      });

      const data = await response.json();
      
      setValidation({
        status: data.reachable ? 'valid' : 'invalid',
        message: data.message,
        suggestion: data.suggestion,
        statusCode: data.statusCode,
        latencyMs: data.latencyMs,
      });
    } catch (err) {
      setValidation({
        status: 'invalid',
        message: 'Failed to validate endpoint',
        suggestion: 'Check if backend is running',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || !formData.name || !formData.endpoint) {
      setError('Title, name, and endpoint are required');
      return;
    }

    // Validate name format (alphanumeric + hyphens)
    if (!/^[a-z0-9-]+$/.test(formData.name)) {
      setError('Name must be lowercase alphanumeric with hyphens only');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          name: formData.name,
          endpoint: formData.endpoint,
          baseUrl: formData.baseUrl || undefined,
          logGroup: formData.logGroup || undefined,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || 'Failed to add service');
      }

      const data = await response.json();
      
      // Notify parent component
      onServiceAdded(data.service);
      
      // Reset form
      setFormData({ title: '', name: '', endpoint: '', baseUrl: 'http://localhost:8000', logGroup: '' });
      setValidation({ status: 'idle', message: '', suggestion: '' });
      
      // Close modal
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add service');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getValidationIcon = () => {
    switch (validation.status) {
      case 'validating':
        return <Loader2 className="w-4 h-4 text-kiro-purple animate-spin" />;
      case 'valid':
        return <Check className="w-4 h-4 text-kiro-success" />;
      case 'invalid':
        return <AlertTriangle className="w-4 h-4 text-kiro-danger" />;
      default:
        return <Wifi className="w-4 h-4 text-kiro-muted" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-kiro-surface border border-kiro-border rounded-xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-kiro-border">
          <div className="flex items-center gap-3">
            <Plus className="w-5 h-5 text-kiro-success" />
            <h2 className="text-lg font-bold text-white">Add New Microservice</h2>
          </div>
          <button onClick={onClose} className="text-kiro-muted hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Service Name */}
          <div>
            <label className="block text-xs text-kiro-muted mb-1">Service Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value.toLowerCase() })}
              placeholder="payment-service"
              className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none font-mono"
              required
            />
            <p className="text-[10px] text-kiro-muted mt-1">Lowercase with hyphens (e.g., user-service)</p>
          </div>

          {/* Display Title */}
          <div>
            <label className="block text-xs text-kiro-muted mb-1">Display Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Payment Processing Service"
              className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none"
              required
            />
          </div>

          {/* Endpoint */}
          <div>
            <label className="block text-xs text-kiro-muted mb-1">Endpoint Path *</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.endpoint}
                onChange={(e) => setFormData({ ...formData, endpoint: e.target.value })}
                placeholder="/api/v1/payments/process"
                className="flex-1 px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none font-mono"
                required
              />
              <button
                type="button"
                onClick={handleValidateEndpoint}
                disabled={validation.status === 'validating'}
                className="px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm hover:bg-kiro-hover transition-all flex items-center gap-2"
              >
                {getValidationIcon()}
                <span className="hidden sm:inline">Validate</span>
              </button>
            </div>
          </div>

          {/* Validation Result */}
          {validation.status !== 'idle' && validation.status !== 'validating' && (
            <div className={`p-3 rounded-lg border ${
              validation.status === 'valid' 
                ? 'bg-kiro-success/10 border-kiro-success/30' 
                : 'bg-kiro-danger/10 border-kiro-danger/30'
            }`}>
              <div className="flex items-start gap-2">
                {validation.status === 'valid' ? (
                  <Check className="w-4 h-4 text-kiro-success mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-kiro-danger mt-0.5" />
                )}
                <div>
                  <p className={`text-sm font-medium ${
                    validation.status === 'valid' ? 'text-kiro-success' : 'text-kiro-danger'
                  }`}>
                    {validation.message}
                  </p>
                  {validation.suggestion && (
                    <p className="text-xs text-kiro-muted mt-1">{validation.suggestion}</p>
                  )}
                  {validation.statusCode && (
                    <p className="text-xs text-kiro-muted mt-1">
                      HTTP {validation.statusCode} • {validation.latencyMs}ms
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Base URL (Optional) */}
          <div>
            <label className="block text-xs text-kiro-muted mb-1">Base URL (Optional)</label>
            <input
              type="text"
              value={formData.baseUrl}
              onChange={(e) => setFormData({ ...formData, baseUrl: e.target.value })}
              placeholder="http://localhost:8000"
              className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none font-mono"
            />
            <p className="text-[10px] text-kiro-muted mt-1">Leave empty if using same backend</p>
          </div>

          {/* CloudWatch Log Group (Optional) */}
          <div>
            <label className="block text-xs text-kiro-muted mb-1">CloudWatch Log Group (Optional)</label>
            <input
              type="text"
              value={formData.logGroup}
              onChange={(e) => setFormData({ ...formData, logGroup: e.target.value })}
              placeholder="/ecs/production/payment-service"
              className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none font-mono"
            />
            <p className="text-[10px] text-kiro-muted mt-1">For AWS integration - logs will be fetched from here</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-kiro-danger/10 border border-kiro-danger/30 rounded-lg">
              <p className="text-sm text-kiro-danger">{error}</p>
            </div>
          )}

          {/* Info Box */}
          <div className="p-3 bg-kiro-card border border-kiro-border rounded-lg">
            <div className="flex items-start gap-2">
              <Server className="w-4 h-4 text-kiro-muted mt-0.5" />
              <div className="text-xs text-kiro-muted space-y-1">
                <p>• Service will appear in dashboard after adding</p>
                <p>• Configure CloudWatch Log Group for log collection</p>
                <p>• Ensure service sends structured JSON logs</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-kiro-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-kiro-muted hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || validation.status === 'validating'}
              className="px-4 py-2 bg-kiro-success text-white rounded-lg text-sm font-medium hover:bg-kiro-success/80 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add Service
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
