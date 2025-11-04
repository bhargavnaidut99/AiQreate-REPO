// client/src/hooks/useListenTyping.js
import { useEffect, useState } from "react";
import { useSocketContext } from "../context/SocketContext";
import useConversation from "../zustand/useConversation";

const useListenTyping = () => {
	const [isTyping, setIsTyping] = useState(false);
	const { socket } = useSocketContext();
	const { selectedConversation } = useConversation();

	useEffect(() => {
		if (socket) {
			const handleTyping = ({ senderId }) => {
				if (senderId === selectedConversation?._id) {
					setIsTyping(true);
				}
			};

			const handleStopTyping = ({ senderId }) => {
				if (senderId === selectedConversation?._id) {
					setIsTyping(false);
				}
			};

			socket.on("typing", handleTyping);
			socket.on("stopTyping", handleStopTyping);

			return () => {
				socket.off("typing", handleTyping);
				socket.off("stopTyping", handleStopTyping);
			};
		}
	}, [socket, selectedConversation]);

	return { isTyping };
};

export default useListenTyping;