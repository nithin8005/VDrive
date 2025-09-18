package com.example.springapp.Repository;

import com.example.springapp.Model.Rating;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RatingRepository extends JpaRepository<Rating, Long> {
    
    // Find ratings by driver
    List<Rating> findByDriverId(Long driverId);
    
    // Find ratings by passenger
    List<Rating> findByPassengerId(Long passengerId);
    
    // Find ratings by trip
    List<Rating> findByTripId(Long tripId);
    
    // Find ratings by type
    List<Rating> findByType(Rating.RatingType type);
    
    // Find ratings by rating value
    List<Rating> findByRating(Integer rating);
    
    // Get average rating by type
    @Query("SELECT AVG(r.rating) FROM Rating r WHERE r.type = :type")
    Double getAverageRatingByType(Rating.RatingType type);
    
    // Get rating statistics
    @Query("SELECT COUNT(r), AVG(r.rating), MIN(r.rating), MAX(r.rating) FROM Rating r")
    Object[] getRatingStatistics();
}