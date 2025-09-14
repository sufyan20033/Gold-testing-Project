package gold.testing.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int customerId;

    private String customerName;
    private String phoneNumber;
    private String category;

    @Column(name = "user_id", nullable = false) // stores the foreign key
    private int userId;

    // Default constructor
    public Customer() {}

    // Full constructor
    public Customer(int customerId, String customerName, String phoneNumber, String category, int userId) {
        this.customerId = customerId;
        this.customerName = customerName;
        this.phoneNumber = phoneNumber;
        this.category = category;
        this.userId = userId;
    }

    // Getters
    public int getCustomerId() {
        return customerId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getCategory() {
        return category;
    }

    public int getUserId() {
        return userId;
    }

    // Setters
    

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }
}
