// client/src/pages/signup/SignUp.jsx
import { Link } from "react-router-dom";
import GenderCheckbox from "./GenderCheckbox";
import { useState } from "react";
import useSignup from "../../hooks/useSignup";
import {
	Box,
	Paper,
	Typography,
	TextField,
	Button,
	CircularProgress,
	Grid,
	Avatar,
} from "@mui/material";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";

const SignUp = () => {
	const [inputs, setInputs] = useState({
		fullName: "",
		username: "",
		password: "",
		confirmPassword: "",
		gender: "",
	});
	const { loading, signup } = useSignup();

	const handleCheckboxChange = (gender) => {
		setInputs({ ...inputs, gender });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		await signup(inputs);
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
				<PersonAddAltIcon />
			</Avatar>
			<Typography component="h1" variant="h5">
				Sign Up to{" "}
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
				sx={{ mt: 1 }}
			>
				{/* TextFields and GenderCheckbox remain the same */}
				<TextField
					margin="normal"
					required
					fullWidth
					id="fullName"
					label="Full Name"
					name="fullName"
					autoComplete="name"
					autoFocus
					value={inputs.fullName}
					onChange={(e) =>
						setInputs({ ...inputs, fullName: e.target.value })
					}
				/>
				<TextField
					margin="normal"
					required
					fullWidth
					id="username"
					label="Username"
					name="username"
					autoComplete="username"
					value={inputs.username}
					onChange={(e) =>
						setInputs({ ...inputs, username: e.target.value })
					}
				/>
				<TextField
					margin="normal"
					required
					fullWidth
					name="password"
					label="Password"
					type="password"
					id="password"
					autoComplete="new-password"
					value={inputs.password}
					onChange={(e) =>
						setInputs({ ...inputs, password: e.target.value })
					}
				/>
				<TextField
					margin="normal"
					required
					fullWidth
					name="confirmPassword"
					label="Confirm Password"
					type="password"
					id="confirmPassword"
					autoComplete="new-password"
					value={inputs.confirmPassword}
					onChange={(e) =>
						setInputs({
							...inputs,
							confirmPassword: e.target.value,
						})
					}
				/>
				<GenderCheckbox
					onCheckboxChange={handleCheckboxChange}
					selectedGender={inputs.gender}
				/>
				<Button
					type="submit"
					fullWidth
					variant="contained"
					color="secondary"
					disabled={loading}
					sx={{ mt: 1, mb: 2, height: "40px" }}
				>
					{loading ? (
						<CircularProgress size={24} color="inherit" />
					) : (
						"Sign Up"
					)}
				</Button>
				<Grid container justifyContent="flex-end">
					<Grid item>
						<Link
							to="/login"
							style={{ textDecoration: "none" }}
						>
							<Typography variant="body2" color="primary">
								Already have an account? Login
							</Typography>
						</Link>
					</Grid>
				</Grid>
			</Box>
		</Paper>
	);
};

export default SignUp;