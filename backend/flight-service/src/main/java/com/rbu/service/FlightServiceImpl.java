package com.rbu.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rbu.entity.Flight;
import com.rbu.exception.InvalidFlightException;
import com.rbu.repo.FlightRepository;

@Service
public class FlightServiceImpl implements FlightService {

	@Autowired
	private FlightRepository repo;

	@Override
	public Flight save(Flight f) {
		return repo.save(f);
	}

	@Override
	public Flight findByCode(int code) throws InvalidFlightException {
		return repo.findById(code).orElseThrow(() -> new InvalidFlightException("Flight not found with code: " + code));
	}

	@Override
	public List<Flight> findByCarrier(String carrier) {
		return repo.findByCarrier(carrier);
	}

	@Override
	public List<Flight> findByRoute(String src, String dest) {
		return repo.findByRoute(src, dest);
	}

	@Override
	public List<Flight> findByPriceRange(double min, double max) {
		return repo.findByCostRange(min, max);
	}

	@Override
	public List<Flight> list() {
		return repo.findAll();
	}

	@Override
	public void delete(int code) throws InvalidFlightException {
		Flight f = repo.findById(code).orElseThrow(() -> new InvalidFlightException("Flight not found with code: " + code));
		repo.delete(f);
	}
}
