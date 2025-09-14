package gold.testing.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import gold.testing.backend.model.Receipt;
import gold.testing.backend.service.ReceiptService;

@RestController
@RequestMapping("/receipts")
public class ReceiptController {

    private final ReceiptService receiptService;

    public ReceiptController(ReceiptService receiptService) {
        this.receiptService = receiptService;
    }

    // 🔹 Get Receipt by ID
    @GetMapping("/{receiptId}")
    public ResponseEntity<?> getReceiptDetails(@PathVariable int receiptId) {
        Receipt receipt = receiptService.getReceipt(receiptId);
        if (receipt == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Receipt with ID " + receiptId + " not found");
        }
        return ResponseEntity.ok(receipt);
    }

    // 🔹 Get all Receipts
     @GetMapping
    public ResponseEntity<List<Object[]>> getAllReceiptsWithCustomer() {
        return ResponseEntity.ok(receiptService.getAllReceiptsWithCustomer());
    }


    // 🔹 Create Receipt
    @PostMapping("/createReceipt")
    public ResponseEntity<?> createReceipt(@RequestBody Receipt receipt) {
        boolean created = receiptService.createReceipt(receipt);
        if (!created) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to create Receipt");
        }
        // ✅ return back the receipt with calculated sum & result
        return ResponseEntity.status(HttpStatus.CREATED).body("Receipt has been created successfully");
    }

    // 🔹 Update Receipt
    @PutMapping("/updateReceipt/{receiptId}")
    public ResponseEntity<?> updateReceipt(
            @PathVariable int receiptId,
            @RequestBody Receipt receipt) {

        boolean updated = receiptService.updateReceipt(receiptId, receipt);

        if (!updated) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No record found to update with ID " + receiptId);
        }
        // return updated entity
        Receipt updatedReceipt = receiptService.getReceipt(receiptId);
        return ResponseEntity.ok(updatedReceipt);
    }

    // 🔹 Delete Receipt
    @DeleteMapping("/deleteReceipt/{receiptId}")
    public ResponseEntity<String> deleteReceipt(@PathVariable int receiptId) {
        boolean deleted = receiptService.deleteReceipt(receiptId);

        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No record found to delete with ID " + receiptId);
        }
        return ResponseEntity.ok("Receipt deleted successfully");
    }

    // Generate Receipt Number

    @GetMapping("/generate-receipt")
    public int generateReceipt(){
        return receiptService.generateReceipt();
    }

    
}
