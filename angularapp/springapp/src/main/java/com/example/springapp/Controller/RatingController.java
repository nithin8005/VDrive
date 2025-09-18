package com.example.springapp.Controller;

import com.example.springapp.Model.Rating;
import com.example.springapp.Service.RatingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/ratings")
@CrossOrigin(origins = "*")
public class RatingController {

    @Autowired
    private RatingService ratingService;

    @PostMapping
    public Rating createRating(@RequestBody Rating rating) {
        return ratingService.createRating(rating);
    }

    @GetMapping
    public List<Rating> getAllRatings() {
        return ratingService.getAllRatings();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Rating> getRatingById(@PathVariable Long id) {
        Optional<Rating> rating = ratingService.getRatingById(id);
        return rating.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Rating> updateRating(@PathVariable Long id, @RequestBody Rating ratingDetails) {
        Rating updatedRating = ratingService.updateRating(id, ratingDetails);
        return updatedRating != null ? ResponseEntity.ok(updatedRating) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRating(@PathVariable Long id) {
        ratingService.deleteRating(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/driver/{driverId}")
    public List<Rating> getRatingsByDriver(@PathVariable Long driverId) {
        return ratingService.getRatingsByDriver(driverId);
    }

    @GetMapping("/passenger/{passengerId}")
    public List<Rating> getRatingsByPassenger(@PathVariable Long passengerId) {
        return ratingService.getRatingsByPassenger(passengerId);
    }

    @GetMapping("/trip/{tripId}")
    public List<Rating> getRatingsByTrip(@PathVariable Long tripId) {
        return ratingService.getRatingsByTrip(tripId);
    }

    @GetMapping("/type/{type}")
    public List<Rating> getRatingsByType(@PathVariable Rating.RatingType type) {
        return ratingService.getRatingsByType(type);
    }

    @GetMapping("/value/{rating}")
    public List<Rating> getRatingsByValue(@PathVariable Integer rating) {                                             
        return ratingService.getRatingsByRatingValue(rating);    
    }
}