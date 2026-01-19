package com.example.fooddelivery.service;

import com.example.fooddelivery.models.User;
import com.example.fooddelivery.dto.LoginRequest;
import com.example.fooddelivery.dto.RegisterRequest;

import com.example.fooddelivery.repository.AuthRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private AuthRepository authRepository;
    private PasswordEncoder passwordEncoder;

    @Autowired
    public AuthService(AuthRepository authRepository,PasswordEncoder passwordEncoder)
    {
        this.authRepository=authRepository;
        this.passwordEncoder=passwordEncoder;
    }

    public User Register(RegisterRequest request)
    {

        if (authRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }
        User user =new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        if (request.getEmail().equals("admin@gmail.com")) {
            user.setRole("ADMIN");
        } else {
            user.setRole("USER");
        }

        return authRepository.save(user);



    }
    public User Login(LoginRequest request)
    {
        User user=authRepository.findByEmail(request.getEmail()).orElseThrow(()->new RuntimeException("User NOt found PLease Signup"));

        if(!passwordEncoder.matches(request.getPassword(), user.getPassword()))
        {
            throw new RuntimeException("password incorrect");
        }
        user.setPassword(null);
        return user;

    }



}
