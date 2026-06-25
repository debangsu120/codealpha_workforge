import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import apiClient from "../api/index.js";

type User = {
  id: string;
  email: string;
  user_metadata?: { full_name?: string };
  name?: string;
};

type Session = {
  user: User;
  access_token: string;
  refresh_token: string;
};

type AuthContextType = {
  session: Session | null;
  loading: boolean;
  setSession: (session: Session | null) => void;
};

const AuthContext = createContext<AuthContextType>({ session: null, loading: true, setSession: () => {} });

function loadSession(): Session | null {
  const token = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");
  const userData = localStorage.getItem("user");
  if (token && userData) {
    try {
      const user = JSON.parse(userData);
      return { user, access_token: token, refresh_token: refreshToken || "" };
    } catch {
      return null;
    }
  }
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<Session | null>(() => loadSession());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session) {
      const s = loadSession();
      if (s) setSessionState(s);
    }
    setLoading(false);
  }, []);

  const setSession = useCallback((s: Session | null) => {
    if (s) {
      localStorage.setItem("accessToken", s.access_token);
      localStorage.setItem("refreshToken", s.refresh_token);
      localStorage.setItem("user", JSON.stringify(s.user));
    } else {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
    }
    setSessionState(s);
  }, []);

  const value: AuthContextType = { session, loading, setSession };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
