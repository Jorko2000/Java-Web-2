```java
package com.example.app.service;

import com.example.app.dto.UserDto;
import java.util.List;

public interface UserService {
    List<UserDto> getAllUsers();
}
