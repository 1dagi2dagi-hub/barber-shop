import { configureStore } from '@reduxjs/toolkit';

// Simple initial state
const initialState = {
  auth: {
    isAuthenticated: false,
    user: null
  },
  loyalty: {
    points: 0,
    tiers: [
      {
        name: 'Bronze',
        pointsRequired: 0,
        description: 'Basic tier',
        benefits: ['Standard services']
      },
      {
        name: 'Silver',
        pointsRequired: 500,
        description: 'Silver tier',
        benefits: ['5% discount', 'Priority booking']
      },
      {
        name: 'Gold',
        pointsRequired: 1000,
        description: 'Gold tier',
        benefits: ['10% discount', 'VIP treatment', 'Free products']
      }
    ]
  }
};

// Simple reducer
const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    default:
      return state;
  }
};

// Create store
const store = configureStore({
  reducer: rootReducer
});

export default store;