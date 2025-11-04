// client/src/components/messages/Message.jsx
import { useAuthContext } from "../../context/AuthContext";
import { extractTime } from "../../utils/extractTime";
import useConversation from "../../zustand/useConversation";
import { Box, Avatar, Paper, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

const Message = ({ message, prevMessage }) => {
	const { authUser } = useAuthContext();
	const { selectedConversation } = useConversation();
	const theme = useTheme();
	const fromMe = message.senderId === authUser._id;
	const formattedTime = extractTime(message.createdAt);
	const profilePic = fromMe
		? authUser.profilePic
		: selectedConversation?.profilePic;
	const shakeClass = message.shouldShake;
	const fromSameUser = prevMessage && prevMessage.senderId === message.senderId;

	let bubbleBgColor;
	let textColor;

	if (fromMe) {
		if (theme.palette.mode === "dark") {
			bubbleBgColor = "#DAA520";
			textColor = "#000000";
		} else {
			bubbleBgColor = "#121212";
			textColor = "#FFFFFF";
		}
	} else {
		bubbleBgColor = theme.palette.background.paper;
		textColor = theme.palette.text.primary;
	}

	const shakeAnimation = {
		"@keyframes shake": {
			"10%, 90%": { transform: "translate3d(-1px, 0, 0)" },
			"20%, 80%": { transform: "translate3d(2px, 0, 0)" },
			"30%, 50%, 70%": { transform: "translate3d(-4px, 0, 0)" },
			"40%, 60%": { transform: "translate3d(4px, 0, 0)" },
		},
	};

	return (
		<Box
			sx={{
				display: "flex",
				justifyContent: fromMe ? "flex-end" : "flex-start",
				mb: fromSameUser ? 0.5 : 2,
				alignItems: "flex-end",
			}}
		>
			{!fromMe && (
				<Avatar
					sx={{
						width: 40,
						height: 40,
						mr: 1,
						visibility: fromSameUser ? "hidden" : "visible",
					}}
					src={profilePic}
				/>
			)}
			<Box>
				{!fromSameUser && (
					<Typography
						variant="caption"
						sx={{
							display: "block",
							textAlign: fromMe ? "right" : "left",
							color: "text.secondary",
							mb: 0.5,
							mx: 1,
						}}
					>
						{fromMe ? authUser.fullName : selectedConversation?.fullName}
					</Typography>
				)}
				<Paper
					elevation={fromMe ? 2 : 1}
					sx={{
						p: 1.5,
						borderRadius: "12px",
						borderBottomLeftRadius: !fromMe && !fromSameUser ? "0px" : "12px",
						borderBottomRightRadius: fromMe && !fromSameUser ? "0px" : "12px",
						bgcolor: bubbleBgColor,
						maxWidth: "400px",
						animation: shakeClass
							? "shake 0.82s cubic-bezier(0.36, 0.07, 0.19, 0.97) both"
							: "none",
						...shakeAnimation,
					}}
				>
					<Typography variant="body1" sx={{ color: textColor }}>
						{message.message}
					</Typography>
				</Paper>
				<Typography
					variant="caption"
					sx={{
						display: "block",
						textAlign: "right",
						color: "text.secondary",
						mt: 0.5,
					}}
				>
					{formattedTime}
				</Typography>
			</Box>
			{fromMe && (
				<Avatar
					sx={{
						width: 40,
						height: 40,
						ml: 1,
						visibility: fromSameUser ? "hidden" : "visible",
					}}
					src={profilePic}
				/>
			)}
		</Box>
	);
};

export default Message;
