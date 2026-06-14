import React, { createContext, useContext, useState, useCallback } from 'react';
import { Kost, Room, Booking, User, kosts as initialKosts, rooms as initialRooms, initialBookings, initialUsers } from '../data/sampleData';

interface AppState {
  currentUser: User | null;
  kosts: Kost[];
  rooms: Room[];
  bookings: Booking[];
  users: User[];
}

interface AppContextType extends AppState {
  login: (email: string, password: string) => User | null;
  logout: () => void;
  register: (data: { name: string; email: string; phone: string; nim: string; password: string }) => User | null;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  updateBookingStatus: (bookingId: string, status: 'approved' | 'rejected') => void;
  addKost: (kost: Omit<Kost, 'id'>) => void;
  updateKost: (id: string, kost: Partial<Kost>) => void;
  deleteKost: (id: string) => void;
  addRoom: (room: Omit<Room, 'id'>) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  deleteRoom: (id: string) => void;
  getKostById: (id: string) => Kost | undefined;
  getRoomsByKostId: (kostId: string) => Room[];
  getBookingsByUserId: (userId: string) => Booking[];
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEY = 'findurkost_app_state';

function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        currentUser: parsed.currentUser || null,
        kosts: parsed.kosts || initialKosts,
        rooms: parsed.rooms || initialRooms,
        bookings: parsed.bookings || initialBookings,
        users: parsed.users || initialUsers,
      };
    }
  } catch {
    // ignore
  }
  return {
    currentUser: null,
    kosts: initialKosts,
    rooms: initialRooms,
    bookings: initialBookings,
    users: initialUsers,
  };
}

function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);

  const updateState = useCallback((updater: (prev: AppState) => AppState) => {
    setState(prev => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  }, []);

  const login = useCallback((email: string, password: string): User | null => {
    const user = state.users.find(u => u.email === email && u.password === password);
    if (user) {
      updateState(prev => ({ ...prev, currentUser: user }));
      return user;
    }
    return null;
  }, [state.users, updateState]);

  const logout = useCallback(() => {
    updateState(prev => ({ ...prev, currentUser: null }));
  }, [updateState]);

  const register = useCallback((data: { name: string; email: string; phone: string; nim: string; password: string }): User | null => {
    const exists = state.users.find(u => u.email === data.email);
    if (exists) return null;
    const newUser: User = {
      id: `u${Date.now()}`,
      ...data,
      role: 'student',
      createdAt: new Date().toISOString(),
    };
    updateState(prev => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUser: newUser,
    }));
    return newUser;
  }, [state.users, updateState]);

  const addBooking = useCallback((booking: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...booking,
      id: `b${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    updateState(prev => ({ ...prev, bookings: [...prev.bookings, newBooking] }));
  }, [updateState]);

  const updateBookingStatus = useCallback((bookingId: string, status: 'approved' | 'rejected') => {
    updateState(prev => ({
      ...prev,
      bookings: prev.bookings.map(b => b.id === bookingId ? { ...b, status } : b),
    }));
  }, [updateState]);

  const addKost = useCallback((kost: Omit<Kost, 'id'>) => {
    const newKost: Kost = { ...kost, id: `k${Date.now()}` };
    updateState(prev => ({ ...prev, kosts: [...prev.kosts, newKost] }));
  }, [updateState]);

  const updateKost = useCallback((id: string, kost: Partial<Kost>) => {
    updateState(prev => ({
      ...prev,
      kosts: prev.kosts.map(k => k.id === id ? { ...k, ...kost } : k),
    }));
  }, [updateState]);

  const deleteKost = useCallback((id: string) => {
    updateState(prev => ({
      ...prev,
      kosts: prev.kosts.filter(k => k.id !== id),
    }));
  }, [updateState]);

  const addRoom = useCallback((room: Omit<Room, 'id'>) => {
    const newRoom: Room = { ...room, id: `r${Date.now()}` };
    updateState(prev => ({ ...prev, rooms: [...prev.rooms, newRoom] }));
  }, [updateState]);

  const updateRoom = useCallback((id: string, room: Partial<Room>) => {
    updateState(prev => ({
      ...prev,
      rooms: prev.rooms.map(r => r.id === id ? { ...r, ...room } : r),
    }));
  }, [updateState]);

  const deleteRoom = useCallback((id: string) => {
    updateState(prev => ({ ...prev, rooms: prev.rooms.filter(r => r.id !== id) }));
  }, [updateState]);

  const getKostById = useCallback((id: string) => state.kosts.find(k => k.id === id), [state.kosts]);
  const getRoomsByKostId = useCallback((kostId: string) => state.rooms.filter(r => r.kostId === kostId), [state.rooms]);
  const getBookingsByUserId = useCallback((userId: string) => state.bookings.filter(b => b.userId === userId), [state.bookings]);

  return (
    <AppContext.Provider value={{
      ...state,
      login,
      logout,
      register,
      addBooking,
      updateBookingStatus,
      addKost,
      updateKost,
      deleteKost,
      addRoom,
      updateRoom,
      deleteRoom,
      getKostById,
      getRoomsByKostId,
      getBookingsByUserId,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
