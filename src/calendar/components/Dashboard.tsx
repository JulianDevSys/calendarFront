import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Plus, RefreshCw, Repeat, Sun, Search,
  FolderOpen, Clock, Palette, Settings, Link2, Loader2,
  X, Check
} from 'lucide-react';
import { calendarApi } from '../services/calendarApi';
import { AuthButton } from './AuthButton';
import { EventList } from './EventList';
import { CreateEventForm } from './CreateEventForm';
import type { CreateEventDto, GoogleCalendarEvent } from '../types/calendar.types';

const actionButtons = [
  { id: 'create', label: 'Crear Evento', icon: Plus, primary: true },
  { id: 'refresh', label: 'Actualizar', icon: RefreshCw },
  { id: 'recurring', label: 'Recurrente', icon: Repeat },
  { id: 'allday', label: 'Todo el Día', icon: Sun },
  { id: 'search', label: 'Buscar', icon: Search },
  { id: 'calendars', label: 'Calendarios', icon: FolderOpen },
  { id: 'freebusy', label: 'Disponibilidad', icon: Clock },
  { id: 'colors', label: 'Colores', icon: Palette },
  { id: 'settings', label: 'Configuración', icon: Settings },
  { id: 'sync', label: 'Sincronizar', icon: Link2 },
];

// Componente para mostrar búsqueda de eventos
const SearchResultsView = ({ data }: { data: any }) => {
  const events = data?.items || [];
  return (
    <div>
      <h4 className="font-semibold mb-3">Resultados de búsqueda ({events.length})</h4>
      {events.length === 0 ? (
        <p className="text-muted-foreground text-sm">No se encontraron eventos</p>
      ) : (
        <div className="space-y-2">
          {events.map((event: any, i: number) => (
            <div key={i} className="bg-secondary rounded-lg p-3">
              <p className="font-medium text-sm">{event.summary}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(event.start?.dateTime || event.start?.date).toLocaleString('es', {
                  dateStyle: 'medium',
                  timeStyle: event.start?.dateTime ? 'short' : undefined
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Componente para mostrar calendarios
const CalendarsView = ({ data }: { data: any }) => {
  const calendars = data?.items || [];
  return (
    <div>
      <h4 className="font-semibold mb-3">Mis Calendarios ({calendars.length})</h4>
      <div className="space-y-2">
        {calendars.map((cal: any, i: number) => (
          <div key={i} className="bg-secondary rounded-lg p-3 flex items-start gap-3">
            <div 
              className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0"
              style={{ backgroundColor: cal.backgroundColor || '#3b82f6' }}
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{cal.summary}</p>
              {cal.description && (
                <p className="text-xs text-muted-foreground mt-1">{cal.description}</p>
              )}
              <div className="flex gap-2 mt-2 flex-wrap">
                {cal.primary && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                    Principal
                  </span>
                )}
                <span className="text-xs bg-secondary-foreground/10 px-2 py-0.5 rounded-full">
                  {cal.accessRole}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Componente para mostrar disponibilidad
const FreeBusyView = ({ data }: { data: any }) => {
  return (
    <div>
      <h4 className="font-semibold mb-3">Disponibilidad</h4>
      <p className="text-sm text-muted-foreground mb-3">
        <span className="font-medium text-foreground">
          {new Date(data.timeMin).toLocaleDateString('es', { dateStyle: 'full' })}
        </span>
        <br />
        {new Date(data.timeMin).toLocaleTimeString('es', { timeStyle: 'short' })} - {new Date(data.timeMax).toLocaleTimeString('es', { timeStyle: 'short' })}
      </p>
      <div className="bg-secondary rounded-xl p-4">
        {data.calendars?.primary?.busy?.length === 0 ? (
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <Check className="w-5 h-5" />
            <p className="font-semibold">Estás completamente libre en este período</p>
          </div>
        ) : (
          <div>
            <p className="font-semibold text-sm mb-3 text-destructive">
              Períodos ocupados ({data.calendars?.primary?.busy?.length})
            </p>
            <ul className="space-y-2">
              {data.calendars?.primary?.busy?.map((slot: any, i: number) => (
                <li key={i} className="bg-destructive/10 rounded-lg p-2 text-sm">
                  <span className="font-medium">
                    {new Date(slot.start).toLocaleTimeString('es', { timeStyle: 'short' })}
                  </span>
                  {' → '}
                  <span className="font-medium">
                    {new Date(slot.end).toLocaleTimeString('es', { timeStyle: 'short' })}
                  </span>
                  <span className="text-muted-foreground ml-2">
                    ({Math.round((new Date(slot.end).getTime() - new Date(slot.start).getTime()) / 60000)} min)
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

// Componente para mostrar colores
const ColorsView = ({ data, onSelectColor }: { data: any; onSelectColor?: (colorId: string, type: 'event' | 'calendar') => void }) => {
  const [selectedColor, setSelectedColor] = useState<{ id: string; type: 'event' | 'calendar' } | null>(null);

  const handleColorClick = (id: string, type: 'event' | 'calendar', color: any) => {
    setSelectedColor({ id, type });
    if (onSelectColor) {
      onSelectColor(id, type);
    }
  };

  return (
    <div>
      <h4 className="font-semibold mb-3">Paleta de Colores de Google Calendar</h4>
      
      {selectedColor && (
        <div className="mb-4 p-3 bg-secondary rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Color seleccionado:</p>
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg border-2 border-primary"
              style={{ 
                backgroundColor: selectedColor.type === 'event' 
                  ? data.event[selectedColor.id].background 
                  : data.calendar[selectedColor.id].background 
              }}
            />
            <div>
              <p className="text-sm font-medium">ID: {selectedColor.id}</p>
              <p className="text-xs text-muted-foreground">
                Tipo: {selectedColor.type === 'event' ? 'Evento' : 'Calendario'}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            💡 Usa este ID al crear eventos para aplicar este color
          </p>
        </div>
      )}

      {data?.event && (
        <div className="mb-4">
          <p className="text-sm font-medium mb-2">Colores de Eventos</p>
          <div className="grid grid-cols-6 gap-2">
            {Object.entries(data.event).map(([id, color]: [string, any]) => (
              <button
                key={id}
                onClick={() => handleColorClick(id, 'event', color)}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all hover:scale-105 ${
                  selectedColor?.id === id && selectedColor?.type === 'event'
                    ? 'ring-2 ring-primary bg-primary/5'
                    : 'hover:bg-secondary/50'
                }`}
              >
                <div 
                  className="w-10 h-10 rounded-lg border-2 border-border shadow-sm"
                  style={{ backgroundColor: color.background }}
                />
                <span className="text-xs text-muted-foreground font-medium">{id}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {data?.calendar && (
        <div>
          <p className="text-sm font-medium mb-2">Colores de Calendarios</p>
          <div className="grid grid-cols-6 gap-2">
            {Object.entries(data.calendar).map(([id, color]: [string, any]) => (
              <button
                key={id}
                onClick={() => handleColorClick(id, 'calendar', color)}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all hover:scale-105 ${
                  selectedColor?.id === id && selectedColor?.type === 'calendar'
                    ? 'ring-2 ring-primary bg-primary/5'
                    : 'hover:bg-secondary/50'
                }`}
              >
                <div 
                  className="w-10 h-10 rounded-lg border-2 border-border shadow-sm"
                  style={{ backgroundColor: color.background }}
                />
                <span className="text-xs text-muted-foreground font-medium">{id}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Componente para mostrar configuración
const SettingsView = ({ data }: { data: any }) => {
  const items = data?.items || [];
  return (
    <div>
      <h4 className="font-semibold mb-3">Configuración del Calendario</h4>
      <div className="space-y-1.5">
        {items.map((setting: any, i: number) => (
          <div key={i} className="bg-secondary rounded-lg p-2.5 flex justify-between items-center">
            <span className="text-sm font-medium">{setting.id}</span>
            <span className="text-sm text-muted-foreground">{setting.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Componente para mostrar sincronización
const SyncView = ({ data }: { data: any }) => {
  return (
    <div>
      <h4 className="font-semibold mb-3">Sincronización Completada</h4>
      <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex items-start gap-3">
        <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium text-green-600 dark:text-green-400 mb-1">
            Calendario sincronizado exitosamente
          </p>
          <p className="text-sm text-muted-foreground">
            Todos los eventos están actualizados con Google Calendar
          </p>
          {data?.nextSyncToken && (
            <p className="text-xs text-muted-foreground mt-2">
              Token de sincronización: {data.nextSyncToken.substring(0, 20)}...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};;

// Modal para evento recurrente
const RecurringEventModal = ({ 
  onClose, 
  onSubmit 
}: { 
  onClose: () => void;
  onSubmit: (data: any) => void;
}) => {
  const [formData, setFormData] = useState({
    summary: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    duration: 60,
    frequency: 'WEEKLY',
    count: 5,
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-card border border-border rounded-2xl p-6 max-w-md w-full"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Crear Evento Recurrente</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-1">Título *</label>
            <input
              type="text"
              required
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              placeholder="Ej: Reunión semanal"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium block mb-1">Fecha *</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Hora *</label>
              <input
                type="time"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Duración (minutos)</label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              min="15"
              step="15"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Frecuencia *</label>
            <select
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
            >
              <option value="DAILY">Diario</option>
              <option value="WEEKLY">Semanal</option>
              <option value="MONTHLY">Mensual</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Repeticiones *</label>
            <input
              type="number"
              value={formData.count}
              onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              min="1"
              max="52"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Descripción</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              rows={2}
              placeholder="Opcional"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Crear Evento
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// Modal para evento de todo el día
const AllDayEventModal = ({ 
  onClose, 
  onSubmit 
}: { 
  onClose: () => void;
  onSubmit: (data: any) => void;
}) => {
  const [formData, setFormData] = useState({
    summary: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-card border border-border rounded-2xl p-6 max-w-md w-full"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Crear Evento de Todo el Día</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-1">Título *</label>
            <input
              type="text"
              required
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              placeholder="Ej: Día libre, Vacaciones"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Fecha *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Descripción</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
              rows={3}
              placeholder="Opcional"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Crear Evento
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export const Dashboard = () => {
  const [events, setEvents] = useState<GoogleCalendarEvent[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [output, setOutput] = useState<any>(null);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [showRecurringForm, setShowRecurringForm] = useState(false);
  const [showAllDayForm, setShowAllDayForm] = useState(false);

  useEffect(() => {
    checkAuthAndLoadEvents();
  }, []);

  const checkAuthAndLoadEvents = async () => {
    try {
      setIsLoading(true);
      const isAuth = await calendarApi.checkAuth();
      setIsAuthenticated(isAuth);
      if (isAuth) await loadEvents();
    } catch (error) {
      console.error('Error al verificar autenticación:', error);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const loadEvents = async () => {
    try {
      const fetchedEvents = await calendarApi.getEvents();
      setEvents(fetchedEvents);
    } catch (error) {
      console.error('Error al cargar eventos:', error);
    }
  };

  const handleCreateEvent = async (eventData: CreateEventDto) => {
    await calendarApi.createEvent(eventData);
    await loadEvents();
    setShowCreateForm(false);
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm('¿Estás seguro de eliminar este evento?')) return;
    try {
      await calendarApi.deleteEvent(eventId);
      await loadEvents();
      alert('✅ Evento eliminado');
    } catch (error) {
      console.error('Error al eliminar evento:', error);
      alert('❌ Error al eliminar evento');
    }
  };

  const handleRecurringSubmit = async (formData: any) => {
    setShowRecurringForm(false);
    setActiveAction('recurring');
    try {
      const startDateTime = new Date(`${formData.date}T${formData.time}`);
      const endDateTime = new Date(startDateTime.getTime() + formData.duration * 60000);

      const event = {
        summary: formData.summary,
        description: formData.description,
        start: startDateTime.toISOString(),
        end: endDateTime.toISOString(),
      } as CreateEventDto;

      await calendarApi.createRecurringEvent(event, formData.frequency, formData.count);
      await loadEvents();
      alert('✅ Evento recurrente creado exitosamente');
      // No mostrar output JSON para eventos creados
    } catch (error) {
      console.error('Error al crear evento recurrente:', error);
      alert('❌ Error al crear evento recurrente');
    } finally {
      setActiveAction(null);
    }
  };

  const handleAllDaySubmit = async (formData: any) => {
    setShowAllDayForm(false);
    setActiveAction('allday');
    try {
      await calendarApi.createAllDayEvent(
        formData.summary,
        formData.date,
        formData.description
      );
      await loadEvents();
      alert('✅ Evento de todo el día creado exitosamente');
      // No mostrar output JSON para eventos creados
    } catch (error) {
      console.error('Error al crear evento:', error);
      alert('❌ Error al crear evento');
    } finally {
      setActiveAction(null);
    }
  };

  const handleAction = async (actionId: string) => {
    if (actionId === 'create') {
      setShowCreateForm(!showCreateForm);
      return;
    }
    if (actionId === 'refresh') {
      await loadEvents();
      return;
    }
    if (actionId === 'recurring') {
      setShowRecurringForm(true);
      return;
    }
    if (actionId === 'allday') {
      setShowAllDayForm(true);
      return;
    }

    setActiveAction(actionId);
    try {
      let data;
      switch (actionId) {
        case 'search': {
          const searchTerm = prompt('¿Qué evento quieres buscar?');
          if (!searchTerm) {
            setActiveAction(null);
            return;
          }
          data = await calendarApi.searchEvents(searchTerm);
          break;
        }
        case 'calendars':
          data = await calendarApi.listCalendars();
          break;
        case 'freebusy':
          data = await calendarApi.checkFreeBusy(
            new Date().toISOString(),
            new Date(Date.now() + 86400000).toISOString()
          );
          break;
        case 'colors':
          data = await calendarApi.getColors();
          break;
        case 'settings':
          data = await calendarApi.getCalendarSettings();
          break;
        case 'sync':
          data = await calendarApi.syncEvents();
          break;
      }
      setOutput(data);
    } catch (error) {
      console.error(`Error en acción ${actionId}:`, error);
      alert(`❌ Error al ejecutar ${actionId}`);
    } finally {
      setActiveAction(null);
    }
  };

  // Renderizar el output según su tipo
  const renderOutput = () => {
    if (!output) return null;

    // FreeBusy
    if (output?.kind === "calendar#freeBusy") {
      return <FreeBusyView data={output} />;
    }

    // Search results
    if (output?.kind === "calendar#events") {
      return <SearchResultsView data={output} />;
    }

    // Calendars list
    if (output?.kind === "calendar#calendarList") {
      return <CalendarsView data={output} />;
    }

    // Colors
    if (output?.event || output?.calendar) {
      return <ColorsView data={output} />;
    }

    // Settings
    if (output?.kind === "calendar#settings") {
      return <SettingsView data={output} />;
    }

    // Sync (puede venir sin kind específico)
    if (output?.nextSyncToken || output?.kind === "calendar#events") {
      return <SyncView data={output} />;
    }

    // Si es un evento recién creado, no mostrar nada (ya se muestra en la lista)
    if (output?.kind === "calendar#event") {
      return null;
    }

    // Default: JSON solo si no hay otra visualización
    return (
      <div>
        <p className="text-sm text-muted-foreground mb-2">Respuesta del servidor:</p>
        <pre className="text-xs text-muted-foreground bg-secondary rounded-xl p-4 overflow-auto max-h-64">
          {JSON.stringify(output, null, 2)}
        </pre>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background dot-pattern flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="text-muted-foreground font-medium">Cargando...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dot-pattern">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center animate-glow">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold glow-text">CalendarPro</h1>
              <p className="text-xs text-muted-foreground">Google Calendar Integration</p>
            </div>
          </motion.div>

          <AuthButton isAuthenticated={isAuthenticated} onAuthChange={setIsAuthenticated} />
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {isAuthenticated ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Action Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
              {actionButtons.map((action, index) => {
                const Icon = action.icon;
                const isActive = activeAction === action.id;
                return (
                  <motion.button
                    key={action.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleAction(action.id)}
                    disabled={isActive}
                    className={`
                      flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-300 font-medium text-sm
                      ${action.primary
                        ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 hover:shadow-primary/40'
                        : 'bg-card/40 text-secondary-foreground border-border hover:border-primary/30 hover:bg-card/80'
                      }
                      ${isActive ? 'opacity-60' : ''}
                    `}
                  >
                    {isActive ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                    <span className="text-xs">{action.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Modals */}
            <AnimatePresence>
              {showRecurringForm && (
                <RecurringEventModal
                  onClose={() => setShowRecurringForm(false)}
                  onSubmit={handleRecurringSubmit}
                />
              )}
              {showAllDayForm && (
                <AllDayEventModal
                  onClose={() => setShowAllDayForm(false)}
                  onSubmit={handleAllDaySubmit}
                />
              )}
            </AnimatePresence>

            {/* Create Form */}
            <AnimatePresence>
              {showCreateForm && (
                <CreateEventForm
                  onCreateEvent={handleCreateEvent}
                  onClose={() => setShowCreateForm(false)}
                />
              )}
            </AnimatePresence>

            {/* Output Panel - Mejorado */}
            <AnimatePresence>
              {output && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="glass-card p-6 mb-8"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-semibold text-foreground">Resultado</h3>
                    <button
                      onClick={() => setOutput(null)}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1 rounded-lg bg-secondary"
                    >
                      Cerrar
                    </button>
                  </div>

                  {renderOutput()}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Events */}
            <EventList events={events} onDeleteEvent={handleDeleteEvent} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6 animate-float">
              <Calendar className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-display font-bold glow-text mb-3">
              Google Calendar Pro
            </h2>
            <p className="text-muted-foreground max-w-md mb-8">
              Conecta tu cuenta de Google para gestionar tus eventos, calendarios, disponibilidad y mucho más desde una interfaz moderna.
            </p>
            <AuthButton isAuthenticated={false} onAuthChange={setIsAuthenticated} />
          </motion.div>
        )}
      </main>
    </div>
  );
};