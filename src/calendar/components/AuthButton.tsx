import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, LogOut, Loader2 } from 'lucide-react';
import { calendarApi } from '../services/calendarApi';

interface AuthButtonProps {
  isAuthenticated: boolean;
  onAuthChange: (status: boolean) => void;
}

export const AuthButton = ({ isAuthenticated, onAuthChange }: AuthButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      const authUrl = await calendarApi.getAuthUrl();
      window.location.href = authUrl;
    } catch (error) {
      console.error('Error al obtener URL de autenticación:', error);
      alert('Error al intentar conectar con Google');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    onAuthChange(false);
    window.location.reload();
  };

  if (isAuthenticated) {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleLogout}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary text-secondary-foreground border border-border hover:border-destructive/50 hover:text-destructive transition-all duration-300 font-medium text-sm"
      >
        <LogOut className="w-4 h-4" />
        Desconectar
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleLogin}
      disabled={isLoading}
      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 disabled:opacity-50"
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <LogIn className="w-4 h-4" />
      )}
      {isLoading ? 'Conectando...' : 'Conectar Google Calendar'}
    </motion.button>
  );
};
