// src/DataAnalysis.jsx
import { useMemo, useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as PieTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as BarTooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { FaGraduationCap } from "react-icons/fa";

const PIE_COLORS = ["#059669", "#FACC15"]; // green, yellow
const BATCH_COLORS = ["#059669", "#FACC15", "#34D399", "#FBBF24", "#A7F3D0"];

const DataAnalysis = ({ batches = [] }) => {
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

  // flatten students with batch info
  const allStudents = useMemo(
    () =>
      batches.flatMap((batch) =>
        (batch.students || []).map((student) => ({
          ...student,
          batch: batch.name,
        }))
      ),
    [batches]
  );

  const totalStudents = allStudents.length;
  const eligibleStudents = allStudents.filter((s) => s.status === "Approved");
  const eligibleCount = eligibleStudents.length;

  const avgGPA =
    eligibleCount > 0
      ? (
          eligibleStudents.reduce(
            (sum, s) => sum + (parseFloat(s.gpa) || 0),
            0
          ) / eligibleCount
        ).toFixed(2)
      : "0.00";

  const avgIncome =
    eligibleCount > 0
      ? Math.round(
          eligibleStudents.reduce(
            (sum, s) => sum + (parseFloat(s.income) || 0),
            0
          ) / eligibleCount
        )
      : 0;

  const pieData = [
    { name: "Eligible", value: eligibleCount },
    { name: "Not Eligible", value: totalStudents - eligibleCount },
  ];

  // For GPA chart we keep data but will hide Y-axis ticks (names)
  const gpaData = eligibleStudents
    .slice()
    .sort((a, b) => (b.gpa || 0) - (a.gpa || 0))
    .map((s, i) => ({ id: i + 1, GPA: s.gpa || 0 }));

  const batchApprovalData = (batches || []).map((batch, idx) => {
    const approved = (batch.students || []).filter(
      (s) => s.status === "Approved"
    ).length;
    const total = (batch.students || []).length;
    return {
      batch: isMobile ? `B${idx + 1}` : batch.name,
      approvedRate: total > 0 ? Math.round((approved / total) * 100) : 0,
      color: BATCH_COLORS[idx % BATCH_COLORS.length],
    };
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Header (same as Dashboard) */}
      <header
        style={{
          height: isMobile ? 60 : 70,
          backgroundColor: "#0B4F36",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: isMobile ? "0 15px" : "0 25px",
          fontWeight: "700",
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
          style={{ marginRight: isMobile ? "10px" : "14px" }} 
        />
        {isMobile ? "SEPS System" : "Scholarship Eligibility Prediction System"}
      </header>

      {/* Main */}
      <main style={{ 
        flex: 1, 
        overflowY: "auto", 
        padding: isMobile ? "15px" : "25px" 
      }}>
        {/* Statistics Summary Title */}
        <h2
          style={{
            fontSize: isMobile ? "18px" : "20px",
            fontWeight: 700,
            color: "#1F2937",
            marginBottom: isMobile ? "10px" : "12px",
          }}
        >
          Statistics Summary
        </h2>

        {/* Statistics Cards (Dashboard/Batches style) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile 
              ? "repeat(2, 1fr)" 
              : isTablet 
              ? "repeat(2, 1fr)" 
              : "repeat(4, 1fr)",
            gap: isMobile ? "10px" : "15px",
            marginBottom: isMobile ? "15px" : "22px",
          }}
        >
          {[
            { key: "total", value: totalStudents },
            { key: "eligible", value: eligibleCount },
            { key: "gpa", value: avgGPA },
            { key: "income", value: `₱${avgIncome}` },
          ].map((card, i) => (
            <div
              key={card.key}
              style={{
                position: "relative",
                background: "white",
                borderRadius: isMobile ? "15px" : "20px",
                padding: isMobile ? "15px 10px" : "20px",
                border: "2px solid #059669",
                boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
                textAlign: "center",
                minHeight: isMobile ? "80px" : "auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              {/* thin yellow top accent (dashboard look) */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: isMobile ? "4px" : "6px",
                  backgroundColor: "#FACC15",
                  borderRadius: isMobile ? "15px 15px 0 0" : "20px 20px 0 0",
                }}
              />

              {/* label (small, yellow) */}
              <div style={{ marginTop: isMobile ? "5px" : "10px" }}>
                <div
                  style={{
                    fontSize: isMobile ? "10px" : "12px",
                    fontWeight: 600,
                    color: "#FACC15",
                    marginBottom: isMobile ? "4px" : "8px",
                    lineHeight: "1.2",
                  }}
                >
                  {card.key === "total"
                    ? "Total Students"
                    : card.key === "eligible"
                    ? "Eligible Students"
                    : card.key === "gpa"
                    ? "Average GPA"
                    : "Avg Family Income"}
                </div>

                {/* value */}
                <div
                  style={{
                    fontSize: isMobile ? "18px" : "24px",
                    fontWeight: 800,
                    color: "#0B4F36",
                    lineHeight: 1,
                  }}
                >
                  {card.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts area */}
        <div style={{ 
          display: "flex", 
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? "15px" : "20px", 
          flexWrap: "wrap" 
        }}>
          {/* Pie chart */}
          <div
            style={{
              flex: isMobile ? "0" : "1",
              minWidth: isMobile ? "auto" : "300px",
              background: "white",
              borderRadius: isMobile ? "12px" : "15px",
              padding: isMobile ? "15px" : "20px",
              border: "2px solid #059669",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                textAlign: "center",
                color: "#065F46",
                marginBottom: isMobile ? "8px" : "12px",
                fontSize: isMobile ? "14px" : "16px",
              }}
            >
              Eligibility Status
            </h3>

            <ResponsiveContainer width="100%" height={isMobile ? 200 : 240}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={isMobile ? 60 : 80}
                  innerRadius={isMobile ? 30 : 42}
                  paddingAngle={4}
                  cornerRadius={8}
                  label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, idx) => (
                    <Cell
                      key={idx}
                      fill={PIE_COLORS[idx % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <PieTooltip formatter={(v) => `${v} students`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* GPA bar chart (names hidden) */}
          <div
            style={{
              flex: isMobile ? "0" : "1",
              minWidth: isMobile ? "auto" : "300px",
              background: "white",
              borderRadius: isMobile ? "12px" : "15px",
              padding: isMobile ? "15px" : "20px",
              border: "2px solid #059669",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                textAlign: "center",
                color: "#065F46",
                marginBottom: isMobile ? "8px" : "12px",
                fontSize: isMobile ? "14px" : "16px",
              }}
            >
              GPA of Eligible Students
            </h3>

            <ResponsiveContainer width="100%" height={isMobile ? 200 : 240}>
              <BarChart
                data={gpaData}
                layout="vertical"
                margin={{ 
                  top: 5, 
                  right: isMobile ? 5 : 10, 
                  left: isMobile ? 15 : 20, 
                  bottom: 5 
                }}
                barCategoryGap="18%"
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis
                  type="category"
                  dataKey="id"
                  tick={false}
                  axisLine={false}
                />
                <BarTooltip />
                <Legend />
                <Bar dataKey="GPA" radius={[8, 8, 8, 8]}>
                  {gpaData.map((entry, idx) => (
                    <Cell
                      key={idx}
                      fill={BATCH_COLORS[idx % BATCH_COLORS.length]}
                    />
                  ))}
                  <LabelList 
                    dataKey="GPA" 
                    position="right" 
                    fontSize={isMobile ? 10 : 12}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Batch approval rate */}
          <div
            style={{
              flex: isMobile ? "0" : "1",
              minWidth: isMobile ? "auto" : "300px",
              background: "white",
              borderRadius: isMobile ? "12px" : "15px",
              padding: isMobile ? "15px" : "20px",
              border: "2px solid #059669",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                textAlign: "center",
                color: "#065F46",
                marginBottom: isMobile ? "8px" : "12px",
                fontSize: isMobile ? "14px" : "16px",
              }}
            >
              Batch Approval Rate (%)
            </h3>

            <ResponsiveContainer width="100%" height={isMobile ? 200 : 240}>
              <BarChart
                data={batchApprovalData}
                margin={{ 
                  top: 5, 
                  right: isMobile ? 5 : 10, 
                  left: 0, 
                  bottom: isMobile ? 35 : 25 
                }}
                barCategoryGap="18%"
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="batch"
                  interval={0}
                  angle={isMobile ? -45 : -20}
                  textAnchor="end"
                  height={isMobile ? 70 : 60}
                  fontSize={isMobile ? 10 : 12}
                />
                <YAxis fontSize={isMobile ? 10 : 12} />
                <BarTooltip formatter={(v) => `${v}%`} />
                <Legend />
                <Bar dataKey="approvedRate" radius={[6, 6, 0, 0]}>
                  {batchApprovalData.map((entry, idx) => (
                    <Cell
                      key={idx}
                      fill={
                        entry.color || BATCH_COLORS[idx % BATCH_COLORS.length]
                      }
                    />
                  ))}
                  <LabelList
                    dataKey="approvedRate"
                    position="top"
                    formatter={(v) => `${v}%`}
                    fontSize={isMobile ? 10 : 12}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DataAnalysis;