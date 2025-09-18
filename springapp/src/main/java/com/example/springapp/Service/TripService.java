package com.example.springapp.Service;

import com.example.springapp.Model.Trip;
import com.example.springapp.Repository.TripRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TripService {

    @Autowired
    private TripRepository tripRepository;

    /**
     * Create a new trip
     */
    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    /**
     * Get all trips
     */
    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    /**
     * Get trip by ID
     */
    public Optional<Trip> getTripById(Long id) {
        return tripRepository.findById(id);
    }

    /**
     * Update trip
     */
    public Trip updateTrip(Long id, Trip tripDetails) {
        Optional<Trip> optionalTrip = tripRepository.findById(id);
        if (optionalTrip.isPresent()) {
            Trip trip = optionalTrip.get();
            trip.setPickupLocation(tripDetails.getPickupLocation());
            trip.setDestinationLocation(tripDetails.getDestinationLocation());
            trip.setFare(tripDetails.getFare());
            trip.setDistance(tripDetails.getDistance());
            trip.setStatus(tripDetails.getStatus());
            trip.setRequestTime(tripDetails.getRequestTime());
            trip.setStartTime(tripDetails.getStartTime());
            trip.setEndTime(tripDetails.getEndTime());
            trip.setDriver(tripDetails.getDriver());
            trip.setPassenger(tripDetails.getPassenger());
            trip.setVehicle(tripDetails.getVehicle());
            return tripRepository.save(trip);
        }
        return null;
    }

    /**
     * Delete trip
     */
    public void deleteTrip(Long id) {
        tripRepository.deleteById(id);
    }

    /**
     * Get trips by driver
     */
    public List<Trip> getTripsByDriver(Long driverId) {
        return tripRepository.findByDriverId(driverId);
    }

    /**
     * Get trips by passenger
     */
    public List<Trip> getTripsByPassenger(Long passengerId) {
        return tripRepository.findByPassengerId(passengerId);
    }

    /**
     * Get trips by status
     */
    public List<Trip> getTripsByStatus(Trip.TripStatus status) {
        return tripRepository.findByStatus(status);
    }

    /**
     * Get trips by vehicle
     */
    public List<Trip> getTripsByVehicle(Long vehicleId) {
        return tripRepository.findByVehicleId(vehicleId);
    }

    /**
     * Get trips by date range
     */
    public List<Trip> getTripsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return tripRepository.findByRequestTimeBetween(startDate, endDate);
    }

    /**
     * Get trips with fare range
     */
    public List<Trip> getTripsByFareRange(Double minFare, Double maxFare) {
        return tripRepository.findByFareBetween(minFare, maxFare);
    }

    /**
     * Get trips with distance range
     */
    public List<Trip> getTripsByDistanceRange(Double minDistance, Double maxDistance) {
        return tripRepository.findByDistanceBetween(minDistance, maxDistance);
    }

    /**
     * Get trips by pickup location
     */
    public List<Trip> getTripsByPickupLocation(String location) {
        return tripRepository.findByPickupLocationContainingIgnoreCase(location);
    }

    /**
     * Get trips by destination location
     */
    public List<Trip> getTripsByDestinationLocation(String location) {
        return tripRepository.findByPickupLocationContainingIgnoreCase(location);
    }
    
}