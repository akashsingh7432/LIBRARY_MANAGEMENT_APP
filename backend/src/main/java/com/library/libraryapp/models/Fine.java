package com.library.libraryapp.models;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Data
@NoArgsConstructor
@Document(collection = "fines")
public class Fine {
    @Id
    private String id;

    private String memberId;
    private String issueId;
    private String memberName; // for convenience

    private Double amount;
    private String status; // Paid, Unpaid
    private Date createdDate;
    private Date paidDate;
}
