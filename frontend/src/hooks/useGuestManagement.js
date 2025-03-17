// /hooks/useGuestManagement.js
import { useState } from 'react';
import { flattenGuestList } from '../../utils/guestUtils';

const useGuestManagement = (initialGuests = [], defaultGuests = []) => {
  const [guests, setGuests] = useState(initialGuests.length > 0 ? initialGuests : defaultGuests);

  // Get all flattened guests (main guests and subguests in a single array)
  const getFlattenedGuests = () => {
    return flattenGuestList(guests);
  };

  // Add a new guest
  const addGuest = (guest) => {
    setGuests([...guests, guest]);
  };

  // Update a guest
  const updateGuest = (name, updatedGuest) => {
    setGuests(
      guests.map(guest => 
        guest.name === name ? { ...guest, ...updatedGuest } : guest
      )
    );
  };

  // Remove a guest
  const removeGuest = (name) => {
    setGuests(guests.filter(guest => guest.name !== name));
  };

  // Add a subguest to a main guest
  const addSubguest = (mainGuestName, subguest) => {
    setGuests(
      guests.map(guest => {
        if (guest.name === mainGuestName) {
          const subGuests = guest.subGuests || [];
          return {
            ...guest,
            subGuests: [...subGuests, subguest]
          };
        }
        return guest;
      })
    );
  };

  // Remove a subguest from a main guest
  const removeSubguest = (mainGuestName, subguestName) => {
    setGuests(
      guests.map(guest => {
        if (guest.name === mainGuestName && guest.subGuests) {
          return {
            ...guest,
            subGuests: guest.subGuests.filter(sg => sg.name !== subguestName)
          };
        }
        return guest;
      })
    );
  };

  // Find a guest by name
  const findGuest = (name) => {
    // First check main guests
    const mainGuest = guests.find(g => g.name === name);
    if (mainGuest) return { ...mainGuest, isMainGuest: true };
    
    // Then check subguests
    for (const guest of guests) {
      if (guest.subGuests) {
        const subguest = guest.subGuests.find(sg => sg.name === name);
        if (subguest) {
          return { 
            ...subguest, 
            isMainGuest: false, 
            mainGuestName: guest.name 
          };
        }
      }
    }
    
    return null;
  };

  return {
    guests,
    setGuests,
    getFlattenedGuests,
    addGuest,
    updateGuest,
    removeGuest,
    addSubguest,
    removeSubguest,
    findGuest
  };
};

export default useGuestManagement;