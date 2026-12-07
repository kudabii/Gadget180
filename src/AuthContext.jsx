
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const USERS_KEY = "gadget180_users";
const SESSION_KEY = "gadget180_session";
const EMAIL_KEY = "gadget180_remembered_email";

// SIMULATE AUTHENTICATION DELAY

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// GET REGISTERED USERS

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

// GET CURRENT SESSION

function getSession() {
  return JSON.parse(
    localStorage.getItem(SESSION_KEY) ||
      sessionStorage.getItem(SESSION_KEY) ||
      "null",
  );
}

// HASH DEMO PASSWORD

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hash = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession);

  const isAuthenticated = user !== null;

  // SAVE LOGIN SESSION

  function saveSession(account, rememberMe = false) {
    const session = {
      id: account.id,
      name: account.name,
      email: account.email,
    };

    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);

    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem(SESSION_KEY, JSON.stringify(session));

    setUser(session);
  }

  // REGISTER NEW ACCOUNT

  async function signup(name, email, password) {
    await wait(1200);

    const users = getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (account) => account.email === normalizedEmail,
    );

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await hashPassword(password),
    };

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify([...users, newUser]),
    );

    saveSession(newUser);

    return { success: true };
  }

  // LOGIN

  async function login(email, password, rememberMe) {
    await wait(1200);

    const users = getUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await hashPassword(password);

    const account = users.find(
      (user) =>
        user.email === normalizedEmail &&
        user.passwordHash === passwordHash,
    );

    if (!account) {
      return {
        success: false,
        message: "Incorrect email or password.",
      };
    }

    if (rememberMe) {
      localStorage.setItem(EMAIL_KEY, normalizedEmail);
    } else {
      localStorage.removeItem(EMAIL_KEY);
    }

    saveSession(account, rememberMe);

    return { success: true };
  }

  // LOGOUT

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);

    setUser(null);
  }

  // CONTINUE AS GUEST

  function continueAsGuest() {
    logout();
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        signup,
        login,
        logout,
        continueAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
