package com.example.springapp.Repository;

import com.example.springapp.Model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    // Find payment by transaction ID
    Optional<Payment> findByTransactionId(String transactionId);
    
    // Find payments by status
    List<Payment> findByStatus(Payment.PaymentStatus status);
    
    // Find payments by card type
    List<Payment> findByCardType(String cardType);
    
    // Check if transaction ID exists
    boolean existsByTransactionId(String transactionId);
    
    // Get total payment amount by status
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.status = :status")
    Double getTotalAmountByStatus(Payment.PaymentStatus status);
    
    // Get average payment amount
    @Query("SELECT AVG(p.amount) FROM Payment p WHERE p.amount IS NOT NULL")
    Double getAveragePaymentAmount();
}