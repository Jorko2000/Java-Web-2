```java
package com.example.app.mapper;

import com.example.app.dto.UserDto;
import com.example.app.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "roles", expression = "java(user.getRoles().stream().map(r -> r.getName()).collect(Collectors.toSet()))")
    UserDto toDto(User user);
}
