package gold.testing.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "salepurchase")
public class SalePurchase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    
    private int salePurchaseId;
    private String saleOrPurchase;
    private String torp;
    private float weight;
    private int rate;
    private float value;
    @Column(name = "customer_id", nullable = false) // stores the foreign key
    private int customerId;
    @Column(name = "user_id", nullable = false) // stores the foreign key
    private int userId;

    // Default constructor
    public SalePurchase() {}

    public void calculate() {
        this.value = this.weight * this.rate;
    }
    
    // Getters and Setters
    public int getSalePurchaseId() {
        return salePurchaseId;
    }

    public String getSaleOrPurchase() {
        return saleOrPurchase;
    }

    public void setSaleOrPurchase(String saleOrPurchase) {
        this.saleOrPurchase = saleOrPurchase;
    }

    public String getTorp() {
        return torp;
    }

    public void setTorp(String torp) {
        this.torp = torp;
    }

    public float getWeight() {
        return weight;
    }

    public void setWeight(float weight) {
        this.weight = weight;
    }

    public int getRate() {
        return rate;
    }

    public void setRate(int rate) {
        this.rate = rate;
    }

    public float getValue() {
        return value;
    }

    public void setValue(float value) {
        this.value = value;
    }

    public int getCustomerId() {
        return customerId;
    }

    public void setCustomerId(int customerId) {
        this.customerId = customerId;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }
}

