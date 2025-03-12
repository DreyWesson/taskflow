// src/components/core/DelegationManager.jsx
import React, { useState, useEffect } from 'react';
import { useUserRole } from '../../context/UserRoleContext';
import { Modal } from './EditModals/Modal';

const DelegationManager = ({ isOpen, onClose, sectionId, sectionName }) => {
  const { delegateAccess, revokeAccess } = useUserRole();
  const [email, setEmail] = useState('');
  const [delegations, setDelegations] = useState([]);
  const [delegationLink, setDelegationLink] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Fetch existing delegations when the modal opens
  useEffect(() => {
    if (isOpen) {
      fetchDelegations();
    }
  }, [isOpen, sectionId]);
  
  const fetchDelegations = async () => {
    setIsLoading(true);
    try {
      // In a real app, this would be an API call
      // const response = await fetch(`/api/delegations?sectionId=${sectionId}`);
      // const data = await response.json();
      // setDelegations(data);
      
      // For demo, set mock delegations
      setTimeout(() => {
        setDelegations([
          { id: 1, email: 'vendor@example.com', sectionId, createdAt: '2023-10-15T12:00:00Z' },
          { id: 2, email: 'friend@example.com', sectionId, createdAt: '2023-10-20T14:30:00Z' }
        ]);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching delegations:', error);
      setIsLoading(false);
    }
  };
  
  const handleDelegate = async () => {
    if (!email) {
      setMessage('Please enter an email address');
      return;
    }
    
    if (!email.includes('@')) {
      setMessage('Please enter a valid email address');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const result = await delegateAccess(email, [sectionId]);
      
      if (result.success) {
        setDelegationLink(result.delegationLink);
        setMessage(result.message);
        setEmail('');
        
        // Add the new delegation to the list
        const newDelegation = {
          id: Date.now(), // temporary ID
          email,
          sectionId,
          createdAt: new Date().toISOString()
        };
        
        setDelegations([...delegations, newDelegation]);
      } else {
        setMessage(result.message);
      }
    } catch (error) {
      setMessage('An error occurred while delegating access');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRevoke = async (delegationId, email) => {
    setIsLoading(true);
    
    try {
      const result = await revokeAccess(delegationId, email, sectionId);
      
      if (result.success) {
        setMessage(result.message);
        // Remove the revoked delegation from the list
        setDelegations(delegations.filter(d => d.id !== delegationId));
      } else {
        setMessage(result.message);
      }
    } catch (error) {
      setMessage('An error occurred while revoking access');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(delegationLink)
      .then(() => {
        setMessage('Link copied to clipboard!');
      })
      .catch(() => {
        setMessage('Failed to copy link. Please copy it manually.');
      });
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Manage Editors for ${sectionName}`}>
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Invite Someone to Edit This Section</h3>
          <div className="flex space-x-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="flex-grow border border-gray-300 rounded-md px-3 py-2"
              disabled={isLoading}
            />
            <button
              onClick={handleDelegate}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? 'Inviting...' : 'Invite'}
            </button>
          </div>
          
          {delegationLink && (
            <div className="mt-4 p-3 bg-gray-50 rounded-md">
              <p className="text-sm font-medium text-gray-700 mb-2">Share this link with the editor:</p>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={delegationLink}
                  readOnly
                  className="flex-grow text-sm border border-gray-300 rounded-md px-3 py-2"
                />
                <button
                  onClick={copyToClipboard}
                  className="bg-gray-200 text-gray-800 px-3 py-2 rounded-md hover:bg-gray-300"
                >
                  Copy
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                This link will expire in 7 days. You can always generate a new link by inviting again.
              </p>
            </div>
          )}
        </div>
        
        {message && (
          <div className="p-3 bg-blue-50 text-blue-800 rounded-md">
            {message}
          </div>
        )}
        
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Current Editors</h3>
          {isLoading ? (
            <p className="text-gray-500">Loading editors...</p>
          ) : delegations.length === 0 ? (
            <p className="text-gray-500">No editors have been invited yet.</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {delegations.map(delegation => (
                <li key={delegation.id} className="py-3 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{delegation.email}</p>
                    <p className="text-xs text-gray-500">
                      Invited on {new Date(delegation.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRevoke(delegation.id, delegation.email)}
                    className="text-red-600 hover:text-red-800 text-sm"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Revoking...' : 'Revoke'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default DelegationManager;