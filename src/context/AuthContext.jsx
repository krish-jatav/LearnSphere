
import { createContext, useContext, useEffect, useState } from "react";
import { demoUsers } from "../data/demoUsers";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("learnsphere_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    const matchedUser = demoUsers.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!matchedUser) {
      return {
        success: false,
        message: "Invalid email or password",
      };
    }

    const { password: _, ...safeUser } = matchedUser;

    localStorage.setItem(
      "learnsphere_user",
      JSON.stringify(safeUser)
    );

    setUser(safeUser);

    return {
      success: true,
      user: safeUser,
    };
  };

  const logout = () => {
    localStorage.removeItem("learnsphere_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
