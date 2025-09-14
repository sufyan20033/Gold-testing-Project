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

import gold.testing.backend.model.SalePurchase;
import gold.testing.backend.service.SalePurchaseService;

@RestController
@RequestMapping("/SalePurchases")
public class SalePurchaseController {

    private final SalePurchaseService SalePurchaseService;

    public SalePurchaseController(SalePurchaseService SalePurchaseService) {
        this.SalePurchaseService = SalePurchaseService;
    }

    // 🔹 Get SalePurchase by ID
    @GetMapping("/{SalePurchaseId}")
    public ResponseEntity<?> getSalePurchaseDetails(@PathVariable int SalePurchaseId) {
        SalePurchase SalePurchase = SalePurchaseService.getSalePurchase(SalePurchaseId);
        if (SalePurchase == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("SalePurchase with ID " + SalePurchaseId + " not found");
        }
        return ResponseEntity.ok(SalePurchase);
    }

    // 🔹 Get all Sale Purchase with customers
     @GetMapping
    public ResponseEntity<List<Object[]>> getAllReceiptsWithCustomer() {
        return ResponseEntity.ok(SalePurchaseService.findSalePurchaseWithCustomer());
    }

    // 🔹 Create SalePurchase
    @PostMapping("/createSalePurchase")
    public ResponseEntity<?> createSalePurchase(@RequestBody SalePurchase SalePurchase) {
        boolean created = SalePurchaseService.createSalePurchase(SalePurchase);
        if (!created) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to create SalePurchase");
        }
        // ✅ return back the SalePurchase with calculated sum & result
        return ResponseEntity.status(HttpStatus.CREATED).body("SalePurchase has been created successfully");
    }

    // 🔹 Update SalePurchase
    @PutMapping("/updateSalePurchase/{SalePurchaseId}")
    public ResponseEntity<?> updateSalePurchase(
            @PathVariable int SalePurchaseId,
            @RequestBody SalePurchase SalePurchase) {

        boolean updated = SalePurchaseService.updateSalePurchase(SalePurchaseId, SalePurchase);

        if (!updated) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No record found to update with ID " + SalePurchaseId);
        }
        // return updated entity
        SalePurchase updatedSalePurchase = SalePurchaseService.getSalePurchase(SalePurchaseId);
        return ResponseEntity.ok(updatedSalePurchase);
    }

    // 🔹 Delete SalePurchase
    @DeleteMapping("/deleteSalePurchase/{SalePurchaseId}")
    public ResponseEntity<String> deleteSalePurchase(@PathVariable int SalePurchaseId) {
        boolean deleted = SalePurchaseService.deleteSalePurchase(SalePurchaseId);

        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No record found to delete with ID " + SalePurchaseId);
        }
        return ResponseEntity.ok("SalePurchase deleted successfully");
    }


    @GetMapping("/generate/salepurchase")
    public int generateReceipt(){
        return SalePurchaseService.getSalePurchaseNumber();
    }
}

