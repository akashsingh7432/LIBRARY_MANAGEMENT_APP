package com.library.libraryapp.repositories;

import com.library.libraryapp.models.Issue;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IssueRepository extends MongoRepository<Issue, String> {
    List<Issue> findByMemberId(String memberId);
    List<Issue> findByBookId(String bookId);
    List<Issue> findByStatus(String status);
}
