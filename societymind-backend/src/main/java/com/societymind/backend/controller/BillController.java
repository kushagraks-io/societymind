package com.societymind.backend.controller;

import com.societymind.backend.model.Bill;
import com.societymind.backend.repository.BillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "http://localhost:3000")
public class BillController {

    @Autowired
    private BillRepository billRepository;

    @GetMapping
    public List<Bill> getAllBills() {
        // Return default set if database is empty to boot up with demo data
        List<Bill> list = billRepository.findAll();
        if (list.isEmpty()) {
            billRepository.save(new Bill("101", "Ramesh Kumar", 4500.0, "July 2026", "Paid"));
            billRepository.save(new Bill("204", "Sneha Patel", 5000.0, "July 2026", "Unpaid"));
            billRepository.save(new Bill("402", "Amit Sharma (You)", 4500.0, "July 2026", "Unpaid"));
            billRepository.save(new Bill("503", "Vikram Malhotra", 6200.0, "July 2026", "Paid"));
            return billRepository.findAll();
        }
        return list;
    }

    @GetMapping("/unit/{unit}")
    public List<Bill> getBillsByUnit(@PathVariable String unit) {
        return billRepository.findByUnit(unit);
    }

    @PostMapping
    public ResponseEntity<Bill> createBill(@RequestBody Bill bill) {
        Bill saved = billRepository.save(bill);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<Bill> payBill(@PathVariable Long id) {
        Optional<Bill> opt = billRepository.findById(id);
        if (opt.isPresent()) {
            Bill bill = opt.get();
            bill.setStatus("Paid");
            billRepository.save(bill);
            return ResponseEntity.ok(bill);
        }
        return ResponseEntity.notFound().build();
    }
}
