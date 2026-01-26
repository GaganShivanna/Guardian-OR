import { Box, Typography, Button } from "@mui/material";

const Header = ({ onExportPDF }) => {
  return (
    <Box
      sx={{
        background: "#fff",
        borderBottom: "1px solid #ddd",
        px: 4,
        py: 3,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box>
        <Typography variant="h4" fontWeight="bold">
          SaniSense Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time OR hand hygiene monitoring
        </Typography>
      </Box>

      {/* ONLY keep actions that work */}
      <Button
        variant="contained"
        onClick={onExportPDF}
      >
        Export PDF
      </Button>
    </Box>
  );
};

export default Header;
