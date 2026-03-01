import React, { useState } from 'react';
import { IFamilyMember } from '../types/client';
import { formatSSN, formatDateInput } from '../utils/formatters';

interface FamilyMemberFormProps {
  initialData?: IFamilyMember;
  onSubmit: (data: Partial<IFamilyMember>) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export const FamilyMemberForm: React.FC<FamilyMemberFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting,
}) => {
  const [formData, setFormData] = useState<Partial<IFamilyMember>>(
    initialData || {
      relationship: '',
      firstName: '',
      lastName: '',
      dob: '',
      ssn: '',
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'ssn') formattedValue = formatSSN(value);
    if (name === 'dob') formattedValue = formatDateInput(value);

    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">First Name</label>
          <input
            required
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Last Name</label>
          <input
            required
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Relationship</label>
        <select
          required
          name="relationship"
          value={formData.relationship}
          onChange={handleChange}
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
        >
          <option value="">Select Relationship</option>
          <option value="Spouse">Spouse</option>
          <option value="Child">Child</option>
          <option value="Parent">Parent</option>
          <option value="Sibling">Sibling</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">DOB (MM/DD/YYYY)</label>
          <input
            required
            name="dob"
            placeholder="MM/DD/YYYY"
            value={formData.dob}
            onChange={handleChange}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-mono"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">SSN (xxx-xx-xxxx)</label>
          <input
            required
            name="ssn"
            minLength={11}
            maxLength={11}
            placeholder="xxx-xx-xxxx"
            value={formData.ssn}
            onChange={handleChange}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-mono"
          />
          <p className="text-[10px] text-zinc-500">Must be exactly 9 digits</p>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 bg-zinc-800 text-zinc-300 rounded-xl hover:bg-zinc-700 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition-colors font-medium disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : 'Save Member'}
        </button>
      </div>
    </form>
  );
};
