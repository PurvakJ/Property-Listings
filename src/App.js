import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Homepage from './Components/Homepage';
import LoginSignup from './Components/LoginSignup';
import Dashboard from './Components/Dashboard';
import AddProperty from './Components/AddProperty';
import PropertyDetails from './Components/PropertyDetails';
import apiService from './services/api';
import EditProperty from './Components/EditProperty';
import CategoryPage from './Components/CategoryPage';
import TypePage from './Components/TypePage';

function App() {
  const [user, setUser] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      setLoading(true);
      const data = await apiService.getProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error loading properties:', error);
      alert('Failed to load properties. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const loginUser = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('user');
    setProperties([]); // Clear properties on logout
  };

  const handlePropertyAdded = () => {
    // Refresh all properties when a new one is added or updated
    loadProperties();
  };

if (loading) {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f6fa",
      }}
    >
      <div
        style={{
          width: "150px",
          height: "150px",
          position: "relative",
          margin: "0 auto",
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i * 360) / 6; // 6 items evenly spaced
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                animation: `orbit 3s linear infinite`,
                animationDelay: `${i * 0.5}s`,
                transform: `rotate(${angle}deg) translateX(60px) rotate(-${angle}deg)`,
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "35px",
                  animation: `spin 3s linear infinite`,
                  animationDelay: `${i * 0.5}s`,
                }}
              >
                🏡
              </span>
            </div>
          );
        })}
        <style>
          {`
            @keyframes orbit {
              0% {
                transform: rotate(0deg) translateX(60px) rotate(0deg);
              }
              100% {
                transform: rotate(360deg) translateX(60px) rotate(-360deg);
              }
            }
            
            @keyframes spin {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }
          `}
        </style>
      </div>
    </div>
  );
}
  
  

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/" 
            element={
              <Homepage 
                user={user} 
                properties={properties} 
                onLoginClick={() => window.location.href = '/auth'}
                onPropertiesUpdate={loadProperties}
              />
            } 
          />
          <Route 
            path="/auth" 
            element={
              user ? <Navigate to="/dashboard" /> : <LoginSignup onLogin={loginUser} />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              user ? <Dashboard user={user} onLogout={logoutUser} /> : <Navigate to="/auth" />
            } 
          />
          <Route 
            path="/add-property" 
            element={
              user ? (
                <AddProperty 
                  user={user} 
                  onPropertyAdded={handlePropertyAdded} 
                />
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />
          <Route 
            path="/edit-property/:id" 
            element={
              user ? (
                <EditProperty 
                  user={user} 
                  onPropertyUpdated={handlePropertyAdded} 
                />
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />
          <Route 
            path="/category/:category" 
            element={<CategoryPage user={user} properties={properties} />} 
          />
          <Route 
            path="/type/:type" 
            element={<TypePage user={user} properties={properties} />} 
          />
          <Route 
            path="/property/:id" 
            element={<PropertyDetails properties={properties} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;