package com.example.springapp.Service;

import com.example.springapp.Model.Rating;
import com.example.springapp.Repository.RatingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RatingService {

    @Autowired
    private RatingRepository ratingRepository;

    /**
     * Create a new rating
     */
    public Rating createRating(Rating rating) {
        return ratingRepository.save(rating);
    }

    /**
     * Get all ratings
     */
    public List<Rating> getAllRatings() {
        return ratingRepository.findAll();
    }

    /**
     * Get rating by ID
     */
    public Optional<Rating> getRatingById(Long id) {
        return ratingRepository.findById(id);
    }

    /**
     * Update rating
     */
    public Rating updateRating(Long id, Rating ratingDetails) {
        Optional<Rating> optionalRating = ratingRepository.findById(id);
        if (optionalRating.isPresent()) {
            Rating rating = optionalRating.get();
            rating.setRating(ratingDetails.getRating());
            rating.setComment(ratingDetails.getComment());
            rating.setType(ratingDetails.getType());
            rating.setRatingDate(ratingDetails.getRatingDate());
            rating.setDriver(ratingDetails.getDriver());
            rating.setPassenger(ratingDetails.getPassenger());
            rating.setTrip(ratingDetails.getTrip());
            return ratingRepository.save(rating);
        }
        return null;
    }

    /**
     * Delete rating
     */
    public void deleteRating(Long id) {
        ratingRepository.deleteById(id);
    }

    /**
     * Get ratings by driver
     */
    public List<Rating> getRatingsByDriver(Long driverId) {
        return ratingRepository.findByDriverId(driverId);
    }

    /**
     * Get ratings by passenger
     */
    public List<Rating> getRatingsByPassenger(Long passengerId) {
        return ratingRepository.findByPassengerId(passengerId);
    }

    /**
     * Get ratings by trip
     */
    public List<Rating> getRatingsByTrip(Long tripId) {
        return ratingRepository.findByTripId(tripId);
    }

    /**
     * Get ratings by type
     */

    /**
     * Get ratings by rating value
     */
    public List<Rating> getRatingsByRatingValue(Integer rating) {
        return ratingRepository.findByRating(rating);
    }
    
    /**
     * Get ratings by type
     */
    public List<Rating> getRatingsByType(Rating.RatingType type) {
        return ratingRepository.findByType(type);
    }
}