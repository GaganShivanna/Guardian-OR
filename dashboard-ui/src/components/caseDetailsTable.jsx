import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Collapse,
  Box,
  Chip,
  Typography,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

const CaseRow = ({ row }) => {
  const [open, setOpen] = useState(false);
  const compliant = parseFloat(row.complianceRate) >= 85;

  return (
    <>
      <TableRow hover>
        <TableCell>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>

        <TableCell>{row.room}</TableCell>
        <TableCell>{row.procedure}</TableCell>
        <TableCell>{row.date.toLocaleDateString()}</TableCell>
        <TableCell align="center">{row.totalEntries}</TableCell>

        <TableCell align="center">
          <Typography
            fontWeight="bold"
            color={compliant ? "success.main" : "error.main"}
          >
            {row.complianceRate}%
          </Typography>
        </TableCell>

        <TableCell align="right">
          <Chip
            label={row.status === "completed" ? "Completed" : "In Progress"}
            color={row.status === "completed" ? "default" : "primary"}
            size="small"
          />
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={7} sx={{ p: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ p: 3, backgroundColor: "#f9fafb" }}>
              <Typography fontWeight="bold" mb={1}>
                Case Details
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="caption">Compliant</Typography>
                  <Typography fontWeight="bold" color="success.main">
                    {row.compliantEntries}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption">Non-Compliant</Typography>
                  <Typography fontWeight="bold" color="error.main">
                    {row.nonCompliantEntries}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption">Duration</Typography>
                  <Typography fontWeight="bold">
                    {row.duration} min
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption">Risk Level</Typography>
                  <Typography
                    fontWeight="bold"
                    color={compliant ? "success.main" : "warning.main"}
                  >
                    {compliant ? "Low" : "Medium"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

const CaseDetailsTable = ({ data }) => {
  return (
    <TableContainer component={Paper} elevation={0}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Room</TableCell>
            <TableCell>Procedure</TableCell>
            <TableCell>Date</TableCell>
            <TableCell align="center">Entries</TableCell>
            <TableCell align="center">Compliance</TableCell>
            <TableCell align="right">Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {data.map((row) => (
            <CaseRow key={row.id} row={row} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CaseDetailsTable;
