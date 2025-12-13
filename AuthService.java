```java
package com.example.app.service;

import com.example.app.dto.SignInRequest;
import com.example.app.dto.SignUpRequest;

public interface AuthService {
    String signin(SignInRequest request);
    void signup(SignUpRequest request);
}
