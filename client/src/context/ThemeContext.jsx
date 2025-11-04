// client/src/context/ThemeContext.jsx
import { createContext, useState, useContext, useMemo } from "react";

export const ThemeContext = createContext();

export const useTheme = () => {
	return useContext(ThemeContext);
};

export const ThemeContextProvider = ({ children }) => {
	const [mode, setMode] = useState("dark");

	const toggleTheme = () => {
		setMode((prevMode) => (prevMode === "dark" ? "light" : "dark"));
	};

	const themeValue = useMemo(() => ({ mode, toggleTheme }), [mode]);

	return (
		<ThemeContext.Provider value={themeValue}>
            {children}
        </ThemeContext.Provider>
	);
};