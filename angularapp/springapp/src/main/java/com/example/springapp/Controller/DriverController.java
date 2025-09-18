package com.example.springapp.Controller;

import com.example.springapp.Model.Driver;
import com.example.springapp.DTO.DriverDTO;
import com.example.springapp.Service.DriverService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/drivers")
@CrossOrigin(origins = "*")
public class DriverController {

    @Autowired
    private DriverService driverService;

    @PostMapping
    public Driver createDriver(@RequestBody Driver driver) {
        return driverService.createDriver(driver);
    }

    @GetMapping
    public List<DriverDTO> getAllDrivers() {
        return driverService.getAllDrivers().stream()
                .map(DriverDTO::new)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DriverDTO> getDriverById(@PathVariable Long id) {
        Optional<Driver> driver = driverService.getDriverById(id);
        return driver.map(d -> ResponseEntity.ok(new DriverDTO(d)))
                     .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Driver> updateDriver(@PathVariable Long id, @RequestBody Driver driverDetails) {
        Driver updatedDriver = driverService.updateDriver(id, driverDetails);
        if (updatedDriver != null) {
            return ResponseEntity.ok(updatedDriver);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDriver(@PathVariable Long id) {
        driverService.deleteDriver(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<DriverDTO> getDriverByEmail(@PathVariable String email) {
        Optional<Driver> driver = driverService.getDriverByEmail(email);
        return driver.map(d -> ResponseEntity.ok(new DriverDTO(d)))
                     .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/phone/{phoneNumber}")
    public ResponseEntity<DriverDTO> getDriverByPhoneNumber(@PathVariable String phoneNumber) {
        Optional<Driver> driver = driverService.getDriverByPhoneNumber(phoneNumber);
        return driver.map(d -> ResponseEntity.ok(new DriverDTO(d)))
                     .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/license/{licenseNumber}")
    public ResponseEntity<Driver> getDriverByLicenseNumber(@PathVariable String licenseNumber) {
        Optional<Driver> driver = driverService.getDriverByLicenseNumber(licenseNumber);
        return driver.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/status/{status}")
    public List<Driver> getDriversByStatus(@PathVariable Driver.DriverStatus status) {
        return driverService.getDriversByStatus(status);
    }

    @GetMapping("/verified")
    public List<Driver> getVerifiedDrivers() {
        return driverService.getVerifiedDrivers();
    }

    @GetMapping("/rating-above/{rating}")
    public List<Driver> getDriversWithRatingAbove(@PathVariable Double rating) {
        return driverService.getDriversWithRatingAbove(rating);
    }

    @GetMapping("/min-trips/{minTrips}")
    public List<Driver> getDriversWithMinTrips(@PathVariable Integer minTrips) {
        return driverService.getDriversWithMinTrips(minTrips);
    }

    @GetMapping("/name")
    public List<Driver> getDriversByName(@RequestParam String firstName, @RequestParam String lastName) {
        return driverService.getDriversByName(firstName, lastName);
    }

    @GetMapping("/count/status/{status}")
    public Long countDriversByStatus(@PathVariable Driver.DriverStatus status) {
        return driverService.countDriversByStatus(status);
    }

    @GetMapping("/count/verified")
    public Long countVerifiedDrivers() {
        return driverService.countVerifiedDrivers();
    }

    @GetMapping("/exists/email/{email}")
    public boolean emailExists(@PathVariable String email) {
        return driverService.emailExists(email);
    }

    @GetMapping("/exists/phone/{phoneNumber}")
    public boolean phoneNumberExists(@PathVariable String phoneNumber) {
        return driverService.phoneNumberExists(phoneNumber);
    }

    @GetMapping("/exists/license/{licenseNumber}")
    public boolean licenseNumberExists(@PathVariable String licenseNumber) {                                          
        return driverService.licenseNumberExists(licenseNumber);                                                      
    }
}