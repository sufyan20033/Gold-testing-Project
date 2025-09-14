package gold.testing.backend.service;

import java.util.List;

import gold.testing.backend.model.Receipt;


public interface ReceiptService {

    // Returns true if Receipt was added successfully
    boolean createReceipt(Receipt c);

    // Returns true if Receipt was updated, false if not found
    public boolean  updateReceipt(int c, Receipt a);

    // Returns true if Receipt was deleted, false if not found
    boolean deleteReceipt(int ReceiptId);

    // Returns the Receipt object, or null if not found
    Receipt getReceipt(int ReceiptId);

    // Returns a list of all Receipts
    List<Object[]> getAllReceiptsWithCustomer();

    // generate Receipt Number
    int generateReceipt();
}
