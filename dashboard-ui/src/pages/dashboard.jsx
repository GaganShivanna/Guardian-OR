import Sidebar from "../components/sidebar";
import Header from "../components/header";
import KPIBox from "../components/kpibox";

const Dashboard = () => {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px" }}>
        <Header />

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <KPIBox title="Overall Compliance" value="92%" />
          <KPIBox title="Total Entries" value="184" />
          <KPIBox title="Non-Compliant Events" value="14" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
