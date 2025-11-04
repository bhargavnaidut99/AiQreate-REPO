// client/src/pages/login/Login.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import useLogin from "../../hooks/useLogin";
import {
	Box,
	Typography,
	TextField,
	Button,
	CircularProgress,
	Grid,
	Paper,
	Avatar,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const Login = () => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const { loading, login } = useLogin();

	const handleSubmit = async (e) => {
		e.preventDefault();
		await login(username, password);
	};

	return (
		<Paper
			elevation={12}
			sx={{
				padding: 4,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				width: "100%",
				maxWidth: "400px",
				backgroundColor: (theme) => theme.palette.background.paper,
				backdropFilter: "blur(10px)",
				border: "1px solid rgba(255, 255, 255, 0.2)",
				borderRadius: "12px",
			}}
		>
			<Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
				<LockOutlinedIcon />
			</Avatar>
			<Typography component="h1" variant="h5">
				Login to{" "}
				<Box
					component="span"
					sx={{ color: "secondary.main", fontWeight: "bold" }}
				>
					ChatterBox
				</Box>
			</Typography>
			<Box
				component="form"
				onSubmit={handleSubmit}
				noValidate
				sx={{ mt: 1, width: "100%" }}
			>
				<TextField
					margin="normal"
					required
					fullWidth
					id="username"
					label="Username"
					name="username"
					autoComplete="username"
					autoFocus
					value={username}
					onChange={(e) => setUsername(e.target.value)}
				/>
				<TextField
					margin="normal"
					required
					fullWidth
					name="password"
					label="Password"
					type="password"
					id="password"
					autoComplete="current-password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				<Button
					type="submit"
					fullWidth
					variant="contained"
					color="secondary"
					disabled={loading}
					sx={{ mt: 3, mb: 2, height: "44px" }}
				>
					{loading ? (
						<CircularProgress size={24} color="inherit" />
					) : (
						"Login"
					)}
				</Button>
				<Grid container justifyContent="flex-end">
					<Grid item>
						<Link to="/signup" style={{ textDecoration: "none" }}>
							<Typography variant="body2" color="primary">
								{"Don't have an account? Sign Up"}
							</Typography>
						</Link>
					</Grid>
				</Grid>
			</Box>
		</Paper>
	);
};

export default Login;