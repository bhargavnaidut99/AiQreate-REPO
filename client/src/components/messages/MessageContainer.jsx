// client/src/components/messages/MessageContainer.jsx
import { useEffect } from "react";
import useConversation from "../../zustand/useConversation";
import MessageInput from "./MessageInput";
import Messages from "./Messages";
import { useAuthContext } from "../../context/AuthContext";
import useListenTyping from "../../hooks/useListenTyping";
import { Box, Typography, Paper } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";

const MessageContainer = () => {
	const { selectedConversation, setSelectedConversation } = useConversation();
	const { isTyping } = useListenTyping();

	useEffect(() => {
		return () => setSelectedConversation(null);
	}, [setSelectedConversation]);

	return (
		<Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
			{!selectedConversation ? (
				<NoChatSelected />
			) : (
				<>
					<Paper
						square
						elevation={2}
						sx={{
							p: 2,
							zIndex: 1,
							backgroundColor: "background.paper",
						}}
					>
						<Typography variant="body1">
							<Box component="span" sx={{ color: "text.secondary" }}>
								To:{" "}
							</Box>
							<Box component="span" sx={{ fontWeight: "bold" }}>
								{selectedConversation.fullName}
							</Box>
						</Typography>
						{isTyping && (
							<Typography variant="caption" sx={{ fontStyle: "italic" }}>
								Typing...
							</Typography>
						)}
					</Paper>
					<Messages />
					<MessageInput />
				</>
			)}
		</Box>
	);
};
export default MessageContainer;

const NoChatSelected = () => {
	const { authUser } = useAuthContext();
	return (
		<Box
			sx={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				height: "100%",
				flexDirection: "column",
				textAlign: "center",
				p: 2,
			}}
		>
			<Typography variant="h6" gutterBottom>
				Welcome, {authUser.fullName} 👋
			</Typography>
			<Typography variant="subtitle1">
				Select a chat to start messaging
			</Typography>
			<ChatIcon sx={{ fontSize: "60px", mt: 2, color: "action.active" }} />
		</Box>
	);
};