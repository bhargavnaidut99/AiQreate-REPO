// client/src/components/sidebar/LogoutButton.jsx
import { useState } from "react";
import useLogout from "../../hooks/useLogout";
import {
	Box,
	IconButton,
	CircularProgress,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

const LogoutButton = () => {
	const { loading, logout } = useLogout();
	const [open, setOpen] = useState(false);

	const handleClickOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	const handleLogout = () => {
		logout();
		handleClose();
	};

	return (
		<>
			<Box sx={{ mt: "auto" }}>
				{!loading ? (
					<IconButton aria-label="logout" onClick={handleClickOpen}>
						<LogoutIcon />
					</IconButton>
				) : (
					<CircularProgress size={24} />
				)}
			</Box>
			<Dialog
				open={open}
				onClose={handleClose}
				aria-labelledby="alert-dialog-title"
				aria-describedby="alert-dialog-description"
			>
				<DialogTitle id="alert-dialog-title">
					{"Log out of your account?"}
				</DialogTitle>
				<DialogContent>
					<DialogContentText id="alert-dialog-description">
						You will be returned to the login page.
					</DialogContentText>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleClose}>Cancel</Button>
					<Button onClick={handleLogout} autoFocus>
						Log out
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};
export default LogoutButton;