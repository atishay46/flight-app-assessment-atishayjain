package com.rbu.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.rbu.entity.Flight;
import com.rbu.service.FlightService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/flights")
public class FlightRestController {

	@Autowired
	private FlightService service;

	@PostMapping
	public ResponseEntity<Flight> save(@RequestBody Flight f) {
		Flight resp = service.save(f);
		return new ResponseEntity<Flight>(resp, HttpStatus.CREATED);
	}

	@GetMapping("/{code}")
	public ResponseEntity<Flight> findByCode(@PathVariable int code) {
		Flight resp = service.findByCode(code);
		return new ResponseEntity<Flight>(resp, HttpStatus.OK);
	}

	@GetMapping
	public ResponseEntity<List<Flight>> list() {
		List<Flight> list = service.list();
		return new ResponseEntity<List<Flight>>(list, HttpStatus.OK);
	}

	@GetMapping("/carrier/{carrier}")
	public ResponseEntity<List<Flight>> findByCarrier(@PathVariable String carrier) {
		List<Flight> list = service.findByCarrier(carrier);
		return new ResponseEntity<List<Flight>>(list, HttpStatus.OK);
	}

	@GetMapping("/route")
	public ResponseEntity<List<Flight>> findByRoute(@RequestParam String src, @RequestParam String dest) {
		List<Flight> list = service.findByRoute(src, dest);
		return new ResponseEntity<List<Flight>>(list, HttpStatus.OK);
	}

	@GetMapping("/range")
	public ResponseEntity<List<Flight>> findByPriceRange(@RequestParam double min, @RequestParam double max) {
		List<Flight> list = service.findByPriceRange(min, max);
		return new ResponseEntity<List<Flight>>(list, HttpStatus.OK);
	}

	@DeleteMapping("/{code}")
	public ResponseEntity<String> delete(@PathVariable int code) {
		service.delete(code);
		return new ResponseEntity<String>("Flight deleted with code: " + code, HttpStatus.OK);
	}
}
