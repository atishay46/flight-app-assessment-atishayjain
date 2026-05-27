package com.rbu.test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;

import com.rbu.entity.Flight;
import com.rbu.repo.FlightRepository;
import com.rbu.service.FlightServiceImpl;

import static org.mockito.BDDMockito.*;

@SpringBootTest
@ExtendWith(MockitoExtension.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class TestFlightService {
    @Mock
    private FlightRepository repo;

    @InjectMocks
    private FlightServiceImpl service;

    private Flight flight, flight2;
    @BeforeEach
    public void setUp() {
        flight = new Flight(501, "IndiGo", "Delhi", "Mumbai", 4500);
        flight2 = new Flight(502, "IndiGo", "Delhi", "Bangalore", 5200);
    }

    @Test
    @Order(1)
    public void testSaveFlight() {
        // precondition
        given(repo.save(flight)).willReturn(flight);
        // action
        Flight savedFlight = service.save(flight);
        // verify
        assertNotNull(savedFlight);
    }

    @Test
    @Order(2)
    public void testFindByCode() {
        // precondition
        given(repo.findById(501)).willReturn(Optional.of(flight));
        // action
        Flight result = service.findByCode(501);
        // verify
        assertNotNull(result);
    }

    @Test
    @Order(3)
    public void testList() {
        // precondition
        given(repo.findAll()).willReturn(List.of(flight, flight2));
        // action
        List<Flight> flights = service.list();
        // verify
        assertEquals(2, flights.size());
    }

    @Test
    @Order(4)
    public void testFindByCarrier() {
        // precondition
        given(repo.findByCarrier("IndiGo")).willReturn(List.of(flight, flight2));
        // action
        List<Flight> flights = service.findByCarrier("IndiGo");
        // verify
        assertEquals(2, flights.size());
    }

    @Test
    @Order(5)
    public void testFindByRoute() {
        // precondition
        given(repo.findByRoute("Delhi", "Mumbai")).willReturn(List.of(flight));
        // action
        List<Flight> flights = service.findByRoute("Delhi", "Mumbai");
        // verify
        assertEquals(1, flights.size());
    }

    @Test
    @Order(6)
    public void testFindByPriceRange() {
        // precondition
        given(repo.findByCostRange(4000, 6000)).willReturn(List.of(flight, flight2));
        // action
        List<Flight> flights = service.findByPriceRange(4000, 6000);
        // verify
        assertEquals(2, flights.size());
    }

    @Test
    @Order(7)
    public void testDelete() {
        // precondition
        given(repo.findById(flight.getCode())).willReturn(Optional.of(flight));
        willDoNothing().given(repo).delete(flight);

        // action
        service.delete(flight.getCode());

        // verify
        verify(repo, times(1)).delete(flight);
    }
}
