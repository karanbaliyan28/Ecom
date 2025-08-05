import * as React from "react";
// import { useToast as useToastPrimitive } from "@radix-ui/react-toast"; // Optional, if you use radix toast directly

const ToastContext = React.createContext();

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([]);

  const toast = ({ title, description }) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ toast, toasts }}>
      {children}
    </ToastContext.Provider>
  );
}

// Optional: UI Toast component, if you're not using shadcn built-in Toast
export function Toast({ title, description }) {
  return (
    <div className="bg-black text-white p-4 rounded shadow">
      <strong>{title}</strong>
      <div>{description}</div>
    </div>
  );
}
