export interface IFamilyMember {
  _id?: string;
  relationship: string;
  firstName: string;
  lastName: string;
  dob: string;
  ssn: string;
}

export interface IFiling {
  _id?: string;
  year: number;
  status: string;
  filedDate: string;
  notes?: string;
}

export interface IClient {
  _id?: string;
  firstName: string;
  lastName: string;
  ssn: string;
  dob: string;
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
    issueDate: string;
    expirationDate: string;
  };
  familyMembers: IFamilyMember[];
  filings: IFiling[];
  createdAt?: string;
  updatedAt?: string;
}
