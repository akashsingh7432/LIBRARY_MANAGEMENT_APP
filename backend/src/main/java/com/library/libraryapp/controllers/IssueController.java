package com.library.libraryapp.controllers;

import com.library.libraryapp.models.Book;
import com.library.libraryapp.models.Fine;
import com.library.libraryapp.models.Issue;
import com.library.libraryapp.models.Member;
import com.library.libraryapp.repositories.BookRepository;
import com.library.libraryapp.repositories.FineRepository;
import com.library.libraryapp.repositories.IssueRepository;
import com.library.libraryapp.repositories.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.TimeUnit;

@RestController
@RequestMapping("/api/issues")
@PreAuthorize("hasRole('ADMIN') or hasRole('LIBRARIAN')")
public class IssueController {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private FineRepository fineRepository;

    @GetMapping
    public List<Issue> getAllIssues() {
        return issueRepository.findAll();
    }

    @PostMapping("/issue-book")
    public ResponseEntity<?> issueBook(@RequestBody Issue request) {
        Optional<Book> bookOpt = bookRepository.findById(request.getBookId());
        Optional<Member> memberOpt = memberRepository.findById(request.getMemberId());

        if (bookOpt.isEmpty() || memberOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Book or Member not found");
        }

        Book book = bookOpt.get();
        if (book.getAvailableCopies() <= 0) {
            return ResponseEntity.badRequest().body("No available copies for this book");
        }

        // Decrement available copies
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);

        // Create Issue Record
        Issue issue = new Issue();
        issue.setBookId(book.getId());
        issue.setMemberId(memberOpt.get().getId());
        issue.setBookTitle(book.getTitle());
        issue.setMemberName(memberOpt.get().getName());
        
        issue.setIssueDate(new Date());
        
        // Default Due Date: 14 days from now
        Calendar cal = Calendar.getInstance();
        cal.setTime(new Date());
        cal.add(Calendar.DATE, 14);
        issue.setDueDate(cal.getTime());
        
        issue.setStatus("Issued");

        return ResponseEntity.ok(issueRepository.save(issue));
    }

    @PostMapping("/return-book/{issueId}")
    public ResponseEntity<?> returnBook(@PathVariable String issueId) {
        Optional<Issue> issueOpt = issueRepository.findById(issueId);

        if (issueOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Issue record not found");
        }

        Issue issue = issueOpt.get();
        if ("Returned".equals(issue.getStatus())) {
            return ResponseEntity.badRequest().body("Book is already returned");
        }

        Date returnDate = new Date();
        issue.setReturnDate(returnDate);
        issue.setStatus("Returned");

        // Calculate Fine
        if (returnDate.after(issue.getDueDate())) {
            long diffInMillies = Math.abs(returnDate.getTime() - issue.getDueDate().getTime());
            long diffInDays = TimeUnit.DAYS.convert(diffInMillies, TimeUnit.MILLISECONDS);
            
            if (diffInDays > 0) {
                Fine fine = new Fine();
                fine.setMemberId(issue.getMemberId());
                fine.setIssueId(issue.getId());
                fine.setMemberName(issue.getMemberName());
                fine.setAmount(diffInDays * 5.0); // Rs 5 per day
                fine.setStatus("Unpaid");
                fine.setCreatedDate(new Date());
                fineRepository.save(fine);
            }
        }

        // Increment available copies
        Optional<Book> bookOpt = bookRepository.findById(issue.getBookId());
        if (bookOpt.isPresent()) {
            Book book = bookOpt.get();
            book.setAvailableCopies(book.getAvailableCopies() + 1);
            bookRepository.save(book);
        }

        return ResponseEntity.ok(issueRepository.save(issue));
    }
}
