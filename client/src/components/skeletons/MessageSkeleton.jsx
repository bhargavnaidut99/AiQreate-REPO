// ChatterBox/frontend/src/components/skeletons/MessageSkeleton.jsx
import { Box, Skeleton } from "@mui/material";

const MessageSkeleton = () => {
	return (
		<>
			<Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
				<Skeleton variant="circular" width={40} height={40} />
				<Box sx={{ ml: 2, width: "70%" }}>
					<Skeleton variant="text" sx={{ fontSize: "0.8rem" }} />
					<Skeleton variant="text" sx={{ fontSize: "0.8rem" }} />
				</Box>
			</Box>
			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "flex-end",
					mb: 2,
				}}
			>
				<Box sx={{ mr: 2, width: "70%" }}>
					<Skeleton variant="text" sx={{ fontSize: "0.8rem" }} />
					<Skeleton variant="text" sx={{ fontSize: "0.8rem" }} />
				</Box>
				<Skeleton variant="circular" width={40} height={40} />
			</Box>
		</>
	);
};
export default MessageSkeleton;