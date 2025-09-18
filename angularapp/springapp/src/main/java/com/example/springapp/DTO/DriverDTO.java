package com.example.springapp.DTO;

import com.example.springapp.Model.Driver;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Data
public class DriverDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private String licenseNumber;
    private String licenseExpiryDate;
    private Driver.DriverStatus status;
    private Double rating;
    private Integer totalTrips;
    private LocalDateTime registrationDate;
    private Boolean isVerified;
    private List<VehicleSummaryDTO> vehicles; // Only essential vehicle info
    
    // Constructor to convert from Entity
    public DriverDTO(Driver driver) {
        this.id = driver.getId();
        this.firstName = driver.getFirstName();
        this.lastName = driver.getLastName();
        this.email = driver.getEmail();
        this.phoneNumber = driver.getPhoneNumber();
        this.licenseNumber = driver.getLicenseNumber();
        this.licenseExpiryDate = driver.getLicenseExpiryDate();
        this.status = driver.getStatus();
        this.rating = driver.getRating();
        this.totalTrips = driver.getTotalTrips();
        this.registrationDate = driver.getRegistrationDate();
        this.isVerified = driver.getIsVerified();
        
        // Convert vehicles to summary DTOs
        if (driver.getVehicles() != null) {
            this.vehicles = driver.getVehicles().stream()
                    .filter(vehicle -> vehicle != null)
                    .map(vehicle -> {
                        try {
                            return new VehicleSummaryDTO(vehicle);
                        } catch (Exception e) {
                            return null;
                        }
                    })
                    .filter(vehicle -> vehicle != null)
                    .collect(Collectors.toList());
        }
    }
    
    // Default constructor
    public DriverDTO() {}
}
