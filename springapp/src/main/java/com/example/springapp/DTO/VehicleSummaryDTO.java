package com.example.springapp.DTO;

import com.example.springapp.Model.Vehicle;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class VehicleSummaryDTO {
    private Long id;
    private String make;
    private String model;
    private Integer year;
    private String licensePlate;
    private String color;
    private Integer capacity;
    private Vehicle.VehicleType type;
    private Vehicle.VehicleStatus status;
    private Boolean isActive;
    
    // Constructor to convert from Entity
    public VehicleSummaryDTO(Vehicle vehicle) {
        this.id = vehicle.getId();
        this.make = vehicle.getMake();
        this.model = vehicle.getModel();
        this.year = vehicle.getYear();
        this.licensePlate = vehicle.getLicensePlate();
        this.color = vehicle.getColor();
        this.capacity = vehicle.getCapacity();
        this.type = vehicle.getType();
        this.status = vehicle.getStatus();
        this.isActive = vehicle.getIsActive();
    }
    
    // Default constructor
    public VehicleSummaryDTO() {}
}
