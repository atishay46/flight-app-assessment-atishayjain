package com.rbu.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.rbu.entity.Flight;

public interface FlightRepository extends JpaRepository<Flight, Integer> {

	List<Flight> findByCarrier(String carrier);

	@Query("FROM Flight WHERE source = :src AND destination = :dest")
	List<Flight> findByRoute(String src, String dest);

	@Query("FROM Flight WHERE cost BETWEEN :min AND :max")
	List<Flight> findByCostRange(double min, double max);
}
