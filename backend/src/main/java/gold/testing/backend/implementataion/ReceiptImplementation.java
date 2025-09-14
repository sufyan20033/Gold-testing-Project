package gold.testing.backend.implementataion;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import gold.testing.backend.model.Receipt;
import gold.testing.backend.repository.ReceiptRepository;
import gold.testing.backend.service.ReceiptService;

@Service
public class ReceiptImplementation implements ReceiptService {

    private final ReceiptRepository repo;

    public ReceiptImplementation(ReceiptRepository repo) {
        this.repo = repo;
    }

    @Override
    public boolean createReceipt(Receipt c) {
        try {
            // auto calculate before saving
            c.calculate();
            repo.save(c);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    @Override
    public boolean updateReceipt(int receiptId, Receipt updatedData) {
        if (receiptId <= 0 || !repo.existsById(receiptId)) {
            return false; // no record found
        }

        Receipt existingReceipt = repo.findById(receiptId).orElse(null);
        if (existingReceipt == null) {
            return false;
        }

        // Update only allowed fields
        existingReceipt.setRate(updatedData.getRate());

        // Recalculate fields
        existingReceipt.calculate();

        repo.save(existingReceipt);
        return true;
    }

    @Override
    public boolean deleteReceipt(int receiptId) {
        if (!repo.existsById(receiptId)) {
            return false; // No record found to delete
        }
        repo.deleteById(receiptId);
        return true;
    }

    @Override
    public Receipt getReceipt(int receiptId) {
        Optional<Receipt> receipt = repo.findById(receiptId);
        return receipt.orElse(null);
    }

    @Override
    public List<Object[]> getAllReceiptsWithCustomer() {
        return repo.findReceiptsWithCustomer();
    }

    @Override
    public int generateReceipt(){
        return repo.generateReceiptNumber();
    }
}
