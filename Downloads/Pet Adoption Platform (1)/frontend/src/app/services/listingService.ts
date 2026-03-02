import { getJSON } from './fetch';

export interface Listing {
  id: string;
  name: string;
  breed: string;
  color: string;
  age: number;
  gender: 'male' | 'female';
  location: string;
  description: string;
  sellerId: string;
  createdAt: string;
  updatedAt: string;
  image: string;
  status: 'active' | 'pending' | 'rejected' | 'in_review';
  traits?: string[];
}

export const listingService = {
  // Get all listings
  async getListings(): Promise<Listing[]> {
    const response = await getJSON('/api/listings');
    if (!response.ok) throw new Error(`Failed to fetch listings: ${response.statusText}`);
    return response.json();
  },

  // Get single listing by ID
  async getListing(id: string): Promise<Listing> {
    const response = await getJSON(`/api/listings/${id}`);
    if (!response.ok) throw new Error(`Failed to fetch listing ${id}`);
    return response.json();
  },

  // Get listings by seller
  async getSellerListings(sellerId: string): Promise<Listing[]> {
    const response = await getJSON(`/api/sellers/${sellerId}/listings`);
    if (!response.ok) throw new Error(`Failed to fetch seller listings`);
    return response.json();
  },
};
