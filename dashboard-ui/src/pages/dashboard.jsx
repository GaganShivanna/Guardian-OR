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

const Dashboard = () => {
  // generate mock data once
  const data = useMemo(() => generateMockData(), []);

  // basic stats
  const totalEntries = data.reduce((sum, d) => sum + d.totalEntries, 0);
  const totalCompliant = data.reduce((sum, d) => sum + d.compliantEntries, 0);
  const totalNonCompliant = totalEntries - totalCompliant;

  const complianceRate = totalEntries
    ? ((totalCompliant / totalEntries) * 100).toFixed(1)
    : "0.0";

  // tab state
  const [tab, setTab] = useState(0);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      {/* Header */}
      <Header />

      {/* Main content */}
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
              subtitle="Last 7 days"
              color="blue"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <KPIBox
              icon={CheckCircle}
              label="Compliant Events"
              value={totalCompliant}
              subtitle={`${data.length} surgical cases`}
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

        {/* MAIN CARD WITH TABS */}
        <Paper elevation={3} sx={{ borderRadius: 4 }}>
          {/* Tabs */}
          <Tabs
            value={tab}
            onChange={(e, newValue) => setTab(newValue)}
            indicatorColor="primary"
            textColor="primary"
            sx={{
              borderBottom: "1px solid #e0e0e0",
              px: 2,
            }}
          >
            <Tab label="Overview" />
            <Tab label="Case Details" />
            <Tab label="Room Analysis" />
            <Tab label="Trends" />
          </Tabs>

          {/* Tab Content */}
          <Box sx={{ p: 4 }}>
            {/* OVERVIEW TAB */}
            {tab === 0 && (
              <Box>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Compliance Trend
                </Typography>

                <Box
                  sx={{
                    background: "linear-gradient(180deg, #f3f7ff, #eef3ff)",
                    borderRadius: 4,
                    p: 3,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight="bold">
                      Last 7 Days
                    </Typography>

                    <Box
                      sx={{
                        background: "#ffffff",
                        px: 2,
                        py: 0.5,
                        borderRadius: 2,
                        boxShadow: 1,
                        fontSize: 14,
                      }}
                    >
                      Target: 95%
                    </Box>
                  </Box>

                  <ComplianceLineChart data={complianceTrendData} />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mt: 2,
                    }}
                  >
                    <Typography variant="body2" color="error">
                      ● Target: 95%
                    </Typography>
                    <Typography variant="body2" color="success.main">
                      ● Average: {complianceRate}%
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}

            {/* CASE DETAILS TAB */}
            {tab === 1 && (
              <Box>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Surgical Cases
                </Typography>

                <CaseDetailsTable data={data.slice(0, 10)} />
              </Box>
            )}

            {/* ROOM ANALYSIS TAB */}
            {tab === 2 && (
              <Box>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Room-wise Compliance
                </Typography>

                <Box
                  sx={{
                    background: "linear-gradient(180deg, #f0f7ff, #e9f2ff)",
                    borderRadius: 4,
                    p: 3,
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold" mb={2}>
                    Compliance by Operating Room
                  </Typography>

                  <RoomBarChart data={roomComplianceData} />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mt: 2,
                    }}
                  >
                    <Typography variant="body2" color="error">
                      ● Below target (95%)
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Updated daily
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}

            {/* TRENDS TAB */}
            {tab === 3 && (
              <Box>
                <Typography variant="h6" fontWeight="bold" mb={2}>
                  Trends
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Long-term compliance trends (Firebase-powered).
                </Typography>
              </Box>
            )}
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default Dashboard;
