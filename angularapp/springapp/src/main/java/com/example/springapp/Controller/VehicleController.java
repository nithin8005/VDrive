package com.example.springapp.Controller;

import com.example.springapp.Model.Vehicle;
import com.example.springapp.DTO.VehicleDTO;
import com.example.springapp.Service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/vehicles")
@CrossOrigin(origins = "*")
public class VehicleController {

    @Autowired
    private VehicleService vehicleService;

    @PostMapping
    public Vehicle createVehicle(@RequestBody Vehicle vehicle) {
        return vehicleService.createVehicle(vehicle);
    }

    @GetMapping
    public List<VehicleDTO> getAllVehicles() {
        return vehicleService.getAllVehicles().stream()
                .map(VehicleDTO::new)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<VehicleDTO> getVehicleById(@PathVariable Long id) {
        Optional<Vehicle> vehicle = vehicleService.getVehicleById(id);
        return vehicle.map(v -> ResponseEntity.ok(new VehicleDTO(v)))
                     .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vehicle> updateVehicle(@PathVariable Long id, @RequestBody Vehicle vehicleDetails) {
        Vehicle updatedVehicle = vehicleService.updateVehicle(id, vehicleDetails);
        if (updatedVehicle != null) {
            return ResponseEntity.ok(updatedVehicle);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {
        vehicleService.deleteVehicle(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/license-plate/{licensePlate}")
    public ResponseEntity<VehicleDTO> getVehicleByLicensePlate(@PathVariable String licensePlate) {
        Optional<Vehicle> vehicle = vehicleService.getVehicleByLicensePlate(licensePlate);
        return vehicle.map(v -> ResponseEntity.ok(new VehicleDTO(v)))
                     .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/driver/{driverId}")
    public List<VehicleDTO> getVehiclesByDriver(@PathVariable Long driverId) {
        return vehicleService.getVehiclesByDriver(driverId).stream()
                .map(VehicleDTO::new)
                .collect(Collectors.toList());
    }

    @GetMapping("/status/{status}")
    public List<Vehicle> getVehiclesByStatus(@PathVariable Vehicle.VehicleStatus status) {
        return vehicleService.getVehiclesByStatus(status);
    }

    @GetMapping("/type/{type}")
    public List<Vehicle> getVehiclesByType(@PathVariable Vehicle.VehicleType type) {
        return vehicleService.getVehiclesByType(type);
    }

    @GetMapping("/active")
    public List<Vehicle> getActiveVehicles() {
        return vehicleService.getActiveVehicles();
    }

    @GetMapping("/make/{make}/model/{model}")
    public List<Vehicle> getVehiclesByMakeAndModel(@PathVariable String make, @PathVariable String model) {
        return vehicleService.getVehiclesByMakeAndModel(make, model);
    }

    @GetMapping("/year-range")
    public List<Vehicle> getVehiclesByYearRange(@RequestParam Integer startYear, @RequestParam Integer endYear) {
        return vehicleService.getVehiclesByYearRange(startYear, endYear);
    }

    @GetMapping("/capacity/{minCapacity}")
    public List<Vehicle> getVehiclesByCapacity(@PathVariable Integer minCapacity) {
        return vehicleService.getVehiclesByCapacity(minCapacity);
    }

    @GetMapping("/color/{color}")
    public List<Vehicle> getVehiclesByColor(@PathVariable String color) {
        return vehicleService.getVehiclesByColor(color);
    }

    @GetMapping("/driver/{driverId}/status/{status}")
    public List<Vehicle> getVehiclesByDriverAndStatus(@PathVariable Long driverId, @PathVariable Vehicle.VehicleStatus status) {
        return vehicleService.getVehiclesByDriverAndStatus(driverId, status);
    }

    @GetMapping("/make/{make}")
    public List<Vehicle> getVehiclesByMake(@PathVariable String make) {
        return vehicleService.getVehiclesByMake(make);
    }

    @GetMapping("/model/{model}")
    public List<Vehicle> getVehiclesByModel(@PathVariable String model) {
        return vehicleService.getVehiclesByModel(model);
    }

    @GetMapping("/capacity-range")
    public List<Vehicle> getVehiclesByCapacityRange(@RequestParam Integer minCapacity, @RequestParam Integer maxCapacity) {
        return vehicleService.getVehiclesByCapacityRange(minCapacity, maxCapacity);
    }

    @GetMapping("/active-only")
    public List<Vehicle> getActiveVehiclesOnly() {
        return vehicleService.getActiveVehiclesOnly();
    }

    @GetMapping("/registered-after")
    public List<Vehicle> getVehiclesRegisteredAfter(@RequestParam String date) {
        LocalDateTime dateTime = LocalDateTime.parse(date);
        return vehicleService.getVehiclesRegisteredAfter(dateTime);
    }

    @GetMapping("/with-driver")
    public List<Vehicle> getVehiclesWithDriver() {
        return vehicleService.getVehiclesWithDriver();
    }

    @GetMapping("/count/status/{status}")
    public Long countVehiclesByStatus(@PathVariable Vehicle.VehicleStatus status) {
        return vehicleService.countVehiclesByStatus(status);
    }

    @GetMapping("/count/type/{type}")
    public Long countVehiclesByType(@PathVariable Vehicle.VehicleType type) {
        return vehicleService.countVehiclesByType(type);
    }

    @GetMapping("/count/driver/{driverId}")
    public Long countVehiclesByDriver(@PathVariable Long driverId) {
        return vehicleService.countVehiclesByDriver(driverId);
    }

    @GetMapping("/exists/license-plate/{licensePlate}")
    public boolean licensePlateExists(@PathVariable String licensePlate) {
        return vehicleService.licensePlateExists(licensePlate);
    }

    @GetMapping("/stats/average-capacity")
    public Double getAverageVehicleCapacity() {
        return vehicleService.getAverageVehicleCapacity();
    }

    @GetMapping("/paginated")
    public Page<Vehicle> getAllVehiclesPaginated(Pageable pageable) {                                                 
        return vehicleService.getAllVehiclesPaginated(pageable);                                                      
    }
}