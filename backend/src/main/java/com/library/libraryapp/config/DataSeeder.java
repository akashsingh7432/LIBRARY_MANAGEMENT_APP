package com.library.libraryapp.config;

import com.library.libraryapp.models.Role;
import com.library.libraryapp.models.User;
import com.library.libraryapp.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User("admin", "admin@library.com", encoder.encode("password"));
            Set<Role> roles = new HashSet<>();
            roles.add(Role.ROLE_ADMIN);
            admin.setRoles(roles);
            userRepository.save(admin);
            System.out.println("Admin user seeded.");
        }

        if (!userRepository.existsByUsername("librarian")) {
            User librarian = new User("librarian", "librarian@library.com", encoder.encode("password"));
            Set<Role> roles = new HashSet<>();
            roles.add(Role.ROLE_LIBRARIAN);
            librarian.setRoles(roles);
            userRepository.save(librarian);
            System.out.println("Librarian user seeded.");
        }

        if (!userRepository.existsByUsername("member")) {
            User member = new User("member", "member@library.com", encoder.encode("password"));
            Set<Role> roles = new HashSet<>();
            roles.add(Role.ROLE_MEMBER);
            member.setRoles(roles);
            userRepository.save(member);
            System.out.println("Member user seeded.");
        }
    }
}
