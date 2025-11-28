import { useState, useEffect } from "react";
import bgImage from "./assets/PIC1.jpg";
import logo from "./assets/logo.png";

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      onLogin();
    } else {
      alert("Invalid credentials. Use admin/admin123");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: "center",
        justifyContent: isMobile ? "flex-start" : "center",
        backgroundImage: `linear-gradient(rgba(8, 80, 8, 0.35), rgba(8, 80, 8, 0.35)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        fontFamily: "Arial, sans-serif",
        padding: isMobile ? "20px" : "40px",
        overflow: "auto",
      }}
    >
      {/* LEFT SIDE TEXT */}
      <div
        style={{
          flex: isMobile ? "0" : "1",
          color: "white",
          paddingLeft: isMobile ? "0" : "60px",
          paddingRight: isMobile ? "0" : "20px",
          transform: isMobile ? "translateY(0)" : "translateY(-60px)",
          textAlign: isMobile ? "center" : "left",
          marginBottom: isMobile ? "30px" : "0",
          marginTop: isMobile ? "40px" : "0",
        }}
      >
        <h1
          style={{
            fontSize: isMobile ? "28px" : "42px",
            fontWeight: "800",
            color: "#0cb11aff",
            maxWidth: isMobile ? "100%" : "500px",
            fontFamily: "Poppins, sans-serif",
            letterSpacing: "1px",
            lineHeight: "1.2",
            marginBottom: "18px",
            textShadow: 
              "2px 2px 4px rgba(39, 37, 37, 0.9), " +
              "-2px -2px 4px rgba(255, 246, 246, 0.77)",
          }}
        >
          SCHOLARSHIP ELIGIBILITY <br />
          PREDICTION SYSTEM
        </h1>

        <p
          style={{
            maxWidth: isMobile ? "100%" : "430px",
            fontSize: isMobile ? "16px" : "20px",
            lineHeight: "1.7",
            color: "white",
            fontFamily: "Poppins, sans-serif",
            marginTop: "10px",
            textShadow: "0px 0px 6px rgba(0,0,0,0.5)",
            padding: isMobile ? "0 20px" : "0",
          }}
        >
          Log in and access the system that helps predict scholarship
          eligibility for students of Caraga State University- Main Campus.
        </p>
      </div>

      {/* RIGHT SIDE – GLASS BOX */}
      <div
        style={{
          flex: isMobile ? "0" : "1",
          display: "flex",
          justifyContent: "center",
          alignItems: isMobile ? "center" : "flex-start",
          width: "100%",
        }}
      >
        <div
          style={{
            width: isMobile ? "100%" : "450px",
            maxWidth: "450px",
            padding: isMobile ? "30px 25px" : "40px 35px",
            borderRadius: "20px",
            backdropFilter: "blur(22px)",
            background: "rgba(255, 255, 255, 0.20)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.28)",
            border: "2px solid rgba(255, 255, 255, 0.4)",
            textAlign: "center",
            height: "auto",
            margin: isMobile ? "0" : "0 20px",
          }}
        >
          {/* LOGO */}
          <img
            src={logo}
            alt="logo"
            style={{
              width: isMobile ? "70px" : "90px",
              marginBottom: "10px",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
              filter: "brightness(1.3) contrast(1.3)",
            }}
          />

          <h2
            style={{
              color: "#66C06E",
              fontSize: isMobile ? "18px" : "20px",
              fontWeight: "700",
              marginBottom: "4px",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            WELCOME TO
          </h2>

          <h1
            style={{
              color: "white",
              fontSize: isMobile ? "26px" : "30px",
              fontWeight: "900",
              marginBottom: "25px",
              letterSpacing: "1px",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            SEPS
          </h1>

          {/* FORM */}
          <form onSubmit={handleLogin} style={{ textAlign: "left" }}>
            <label
              style={{
                color: "white",
                fontWeight: "600",
                fontSize: isMobile ? "13px" : "14px",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: "100%",
                padding: isMobile ? "10px 12px" : "12px 15px",
                borderRadius: "10px",
                marginBottom: "18px",
                border: "1px solid rgba(255,255,255,0.5)",
                background: "rgba(255,255,255,0.8)",
                outline: "none",
                fontSize: isMobile ? "13px" : "14px",
                boxSizing: "border-box",
              }}
            />

            <label
              style={{
                color: "white",
                fontWeight: "600",
                fontSize: isMobile ? "13px" : "14px",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: isMobile ? "10px 12px" : "12px 15px",
                borderRadius: "10px",
                marginBottom: "22px",
                border: "1px solid rgba(255,255,255,0.5)",
                background: "rgba(255,255,255,0.8)",
                outline: "none",
                fontSize: isMobile ? "13px" : "14px",
                boxSizing: "border-box",
              }}
            />

            <button
              type="submit"
              style={{
                width: "100%",
                padding: isMobile ? "11px" : "12px",
                borderRadius: "10px",
                backgroundColor: "#62A55B",
                color: "white",
                border: "none",
                fontSize: isMobile ? "14px" : "15px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#4F874A")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#62A55B")}
            >
              Sign In
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              marginTop: "15px",
              fontSize: isMobile ? "11px" : "12px",
              color: "white",
              opacity: 0.85,
            }}
          >
            Demo credentials: admin / admin123
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;