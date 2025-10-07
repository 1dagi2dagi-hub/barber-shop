import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LoyaltyTier {
  id: string;
  name: string;
  pointsRequired: number;
  discountPercentage: number;
  benefits: string[];
  description: string;
}

interface CustomerLoyalty {
  customerId: string;
  points: number;
  currentTier: string;
  visitCount: number;
  lastVisitDate: string | null;
}

interface LoyaltyState {
  tiers: LoyaltyTier[];
  customerLoyalty: CustomerLoyalty | null;
  loading: boolean;
  error: string | null;
}

const initialState: LoyaltyState = {
  tiers: [
    {
      id: 'bronze',
      name: 'Bronze',
      pointsRequired: 0,
      discountPercentage: 0,
      benefits: ['Basic service access'],
      description: 'Entry level tier with basic benefits'
    },
    {
      id: 'silver',
      name: 'Silver',
      pointsRequired: 100,
      discountPercentage: 5,
      benefits: ['5% discount on all services', 'Priority booking (24h advance)'],
      description: 'Mid-tier with discounts and priority booking'
    },
    {
      id: 'gold',
      name: 'Gold',
      pointsRequired: 300,
      discountPercentage: 10,
      benefits: ['10% discount on all services', 'Priority booking (48h advance)', 'Free product sample monthly'],
      description: 'Premium tier with enhanced discounts and monthly samples'
    },
    {
      id: 'platinum',
      name: 'Platinum',
      pointsRequired: 600,
      discountPercentage: 15,
      benefits: ['15% discount on all services', 'Priority booking (72h advance)', 'Free product sample monthly', 'Exclusive events access'],
      description: 'Elite tier with maximum benefits and exclusive access'
    }
  ],
  customerLoyalty: null,
  loading: false,
  error: null
};

const loyaltySlice = createSlice({
  name: 'loyalty',
  initialState,
  reducers: {
    fetchCustomerLoyaltyStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCustomerLoyaltySuccess: (state, action: PayloadAction<CustomerLoyalty>) => {
      state.customerLoyalty = action.payload;
      state.loading = false;
    },
    fetchCustomerLoyaltyFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    addLoyaltyPoints: (state, action: PayloadAction<number>) => {
      if (state.customerLoyalty) {
        state.customerLoyalty.points += action.payload;
        
        // Update tier if necessary
        const newTier = state.tiers
          .filter(tier => tier.pointsRequired <= state.customerLoyalty!.points)
          .sort((a, b) => b.pointsRequired - a.pointsRequired)[0];
        
        state.customerLoyalty.currentTier = newTier.id;
      }
    },
    recordVisit: (state) => {
      if (state.customerLoyalty) {
        state.customerLoyalty.visitCount += 1;
        state.customerLoyalty.lastVisitDate = new Date().toISOString();
      }
    }
  }
});

export const {
  fetchCustomerLoyaltyStart,
  fetchCustomerLoyaltySuccess,
  fetchCustomerLoyaltyFailure,
  addLoyaltyPoints,
  recordVisit
} = loyaltySlice.actions;

export default loyaltySlice.reducer;