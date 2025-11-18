import React, { useState } from "react";
import "./App.css";

const ORDER_ID = "PF123456";

const statusConfigs = {
  loading: { label: "Loading at warehouse", eta: "Preparing your order…" },
  ontheway: { label: "On the way", eta: "Today between 14:35–15:00" },
  near: { label: "Arriving soon", eta: "In 5–10 minutes" },
  delivered: { label: "Delivered", eta: "Delivered – thank you!" },
};

function App() {
  const [view, setView] = useState("driver");
  const [state, setState] = useState({
    statusKey: "ontheway",
    location: { x: 20, y: 40 },
    lastUpdate: new Date(),
  });

  const updateStatus = (statusKey) => {
    const mockLocations = {
      loading: { x: 10, y: 80 },
      ontheway: { x: 40, y: 60 },
      near: { x: 70, y: 30 },
      delivered: { x: 90, y: 10 },
    };

    setState({
      statusKey,
      location: mockLocations[statusKey],
      lastUpdate: new Date(),
    });
  };

  const currentStatus = statusConfigs[state.statusKey];

  return (
    <div className="app">
      <header className="header">
        <h1>Pfersich TrackEasy – Demo</h1>
        <div className="nav">
          <button
            className={view === "driver" ? "active" : ""}
            onClick={() => setView("driver")}
          >
            Driver View
          </button>
          <button
            className={view === "customer" ? "active" : ""}
            onClick={() => setView("customer")}
          >
            Customer View
          </button>
        </div>
      </header>

      <main className="main">
        {view === "driver" ? (
          <DriverScreen updateStatus={updateStatus} state={state} />
        ) : (
          <CustomerScreen state={state} currentStatus={currentStatus} />
        )}
      </main>
    </div>
  );
}

/* ---------------- DRIVER SCREEN ---------------- */
function DriverScreen({ updateStatus, state }) {
  return (
    <div className="card">
      <h2>🚚 Driver Update</h2>
      <p>Delivery ID: <strong>PF123456</strong></p>

      <div className="btn-row">
        <button onClick={() => updateStatus("loading")}>Loading</button>
        <button onClick={() => updateStatus("ontheway")}>On the Way</button>
        <button onClick={() => updateStatus("near")}>Near Customer</button>
        <button onClick={() => updateStatus("delivered")}>Delivered</button>
      </div>

      <p className="small">GPS Sharing: ON (Mocked)</p>
      <p className="small">
        Last update: {state.lastUpdate.toLocaleTimeString()}
      </p>
    </div>
  );
}

/* ---------------- CUSTOMER SCREEN ---------------- */
function CustomerScreen({ state, currentStatus }) {
  return (
    <div className="card">
      <h2>👤 Track Your Order</h2>
      <p>Order Number: <strong>{ORDER_ID}</strong></p>

      <div className={`status-pill ${state.statusKey}`}>
        {currentStatus.label}
      </div>

      <p><strong>ETA:</strong> {currentStatus.eta}</p>

      <h3>Live Tracking Map</h3>
      <MapMock location={state.location} />

      <h3>Delivery Timeline</h3>
      <ul className="timeline">
        <li>✔ Order Confirmed</li>
        <li>{state.statusKey === "loading" ? "🔵" : "✔"} Loading</li>
        <li>{state.statusKey === "ontheway" ? "🔵" : "✔"} On the Way</li>
        <li>{state.statusKey === "near" ? "🔵" : "☐"} Arriving Soon</li>
        <li>{state.statusKey === "delivered" ? "🔵" : "☐"} Delivered</li>
      </ul>

      <p className="small">
        Last update: {state.lastUpdate.toLocaleTimeString()}
      </p>
    </div>
  );
}

/* ---------------- MOCK MAP COMPONENT ---------------- */
function MapMock({ location }) {
  return (
    <div className="map">
      <div
        className="map-marker"
        style={{
          left: location.x + "%",
          top: location.y + "%",
        }}
      >
        🚚
      </div>
      <div className="map-label">Mock map – marker moves when status changes</div>
    </div>
  );
}

export default App;
