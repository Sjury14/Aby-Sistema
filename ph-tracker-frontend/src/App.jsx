import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Routes from "./routes/index";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header />
          <Routes />
        </div>
      </div>
    </Router>
  );
}

export default App;