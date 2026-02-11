// Tipo para eventos de Google Calendar
export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  description?: string;
  start: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  end: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  location?: string;
  attendees?: Array<{
    email: string;
    displayName?: string;
    responseStatus?: string;
  }>;
  status?: string;
  htmlLink?: string;
  colorId?: string;
  recurrence?: string[];
  reminders?: {
    useDefault: boolean;
    overrides?: Array<{
      method: 'email' | 'popup';
      minutes: number;
    }>;
  };
}

// Tipo para crear un evento nuevo
export interface CreateEventDto {
  summary: string;
  description?: string;
  start: string;
  end: string;
  location?: string;
  attendees?: string[];
  timeZone?: string;
  colorId?: string;
  recurrence?: string[];
  reminders?: {
    useDefault: boolean;
    overrides?: Array<{
      method: 'email' | 'popup';
      minutes: number;
    }>;
  };
}

// Tipo para la respuesta de autenticación
export interface AuthResponse {
  url: string;
}

// Tipo para el estado de autenticación
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  email?: string | null;
}

// Tipo para calendario
export interface CalendarInfo {
  id: string;
  summary: string;
  description?: string;
  timeZone?: string;
  backgroundColor?: string;
  foregroundColor?: string;
  primary?: boolean;
}

// Tipo para colores
export interface CalendarColors {
  event: Record<string, { background: string; foreground: string }>;
  calendar: Record<string, { background: string; foreground: string }>;
}

// Tipo para configuración
export interface CalendarSetting {
  id: string;
  value: string;
}

// Tipo para Free/Busy
export interface FreeBusyResponse {
  calendars: Record<string, {
    busy: Array<{
      start: string;
      end: string;
    }>;
  }>;
  timeMin: string;
  timeMax: string;
}