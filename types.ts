
export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface User {
  id: string;
  username: string;
  password: string;
  role: Role;
}

export interface Contact {
  id: string;
  name: string;
  address: string;
  fatherName: string;
  cast: string;
  mobileNumber: string;
  otherDetails: string;
}
