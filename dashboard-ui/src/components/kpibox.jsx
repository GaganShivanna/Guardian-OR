const kpibox = ({ title, value }) => {
    return (
      <div
        style={{
          background: "#f1f5f9",
          padding: "20px",
          borderRadius: "8px",
          minWidth: "200px"
        }}
      >
        <h4>{title}</h4>
        <h2>{value}</h2>
      </div>
    );
  };
  
  export default kpibox;
  