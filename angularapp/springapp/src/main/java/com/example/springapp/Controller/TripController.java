package com.example.springapp.Controller;

import com.example.springapp.Model.Trip;
import com.example.springapp.Service.TripService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "*")
public class TripController {

    @Autowired
    private TripService tripService;

    @PostMapping
    public Trip createTrip(@RequestBody Trip trip) {
        return tripService.createTrip(trip);
    }

    @GetMapping
    public List<Trip> getAllTrips() {
        return tripService.getAllTrips();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Trip> getTripById(@PathVariable Long id) {
        Optional<Trip> trip = tripService.getTripById(id);
        return trip.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Trip> updateTrip(@PathVariable Long id, @RequestBody Trip tripDetails) {
        Trip updatedTrip = tripService.updateTrip(id, tripDetails);
        if (updatedTrip != null) {
            return ResponseEntity.ok(updatedTrip);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTrip(@PathVariable Long id) {
        tripService.deleteTrip(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/driver/{driverId}")
    public List<Trip> getTripsByDriver(@PathVariable Long driverId) {
        return tripService.getTripsByDriver(driverId);
    }

    @GetMapping("/passenger/{passengerId}")
    public List<Trip> getTripsByPassenger(@PathVariable Long passengerId) {
        return tripService.getTripsByPassenger(passengerId);
    }

    @GetMapping("/status/{status}")
    public List<Trip> getTripsByStatus(@PathVariable Trip.TripStatus status) {
        return tripService.getTripsByStatus(status);
    }

    @GetMapping("/vehicle/{vehicleId}")
    public List<Trip> getTripsByVehicle(@PathVariable Long vehicleId) {
        return tripService.getTripsByVehicle(vehicleId);
    }

    @GetMapping("/date-range")
    public List<Trip> getTripsByDateRange(@RequestParam String startDate, @RequestParam String endDate) {
        LocalDateTime start = LocalDateTime.parse(startDate);
        LocalDateTime end = LocalDateTime.parse(endDate);
        return tripService.getTripsByDateRange(start, end);
    }

    @GetMapping("/fare-range")
    public List<Trip> getTripsByFareRange(@RequestParam Double minFare, @RequestParam Double maxFare) {
        return tripService.getTripsByFareRange(minFare, maxFare);
    }

    @GetMapping("/distance-range")
    public List<Trip> getTripsByDistanceRange(@RequestParam Double minDistance, @RequestParam Double maxDistance) {
        return tripService.getTripsByDistanceRange(minDistance, maxDistance);
    }

    @GetMapping("/pickup/{location}")
    public List<Trip> getTripsByPickupLocation(@PathVariable String location) {
        return tripService.getTripsByPickupLocation(location);
    }

    @GetMapping("/destination/{location}")
    public List<Trip> getTripsByDestinationLocation(@PathVariable String location) {                                  
        return tripService.getTripsByDestinationLocation(location);                                                   
    }
}