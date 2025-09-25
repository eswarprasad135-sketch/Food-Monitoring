import React, { useEffect, useState } from 'react';

function MainInterface() {
  const [temperature, setTemperature] = useState(null);
  const [mq3Value, setMq3Value] = useState(null);
  const [mq4Value, setMq4Value] = useState(null);
  const [gasDetected, setGasDetected] = useState(false);

  useEffect(() => {
    // Fetch sensor data from server every 2 seconds
    const fetchData = () => {
      fetch('http://localhost:3000/data')
        .then((response) => response.json())
        .then((data) => {
          setTemperature(data.temperature);
          setMq3Value(data.mq3);
          setMq4Value(data.mq4);
          setGasDetected(data.gasDetected);
        })
        .catch((error) => console.error("Error fetching sensor data:", error));
    };

    // Call fetchData immediately and set interval
    fetchData();
    const interval = setInterval(fetchData, 2000);

    // Clear interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="main-interface">
      <h2>Food Monitoring Dashboard</h2>
      <div className="sensor-data">Temperature: {temperature} °C</div>
      <div className="sensor-data">MQ3 Gas Value: {mq3Value}</div>
      <div className="sensor-data">MQ4 Gas Value: {mq4Value}</div>
      <div className="gas-alert">{gasDetected ? 'Gas detected!' : 'No gas detected'}</div>
    </div>
  );
}

export default MainInterface;
