package com.library.libraryapp.controllers;

import com.library.libraryapp.models.Fine;
import com.library.libraryapp.repositories.BookRepository;
import com.library.libraryapp.repositories.FineRepository;
import com.library.libraryapp.repositories.IssueRepository;
import com.library.libraryapp.repositories.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@PreAuthorize("hasRole('ADMIN') or hasRole('LIBRARIAN')")
public class DashboardController {

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private FineRepository fineRepository;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        long totalBooks = bookRepository.count();
        long totalMembers = memberRepository.count();
        long booksIssued = issueRepository.findByStatus("Issued").size();
        
        List<Fine> paidFines = fineRepository.findByStatus("Paid");
        double totalFinesCollected = paidFines.stream().mapToDouble(Fine::getAmount).sum();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalBooks", totalBooks);
        stats.put("totalMembers", totalMembers);
        stats.put("booksIssued", booksIssued);
        stats.put("totalFinesCollected", totalFinesCollected);

        return ResponseEntity.ok(stats);
    }
}
