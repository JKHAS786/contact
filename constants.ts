
import { User, Contact, Role } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', username: 'admin', password: 'admin', role: Role.ADMIN },
  { id: '2', username: 'user', password: 'userpassword', role: Role.USER },
];

export const MOCK_CONTACTS: Contact[] = [
  {
    id: 'c1',
    name: 'Aarav Sharma',
    address: '123 Anjali Apartments, Mumbai',
    fatherName: 'Rohan Sharma',
    cast: 'Brahmin',
    mobileNumber: '9876543210',
    otherDetails: 'Met at the annual tech conference. Interested in our services.',
  },
  {
    id: 'c2',
    name: 'Diya Patel',
    address: '456 Gulmohar Park, Delhi',
    fatherName: 'Sanjay Patel',
    cast: 'Kshatriya',
    mobileNumber: '8765432109',
    otherDetails: 'Referred by an existing client. Follow up next week.',
  },
  {
    id: 'c3',
    name: 'Vivaan Singh',
    address: '789 Lotus Boulevard, Bangalore',
    fatherName: 'Vikram Singh',
    cast: 'Vaishya',
    mobileNumber: '7654321098',
    otherDetails: 'Needs a custom quote for a bulk order.',
  },
  {
    id: 'c4',
    name: 'Isha Gupta',
    address: '101 Rose Gardens, Chennai',
    fatherName: 'Alok Gupta',
    cast: 'Shudra',
    mobileNumber: '6543210987',
    otherDetails: 'Long-time customer, very reliable.',
  },
   {
    id: 'c5',
    name: 'Arjun Reddy',
    address: '212 Deccan Heights, Hyderabad',
    fatherName: 'Prakash Reddy',
    cast: 'Other',
    mobileNumber: '9123456789',
    otherDetails: 'New lead from the marketing campaign.',
  },
];
