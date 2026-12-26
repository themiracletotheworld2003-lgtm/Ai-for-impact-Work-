export type PageRoute =
  | 'home'
  | 'shop'
  | 'custom-list'
  | 'how-it-works'
  | 'trustcheck'
  | 'freshpack'
  | 'batch-delivery'
  | 'about'
  | 'contact'
  | 'checkout';

export type CategoryId =
  | 'all'
  | 'meat-poultry'
  | 'fish-seafood'
  | 'grains-foodstuff'
  | 'vegetables-produce'
  | 'cooking-ingredients'
  | 'household-essentials';

export interface ProductCategory {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  shortName: string;
  description: string;
  image?: string;
  accentLabel: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  unit: string;
  indicativePrice: number;
  availability: string;
  weightSensitive: boolean;
  description: string;
  image?: string;
  visualTone: 'meat' | 'fish' | 'grains' | 'produce' | 'oil' | 'household';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomListItem {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  notes: string;
}

export type DeliveryMethod = 'scheduled' | 'on-demand';
export type DistanceBand = '0-5' | '5-10' | '10-15' | 'above-15';

export interface TrustCheckRecordItem {
  id: string;
  name: string;
  category: string;
  requestedQty: number;
  verifiedQty: number;
  unit: string;
  estimatedUnitPrice: number;
  actualUnitPrice: number;
  conditionCheck: string;
  packagingPlan: string;
  scaleReadingNote: string;
  image: string;
  status: 'Verified' | 'Weight Variance Noted';
  inspectorNote: string;
}

export type CheckoutStage =
  | 'review'
  | 'deposit-confirmed'
  | 'procuring'
  | 'trustcheck'
  | 'balance-due'
  | 'freshpack'
  | 'dispatch'
  | 'completed';

export interface CustomerDeliveryDetails {
  fullName: string;
  phone: string;
  address: string;
  neighbourhoodNote: string;
  additionalNotes: string;
}

export interface SubmittedCustomOrder {
  reference: string;
  items: CustomListItem[];
  customer: CustomerDeliveryDetails;
  deliveryMethod: DeliveryMethod;
  estimatedTotal: number;
  depositAmount: number;
  submittedAt: string;
}
