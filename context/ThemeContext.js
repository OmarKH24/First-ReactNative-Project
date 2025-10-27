import { createContext, useState, useContext } from "react";

// Create Context
const ThemeContext = createContext();

// Context Provider
export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
export const useDarkMode = () => useContext(ThemeContext);
