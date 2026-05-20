package com.library.libraryapp.models;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Data
@NoArgsConstructor
@Document(collection = "members")
public class Member {
    @Id
    private String id;

    private String name;
    private String email;
    private String phone;
    private String studentId;
    private String department;
    private Date joiningDate;
    private String status; // Active, Blocked
}
