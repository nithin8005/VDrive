package com.example.springapp.Repository;

import com.example.springapp.Model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {
    
    // Find trips by driver
    List<Trip> findByDriverId(Long driverId);
    
    // Find trips by passenger
    List<Trip> findByPassengerId(Long passengerId);
    
    // Find trips by status
    List<Trip> findByStatus(Trip.TripStatus status);
    
    // Find trips by vehicle
    List<Trip> findByVehicleId(Long vehicleId);
    
    // Find trips by date range
    List<Trip> findByRequestTimeBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    // Find trips with fare range
    List<Trip> findByFareBetween(Double minFare, Double maxFare);
    
    // Find trips by distance range
    List<Trip> findByDistanceBetween(Double minDistance, Double maxDistance);
    
    // Find trips by pickup location (case insensitive)
    List<Trip> findByPickupLocationContainingIgnoreCase(String location);
    
    // Get total revenue from completed trips
    @Query("SELECT SUM(t.fare) FROM Trip t WHERE t.status = 'COMPLETED'")
    Double getTotalRevenueFromCompletedTrips();
    
    // Get trip statistics by status
    @Query("SELECT t.status, COUNT(t), AVG(t.fare) FROM Trip t GROUP BY t.status")
    List<Object[]> getTripStatisticsByStatus();
}