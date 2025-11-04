// client/src/App.jsx
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import SignUp from "./pages/signup/SignUp";
import { Toaster } from "react-hot-toast";
import { useAuthContext } from "./context/AuthContext";
import { useTheme } from "./context/ThemeContext";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useMemo } from "react";
import { Box } from "@mui/material";
import ThemeToggleButton from "./components/ThemeToggleButton";

function App() {
	const { authUser } = useAuthContext();
	const { mode } = useTheme();

	const theme = useMemo(
		() =>
			createTheme({
				palette: {
					mode: mode,
					...(mode === "dark"
						? {
								// Dark Mode Palette
								primary: { main: "#90caf9" },
								secondary: {
									main: "#DAA520", // Golden Yellow
									contrastText: "#000000", // Black text on button
								},
								background: { paper: "rgba(30, 30, 30, 0.6)" },
						  }
						: {
								// Light Mode Palette
								primary: { main: "#1976d2" },
								secondary: {
									main: "#121212", // Black
									contrastText: "#FFFFFF", // White text on button
								},
								background: { paper: "rgba(255, 255, 255, 0.7)" },
						  }),
				},
			}),
		[mode]
	);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
				sx={{
					minHeight: "100vh",
					width: "100vw",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					background:
						mode === "dark"
							? 'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url("/bg_dark.png")'
							: 'linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), url("/bg_light.png")',
					backgroundRepeat: "no-repeat",
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundAttachment: "fixed",
				}}
			>
				<ThemeToggleButton />
				<Routes>
					<Route
						path="/"
						element={authUser ? <Home /> : <Navigate to={"/login"} />}
					/>
					<Route
						path="/login"
						element={authUser ? <Navigate to="/" /> : <Login />}
					/>
					<Route
						path="/signup"
						element={authUser ? <Navigate to="/" /> : <SignUp />}
					/>
				</Routes>
				<Toaster />
			</Box>
		</ThemeProvider>
	);
}

export default App;