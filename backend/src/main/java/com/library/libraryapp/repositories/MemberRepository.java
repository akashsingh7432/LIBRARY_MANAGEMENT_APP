package com.library.libraryapp.repositories;

import com.library.libraryapp.models.Member;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MemberRepository extends MongoRepository<Member, String> {
    Member findByEmail(String email);
    Member findByStudentId(String studentId);
}
