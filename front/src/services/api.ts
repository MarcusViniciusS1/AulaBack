import axios from "axios";
import { store } from "../redux/store";
import { logout } from "../redux/authSlice";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/',
    withCredentials: true
});

// Interceptor que vigia todas as respostas da API
api.interceptors.response.use(
  // Se a resposta for bem-sucedida, não faz nada
  (response) => response,
  
  // Se a resposta der erro
  (error) => {
    // Verifica se o erro é 401 (Não Autorizado) e não é da própria página de login
    if (error.response?.status === 401 && !error.config.url.endsWith('/auth/login')) {
      
      // Limpa o estado de autenticação no Redux
      store.dispatch(logout());
      
      // Redireciona para a página de login
      window.location.href = '/login';
    }
    
    // Continua a propagação do erro
    return Promise.reject(error);
  }
);

export default api;