import React, { useState, useCallback } from 'react';
import { User, Contact, Role } from './types';
import { MOCK_USERS, MOCK_CONTACTS } from './constants';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import Header from './components/Header';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [contacts, setContacts] = useState<Contact[]>(MOCK_CONTACTS);

  const handleLogin = useCallback((username: string, password: string): boolean => {
    const user = MOCK_USERS.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    alert('Invalid credentials. Try "admin"/"admin" or "user"/"userpassword".');
    return false;
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const addContact = (contact: Omit<Contact, 'id'>) => {
    const newContact: Contact = {
      ...contact,
      id: `c${new Date().getTime()}`,
    };
    setContacts(prevContacts => [newContact, ...prevContacts]);
  };

  const updateContact = (updatedContact: Contact) => {
    setContacts(prevContacts =>
      prevContacts.map(c => (c.id === updatedContact.id ? updatedContact : c))
    );
  };

  const deleteContact = (contactId: string) => {
    setContacts(prevContacts => prevContacts.filter(c => c.id !== contactId));
  };

  const renderContent = () => {
    if (!currentUser) {
      return <Login onLogin={handleLogin} />;
    }

    switch (currentUser.role) {
      case Role.ADMIN:
        return (
          <AdminDashboard
            contacts={contacts}
            onAddContact={addContact}
            onUpdateContact={updateContact}
            onDeleteContact={deleteContact}
          />
        );
      case Role.USER:
        return <UserDashboard contacts={contacts} />;
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header user={currentUser} onLogout={handleLogout} />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;