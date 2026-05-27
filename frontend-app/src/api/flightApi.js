import axios from "axios";

const BASE_URL = "http://localhost:9005/api/v1/flights";

export const saveFlight = (flight) => {
  return axios.post(BASE_URL, flight);
};

export const getAllFlights = () => {
  return axios.get(BASE_URL);
};

export const getFlightByCode = (code) => {
  return axios.get(`${BASE_URL}/${code}`);
};

export const getFlightsByCarrier = (carrier) => {
  return axios.get(`${BASE_URL}/carrier/${carrier}`);
};

export const getFlightsByRoute = (src, dest) => {
  return axios.get(`${BASE_URL}/route`, { params: { src, dest } });
};

export const getFlightsByPriceRange = (min, max) => {
  return axios.get(`${BASE_URL}/range`, { params: { min, max } });
};

export const deleteFlight = (code) => {
  return axios.delete(`${BASE_URL}/${code}`);
};
