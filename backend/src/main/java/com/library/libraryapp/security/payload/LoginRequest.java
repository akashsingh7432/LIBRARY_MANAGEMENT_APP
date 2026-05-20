package com.library.libraryapp.security.payload;

import lombok.Data;

@Data
public class LoginRequest {
    private String username;
    private String password;
}
