import { useState } from "react";
import useConversation from "../../zustand/useConversation";
import useGetConversations from "../../hooks/useGetConversations";
import toast from "react-hot-toast";
import { Box, TextField, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const SearchInput = () => {
	const [search, setSearch] = useState("");
	const { setSelectedConversation } = useConversation();
	const { conversations } = useGetConversations();

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!search) return;
		if (search.length < 3) {
			return toast.error("Search term must be at least 3 characters long");
		}

		const conversation = conversations.find((c) =>
			c.fullName.toLowerCase().includes(search.toLowerCase())
		);

		if (conversation) {
			setSelectedConversation(conversation);
			setSearch("");
		} else {
			toast.error("No such user found!");
		}
	};

	return (
		<Box
			component="form"
			onSubmit={handleSubmit}
			sx={{ display: "flex", alignItems: "center", width: "100%" }}
		>
			<TextField
				variant="outlined"
				fullWidth
				size="small"
				placeholder="Search…"
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				sx={{
					"& .MuiOutlinedInput-root": {
						borderRadius: "50px",
					},
				}}
			/>
			<IconButton type="submit" sx={{ p: "10px", ml: -5.5 }} aria-label="search">
				<SearchIcon />
			</IconButton>
		</Box>
	);
};
export default SearchInput;