// src/services/rideService.js
import axios from "axios";

const API = "http://localhost:5000/api/rides";

// Driver functions
export const postRide = async (rideData, token) => {
  const res = await axios.post(API, rideData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getRidesByDriver = async (driverId, token) => {
  const res = await axios.get(`${API}/driver/${driverId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateRideStatus = async (rideId, status, token) => {
  const res = await axios.patch(
    `${API}/${rideId}`,
    { status },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// Passenger functions

export const getAvailableRides = async (token) => {
  const res = await axios.get("http://localhost:5000/api/rides/available", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getPassengerRides = async (passengerId, token) => {
  const res = await axios.get(`http://localhost:5000/api/rides/passenger/${passengerId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const bookRide = async (rideId, passengerId, token) => {
  const res = await axios.post(
    `http://localhost:5000/api/rides/book/${rideId}`,
    { passengerId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
};
