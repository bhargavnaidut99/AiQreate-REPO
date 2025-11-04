// client/src/components/messages/MessageInput.jsx
import { useState, useRef, useEffect } from "react";
import useSendMessage from "../../hooks/useSendMessage";
import useConversation from "../../zustand/useConversation";
import { useSocketContext } from "../../context/SocketContext";
import {
	Box,
	TextField,
	IconButton,
	CircularProgress,
	InputAdornment,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

const MessageInput = () => {
	const [message, setMessage] = useState("");
	const { loading, sendMessage } = useSendMessage();
	const { selectedConversation } = useConversation();
	const { socket } = useSocketContext();
	const typingTimeoutRef = useRef(null);

	const handleTyping = (e) => {
		setMessage(e.target.value);

		if (socket) {
			socket.emit("typing", { receiverId: selectedConversation._id });

			if (typingTimeoutRef.current) {
				clearTimeout(typingTimeoutRef.current);
			}

			typingTimeoutRef.current = setTimeout(() => {
				socket.emit("stopTyping", { receiverId: selectedConversation._id });
			}, 2000); // 2 seconds of inactivity
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!message.trim()) return;

		if (socket && typingTimeoutRef.current) {
			clearTimeout(typingTimeoutRef.current);
			socket.emit("stopTyping", { receiverId: selectedConversation._id });
		}

		await sendMessage(message);
		setMessage("");
	};

	useEffect(() => {
		return () => {
			if (typingTimeoutRef.current) {
				clearTimeout(typingTimeoutRef.current);
			}
		};
	}, []);

	return (
		<Box
			component="form"
			onSubmit={handleSubmit}
			sx={{
				p: 2,
				mt: "auto",
				backgroundColor: "background.default",
			}}
		>
			<TextField
				fullWidth
				variant="outlined"
				placeholder="Send a message"
				value={message}
				onChange={handleTyping}
				autoComplete="off"
				InputProps={{
					endAdornment: (
						<InputAdornment position="end">
							<IconButton type="submit" edge="end" disabled={loading}>
								{loading ? <CircularProgress size={24} /> : <SendIcon />}
							</IconButton>
						</InputAdornment>
					),
				}}
			/>
		</Box>
	);
};
export default MessageInput;