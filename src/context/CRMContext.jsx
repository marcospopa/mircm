import React, { createContext, useContext, useReducer, useEffect } from 'react';
import contactsData from '../data/contacts.json';
import companiesData from '../data/companies.json';
import dealsData from '../data/deals.json';
import analyticsData from '../data/analytics.json';

const CRMContext = createContext();

const initialState = {
  contacts: [],
  companies: [],
  deals: [],
  analytics: {},
  loading: false,
  error: null
};

function crmReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'LOAD_DATA':
      return {
        ...state,
        contacts: action.payload.contacts,
        companies: action.payload.companies,
        deals: action.payload.deals,
        analytics: action.payload.analytics,
        loading: false
      };
    
    // Contacts CRUD
    case 'ADD_CONTACT':
      return {
        ...state,
        contacts: [...state.contacts, { ...action.payload, id: Date.now() }]
      };
    
    case 'UPDATE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.map(contact =>
          contact.id === action.payload.id ? action.payload : contact
        )
      };
    
    case 'DELETE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.filter(contact => contact.id !== action.payload)
      };
    
    // Companies CRUD
    case 'ADD_COMPANY':
      return {
        ...state,
        companies: [...state.companies, { ...action.payload, id: Date.now() }]
      };
    
    case 'UPDATE_COMPANY':
      return {
        ...state,
        companies: state.companies.map(company =>
          company.id === action.payload.id ? action.payload : company
        )
      };
    
    case 'DELETE_COMPANY':
      return {
        ...state,
        companies: state.companies.filter(company => company.id !== action.payload)
      };
    
    // Deals CRUD
    case 'ADD_DEAL':
      return {
        ...state,
        deals: [...state.deals, { ...action.payload, id: Date.now() }]
      };
    
    case 'UPDATE_DEAL':
      return {
        ...state,
        deals: state.deals.map(deal =>
          deal.id === action.payload.id ? action.payload : deal
        )
      };
    
    case 'DELETE_DEAL':
      return {
        ...state,
        deals: state.deals.filter(deal => deal.id !== action.payload)
      };
    
    default:
      return state;
  }
}

export function CRMProvider({ children }) {
  const [state, dispatch] = useReducer(crmReducer, initialState);

  useEffect(() => {
    // Simular carga de datos
    dispatch({ type: 'SET_LOADING', payload: true });
    
    setTimeout(() => {
      dispatch({
        type: 'LOAD_DATA',
        payload: {
          contacts: contactsData,
          companies: companiesData,
          deals: dealsData,
          analytics: analyticsData
        }
      });
    }, 500);
  }, []);

  const value = {
    ...state,
    dispatch
  };

  return (
    <CRMContext.Provider value={value}>
      {children}
    </CRMContext.Provider>
  );
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
}

export default CRMContext;

