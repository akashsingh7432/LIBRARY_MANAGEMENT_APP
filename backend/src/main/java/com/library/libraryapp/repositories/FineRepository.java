package com.library.libraryapp.repositories;

import com.library.libraryapp.models.Fine;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FineRepository extends MongoRepository<Fine, String> {
    List<Fine> findByMemberId(String memberId);
    List<Fine> findByStatus(String status);
}
