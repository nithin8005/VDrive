package com.example.springapp.Service;

import com.example.springapp.Model.Payment;
import com.example.springapp.Repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    /**
     * Create a new payment
     */
    public Payment createPayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    /**
     * Get all payments
     */
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    /**
     * Get payment by ID
     */
    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }

    /**
     * Update payment
     */
    public Payment updatePayment(Long id, Payment paymentDetails) {
        Optional<Payment> optionalPayment = paymentRepository.findById(id);
        if (optionalPayment.isPresent()) {
            Payment payment = optionalPayment.get();
            payment.setTransactionId(paymentDetails.getTransactionId());
            payment.setAmount(paymentDetails.getAmount());
            payment.setStatus(paymentDetails.getStatus());
            payment.setCardType(paymentDetails.getCardType());
            payment.setPaymentDate(paymentDetails.getPaymentDate());
            payment.setPassenger(paymentDetails.getPassenger());
            payment.setTrip(paymentDetails.getTrip());
            return paymentRepository.save(payment);
        }
        return null;
    }
    
    /**
     * Delete payment
     */
    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }

    /**
     * Get payment by transaction ID
     */
    public Optional<Payment> getPaymentByTransactionId(String transactionId) {
        return paymentRepository.findByTransactionId(transactionId);
    }

    /**
     * Get payments by status
     */
    public List<Payment> getPaymentsByStatus(Payment.PaymentStatus status) {
        return paymentRepository.findByStatus(status);
    }

    /**
     * Get payments by card type
     */
    public List<Payment> getPaymentsByCardType(String cardType) {
        return paymentRepository.findByCardType(cardType);
    }

    /**
     * Check if transaction ID exists
     */
    public boolean transactionIdExists(String transactionId) {
        return paymentRepository.existsByTransactionId(transactionId);
    }
}