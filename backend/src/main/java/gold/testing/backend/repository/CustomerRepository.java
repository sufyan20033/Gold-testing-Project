package gold.testing.backend.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import gold.testing.backend.model.Customer;

public interface CustomerRepository extends  JpaRepository<Customer,Integer>{

    @Query(value = "select * from customers order by customer_id asc",
                nativeQuery = true)
List<Customer> findSortedCustomers();

};