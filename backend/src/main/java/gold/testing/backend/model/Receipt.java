package gold.testing.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "receipt")
public class Receipt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int receiptNumber;

    private float weight1;
    private float weight2;
    private float weight3;
    private float weight4;
    private float weight5;
    private float weight6;
    private float weight7;
    private float weight8;
    private float weight9;
    private float weight10;

    private float sumOfWeight;
    private int rate;
    private float value;


    @Column(name="customer_id", nullable=false)
    private int customerId;

    @Column(name = "user_id", nullable = false) 
    private int userId;

    // Default constructor
    public Receipt() {}

    // --- Business Logic (Auto calculation) ---
    public void calculate() {
        this.sumOfWeight = weight1 + weight2 + weight3 + weight4 + weight5 +
                           weight6 + weight7 + weight8 + weight9 + weight10;
        this.value = this.sumOfWeight * this.rate;
    }

    // --- Getters ---
    public int getReceiptNumber() { return receiptNumber; }
    public float getWeight1() { return weight1; }
    public float getWeight2() { return weight2; }
    public float getWeight3() { return weight3; }
    public float getWeight4() { return weight4; }
    public float getWeight5() { return weight5; }
    public float getWeight6() { return weight6; }
    public float getWeight7() { return weight7; }
    public float getWeight8() { return weight8; }
    public float getWeight9() { return weight9; }
    public float getWeight10() { return weight10; }
    public float getSumOfWeight() { return sumOfWeight; }
    public int getRate() { return rate; }
    public float getValue() { return value; }
    public int getCustomerId() { return customerId; }
    public int getUserId() { return userId; }

    // --- Setters ---
    public void setReceiptNumber(int receiptNumber) { this.receiptNumber = receiptNumber; }
    public void setWeight1(float weight1) { this.weight1 = weight1; }
    public void setWeight2(float weight2) { this.weight2 = weight2; }
    public void setWeight3(float weight3) { this.weight3 = weight3; }
    public void setWeight4(float weight4) { this.weight4 = weight4; }
    public void setWeight5(float weight5) { this.weight5 = weight5; }
    public void setWeight6(float weight6) { this.weight6 = weight6; }
    public void setWeight7(float weight7) { this.weight7 = weight7; }
    public void setWeight8(float weight8) { this.weight8 = weight8; }
    public void setWeight9(float weight9) { this.weight9 = weight9; }
    public void setWeight10(float weight10) { this.weight10 = weight10; }
    public void setRate(int rate) { this.rate = rate; }
    public void setValue(float value) { this.value = value; }
    public void setCustomerId(int customerId) { this.customerId = customerId; }
    public void setUserId(int userId) { this.userId = userId; }
}
