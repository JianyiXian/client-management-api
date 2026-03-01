import mongoose, { Schema, Document } from 'mongoose';

export interface IFamilyMember {
  _id?: string;
  relationship: string;
  firstName: string;
  lastName: string;
  dob: Date;
  ssn: string;
}

export interface IFiling {
  year: number;
  status: string;
  filedDate: Date;
  notes?: string;
}

export interface IClient extends Document {
  firstName: string;
  lastName: string;
  ssn: string;
  dob: Date;
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  driverLicense: {
    number: string;
    state: string;
    issueDate: Date;
    expirationDate: Date;
  };
  familyMembers: IFamilyMember[];
  filings: IFiling[];
  createdAt: Date;
  updatedAt: Date;
}

const ssnSetter = (val: string) => {
  const digits = val.replace(/\D/g, '');
  if (digits.length !== 9) {
    // Mongoose validation will catch this if we use a validator, 
    // but throwing here prevents formatting incorrect data.
    return val; 
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
};

const phoneSetter = (val: string) => {
  const digits = val.replace(/\D/g, '');
  if (digits.length !== 10) {
    return val;
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
};

const dateSetter = (val: any) => {
  if (typeof val === 'string') {
    const digits = val.replace(/\D/g, '');
    if (digits.length === 8) {
      const month = parseInt(digits.slice(0, 2)) - 1;
      const day = parseInt(digits.slice(2, 4));
      const year = parseInt(digits.slice(4, 8));
      const date = new Date(year, month, day);
      if (!isNaN(date.getTime())) return date;
    }
  }
  return val;
};

const clientSchema: Schema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  ssn: { 
    type: String, 
    required: true,
    unique: true,
    set: ssnSetter,
    validate: {
      validator: (v: string) => /^\d{3}-\d{2}-\d{4}$/.test(v),
      message: (props: any) => `SSN "${props.value}" is invalid. It must be exactly 9 digits.`
    }
  },
  dob: { type: Date, required: true, set: dateSetter },
  phone: { 
    type: String, 
    required: true,
    set: phoneSetter,
    validate: {
      validator: (v: string) => /^\d{3}-\d{3}-\d{4}$/.test(v),
      message: (props: any) => `Phone number "${props.value}" is invalid. It must be exactly 10 digits.`
    }
  },
  email: { type: String, required: true },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true },
  },
  driverLicense: {
    number: { type: String, required: true },
    state: { type: String, required: true },
    issueDate: { type: Date, required: true, set: dateSetter },
    expirationDate: { type: Date, required: true, set: dateSetter },
  },
  familyMembers: [{
    relationship: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dob: { type: Date, required: true, set: dateSetter },
    ssn: { 
      type: String, 
      required: true,
      set: ssnSetter,
      validate: {
        validator: (v: string) => /^\d{3}-\d{2}-\d{4}$/.test(v),
        message: (props: any) => `Family member SSN "${props.value}" is invalid. It must be exactly 9 digits.`
      }
    },
  }],
  filings: [{
    year: { type: Number, required: true },
    status: { type: String, required: true },
    filedDate: { type: Date, required: true, set: dateSetter },
    notes: { type: String },
  }],
}, {
  timestamps: true,
  toJSON: {
    transform: (doc, ret: any) => {
      // Format dates for frontend display
      const formatDate = (d: any) => {
        if (!d) return d;
        const dateObj = d instanceof Date ? d : new Date(d);
        if (isNaN(dateObj.getTime())) return d;
        const month = String(dateObj.getMonth() + 1).padStart(2, '0');
        const day = String(dateObj.getDate()).padStart(2, '0');
        const year = dateObj.getFullYear();
        return `${month}/${day}/${year}`;
      };

      if (ret.dob) ret.dob = formatDate(ret.dob);
      if (ret.driverLicense) {
        if (ret.driverLicense.issueDate) ret.driverLicense.issueDate = formatDate(ret.driverLicense.issueDate);
        if (ret.driverLicense.expirationDate) ret.driverLicense.expirationDate = formatDate(ret.driverLicense.expirationDate);
      }
      
      if (ret.familyMembers) {
        ret.familyMembers = ret.familyMembers.map((m: any) => ({
          ...m,
          dob: formatDate(m.dob)
        }));
      }

      if (ret.filings) {
        ret.filings = ret.filings.map((f: any) => ({
          ...f,
          filedDate: formatDate(f.filedDate)
        }));
      }

      return ret;
    }
  }
});

export const Client = mongoose.model<IClient>('Client', clientSchema);
