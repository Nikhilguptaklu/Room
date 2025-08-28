import { supabase } from '@/lib/supabase'
import { Room } from '@/lib/supabase'

export interface CreateRoomData {
  title: string
  description: string
  price: number
  location: string
  room_type: 'PG' | 'Shared Flat' | 'Private Room' | 'Hostel'
  amenities: string[]
  images: string[]
  contact_number: string
  available_from: string
  area: string
  city: string
  state: string
  pincode: string
  gender_preference?: 'Male' | 'Female' | 'Any'
  deposit_amount?: number
  monthly_rent: number
}

export interface RoomFilters {
  location?: string
  room_type?: string
  min_price?: number
  max_price?: number
  amenities?: string[]
  gender_preference?: string
}

export const roomService = {
  // Check database connection
  async checkConnection(): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('rooms')
        .select('count')
        .limit(1)
      
      if (error) {
        console.error('Database connection error:', error)
        return false
      }
      
      return true
    } catch (err) {
      console.error('Database connection failed:', err)
      return false
    }
  },

  // Get all rooms with optional filters
  async getRooms(filters: RoomFilters = {}): Promise<Room[]> {
    let query = supabase
      .from('rooms')
      .select('*')
      .eq('is_available', true)
      .order('created_at', { ascending: false })

    if (filters.location) {
      query = query.or(`city.ilike.%${filters.location}%,area.ilike.%${filters.location}%`)
    }

    if (filters.room_type) {
      query = query.eq('room_type', filters.room_type)
    }

    if (filters.min_price) {
      query = query.gte('monthly_rent', filters.min_price)
    }

    if (filters.max_price) {
      query = query.lte('monthly_rent', filters.max_price)
    }

    if (filters.amenities && filters.amenities.length > 0) {
      query = query.overlaps('amenities', filters.amenities)
    }

    if (filters.gender_preference) {
      query = query.or(`gender_preference.eq.${filters.gender_preference},gender_preference.eq.Any`)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching rooms:', error)
      throw new Error('Failed to fetch rooms')
    }

    return data || []
  },

  // Get a single room by ID
  async getRoomById(id: string): Promise<Room | null> {
    const { data, error } = await supabase
      .from('rooms')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching room:', error)
      throw new Error('Failed to fetch room')
    }

    return data
  },

  // Create a new room
  async createRoom(roomData: CreateRoomData, ownerId: string): Promise<Room> {
    console.log('Creating room with data:', { ...roomData, owner_id: ownerId })
    
    const { data, error } = await supabase
      .from('rooms')
      .insert([
        {
          ...roomData,
          owner_id: ownerId,
          is_available: true,
        },
      ])
      .select()
      .single()

    if (error) {
      console.error('Error creating room:', error)
      console.error('Error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      })
      
      // Provide more specific error messages
      if (error.code === '23505') {
        throw new Error('Room with this title already exists')
      } else if (error.code === '23503') {
        throw new Error('Invalid owner ID. Please try logging in again.')
      } else if (error.code === '42P01') {
        throw new Error('Database table not found. Please contact support.')
      } else {
        throw new Error(`Failed to create room: ${error.message}`)
      }
    }

    console.log('Room created successfully:', data)
    return data
  },

  // Update a room
  async updateRoom(id: string, updates: Partial<CreateRoomData>): Promise<Room> {
    const { data, error } = await supabase
      .from('rooms')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating room:', error)
      throw new Error('Failed to update room')
    }

    return data
  },

  // Delete a room
  async deleteRoom(id: string): Promise<void> {
    const { error } = await supabase
      .from('rooms')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting room:', error)
      throw new Error('Failed to delete room')
    }
  },

  // Get rooms by owner
  async getRoomsByOwner(ownerId: string): Promise<Room[]> {
    const { data, error } = await supabase
      .from('rooms')
      .select('*')
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching owner rooms:', error)
      throw new Error('Failed to fetch owner rooms')
    }

    return data || []
  },

  // Search rooms by text
  async searchRooms(searchTerm: string): Promise<Room[]> {
    const { data, error } = await supabase
      .from('rooms')
      .select('*')
      .eq('is_available', true)
      .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%,location.ilike.%${searchTerm}%`)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error searching rooms:', error)
      throw new Error('Failed to search rooms')
    }

    return data || []
  },

  // Toggle room availability
  async toggleRoomAvailability(id: string, isAvailable: boolean): Promise<Room> {
    const { data, error } = await supabase
      .from('rooms')
      .update({ is_available: isAvailable })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error toggling room availability:', error)
      throw new Error('Failed to toggle room availability')
    }

    return data
  }
}
