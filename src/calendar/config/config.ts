export const config = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  endpoints: {
    // ============ AUTH ENDPOINTS ============
    authUrl: '/api/auth/google/url',
    authCallback: '/api/auth/google/callback',
    authStatus: '/api/auth/status',
    logout: '/api/auth/logout',

    // ============ EVENTOS BÁSICOS ============
    events: '/api/calendar/events',
    eventById: (eventId: string) => `/api/calendar/events/${eventId}`,
    createEvent: '/api/calendar/events',
    updateEvent: (eventId: string) => `/api/calendar/events/${eventId}`,
    deleteEvent: (eventId: string) => `/api/calendar/events/${eventId}`,

    // ============ EVENTOS ESPECIALES ============
    createRecurringEvent: '/api/calendar/events/recurring',
    createAllDayEvent: '/api/calendar/events/all-day',

    // ============ BÚSQUEDA Y FILTROS ============
    searchEvents: '/api/calendar/search',
    eventsByDateRange: '/api/calendar/events/range',

    // ============ CALENDARIOS ============
    listCalendars: '/api/calendar/calendars',
    getColors: '/api/calendar/colors',
    getSettings: '/api/calendar/settings',

    // ============ DISPONIBILIDAD ============
    checkFreeBusy: '/api/calendar/freebusy',

    // ============ OPERACIONES AVANZADAS ============
    moveEvent: (eventId: string) => `/api/calendar/events/${eventId}/move`,
    syncEvents: '/api/calendar/sync',
  }
};