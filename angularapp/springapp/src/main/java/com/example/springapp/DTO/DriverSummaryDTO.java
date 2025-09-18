package com.example.springapp.DTO;

import com.example.springapp.Model.Driver;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class DriverSummaryDTO {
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
    
    // Constructor to convert from Entity
    public DriverSummaryDTO(Driver driver) {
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
    }
    
    // Default constructor
    public DriverSummaryDTO() {}
}
