package com.example.springapp.Service;

import com.example.springapp.Model.Vehicle;
import com.example.springapp.Repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class VehicleService {
    
    @Autowired
    private VehicleRepository vehicleRepository;
    
    // Basic CRUD Operations
    public Vehicle createVehicle(Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }
    
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }
    
    public Optional<Vehicle> getVehicleById(Long id) {
        return vehicleRepository.findById(id);
    }
    
    public Vehicle updateVehicle(Long id, Vehicle vehicleDetails) {
        Optional<Vehicle> optionalVehicle = vehicleRepository.findById(id);
        if (optionalVehicle.isPresent()) {
            Vehicle vehicle = optionalVehicle.get();
            vehicle.setLicensePlate(vehicleDetails.getLicensePlate());
            vehicle.setMake(vehicleDetails.getMake());
            vehicle.setModel(vehicleDetails.getModel());
            vehicle.setYear(vehicleDetails.getYear());
            vehicle.setColor(vehicleDetails.getColor());
            vehicle.setCapacity(vehicleDetails.getCapacity());
            vehicle.setStatus(vehicleDetails.getStatus());
            vehicle.setIsActive(vehicleDetails.getIsActive());
            vehicle.setDriver(vehicleDetails.getDriver());
            return vehicleRepository.save(vehicle);
        }
        return null;
    }
    
    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }
    
    // Find operations
    public Optional<Vehicle> getVehicleByLicensePlate(String licensePlate) {
        return vehicleRepository.findByLicensePlate(licensePlate);
    }
    
    public List<Vehicle> getVehiclesByDriver(Long driverId) {
        return vehicleRepository.findByDriverId(driverId);
    }
    
    public List<Vehicle> getVehiclesByStatus(Vehicle.VehicleStatus status) {
        return vehicleRepository.findByStatus(status);
    }
    
    public List<Vehicle> getVehiclesByType(Vehicle.VehicleType type) {
        return vehicleRepository.findByType(type);
    }
    
    public List<Vehicle> getActiveVehicles() {
        return vehicleRepository.findByIsActive(true);
    }
    
    public List<Vehicle> getVehiclesByMakeAndModel(String make, String model) {
        return vehicleRepository.findByMakeAndModel(make, model);
    }
    
    public List<Vehicle> getVehiclesByYearRange(Integer startYear, Integer endYear) {
        return vehicleRepository.findByYearBetween(startYear, endYear);
    }
    
    public List<Vehicle> getVehiclesByCapacity(Integer minCapacity) {
        return vehicleRepository.findByCapacityGreaterThanEqual(minCapacity);
    }
    
    public List<Vehicle> getVehiclesByColor(String color) {
        return vehicleRepository.findByColor(color);
    }
    
    public List<Vehicle> getVehiclesByDriverAndStatus(Long driverId, Vehicle.VehicleStatus status) {
        return vehicleRepository.findByDriverIdAndStatus(driverId, status);
    }
    
    public List<Vehicle> getVehiclesByDriverAndActive(Long driverId, Boolean isActive) {
        return vehicleRepository.findByDriverIdAndIsActive(driverId, isActive);
    }
    
    public List<Vehicle> getVehiclesByMake(String make) {
        return vehicleRepository.findByMakeContainingIgnoreCase(make);
    }
    
    public List<Vehicle> getVehiclesByModel(String model) {
        return vehicleRepository.findByModelContainingIgnoreCase(model);
    }
    
    public List<Vehicle> getVehiclesByCapacityRange(Integer minCapacity, Integer maxCapacity) {
        return vehicleRepository.findByCapacityBetween(minCapacity, maxCapacity);
    }
    
    public List<Vehicle> getActiveVehiclesOnly() {
        return vehicleRepository.findByIsActiveTrue();
    }
    
    public List<Vehicle> getVehiclesRegisteredAfter(LocalDateTime date) {
        return vehicleRepository.findByRegistrationDateAfter(date);
    }
    
    public List<Vehicle> getVehiclesWithDriver() {
        return vehicleRepository.findByDriverIsNotNull();
    }
    
    // Count operations
    public Long countVehiclesByStatus(Vehicle.VehicleStatus status) {
        return vehicleRepository.countByStatus(status);
    }
    
    public Long countVehiclesByType(Vehicle.VehicleType type) {
        return vehicleRepository.countByType(type);
    }
    
    public Long countVehiclesByDriver(Long driverId) {
        return vehicleRepository.countByDriverId(driverId);
    }
    
    // Check operations
    public boolean licensePlateExists(String licensePlate) {
        return vehicleRepository.existsByLicensePlate(licensePlate);
    }
    
    // Statistics
    public Double getAverageVehicleCapacity() {
        return vehicleRepository.getAverageCapacity();
    }
    
    // Pagination
    public Page<Vehicle> getAllVehiclesPaginated(Pageable pageable) {
        return vehicleRepository.findAll(pageable);
    }
    
}