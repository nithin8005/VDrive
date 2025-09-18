package com.example.springapp.Repository;

import com.example.springapp.Model.Driver;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DriverRepository extends JpaRepository<Driver, Long> {
    
    Optional<Driver> findByEmail(String email);
    
    Optional<Driver> findByPhoneNumber(String phoneNumber);
    
    Optional<Driver> findByLicenseNumber(String licenseNumber);
    
    List<Driver> findByStatus(Driver.DriverStatus status);
    
    List<Driver> findByIsVerified(Boolean isVerified);
    
    // Find drivers with rating above threshold
    List<Driver> findByRatingGreaterThan(Double rating);
    
    // Find drivers with minimum trip count
    List<Driver> findByTotalTripsGreaterThanEqual(Integer minTrips);
    
    // Find drivers by name (case insensitive)
    List<Driver> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(String firstName, String lastName);
    
    // Count drivers by status
    Long countByStatus(Driver.DriverStatus status);
    
    // Count verified drivers
    Long countByIsVerified(Boolean isVerified);
    
    // Check if email exists
    boolean existsByEmail(String email);
    
    // Check if phone number exists
    boolean existsByPhoneNumber(String phoneNumber);
    
    // Check if license number exists
    boolean existsByLicenseNumber(String licenseNumber);
    
    // Get average driver rating
    @Query("SELECT AVG(d.rating) FROM Driver d WHERE d.rating IS NOT NULL")
    Double getAverageDriverRating();
    
    // Get top rated drivers
    @Query("SELECT d FROM Driver d WHERE d.rating >= 4.5 AND d.status = 'ACTIVE' ORDER BY d.rating DESC")
    List<Driver> getTopRatedActiveDrivers();
}