import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Save, User, MapPin, CreditCard, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { IClient } from '../types/client';
import { formatSSN, formatPhone, formatDateInput } from '../utils/formatters';

export const ClientFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState<Partial<IClient>>({
    firstName: '',
    lastName: '',
    ssn: '',
    dob: '',
    phone: '',
    email: '',
    address: { street: '', city: '', state: '', zip: '' },
    driverLicense: { number: '', state: '', issueDate: '', expirationDate: '' },
    familyMembers: [],
    filings: [],
  });

  useEffect(() => {
    if (isEdit) {
      api.getClient(id)
        .then(setFormData)
        .catch(err => setError(err.message))
        .finally(() => setIsLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'ssn') formattedValue = formatSSN(value);
    if (name === 'phone') formattedValue = formatPhone(value);
    if (name === 'dob') formattedValue = formatDateInput(value);

    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof IClient] as any),
          [child]: formattedValue
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: formattedValue }));
    }
  };

  const handleDLChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;
    if (name === 'issueDate' || name === 'expirationDate') {
      formattedValue = formatDateInput(value);
    }
    setFormData(prev => ({
      ...prev,
      driverLicense: {
        ...prev.driverLicense!,
        [name]: formattedValue
      }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');
    try {
      if (isEdit) {
        await api.updateClient(id, formData);
      } else {
        await api.createClient(formData);
      }
      navigate(isEdit ? `/clients/${id}` : '/');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl"
        >
          <div className="p-8 border-b border-zinc-800 bg-zinc-900/50">
            <h1 className="text-3xl font-bold tracking-tight">
              {isEdit ? 'Edit Client' : 'Add New Client'}
            </h1>
            <p className="text-zinc-400 mt-2">Enter the client's information below.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-10">
            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Basic Info */}
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-emerald-500 font-semibold uppercase tracking-wider text-xs">
                <User className="w-4 h-4" />
                Basic Information
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">First Name</label>
                  <input required name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Last Name</label>
                  <input required name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Email</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Phone</label>
                  <input required name="phone" minLength={12} maxLength={12} placeholder="xxx-xxx-xxxx" value={formData.phone} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none font-mono" />
                  <p className="text-[10px] text-zinc-500 px-1">Must be exactly 10 digits (xxx-xxx-xxxx)</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">SSN</label>
                  <input required name="ssn" minLength={11} maxLength={11} placeholder="xxx-xx-xxxx" value={formData.ssn} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none font-mono" />
                  <p className="text-[10px] text-zinc-500 px-1">Must be exactly 9 digits (xxx-xx-xxxx)</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">DOB</label>
                  <input required name="dob" value={formData.dob} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none font-mono" />
                </div>
              </div>
            </section>

            {/* Address */}
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-emerald-500 font-semibold uppercase tracking-wider text-xs">
                <MapPin className="w-4 h-4" />
                Address
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Street</label>
                <input required name="address.street" value={formData.address?.street} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">City</label>
                  <input required name="address.city" value={formData.address?.city} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">State</label>
                  <input required name="address.state" value={formData.address?.state} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Zip</label>
                  <input required name="address.zip" value={formData.address?.zip} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
              </div>
            </section>

            {/* Driver License */}
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-emerald-500 font-semibold uppercase tracking-wider text-xs">
                <CreditCard className="w-4 h-4" />
                Driver License
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">License Number</label>
                  <input required name="number" value={formData.driverLicense?.number} onChange={handleDLChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">State</label>
                  <input required name="state" value={formData.driverLicense?.state} onChange={handleDLChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Issue Date</label>
                  <input required name="issueDate" value={formData.driverLicense?.issueDate} onChange={handleDLChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none font-mono" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Expiration Date</label>
                  <input required name="expirationDate" value={formData.driverLicense?.expirationDate} onChange={handleDLChange} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-100 focus:ring-2 focus:ring-emerald-500/50 outline-none font-mono" />
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800 flex justify-end gap-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2.5 bg-zinc-800 text-zinc-300 rounded-xl hover:bg-zinc-700 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-8 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition-colors font-semibold flex items-center gap-2 shadow-lg shadow-emerald-900/20 disabled:opacity-50"
              >
                {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                {isEdit ? 'Update Client' : 'Save Client'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
