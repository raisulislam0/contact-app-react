import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';

// Create Context
const ContactContext = createContext();

// Initial State
const initialState = {
  contacts: [],
  loading: false,
  error: null
};

// Action Types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_CONTACTS: 'SET_CONTACTS',
  ADD_CONTACT: 'ADD_CONTACT',
  UPDATE_CONTACT: 'UPDATE_CONTACT',
  DELETE_CONTACT: 'DELETE_CONTACT',
  SET_ERROR: 'SET_ERROR'
};

// Reducer
const contactReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ACTIONS.SET_CONTACTS:
      return { ...state, contacts: action.payload, loading: false, error: null };
    
    case ACTIONS.ADD_CONTACT:
      return { 
        ...state, 
        contacts: [...state.contacts, action.payload], 
        loading: false 
      };
    
    case ACTIONS.UPDATE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.map(contact =>
          contact.id === action.payload.id ? action.payload : contact
        ),
        loading: false
      };
    
    case ACTIONS.DELETE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.filter(contact => contact.id !== action.payload),
        loading: false
      };
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    default:
      return state;
  }
};

// Context Provider Component
export const ContactProvider = ({ children }) => {
  const [state, dispatch] = useReducer(contactReducer, initialState);

  // API Base URL
  const API_URL = process.env.NODE_ENV === 'production' 
    ? '/.netlify/functions/contacts'
    : 'http://localhost:3001/contacts';

  // Fetch all contacts - wrapped in useCallback
  const fetchContacts = useCallback(async () => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch contacts');
      const data = await response.json();
      
      // Handle different API response structures
      const contactsArray = Array.isArray(data) ? data : (data.record?.contacts || data.contacts || []);
      dispatch({ type: ACTIONS.SET_CONTACTS, payload: contactsArray });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  }, [API_URL]);

  // Get single contact by ID
  const getContact = async (contactId) => {
    try {
      const response = await fetch(`${API_URL}/${contactId}`);
      if (!response.ok) throw new Error('Contact not found');
      return await response.json();
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Add new contact
  const addContact = async (contactData) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });
      
      if (!response.ok) throw new Error('Failed to add contact');
      
      const newContact = await response.json();
      dispatch({ type: ACTIONS.ADD_CONTACT, payload: newContact });
      return newContact;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Update existing contact
  const updateContact = async (contactId, contactData) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const response = await fetch(`${API_URL}/${contactId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...contactData, id: contactId }),
      });
      
      if (!response.ok) throw new Error('Failed to update contact');
      
      const updatedContact = await response.json();
      dispatch({ type: ACTIONS.UPDATE_CONTACT, payload: updatedContact });
      return updatedContact;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Delete contact
  const deleteContact = async (contactId) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const response = await fetch(`${API_URL}/${contactId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) throw new Error('Failed to delete contact');
      
      dispatch({ type: ACTIONS.DELETE_CONTACT, payload: contactId });
      return true;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  };

  // Load contacts on component mount
  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  // Context value
  const value = {
    ...state,
    fetchContacts,
    getContact,
    addContact,
    updateContact,
    deleteContact
  };

  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
};

// Custom hook to use Contact Context
export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within a ContactProvider');
  }
  return context;
};

export { ACTIONS };



