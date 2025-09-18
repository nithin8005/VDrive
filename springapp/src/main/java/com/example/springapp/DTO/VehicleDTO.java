package com.example.springapp.DTO;

import com.example.springapp.Model.Vehicle;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class VehicleDTO {
    private Long id;
    private String make;
    private String model;
    private Integer year;
    private String licensePlate;
    private String color;
    private Integer capacity;
    private Vehicle.VehicleType type;
    private Vehicle.VehicleStatus status;
    private String insuranceNumber;
    private String insuranceExpiryDate;
    private LocalDateTime registrationDate;
    private Boolean isActive;
    private DriverSummaryDTO driver; // Only essential driver info
    
    // Constructor to convert from Entity
    public VehicleDTO(Vehicle vehicle) {
        this.id = vehicle.getId();
        this.make = vehicle.getMake();
        this.model = vehicle.getModel();
        this.year = vehicle.getYear();
        this.licensePlate = vehicle.getLicensePlate();
        this.color = vehicle.getColor();
        this.capacity = vehicle.getCapacity();
        this.type = vehicle.getType();
        this.status = vehicle.getStatus();
        this.insuranceNumber = vehicle.getInsuranceNumber();
        this.insuranceExpiryDate = vehicle.getInsuranceExpiryDate();
        this.registrationDate = vehicle.getRegistrationDate();
        this.isActive = vehicle.getIsActive();
        
        // Only include essential driver info
        if (vehicle.getDriver() != null) {
            this.driver = new DriverSummaryDTO(vehicle.getDriver());
        } else {
            this.driver = null;
        }
    }
    
    // Default constructor
    public VehicleDTO() {}
}
