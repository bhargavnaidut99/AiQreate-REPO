import {
	FormControl,
	FormLabel,
	RadioGroup,
	FormControlLabel,
	Radio,
} from "@mui/material";

const GenderCheckbox = ({ onCheckboxChange, selectedGender }) => {
	return (
		<FormControl component="fieldset" sx={{ mt: 1, mb: 1 }}>
			<FormLabel component="legend">Gender</FormLabel>
			<RadioGroup
				row
				aria-label="gender"
				name="gender"
				value={selectedGender}
				onChange={(e) => onCheckboxChange(e.target.value)}
			>
				<FormControlLabel value="male" control={<Radio />} label="Male" />
				<FormControlLabel value="female" control={<Radio />} label="Female" />
			</RadioGroup>
		</FormControl>
	);
};

export default GenderCheckbox;