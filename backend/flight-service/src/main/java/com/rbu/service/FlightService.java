package com.rbu.service;

import java.util.List;

import com.rbu.entity.Flight;
import com.rbu.exception.InvalidFlightException;

public interface FlightService {

	Flight save(Flight f);

	Flight findByCode(int code) throws InvalidFlightException;

	List<Flight> findByCarrier(String carrier);

	List<Flight> findByRoute(String src, String dest);

	List<Flight> findByPriceRange(double min, double max);

	List<Flight> list();

	void delete(int code) throws InvalidFlightException;
}
