
import React, { useState } from 'react';
import { Contact } from '../types';
import ContactForm from './ContactForm';
import ContactTable from './ContactTable';
import { PlusIcon } from './icons';

interface AdminDashboardProps {
  contacts: Contact[];
  onAddContact: (contact: Omit<Contact, 'id'>) => void;
  onUpdateContact: (contact: Contact) => void;
  onDeleteContact: (contactId: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ contacts, onAddContact, onUpdateContact, onDeleteContact }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setIsFormOpen(true);
  };

  const handleDelete = (contactId: string) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      onDeleteContact(contactId);
    }
  };

  const handleFormSubmit = (contactData: Omit<Contact, 'id'> | Contact) => {
    if ('id' in contactData) {
      onUpdateContact(contactData);
    } else {
      onAddContact(contactData);
    }
    closeForm();
  };

  const openNewForm = () => {
    setEditingContact(null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingContact(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Admin Dashboard</h2>
        <button
          onClick={openNewForm}
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-indigo-600 text-white hover:bg-indigo-700 h-10 px-4 py-2"
        >
          <PlusIcon className="mr-2 h-4 w-4" />
          Add New Contact
        </button>
      </div>

      {isFormOpen && (
        <ContactForm
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
          initialData={editingContact}
        />
      )}

      <ContactTable
        contacts={contacts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default AdminDashboard;
