package com.example.springapp.Repository;

import com.example.springapp.Model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    
    // Find vehicle by license plate
    Optional<Vehicle> findByLicensePlate(String licensePlate);
    
    // Find vehicles by driver
    List<Vehicle> findByDriverId(Long driverId);
    
    // Find vehicles by status
    List<Vehicle> findByStatus(Vehicle.VehicleStatus status);
    
    // Find vehicles by type
    List<Vehicle> findByType(Vehicle.VehicleType type);
    
    // Find active vehicles
    List<Vehicle> findByIsActive(Boolean isActive);
    
    // Find vehicles by make and model
    List<Vehicle> findByMakeAndModel(String make, String model);
    
    // Find vehicles by year range
    List<Vehicle> findByYearBetween(Integer startYear, Integer endYear);
    
    // Find vehicles by capacity
    List<Vehicle> findByCapacityGreaterThanEqual(Integer minCapacity);
    
    // Find vehicles by color
    List<Vehicle> findByColor(String color);
    
    // Find vehicles by driver and status
    List<Vehicle> findByDriverIdAndStatus(Long driverId, Vehicle.VehicleStatus status);
    
    // Find vehicles by driver and active status
    List<Vehicle> findByDriverIdAndIsActive(Long driverId, Boolean isActive);
    
    // Find vehicles by make (case insensitive)
    List<Vehicle> findByMakeContainingIgnoreCase(String make);
    
    // Find vehicles by model (case insensitive)
    List<Vehicle> findByModelContainingIgnoreCase(String model);
    
    // Find vehicles by capacity range
    List<Vehicle> findByCapacityBetween(Integer minCapacity, Integer maxCapacity);
    
    // Find active vehicles
    List<Vehicle> findByIsActiveTrue();
    
    // Find vehicles registered after date
    List<Vehicle> findByRegistrationDateAfter(LocalDateTime date);
    
    // Find vehicles with driver
    List<Vehicle> findByDriverIsNotNull();
    
    // Count vehicles by status
    Long countByStatus(Vehicle.VehicleStatus status);
    
    // Count vehicles by type
    Long countByType(Vehicle.VehicleType type);
    
    // Count vehicles by driver
    Long countByDriverId(Long driverId);
    
    // Check if license plate exists
    boolean existsByLicensePlate(String licensePlate);
    
    // Get average vehicle capacity
    @Query("SELECT AVG(v.capacity) FROM Vehicle v")
    Double getAverageCapacity();
}