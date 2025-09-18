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
@ToString(exclude = {"driver", "passenger", "vehicle", "payment", "ratings"})
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Entity
@Table(name = "trips")
public class Trip {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;
    
    @Column(nullable = false)
    private String pickupLocation;
    
    @Column(nullable = false)
    private String destinationLocation;
    
    @Column(nullable = false)
    private Double pickupLatitude;
    
    @Column(nullable = false)
    private Double pickupLongitude;
    
    @Column(nullable = false)
    private Double destinationLatitude;
    
    @Column(nullable = false)
    private Double destinationLongitude;
    
    @Column(nullable = false)
    private LocalDateTime requestTime;
    
    @Column
    private LocalDateTime startTime;
    
    @Column
    private LocalDateTime endTime;
    
    @Column(nullable = false)
    private Double distance;
    
    @Column(nullable = false)
    private Double fare;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TripStatus status;
    
    @Column
    private String notes;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id", nullable = false)
    @JsonBackReference
    private Driver driver;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "passenger_id", nullable = false)
    @JsonBackReference
    private Passenger passenger;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", nullable = false)
    @JsonBackReference
    private Vehicle vehicle;
    
    @OneToOne(mappedBy = "trip", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private Payment payment;
    
    @OneToMany(mappedBy = "trip", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<Rating> ratings;
    
    // Constructors
    public Trip() {
        this.requestTime = LocalDateTime.now();
        this.status = TripStatus.REQUESTED;
    }
    
    public Trip(String pickupLocation, String destinationLocation, 
                Double pickupLatitude, Double pickupLongitude,
                Double destinationLatitude, Double destinationLongitude,
                Double distance, Double fare, Driver driver, 
                Passenger passenger, Vehicle vehicle) {
        this();
        this.pickupLocation = pickupLocation;
        this.destinationLocation = destinationLocation;
        this.pickupLatitude = pickupLatitude;
        this.pickupLongitude = pickupLongitude;
        this.destinationLatitude = destinationLatitude;
        this.destinationLongitude = destinationLongitude;
        this.distance = distance;
        this.fare = fare;
        this.driver = driver;
        this.passenger = passenger;
        this.vehicle = vehicle;
    }
    
    // Lombok generates getters and setters
    
    // Enum for Trip Status
    public enum TripStatus {
        REQUESTED, ACCEPTED, IN_PROGRESS, COMPLETED, CANCELLED                                                        
    }
}
