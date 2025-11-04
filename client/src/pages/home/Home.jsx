// client/src/pages/home/Home.jsx
import MessageContainer from "../../components/messages/MessageContainer";
import Sidebar from "../../components/sidebar/Sidebar";
import { Box } from "@mui/material";

const Home = () => {
	return (
		<Box
			sx={{
				height: { xs: "90vh", md: "80vh" },
				width: { xs: "95vw", md: "90vw" },
				maxWidth: "1200px",
				display: "flex",
				borderRadius: "12px",
				overflow: "hidden",
				boxShadow: 24,
				backgroundColor: (theme) => theme.palette.background.paper,
				backdropFilter: "blur(10px)",
				border: "1px solid rgba(255, 255, 255, 0.2)",
			}}
		>
			<Sidebar />
			<MessageContainer />
		</Box>
	);
};
export default Home;