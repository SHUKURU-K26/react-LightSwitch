import { useState } from "react"

export default function LightSwitch() {

  const [isOn, setIsOn] = useState(false)

  const toggle = () => {
    setIsOn(!isOn)
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      gap: "2rem",
      backgroundColor: isOn ? "#fffbeb" : "#f5f5f5",
      transition: "background-color 0.4s"
    }}>

      {/* THE BULB */}
      <div style={{
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        backgroundColor: isOn ? "#EF9F27" : "#d1d5db",
        border: `3px solid ${isOn ? "#BA7517" : "#9ca3af"}`,
        transition: "all 0.3s",
        boxShadow: isOn ? "0 0 40px #EF9F2799" : "none"
      }} />

      {/* STATUS TEXT */}
      <p style={{
        fontSize: "28px",
        fontWeight: "600",
        color: isOn ? "#854F0B" : "#6b7280",
        margin: 0,
        letterSpacing: "0.1em",
        transition: "color 0.3s"
      }}>
        {isOn ? "ON" : "OFF"}
      </p>

      {/* BUTTON */}
      <button
        onClick={toggle}
        style={{
          padding: "12px 36px",
          fontSize: "16px",
          fontWeight: "500",
          borderRadius: "8px",
          border: "none",
          backgroundColor: isOn ? "#854F0B" : "#374151",
          color: "white",
          cursor: "pointer",
          transition: "all 0.3s"
        }}
      >
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>

      {/* STATE INSPECTOR — helps you SEE what useState is doing */}
      <div style={{
        marginTop: "1rem",
        padding: "10px 20px",
        background: "#1e1e1e",
        borderRadius: "8px",
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#9cdcfe"
      }}>
        isOn = <span style={{ color: isOn ? "#4ec9b0" : "#ce9178" }}>
          {isOn ? "true" : "false"}
        </span>
      </div>

    </div>
  )
}