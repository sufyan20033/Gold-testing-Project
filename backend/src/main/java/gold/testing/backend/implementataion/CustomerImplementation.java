package gold.testing.backend.implementataion;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import gold.testing.backend.model.Customer;
import gold.testing.backend.repository.CustomerRepository;
import gold.testing.backend.service.CustomerService;

@Service
public class CustomerImplementation implements CustomerService {

    private final CustomerRepository repo;

    public CustomerImplementation(CustomerRepository repo) {
        this.repo = repo;
    }

    @Override
    public Customer createCustomer(Customer c) {
        try {
            return repo.save(c); // This will assign the generated customerId
        } catch (Exception e) {
            e.printStackTrace();
            return null; // return null to indicate failure
        }
    }

    @Override
    public Customer updateCustomer(int customerId, Customer updatedData) {
        if (customerId <= 0 || !repo.existsById(customerId)) {
            return null; // no record found
        }

        Customer existingCustomer = repo.findById(customerId).orElse(null);
        if (existingCustomer == null) {
            return null;
        }

        // Update only the fields you want to allow changes for
        if(updatedData.getPhoneNumber() != null){
            existingCustomer.setPhoneNumber(updatedData.getPhoneNumber());
        }
        if(updatedData.getCustomerName() != null){

            existingCustomer.setCustomerName(updatedData.getCustomerName());
        }
        if(updatedData.getCategory() != null){
              existingCustomer.setCategory(updatedData.getCategory()); // optional
        }

        return repo.save(existingCustomer); // return updated entity with same id
    }

    @Override
    public boolean deleteCustomer(int customerId) {
        if (!repo.existsById(customerId)) {
            return false; // No record found to delete
        }
        repo.deleteById(customerId);
        return true;
    }

    @Override
    public Customer getCustomer(int customerId) {
        Optional<Customer> customer = repo.findById(customerId);
        return customer.orElse(null);
    }

    @Override
    public List<Customer> getAllCustomer() {
        return repo.findSortedCustomers();
    }
}
