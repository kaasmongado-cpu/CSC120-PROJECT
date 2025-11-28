import { useMemo, useState, useEffect } from "react";
import { FaGraduationCap } from "react-icons/fa";

const Dashboard = ({ batches, setBatches }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const {
    totalApproved,
    totalRejected,
    totalStudents,
    processedBatches,
    overallRate,
  } = useMemo(() => {
    const totalApproved = batches.reduce((sum, b) => sum + b.approved, 0);
    const totalRejected = batches.reduce((sum, b) => sum + b.rejected, 0);
    const totalStudents = batches.reduce((sum, b) => sum + b.total, 0);

    const overallRate =
      totalStudents === 0
        ? "0%"
        : ((totalApproved / totalStudents) * 100).toFixed(1) + "%";

    const processedBatches = batches.map((b) => {
      const rate =
        b.total === 0 ? "0%" : ((b.approved / b.total) * 100).toFixed(1) + "%";
      return { ...b, rate };
    });

    return {
      totalApproved,
      totalRejected,
      totalStudents,
      processedBatches,
      overallRate,
    };
  }, [batches]);

  const handleRemoveBatch = (index) => {
    const updated = [...batches];
    updated.splice(index, 1);
    setBatches(updated);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* HEADER WITH ICON */}
      <header
        style={{
          height: isMobile ? "60px" : "70px",
          backgroundColor: "#0B4F36",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: isMobile ? "0 15px" : "0 25px",
          fontWeight: "bold",
          fontSize: isMobile ? "16px" : "22px",
          borderRadius: "0 0 20px 20px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <FaGraduationCap 
          size={isMobile ? 30 : 40} 
          style={{ marginRight: isMobile ? "10px" : "15px" }} 
        />
        {isMobile ? "SEPS Dashboard" : "Scholarship Eligibility Prediction System"}
      </header>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          overflowY: "auto",
          padding: isMobile ? "15px" : "25px",
          backgroundColor: "#f5f5f5",
        }}
      >
        {/* BATCH STATISTICS SUMMARY TITLE */}
        <h2
          style={{
            fontSize: isMobile ? "18px" : "20px",
            fontWeight: "700",
            marginBottom: "15px",
            color: "#1F2937",
          }}
        >
          Batch Statistics Summary
        </h2>

        {/* STATISTICS CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile 
              ? "repeat(2, 1fr)" 
              : isTablet 
              ? "repeat(3, 1fr)" 
              : "repeat(5, 1fr)",
            gap: isMobile ? "10px" : "15px",
            marginBottom: isMobile ? "20px" : "25px",
          }}
        >
          {[
            { title: "Total Batches", value: batches.length },
            { title: "Total Students", value: totalStudents },
            { title: "Approved", value: totalApproved },
            { title: "Rejected", value: totalRejected },
            { title: "Approval Rate", value: overallRate },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background:
                  index === 2
                    ? "#D4F7D0"
                    : index === 3
                    ? "#FFD5D5"
                    : index === 4
                    ? "#FCECB2"
                    : "white",
                borderRadius: "20px",
                padding: isMobile ? "15px 10px" : "20px",
                textAlign: "center",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                minHeight: isMobile ? "80px" : "auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <p
                style={{
                  fontSize: isMobile ? "11px" : "12px",
                  color: "#4B5563",
                  marginBottom: "5px",
                  fontWeight: "600",
                  lineHeight: "1.3",
                }}
              >
                {item.title}
              </p>
              <p
                style={{
                  fontSize: isMobile ? "18px" : "22px",
                  fontWeight: "700",
                  color: "#1F2937",
                  margin: 0,
                  lineHeight: "1.2",
                }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* BATCH TABLE CARD */}
        <div
          style={{
            background: "white",
            padding: isMobile ? "15px" : "25px",
            borderRadius: "20px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
            overflow: "hidden",
          }}
        >
          <h2
            style={{
              fontSize: isMobile ? "18px" : "20px",
              fontWeight: "700",
              marginBottom: "15px",
              color: "#1F2937",
            }}
          >
            Batch Summary Table
          </h2>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: isMobile ? "12px" : "13px",
                minWidth: isMobile ? "700px" : "800px",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#F0B400", color: "white" }}>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>Batch</th>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>
                    Total Students
                  </th>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>Approved</th>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>Rejected</th>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>
                    Approval Rate
                  </th>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>Status</th>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>
                    Date Created
                  </th>
                  <th style={{ padding: isMobile ? "10px 8px" : "12px", textAlign: "left" }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {processedBatches.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      style={{ 
                        padding: isMobile ? "15px" : "20px", 
                        textAlign: "center",
                        color: "#6B7280"
                      }}
                    >
                      No batches yet. Filter students to create a batch.
                    </td>
                  </tr>
                ) : (
                  processedBatches.map((batch, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: "1px solid #E5E7EB",
                      }}
                    >
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px", 
                        fontWeight: "600",
                        fontSize: isMobile ? "12px" : "inherit"
                      }}>
                        {batch.name}
                      </td>
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px",
                        fontSize: isMobile ? "12px" : "inherit"
                      }}>
                        {batch.total}
                      </td>
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px", 
                        color: "#0B7D2A",
                        fontSize: isMobile ? "12px" : "inherit"
                      }}>
                        {batch.approved}
                      </td>
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px", 
                        color: "#E63946",
                        fontSize: isMobile ? "12px" : "inherit"
                      }}>
                        {batch.rejected}
                      </td>
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px", 
                        color: "#D97706",
                        fontSize: isMobile ? "12px" : "inherit"
                      }}>
                        {batch.rate}
                      </td>
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px",
                        fontSize: isMobile ? "12px" : "inherit"
                      }}>
                        {batch.status}
                      </td>
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px", 
                        color: "#6B7280",
                        fontSize: isMobile ? "11px" : "inherit"
                      }}>
                        {batch.date} {batch.time || ""}
                      </td>
                      <td style={{ 
                        padding: isMobile ? "10px 8px" : "12px"
                      }}>
                        <button
                          onClick={() => handleRemoveBatch(idx)}
                          style={{
                            backgroundColor: "#E63946",
                            color: "white",
                            border: "none",
                            padding: isMobile ? "5px 10px" : "6px 12px",
                            borderRadius: "10px",
                            cursor: "pointer",
                            fontWeight: "600",
                            fontSize: isMobile ? "11px" : "12px",
                          }}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;