// client/src/components/ThemeToggleButton.jsx
import { IconButton } from "@mui/material";
import { useTheme } from "../context/ThemeContext";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

const ThemeToggleButton = () => {
	const { mode, toggleTheme } = useTheme();

	return (
		<IconButton
			sx={{ position: "absolute", top: 16, right: 16 }}
			onClick={toggleTheme}
			color="inherit"
		>
			{mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
		</IconButton>
	);
};
export default ThemeToggleButton;