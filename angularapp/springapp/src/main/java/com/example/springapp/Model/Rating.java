package com.example.springapp.Model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonBackReference;

@Data
@ToString(exclude = {"driver", "passenger", "trip"})
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Entity
@Table(name = "ratings")
public class Rating {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;
    
    @Column(nullable = false)
    private Integer rating;
    
    @Column
    private String comment;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RatingType type;
    
    @Column(nullable = false)
    private LocalDateTime ratingDate;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id")
    @JsonBackReference
    private Driver driver;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "passenger_id", nullable = false)
    @JsonBackReference
    private Passenger passenger;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trip_id", nullable = false)
    @JsonBackReference
    private Trip trip;
    
    // Constructors
    public Rating() {
        this.ratingDate = LocalDateTime.now();
    }
    
    public Rating(Integer rating, String comment, RatingType type, 
                  Passenger passenger, Trip trip) {
        this();
        this.rating = rating;
        this.comment = comment;
        this.type = type;
        this.passenger = passenger;
        this.trip = trip;
    }
    
    public Rating(Integer rating, String comment, RatingType type, 
                  Driver driver, Passenger passenger, Trip trip) {
        this(rating, comment, type, passenger, trip);
        this.driver = driver;
    }
    
    // Lombok generates getters and setters
    
    // Enum for Rating Type
    public enum RatingType {
        DRIVER_TO_PASSENGER, PASSENGER_TO_DRIVER
    }
}
