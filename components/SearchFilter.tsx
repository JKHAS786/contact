
import React, { useState, useEffect } from 'react';
import { SearchIcon } from './icons';

interface SearchFilterProps {
  onSearchChange: (search: { name: string; fatherName: string; mobileNumber: string; }) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ onSearchChange }) => {
  const [name, setName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange({ name, fatherName, mobileNumber });
    }, 300); // Debounce search

    return () => {
      clearTimeout(handler);
    };
  }, [name, fatherName, mobileNumber, onSearchChange]);

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="search-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Search by Name
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="search-name"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-md py-2"
              placeholder="e.g. Aarav Sharma"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label htmlFor="search-father" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Search by Father's Name
          </label>
           <div className="mt-1 relative rounded-md shadow-sm">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="search-father"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-md py-2"
              placeholder="e.g. Rohan Sharma"
              value={fatherName}
              onChange={e => setFatherName(e.target.value)}
            />
           </div>
        </div>
        <div>
          <label htmlFor="search-mobile" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Search by Mobile Number
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="tel"
              id="search-mobile"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 rounded-md py-2"
              placeholder="e.g. 9876543210"
              value={mobileNumber}
              onChange={e => setMobileNumber(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
