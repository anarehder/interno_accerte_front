// src/services/authConfig.js
import axios from "axios";
import { PublicClientApplication } from "@azure/msal-browser";

const msalConfig = {
  auth: {
    clientId: import.meta.env.VITE_APP_CLIENT,
    authority: import.meta.env.VITE_API_URL,
    redirectUri: window.location.origin,
    postLogoutRedirectUri: '/', // Indicates the page to navigate after logout.
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

export const msalInstance = new PublicClientApplication(msalConfig);
// Initialize MSAL instance
msalInstance.initialize();
export const loginRequest = {
  // scopes: ["User.Read", "User.Read.All"],
  scopes: ["User.Read", "Sites.Read.All", "Files.Read.All", "User.ReadBasic.All", "User.Read.All", "Sites.ReadWrite.All", "Files.ReadWrite.All"],
};

// Todas as chamadas ao backend (apiService, apiServiceBucket, apiServiceCertificacoes,
// apiServiceJira) usam o axios global, então um único interceptor aqui cobre todas.
// Nem todo 401 é do validarTokenMiddleware (pode ter rota com 401 por outro motivo),
// então só desloga quando o corpo bate com as mensagens exatas que esse middleware manda
// (texto puro via res.status(401).send(...), não JSON).
const MENSAGENS_TOKEN_INVALIDO = [
  "Token é obrigatório para acessar a rota",
  "Token Inválido",
];

let deslogando = false;
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const corpo = typeof error.response?.data === "string" ? error.response.data.trim() : "";
    const isErroDeToken = error.response?.status === 401 && MENSAGENS_TOKEN_INVALIDO.includes(corpo);

    if (isErroDeToken && !deslogando) {
      deslogando = true;
      sessionStorage.removeItem("posts");
      sessionStorage.removeItem("sharePoint");
      localStorage.removeItem("userMSAL");
      msalInstance.logoutRedirect({ postLogoutRedirectUri: "/" });
    }
    return Promise.reject(error);
  }
);
