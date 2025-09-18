package com.example.springapp.Repository;

import com.example.springapp.Model.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PassengerRepository extends JpaRepository<Passenger, Long> {
    
    // Basic methods
    Optional<Passenger> findByEmail(String email);
    Optional<Passenger> findByPhoneNumber(String phoneNumber);
    
    // Find passengers by name (case insensitive)
    List<Passenger> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(String firstName, String lastName);
    
    // Find passengers with rating above threshold
    List<Passenger> findByRatingGreaterThan(Double rating);
    
    // Find passengers with minimum trip count
    List<Passenger> findByTotalTripsGreaterThanEqual(Integer minTrips);
    
    // Check if email exists
    boolean existsByEmail(String email);
    
    // Check if phone number exists
    boolean existsByPhoneNumber(String phoneNumber);
    
    // Get average passenger rating
    @Query("SELECT AVG(p.rating) FROM Passenger p WHERE p.rating IS NOT NULL")
    Double getAveragePassengerRating();
    
    // Get frequent passengers (more than 10 trips)
    @Query("SELECT p FROM Passenger p WHERE p.totalTrips > 10 ORDER BY p.totalTrips DESC")
    List<Passenger> getFrequentPassengers();
}