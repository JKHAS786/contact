
import React, { useState, useEffect } from 'react';
import { Contact } from '../types';

type ContactFormData = Omit<Contact, 'id'>;

interface ContactFormProps {
  onSubmit: (data: ContactFormData | Contact) => void;
  onCancel: () => void;
  initialData?: Contact | null;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    address: '',
    fatherName: '',
    cast: '',
    mobileNumber: '',
    otherDetails: '',
  });

  const isEditing = !!initialData;

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        address: initialData.address,
        fatherName: initialData.fatherName,
        cast: initialData.cast,
        mobileNumber: initialData.mobileNumber,
        otherDetails: initialData.otherDetails,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && initialData) {
        onSubmit({ ...formData, id: initialData.id });
    } else {
        onSubmit(formData);
    }
  };

  const inputClass = "shadow-sm appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 mb-6">
        <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">{isEditing ? 'Edit Contact' : 'Add New Contact'}</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className={inputClass} />
                </div>
                <div>
                    <label htmlFor="fatherName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Father's Name</label>
                    <input type="text" name="fatherName" id="fatherName" value={formData.fatherName} onChange={handleChange} required className={inputClass} />
                </div>
                <div>
                    <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Mobile Number</label>
                    <input type="tel" name="mobileNumber" id="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required className={inputClass} />
                </div>
                <div>
                    <label htmlFor="cast" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Cast</label>
                    <input type="text" name="cast" id="cast" value={formData.cast} onChange={handleChange} required className={inputClass} />
                </div>
            </div>
            <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
                <textarea name="address" id="address" value={formData.address} onChange={handleChange} rows={3} required className={inputClass}></textarea>
            </div>
            <div>
                <label htmlFor="otherDetails" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Other Details</label>
                <textarea name="otherDetails" id="otherDetails" value={formData.otherDetails} onChange={handleChange} rows={4} className={inputClass}></textarea>
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-gray-200 font-bold py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
                    Cancel
                </button>
                <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    {isEditing ? 'Update Contact' : 'Save Contact'}
                </button>
            </div>
        </form>
    </div>
  );
};

export default ContactForm;
