package gold.testing.backend.repository;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import gold.testing.backend.model.SalePurchase;

public interface SalePurchaseRepository  extends  JpaRepository<SalePurchase,Integer>{
    @Query(value = "SELECT S.SALE_PURCHASE_ID,S.SALE_OR_PURCHASE,S.TORP,S.WEIGHT,S.RATE,\n" + //
                "  S.VALUE,C.CUSTOMER_NAME,U.USER_NAME,S.CREATED_AT FROM SALEPURCHASE S \n" + //
                "JOIN CUSTOMERS C ON S.CUSTOMER_ID = C.CUSTOMER_ID\n" + //
                "JOIN USERS U ON S.USER_ID = U.USER_ID;",
                nativeQuery = true)
List<Object[]> gatSalePurchaseWithCustomer();

    @Query(value = "select max(SALE_PURCHASE_ID)+1 as \"next number\"  from SALEPURCHASE;" ,
                nativeQuery = true)
int generateSalePurchaseNumber();

};

