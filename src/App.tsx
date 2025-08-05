import React, { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Google", "React Docs"];

  return (
    <div className="chrome-window">
      {/* <div className="window-controls">
        <button className="control minimize">–</button>
        <button className="control maximize">□</button>
        <button className="control close">×</button>
      </div> */}

      <div className="chrome-top-bar">
        <div className="top-bar">
          <div className="tabs-container">
            {tabs.map((tab, index) => (
              <div
                key={index}
                className={`tab ${index === activeTab ? "active" : ""}`}
                onClick={() => setActiveTab(index)}
              >
                <span className="tab-title">{tab}</span>
                <span className="tab-close">×</span>
              </div>
            ))}
            <div className="new-tab">+</div>
          </div>

          <div className="window-controls">
            <button className="control minimize">–</button>
            <button className="control maximize">□</button>
            <button className="control close">×</button>
          </div>
        </div>

        <div className="address-bar-container">
          <div className="navigation-icons">
            <button className="nav-icon" disabled>
              ←
            </button>
            <button className="nav-icon" disabled>
              →
            </button>
            <button className="nav-icon">↻</button>
          </div>

          <div className="address-bar">
            <span className="lock-icon">🔒</span>
            <span className="url">https://www.google.com</span>
            <span className="star-icon">⭐</span>
          </div>

          <div className="menu-icon">⋮</div>
        </div>
      </div>

      <div className="content-area">
        {activeTab === 0 ? (
          <div className="google-content">
            <div className="google-logo">
              <span>G</span>
              <span>o</span>
              <span>o</span>
              <span>g</span>
              <span>l</span>
              <span>e</span>
            </div>
            <div className="search-container">
              <div className="search-bar">
                <div className="search-icon">⌕</div>
                <input type="text" className="search-input" />
                <div className="voice-icon">🎤</div>
              </div>
            </div>
            <div className="search-buttons">
              <button className="search-button">Google Search</button>
              <button className="search-button">I'm Feeling Lucky</button>
            </div>
            <div className="language-options">
              <p>
                Google offered in: <a href="#">Español</a>{" "}
                <a href="#">Français</a> <a href="#">中文</a>
              </p>
            </div>
            <div className="google-footer">
              <div className="footer-location">United States</div>
              <div className="footer-links">
                <a href="#">About</a>
                <a href="#">Advertising</a>
                <a href="#">Business</a>
                <a href="#">How Search works</a>
              </div>
              <div className="footer-links">
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <a href="#">Settings</a>
              </div>
            </div>
          </div>
        ) : (
          <div className="react-content">
            <h1>React Documentation</h1>
            <p>Edit this content to show React documentation</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
