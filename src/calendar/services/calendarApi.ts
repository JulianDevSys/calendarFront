import type { AxiosInstance } from "axios";
import axios from "axios";
import { config } from "../config/config";
import type { AuthResponse, CreateEventDto, GoogleCalendarEvent } from "../types/calendar.types";

class CalendarApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: config.apiUrl,
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          console.error('No autenticado');
        }
        return Promise.reject(error);
      }
    );
  }

  // ==================== AUTH ====================
  
  async getAuthUrl(): Promise<string> {
    const { data } = await this.api.get<AuthResponse>(config.endpoints.authUrl);
    return data.url;
  }

  async checkAuthStatus(): Promise<{ isAuthenticated: boolean; email: string | null }> {
    const { data } = await this.api.get(config.endpoints.authStatus);
    return data;
  }

  async logout(): Promise<void> {
    await this.api.get(config.endpoints.logout);
  }

  // ==================== EVENTOS BÁSICOS ====================

  async getEvents(maxResults = 10): Promise<GoogleCalendarEvent[]> {
    const { data } = await this.api.get<GoogleCalendarEvent[]>(
      `${config.endpoints.events}?maxResults=${maxResults}`
    );
    return data;
  }

  async getEventById(eventId: string): Promise<GoogleCalendarEvent> {
    const { data } = await this.api.get<GoogleCalendarEvent>(
      config.endpoints.eventById(eventId)
    );
    return data;
  }

  async createEvent(eventData: CreateEventDto): Promise<GoogleCalendarEvent> {
    const { data } = await this.api.post<GoogleCalendarEvent>(
      config.endpoints.createEvent,
      eventData
    );
    return data;
  }

  async updateEvent(eventId: string, eventData: Partial<CreateEventDto>): Promise<GoogleCalendarEvent> {
    const { data } = await this.api.put<GoogleCalendarEvent>(
      config.endpoints.updateEvent(eventId),
      eventData
    );
    return data;
  }

  async deleteEvent(eventId: string): Promise<void> {
    await this.api.delete(config.endpoints.deleteEvent(eventId));
  }

  // ==================== EVENTOS ESPECIALES ====================

  async createRecurringEvent(
    event: CreateEventDto,
    frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    count?: number
  ): Promise<GoogleCalendarEvent> {
    const { data } = await this.api.post<GoogleCalendarEvent>(
      config.endpoints.createRecurringEvent,
      { event, frequency, count }
    );
    return data;
  }

  async createAllDayEvent(
    summary: string,
    date: string,
    description?: string
  ): Promise<GoogleCalendarEvent> {
    const { data } = await this.api.post<GoogleCalendarEvent>(
      config.endpoints.createAllDayEvent,
      { summary, date, description }
    );
    return data;
  }

  // ==================== BÚSQUEDA Y FILTROS ====================

  async searchEvents(query: string): Promise<GoogleCalendarEvent[]> {
    const { data } = await this.api.get<GoogleCalendarEvent[]>(
      `${config.endpoints.searchEvents}?q=${encodeURIComponent(query)}`
    );
    return data;
  }

  async getEventsByDateRange(startDate: string, endDate: string): Promise<GoogleCalendarEvent[]> {
    const { data } = await this.api.get<GoogleCalendarEvent[]>(
      `${config.endpoints.eventsByDateRange}?start=${startDate}&end=${endDate}`
    );
    return data;
  }

  // ==================== CALENDARIOS ====================

  async listCalendars(): Promise<any[]> {
    const { data } = await this.api.get(config.endpoints.listCalendars);
    return data;
  }

  async getColors(): Promise<any> {
    const { data } = await this.api.get(config.endpoints.getColors);
    return data;
  }

  async getCalendarSettings(): Promise<any[]> {
    const { data } = await this.api.get(config.endpoints.getSettings);
    return data;
  }

  // ==================== DISPONIBILIDAD ====================

  async checkFreeBusy(
    timeMin: string,
    timeMax: string,
    calendars: string[] = ['primary']
  ): Promise<any> {
    const { data } = await this.api.post(
      config.endpoints.checkFreeBusy,
      { timeMin, timeMax, calendars }
    );
    return data;
  }

  // ==================== OPERACIONES AVANZADAS ====================

  async moveEvent(eventId: string, destinationCalendarId: string): Promise<GoogleCalendarEvent> {
    const { data } = await this.api.post<GoogleCalendarEvent>(
      config.endpoints.moveEvent(eventId),
      { destinationCalendarId }
    );
    return data;
  }

  async syncEvents(syncToken?: string): Promise<{ events: GoogleCalendarEvent[]; nextSyncToken?: string }> {
    const url = syncToken 
      ? `${config.endpoints.syncEvents}?syncToken=${syncToken}`
      : config.endpoints.syncEvents;
    
    const { data } = await this.api.get(url);
    return data;
  }

  // ==================== UTILIDADES ====================

  async checkAuth(): Promise<boolean> {
    try {
      const status = await this.checkAuthStatus();
      return status.isAuthenticated;
    } catch (error) {
      return false;
    }
  }
}

export const calendarApi = new CalendarApiService();