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

const clientSchema: Schema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  ssn: { type: String, required: true },
  dob: { type: Date, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true },
  },
  driverLicense: {
    number: { type: String, required: true },
    state: { type: String, required: true },
    issueDate: { type: Date, required: true },
    expirationDate: { type: Date, required: true },
  },
  familyMembers: [{
    relationship: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dob: { type: Date, required: true },
    ssn: { type: String, required: true },
  }],
  filings: [{
    year: { type: Number, required: true },
    status: { type: String, required: true },
    filedDate: { type: Date, required: true },
    notes: { type: String },
  }],
}, {
  timestamps: true
});

export const Client = mongoose.model<IClient>('Client', clientSchema);
