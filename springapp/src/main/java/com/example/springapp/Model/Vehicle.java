package com.example.springapp.Model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonBackReference;

@Data
@ToString(exclude = {"driver", "trips"})
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Entity
@Table(name = "vehicles")
public class Vehicle {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;
    
    @Column(nullable = false)
    private String make;
    
    @Column(nullable = false)
    private String model;
    
    @Column(name = "vehicle_year", nullable = false)
    private Integer year;
    
    @Column(nullable = false, unique = true)
    private String licensePlate;
    
    @Column(nullable = false)
    private String color;
    
    @Column(nullable = false)
    private Integer capacity;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VehicleType type;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VehicleStatus status;
    
    @Column(nullable = false)
    private String insuranceNumber;
    
    @Column(nullable = false)
    private String insuranceExpiryDate;
    
    @Column(nullable = false)
    private LocalDateTime registrationDate;
    
    @Column(nullable = false)
    private Boolean isActive;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id", nullable = false)
    @JsonBackReference
    private Driver driver;
    
    @OneToMany(mappedBy = "vehicle", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<Trip> trips;
    
    // Constructors
    public Vehicle() {
        this.registrationDate = LocalDateTime.now();
        this.isActive = true;
        this.status = VehicleStatus.AVAILABLE;
    }
    
    public Vehicle(String make, String model, Integer year, String licensePlate, 
                   String color, Integer capacity, VehicleType type, 
                   String insuranceNumber, String insuranceExpiryDate, Driver driver) {
        this();
        this.make = make;
        this.model = model;
        this.year = year;
        this.licensePlate = licensePlate;
        this.color = color;
        this.capacity = capacity;
        this.type = type;
        this.insuranceNumber = insuranceNumber;
        this.insuranceExpiryDate = insuranceExpiryDate;
        this.driver = driver;
    }
    
    // Lombok generates getters and setters
    
    // Enums
    public enum VehicleType {
        SEDAN, SUV, HATCHBACK, COUPE, CONVERTIBLE, TRUCK, VAN
    }
    
    public enum VehicleStatus {
        AVAILABLE, IN_USE, MAINTENANCE, OUT_OF_SERVICE     
    }
}
