package com.example.springapp.Controller;

import com.example.springapp.Model.Passenger;
import com.example.springapp.Service.PassengerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/passengers")
@CrossOrigin(origins = "*")
public class PassengerController {

    @Autowired
    private PassengerService passengerService;

    @PostMapping
    public Passenger createPassenger(@RequestBody Passenger passenger) {
        return passengerService.createPassenger(passenger);
    }

    @GetMapping
    public List<Passenger> getAllPassengers() {
        return passengerService.getAllPassengers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Passenger> getPassengerById(@PathVariable Long id) {
        Optional<Passenger> passenger = passengerService.getPassengerById(id);
        return passenger.map(ResponseEntity::ok)
                       .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Passenger> updatePassenger(@PathVariable Long id, @RequestBody Passenger passengerDetails) {
        Passenger updatedPassenger = passengerService.updatePassenger(id, passengerDetails);
        if (updatedPassenger != null) {
            return ResponseEntity.ok(updatedPassenger);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePassenger(@PathVariable Long id) {
        passengerService.deletePassenger(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<Passenger> getPassengerByEmail(@PathVariable String email) {
        Optional<Passenger> passenger = passengerService.getPassengerByEmail(email);
        return passenger.map(ResponseEntity::ok)
                       .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/phone/{phoneNumber}")
    public ResponseEntity<Passenger> getPassengerByPhoneNumber(@PathVariable String phoneNumber) {
        Optional<Passenger> passenger = passengerService.getPassengerByPhoneNumber(phoneNumber);
        return passenger.map(ResponseEntity::ok)
                       .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/name")
    public List<Passenger> getPassengersByName(@RequestParam String firstName, @RequestParam String lastName) {
        return passengerService.getPassengersByName(firstName, lastName);
    }

    @GetMapping("/rating-above/{rating}")
    public List<Passenger> getPassengersWithRatingAbove(@PathVariable Double rating) {
        return passengerService.getPassengersWithRatingAbove(rating);
    }

    @GetMapping("/min-trips/{minTrips}")
    public List<Passenger> getPassengersWithMinTrips(@PathVariable Integer minTrips) {
        return passengerService.getPassengersWithMinTrips(minTrips);
    }

    @GetMapping("/exists/email/{email}")
    public boolean emailExists(@PathVariable String email) {
        return passengerService.emailExists(email);
    }

    @GetMapping("/exists/phone/{phoneNumber}")
    public boolean phoneNumberExists(@PathVariable String phoneNumber) {                                              
        return passengerService.phoneNumberExists(phoneNumber);                                                       
    }
}