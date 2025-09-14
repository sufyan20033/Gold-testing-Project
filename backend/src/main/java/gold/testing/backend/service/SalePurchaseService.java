package gold.testing.backend.service;

import java.util.List;

import gold.testing.backend.model.SalePurchase;


public interface SalePurchaseService {

    // Returns true if SalePurchase was added successfully
    boolean createSalePurchase(SalePurchase c);

    // Returns true if SalePurchase was updated, false if not found
    public boolean  updateSalePurchase(int c, SalePurchase a);

    // Returns true if SalePurchase was deleted, false if not found
    boolean deleteSalePurchase(int SalePurchaseId);

    // Returns the SalePurchase object, or null if not found
    SalePurchase getSalePurchase(int SalePurchaseId);

    // Returns a list of all SalePurchases
    List<SalePurchase> getAllSalePurchase();


    // Returns a list of all sale purchase with customer name
    List<Object[]> findSalePurchaseWithCustomer();

    // generate Receipt Number
    int getSalePurchaseNumber();
}