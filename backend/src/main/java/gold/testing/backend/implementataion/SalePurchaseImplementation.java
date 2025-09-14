package gold.testing.backend.implementataion;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import gold.testing.backend.model.SalePurchase;
import gold.testing.backend.repository.SalePurchaseRepository;
import gold.testing.backend.service.SalePurchaseService;

@Service
public class SalePurchaseImplementation implements SalePurchaseService {

    private final SalePurchaseRepository repo;

    public SalePurchaseImplementation(SalePurchaseRepository repo) {
        this.repo = repo;
    }

    @Override
    public boolean createSalePurchase(SalePurchase c) {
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
    public boolean updateSalePurchase(int SalePurchaseId, SalePurchase updatedData) {
        if (SalePurchaseId <= 0 || !repo.existsById(SalePurchaseId)) {
            return false; // no record found
        }

        SalePurchase existingSalePurchase = repo.findById(SalePurchaseId).orElse(null);
        if (existingSalePurchase == null) {
            return false;
        }

        // Update only allowed fields (you can expand this as needed)
        existingSalePurchase.setRate(updatedData.getRate());

        // re-calculate value
        existingSalePurchase.calculate();

        repo.save(existingSalePurchase);
        return true; // updated successfully
    }

    @Override
    public boolean deleteSalePurchase(int SalePurchaseId) {
        if (!repo.existsById(SalePurchaseId)) {
            return false; // No record found to delete
        }
        repo.deleteById(SalePurchaseId);
        return true;
    }

    @Override
    public SalePurchase getSalePurchase(int SalePurchaseId) {
        Optional<SalePurchase> SalePurchase = repo.findById(SalePurchaseId);
        return SalePurchase.orElse(null);
    }

    @Override
    public List<SalePurchase> getAllSalePurchase() {
        return repo.findAll();
    }

     @Override
    public List<Object[]> findSalePurchaseWithCustomer() {
        return repo.gatSalePurchaseWithCustomer();
    }

    @Override
    public int getSalePurchaseNumber(){
        return repo.generateSalePurchaseNumber();
    }
}
