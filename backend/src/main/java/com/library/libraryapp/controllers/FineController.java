package com.library.libraryapp.controllers;

import com.library.libraryapp.models.Fine;
import com.library.libraryapp.repositories.FineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/fines")
public class FineController {

    @Autowired
    private FineRepository fineRepository;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('LIBRARIAN')")
    public List<Fine> getAllFines() {
        return fineRepository.findAll();
    }

    @GetMapping("/member/{memberId}")
    public List<Fine> getFinesByMemberId(@PathVariable String memberId) {
        return fineRepository.findByMemberId(memberId);
    }

    @PostMapping("/pay/{fineId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('LIBRARIAN')")
    public ResponseEntity<?> payFine(@PathVariable String fineId) {
        Optional<Fine> fineOpt = fineRepository.findById(fineId);
        
        if (fineOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Fine not found");
        }
        
        Fine fine = fineOpt.get();
        if ("Paid".equals(fine.getStatus())) {
            return ResponseEntity.badRequest().body("Fine is already paid");
        }
        
        fine.setStatus("Paid");
        fine.setPaidDate(new Date());
        return ResponseEntity.ok(fineRepository.save(fine));
    }
}
