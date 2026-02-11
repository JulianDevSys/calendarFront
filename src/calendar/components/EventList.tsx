import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, MapPin, Users, Trash2, ExternalLink, Clock } from 'lucide-react';
import type { GoogleCalendarEvent } from '../types/calendar.types';

interface EventListProps {
  events: GoogleCalendarEvent[];
  onDeleteEvent?: (eventId: string) => void;
}

export const EventList = ({ events, onDeleteEvent }: EventListProps) => {
  if (events.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-12 text-center"
      >
        <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
        <p className="text-muted-foreground text-lg">No hay eventos próximos</p>
        <p className="text-muted-foreground/60 text-sm mt-1">Crea uno nuevo para comenzar</p>
      </motion.div>
    );
  }

  const formatEventDate = (event: GoogleCalendarEvent): string => {
    const dateString = event.start.dateTime || event.start.date;
    if (!dateString) return 'Fecha no disponible';
    const date = new Date(dateString);
    return format(date, "PPP 'a las' p", { locale: es });
  };

  return (
    <div>
      <h2 className="text-lg font-display font-semibold text-foreground flex items-center gap-2 mb-5">
        <Calendar className="w-5 h-5 text-primary" />
        Próximos Eventos
        <span className="ml-2 text-xs font-normal bg-primary/10 text-primary px-2.5 py-1 rounded-full">
          {events.length}
        </span>
      </h2>

      <div className="space-y-3">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card-hover p-5 group"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate text-base">
                  {event.summary || 'Sin título'}
                </h3>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary/60" />
                  {formatEventDate(event)}
                </p>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {event.htmlLink && (
                  <a
                    href={event.htmlLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {onDeleteEvent && (
                  <button
                    onClick={() => onDeleteEvent(event.id)}
                    className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {event.description && (
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{event.description}</p>
            )}

            <div className="flex flex-wrap gap-3 mt-3">
              {event.location && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2.5 py-1 rounded-lg">
                  <MapPin className="w-3 h-3" /> {event.location}
                </span>
              )}
              {event.attendees && event.attendees.length > 0 && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2.5 py-1 rounded-lg">
                  <Users className="w-3 h-3" /> {event.attendees.length} asistente{event.attendees.length > 1 ? 's' : ''}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
