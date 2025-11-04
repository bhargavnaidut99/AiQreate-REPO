// client/src/components/sidebar/Sidebar.jsx
import Conversations from "./Conversations";
import LogoutButton from "./LogoutButton";
import SearchInput from "./SearchInput";
import { Box, Divider } from "@mui/material";

const Sidebar = () => {
	return (
		<Box
			sx={{
				width: { xs: "90px", sm: "250px", md: "300px" },
				p: 2,
				display: "flex",
				flexDirection: "column",
				borderRight: (theme) => `1px solid ${theme.palette.divider}`,
			}}
		>
			<SearchInput />
			<Divider sx={{ my: 2 }} />
			<Conversations />
			<LogoutButton />
		</Box>
	);
};
export default Sidebar;