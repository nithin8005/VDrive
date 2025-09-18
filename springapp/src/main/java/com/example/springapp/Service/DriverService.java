package com.example.springapp.Service;

import com.example.springapp.Model.Driver;
import com.example.springapp.Repository.DriverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DriverService {

    @Autowired
    private DriverRepository driverRepository;

    /**
     * Create a new driver
     */
    public Driver createDriver(Driver driver) {
        return driverRepository.save(driver);
    }

    /**
     * Get all drivers
     */
    
    /**
     * Get driver by ID
     */
    public Optional<Driver> getDriverById(Long id) {
        return driverRepository.findById(id);
    }

    /**
     * Update driver
     */
    public Driver updateDriver(Long id, Driver driverDetails) {
        Optional<Driver> optionalDriver = driverRepository.findById(id);
        if (optionalDriver.isPresent()) {
            Driver driver = optionalDriver.get();
            driver.setFirstName(driverDetails.getFirstName());
            driver.setLastName(driverDetails.getLastName());
            driver.setEmail(driverDetails.getEmail());
            driver.setPhoneNumber(driverDetails.getPhoneNumber());
            driver.setLicenseNumber(driverDetails.getLicenseNumber());
            driver.setStatus(driverDetails.getStatus());
            driver.setIsVerified(driverDetails.getIsVerified());
            driver.setRating(driverDetails.getRating());
            driver.setTotalTrips(driverDetails.getTotalTrips());
            return driverRepository.save(driver);
        }
        return null;
    }

    /**
     * Delete driver
     */
    public void deleteDriver(Long id) {
        driverRepository.deleteById(id);
    }

    /**
     * Get driver by email
     */
    public Optional<Driver> getDriverByEmail(String email) {
        return driverRepository.findByEmail(email);
    }

    /**
     * Get driver by phone number
     */
    public Optional<Driver> getDriverByPhoneNumber(String phoneNumber) {
        return driverRepository.findByPhoneNumber(phoneNumber);
    }

    /**
     * Get driver by license number
     */
    public Optional<Driver> getDriverByLicenseNumber(String licenseNumber) {
        return driverRepository.findByLicenseNumber(licenseNumber);
    }

    /**
     * Get drivers by status
     */
    public List<Driver> getDriversByStatus(Driver.DriverStatus status) {
        return driverRepository.findByStatus(status);
    }

    /**
     * Get verified drivers
     */
    public List<Driver> getVerifiedDrivers() {
        return driverRepository.findByIsVerified(true);
    }

    /**
     * Get drivers with rating above threshold
     */
    public List<Driver> getDriversWithRatingAbove(Double rating) {
        return driverRepository.findByRatingGreaterThan(rating);
    }

    /**
     * Get drivers with minimum trip count
     */
    public List<Driver> getDriversWithMinTrips(Integer minTrips) {
        return driverRepository.findByTotalTripsGreaterThanEqual(minTrips);
    }

    /**
     * Get drivers by name
     */
    public List<Driver> getDriversByName(String firstName, String lastName) {
        return driverRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(firstName, lastName);
    }

    /**
     * Count drivers by status
     */
    public Long countDriversByStatus(Driver.DriverStatus status) {
        return driverRepository.countByStatus(status);
    }
    
    /**
     * Get all drivers
     */
    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }
    
    /**
     * Count verified drivers
     */
    public Long countVerifiedDrivers() {
        return driverRepository.countByIsVerified(true);
    }
    
    /**
     * Check if email exists
     */
    public boolean emailExists(String email) {
        return driverRepository.existsByEmail(email);
    }
    
    /**
     * Check if phone number exists
     */
    public boolean phoneNumberExists(String phoneNumber) {
        return driverRepository.existsByPhoneNumber(phoneNumber);
    }
    
    /**
     * Check if license number exists
     */
    public boolean licenseNumberExists(String licenseNumber) {
        return driverRepository.existsByLicenseNumber(licenseNumber);
    }
}
