// client/src/components/messages/Messages.jsx
import { useEffect, useRef } from "react";
import useGetMessages from "../../hooks/useGetMessages";
import MessageSkeleton from "../skeletons/MessageSkeleton";
import Message from "./Message";
import useListenMessages from "../../hooks/useListenMessages";
import { Box, Typography } from "@mui/material";

const Messages = () => {
	const { messages, loading } = useGetMessages();
	useListenMessages();
	const lastMessageRef = useRef();

	useEffect(() => {
		setTimeout(() => {
			lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
		}, 100);
	}, [messages]);

	return (
		<Box sx={{ flexGrow: 1, overflow: "auto", p: 2 }}>
			{loading &&
				[...Array(3)].map((_, idx) => <MessageSkeleton key={idx} />)}

			{!loading &&
				messages.length > 0 &&
				messages.map((message, index) => (
					<Box key={message._id} ref={lastMessageRef}>
						<Message
							message={message}
							prevMessage={index > 0 ? messages[index - 1] : null}
						/>
					</Box>
				))}
				
			{!loading && messages.length === 0 && (
				<Typography
					variant="body1"
					align="center"
					sx={{ color: "text.secondary", mt: 4 }}
				>
					Send a message to start the conversation
				</Typography>
			)}
		</Box>
	);
};
export default Messages;