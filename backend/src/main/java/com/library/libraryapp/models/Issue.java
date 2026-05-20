package com.library.libraryapp.models;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Data
@NoArgsConstructor
@Document(collection = "issues")
public class Issue {
    @Id
    private String id;

    private String bookId;
    private String memberId;
    
    // Additional transient details for frontend convenience, although typically we'd use DBRefs or joins
    private String bookTitle;
    private String memberName;

    private Date issueDate;
    private Date dueDate;
    private Date returnDate;
    
    private String status; // Issued, Returned, Overdue
}
