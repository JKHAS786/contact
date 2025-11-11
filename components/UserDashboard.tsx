
import React, { useState, useMemo } from 'react';
import { Contact } from '../types';
import ContactTable from './ContactTable';
import SearchFilter from './SearchFilter';

interface UserDashboardProps {
  contacts: Contact[];
}

const UserDashboard: React.FC<UserDashboardProps> = ({ contacts }) => {
  const [search, setSearch] = useState({ name: '', fatherName: '', mobileNumber: '' });

  const filteredContacts = useMemo(() => {
    return contacts.filter(contact => {
      const nameMatch = contact.name.toLowerCase().includes(search.name.toLowerCase());
      const fatherNameMatch = contact.fatherName.toLowerCase().includes(search.fatherName.toLowerCase());
      const mobileMatch = contact.mobileNumber.includes(search.mobileNumber);
      return nameMatch && fatherNameMatch && mobileMatch;
    });
  }, [contacts, search]);

  return (
    <div className="space-y-6">
       <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Contact Directory</h2>
      <SearchFilter onSearchChange={setSearch} />
      <ContactTable contacts={filteredContacts} />
    </div>
  );
};

export default UserDashboard;
