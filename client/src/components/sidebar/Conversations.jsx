import useGetConversations from "../../hooks/useGetConversations";
import { getRandomEmoji } from "../../utils/emojis";
import Conversation from "./Conversation";
import { Box, List, CircularProgress } from "@mui/material";

const Conversations = () => {
	const { loading, conversations } = useGetConversations();
	return (
		<Box sx={{ flexGrow: 1, overflow: "auto" }}>
			<List>
				{conversations.map((conversation, idx) => (
					<Conversation
						key={conversation._id}
						conversation={conversation}
						emoji={getRandomEmoji()}
						lastIdx={idx === conversations.length - 1}
					/>
				))}

				{loading ? (
					<Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
						<CircularProgress />
					</Box>
				) : null}
			</List>
		</Box>
	);
};
export default Conversations;