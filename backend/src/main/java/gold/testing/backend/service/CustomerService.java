package gold.testing.backend.service;

import java.util.List;

import gold.testing.backend.model.Customer;


public interface CustomerService {

    // Returns true if customer was added successfully
    Customer createCustomer(Customer c);

    // Returns true if customer was updated, false if not found
    Customer  updateCustomer(int c, Customer a);

    // Returns true if customer was deleted, false if not found
    boolean deleteCustomer(int customerId);

    // Returns the customer object, or null if not found
    Customer getCustomer(int customerId);

    // Returns a list of all customers
    List<Customer>  getAllCustomer();
};
