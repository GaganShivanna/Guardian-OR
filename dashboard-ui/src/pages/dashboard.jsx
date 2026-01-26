import { useMemo, useState } from "react";
import { Grid, Box, Paper, Tabs, Tab, Typography } from "@mui/material";
import {
  Activity,
  Users,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

import Header from "../components/header";
import KPIBox from "../components/kpibox";
import ComplianceLineChart from "../components/complianceLineChart";
import RoomBarChart from "../components/roomBarChart";
import CaseDetailsTable from "../components/caseDetailsTable";

import { generateMockData } from "../data/mockdata";
import { complianceTrendData } from "../data/chartdata";
import { roomComplianceData } from "../data/roomchartdata";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Dashboard = () => {
  const [tab, setTab] = useState(0);

  // ✅ MOCK DATA SOURCE
  const data = useMemo(() => generateMockData(), []);

  // ✅ KPI AGGREGATION (MOCK)
  const totalEntries = data.reduce((sum, d) => sum + d.totalEntries, 0);
  const totalCompliant = data.reduce((sum, d) => sum + d.compliantEntries, 0);
  const totalNonCompliant = totalEntries - totalCompliant;

  const complianceRate = totalEntries
    ? ((totalCompliant / totalEntries) * 100).toFixed(1)
    : "0.0";

  // ✅ PDF EXPORT
  const handleExportPDF = async () => {
    const report = document.getElementById("pdf-report");
    if (!report) return;

    report.style.display = "block";

    const canvas = await html2canvas(report, {
      scale: 2,
      useCORS: true,
    });

    report.style.display = "none";

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    const timestamp = new Date()
      .toISOString()
      .replace(/T/, "_")
      .replace(/:/g, "-")
      .split(".")[0];

    pdf.save(`OR_Hand_Hygiene_Report_${timestamp}.pdf`);
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      {/* HEADER */}
      <Header onExportPDF={handleExportPDF} />

      {/* ===================== */}
      {/* VISIBLE DASHBOARD */}
      {/* ===================== */}
      <Box sx={{ px: 4, py: 4 }}>
        {/* KPI GRID */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <KPIBox
              icon={Activity}
              label="Overall Compliance"
              value={`${complianceRate}%`}
              subtitle="Target: 95%"
              color="red"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <KPIBox
              icon={Users}
              label="Total Entry Events"
              value={totalEntries}
              subtitle="Simulated OR activity"
              color="blue"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <KPIBox
              icon={CheckCircle}
              label="Compliant Events"
              value={totalCompliant}
              subtitle="Hygiene performed"
              color="green"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <KPIBox
              icon={AlertTriangle}
              label="Non-Compliant Events"
              value={totalNonCompliant}
              subtitle="Requires review"
              color="orange"
            />
          </Grid>
        </Grid>

        {/* MAIN CARD */}
        <Paper elevation={3} sx={{ borderRadius: 4 }}>
          <Tabs
            value={tab}
            onChange={(e, v) => setTab(v)}
            sx={{ borderBottom: "1px solid #e0e0e0", px: 2 }}
          >
            <Tab label="Overview" />
            <Tab label="Case Details" />
            <Tab label="Room Analysis" />
            <Tab label="Trends" />
          </Tabs>

          <Box sx={{ p: 4 }}>
            {tab === 0 && (
              <ComplianceLineChart data={complianceTrendData} />
            )}

            {tab === 1 && (
              <CaseDetailsTable data={data.slice(0, 10)} />
            )}

            {tab === 2 && (
              <RoomBarChart data={roomComplianceData} />
            )}

            {tab === 3 && (
              <Typography variant="body2" color="text.secondary">
                Trends shown using simulated historical data.
                Real-time Firebase integration is available when deployed.
              </Typography>
            )}
          </Box>
        </Paper>
      </Box>

      {/* ===================== */}
      {/* HIDDEN PDF REPORT */}
      {/* ===================== */}
      <Box
        id="pdf-report"
        sx={{
          display: "none",
          position: "absolute",
          top: 0,
          left: 0,
          width: "210mm",
          padding: "16mm",
          backgroundColor: "#ffffff",
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Operating Room Hand Hygiene Compliance Report
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={3}>
          Generated on {new Date().toLocaleDateString()}
        </Typography>

        <Typography variant="h6" fontWeight="bold" mb={2}>
          Compliance Summary
        </Typography>

        <Grid container spacing={2} mb={3}>
          <Grid item xs={3}>Compliance: {complianceRate}%</Grid>
          <Grid item xs={3}>Entries: {totalEntries}</Grid>
          <Grid item xs={3}>Compliant: {totalCompliant}</Grid>
          <Grid item xs={3}>Non-Compliant: {totalNonCompliant}</Grid>
        </Grid>

        <ComplianceLineChart data={complianceTrendData} />
        <RoomBarChart data={roomComplianceData} />
        <CaseDetailsTable data={data.slice(0, 10)} />
      </Box>
    </Box>
  );
};

export default Dashboard;
