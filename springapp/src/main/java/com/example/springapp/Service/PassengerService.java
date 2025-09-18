package com.example.springapp.Service;

import com.example.springapp.Model.Passenger;
import com.example.springapp.Repository.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PassengerService {

    @Autowired
    private PassengerRepository passengerRepository;

    /**
     * Create a new passenger
     */
    public Passenger createPassenger(Passenger passenger) {
        return passengerRepository.save(passenger);
    }

    /**
     * Get all passengers
     */
    public List<Passenger> getAllPassengers() {
        return passengerRepository.findAll();
    }

    /**
     * Get passenger by ID
     */
    public Optional<Passenger> getPassengerById(Long id) {
        return passengerRepository.findById(id);
    }

    /**
     * Update passenger
     */
    public Passenger updatePassenger(Long id, Passenger passengerDetails) {
        Optional<Passenger> optionalPassenger = passengerRepository.findById(id);
        if (optionalPassenger.isPresent()) {
            Passenger passenger = optionalPassenger.get();
            passenger.setFirstName(passengerDetails.getFirstName());
            passenger.setLastName(passengerDetails.getLastName());
            passenger.setEmail(passengerDetails.getEmail());
            passenger.setPhoneNumber(passengerDetails.getPhoneNumber());
            passenger.setIsActive(passengerDetails.getIsActive());
            passenger.setIsVerified(passengerDetails.getIsVerified());
            passenger.setRating(passengerDetails.getRating());
            passenger.setTotalTrips(passengerDetails.getTotalTrips());
            return passengerRepository.save(passenger);
        }
        return null;
    }

    /**
     * Delete passenger
     */
    public void deletePassenger(Long id) {
        passengerRepository.deleteById(id);
    }

    /**
     * Get passenger by email
     */
    public Optional<Passenger> getPassengerByEmail(String email) {
        return passengerRepository.findByEmail(email);
    }

    /**
     * Get passenger by phone number
     */
    public Optional<Passenger> getPassengerByPhoneNumber(String phoneNumber) {
        return passengerRepository.findByPhoneNumber(phoneNumber);
    }

    /**
     * Get passengers by name
     */
    public List<Passenger> getPassengersByName(String firstName, String lastName) {
        return passengerRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(firstName, lastName);
    }

    /**
     * Get passengers with rating above threshold
     */
    public List<Passenger> getPassengersWithRatingAbove(Double rating) {
        return passengerRepository.findByRatingGreaterThan(rating);
    }

    /**
     * Get passengers with minimum trip count
     */


    /**
     * Check if email exists
     */
   

    /**
     * Get passengers with minimum trip count
     */
    public List<Passenger> getPassengersWithMinTrips(Integer minTrips) {
        return passengerRepository.findByTotalTripsGreaterThanEqual(minTrips);
    }
    
    /**
     * Check if email exists
     */
    public boolean emailExists(String email) {
        return passengerRepository.existsByEmail(email);
    }
    
    /**
     * Check if phone number exists
     */
    public boolean phoneNumberExists(String phoneNumber) {
        return passengerRepository.existsByPhoneNumber(phoneNumber);
    }
    

}