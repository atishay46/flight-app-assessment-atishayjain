package com.rbu.exception;

public class InvalidFlightException extends RuntimeException {

	public InvalidFlightException() {
	}

	public InvalidFlightException(String message) {
		super(message);
	}
}
