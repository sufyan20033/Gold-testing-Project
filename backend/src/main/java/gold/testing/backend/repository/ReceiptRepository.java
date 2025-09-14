package gold.testing.backend.repository;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import gold.testing.backend.model.Receipt;

public interface ReceiptRepository  extends  JpaRepository<Receipt,Integer>{
    @Query(value = "select r.receipt_number as ReceiptNumber, u.user_name, c.customer_name, r.sum_of_weight, r.rate, r.value, r.created_at " +
               "from receipt r " +
               "join customers c on r.customer_id = c.customer_id " +
               "join users u on u.user_id = r.user_id ",
                nativeQuery = true)
List<Object[]> findReceiptsWithCustomer();

    @Query(value = "select max(receipt_number)+1 as \"next number\"  from receipt;" ,
                nativeQuery = true)
int generateReceiptNumber();
}

