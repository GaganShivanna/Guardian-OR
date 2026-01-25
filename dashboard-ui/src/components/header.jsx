import { Box, Typography, Button } from "@mui/material";

const Header = () => {
  return (
    <Box
      sx={{
        background: "#fff",
        borderBottom: "1px solid #ddd",
        px: 4,
        py: 3,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Box>
        <Typography variant="h4" fontWeight="bold">
          Infection Control Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time OR hand hygiene monitoring
        </Typography>
      </Box>

      <Box display="flex" gap={2}>
        <Button variant="outlined">Refresh</Button>
        <Button variant="contained">Export Report</Button>
      </Box>
    </Box>
  );
};

export default Header;
