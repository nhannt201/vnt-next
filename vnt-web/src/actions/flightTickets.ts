'use server';

import { revalidatePath } from 'next/cache';
import strapiClient from '@/lib/strapiClient';
import type {
  FlightTicketDocument,
  FlightTicketListResponse,
  FlightTicketResponse,
  CreateFlightTicketData,
  UpdateFlightTicketData,
} from '@/types/flightTicket';
import type { BaseQueryParams } from '@/types/strapi';

// Get all flight tickets with optional filters
export async function getFlightTickets(
  params?: BaseQueryParams & {
    page?: number;
    pageSize?: number;
    search?: string;
    departureAirport?: string;
    arrivalAirport?: string;
    airline?: string;
    flightType?: string;
    seatClass?: string;
    isActive?: string;
  }
): Promise<FlightTicketListResponse> {
  try {
    const flightTickets = strapiClient.collection('flight-tickets');

    const filters: Record<string, unknown> = {}; // Add search filter (search in description only since title is removed)
    if (params?.search?.trim()) {
      filters['description'] = {
        $containsi: params.search.trim(),
      };
    }

    // Add airport filters
    if (params?.departureAirport?.trim()) {
      filters['departure_airport'] = {
        documentId: {
          $eq: params.departureAirport.trim(),
        },
      };
    }

    if (params?.arrivalAirport?.trim()) {
      filters['arrival_airport'] = {
        documentId: {
          $eq: params.arrivalAirport.trim(),
        },
      };
    }

    // Add airline filter
    if (params?.airline?.trim()) {
      filters['airline'] = {
        documentId: {
          $eq: params.airline.trim(),
        },
      };
    }

    // Add flight type filter
    if (params?.flightType?.trim()) {
      filters['flight_type'] = {
        $eq: params.flightType.trim(),
      };
    }

    // Add seat class filter
    if (params?.seatClass?.trim()) {
      filters['seat_class'] = {
        $eq: params.seatClass.trim(),
      };
    }

    // Add active status filter
    if (params?.isActive?.trim()) {
      filters['is_active'] = {
        $eq: params.isActive === 'true',
      };
    }
    const result = await flightTickets.find({
      filters,
      populate: {
        departure_airport: {
          populate: {
            province: {
              populate: {
                country: true,
              },
            },
          },
        },
        arrival_airport: {
          populate: {
            province: {
              populate: {
                country: true,
              },
            },
          },
        },
        airline: {
          populate: {
            logo: true,
          },
        },
        thumbnail: true,
      },
      pagination: {
        page: params?.page || 1,
        pageSize: params?.pageSize || 25,
      },
      sort: ['updatedAt:desc'],
    });

    return result as FlightTicketListResponse;
  } catch (error) {
    console.error('Error fetching flight tickets:', error);
    throw new Error('Failed to fetch flight tickets');
  }
}

// Get single flight ticket by ID
export async function getFlightTicket(
  id: string
): Promise<FlightTicketResponse> {
  try {
    const flightTickets = strapiClient.collection('flight-tickets');
    const result = await flightTickets.findOne(id, {
      populate: {
        departure_airport: {
          populate: {
            province: {
              populate: {
                country: true,
              },
            },
          },
        },
        arrival_airport: {
          populate: {
            province: {
              populate: {
                country: true,
              },
            },
          },
        },
        airline: {
          populate: {
            logo: true,
          },
        },
        thumbnail: true,
      },
    });

    return result as FlightTicketResponse;
  } catch (error) {
    console.error('Error fetching flight ticket:', error);
    throw new Error('Failed to fetch flight ticket');
  }
}

// Create new flight ticket
export async function createFlightTicket(
  data: CreateFlightTicketData
): Promise<FlightTicketDocument> {
  try {
    const flightTickets = strapiClient.collection('flight-tickets');

    const result = await flightTickets.create(
      data as unknown as Record<string, unknown>
    );

    revalidatePath('/admin/flight-tickets');
    return result.data as FlightTicketDocument;
  } catch (error) {
    console.error('Error creating flight ticket:', error);
    console.error('Data being sent:', data);
    if (error instanceof Error) {
      throw new Error(`Failed to create flight ticket: ${error.message}`);
    }
    throw new Error('Failed to create flight ticket');
  }
}

// Update flight ticket
export async function updateFlightTicket(
  id: string,
  data: UpdateFlightTicketData
): Promise<FlightTicketDocument> {
  try {
    const flightTickets = strapiClient.collection('flight-tickets');

    const result = await flightTickets.update(
      id,
      data as unknown as Record<string, unknown>
    );

    revalidatePath('/admin/flight-tickets');
    return result.data as FlightTicketDocument;
  } catch (error) {
    console.error('Error updating flight ticket:', error);
    throw new Error('Failed to update flight ticket');
  }
}

// Delete flight ticket
export async function deleteFlightTicket(id: string): Promise<void> {
  try {
    const flightTickets = strapiClient.collection('flight-tickets');

    await flightTickets.delete(id);

    revalidatePath('/admin/flight-tickets');
  } catch (error) {
    console.error('Error deleting flight ticket:', error);
    throw new Error('Failed to delete flight ticket');
  }
}
