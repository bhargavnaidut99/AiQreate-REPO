import { useSocketContext } from "../../context/SocketContext";
import useConversation from "../../zustand/useConversation";
import {
	ListItem,
	ListItemButton,
	ListItemAvatar,
	Avatar,
	ListItemText,
	Badge,
	Typography,
	Divider,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledBadge = styled(Badge)(({ theme }) => ({
	"& .MuiBadge-badge": {
		backgroundColor: "#44b700",
		color: "#44b700",
		boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
	},
}));

const Conversation = ({ conversation, lastIdx, emoji }) => {
	const { selectedConversation, setSelectedConversation } = useConversation();
	const isSelected = selectedConversation?._id === conversation._id;

	const { onlineUsers } = useSocketContext();
	const isOnline = onlineUsers.includes(conversation._id);

	return (
		<>
			<ListItem disablePadding>
				<ListItemButton
					selected={isSelected}
					onClick={() => setSelectedConversation(conversation)}
				>
					<ListItemAvatar>
						{isOnline ? (
							<StyledBadge
								overlap="circular"
								anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
								variant="dot"
							>
								<Avatar
									alt={conversation.fullName}
									src={conversation.profilePic}
								/>
							</StyledBadge>
						) : (
							<Avatar
								alt={conversation.fullName}
								src={conversation.profilePic}
							/>
						)}
					</ListItemAvatar>
					<ListItemText primary={conversation.fullName} />
					<Typography>{emoji}</Typography>
				</ListItemButton>
			</ListItem>
			{!lastIdx && <Divider variant="inset" component="li" />}
		</>
	);
};
export default Conversation;