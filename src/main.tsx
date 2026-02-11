import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ThemeProvider } from './contextos/themeContext.tsx'
import { CartProvider } from './contextos/CartContext.tsx'
import { FavoriteProvider } from './contextos/FavoriteContext.tsx'
/* import Header from './proyecto1/Header/Header.tsx' */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css"

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <CartProvider>
       <FavoriteProvider>
        {/*   <Header/> */}
            <App />
        </FavoriteProvider> 
      </CartProvider>
    </ThemeProvider>
     </QueryClientProvider>
  </StrictMode>,
)
