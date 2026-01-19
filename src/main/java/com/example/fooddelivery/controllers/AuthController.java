package com.example.fooddelivery.controllers;

import com.example.fooddelivery.dto.LoginRequest;
import com.example.fooddelivery.dto.RegisterRequest;
import com.example.fooddelivery.models.User;
import com.example.fooddelivery.service.AuthService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private AuthService service;



    public AuthController(AuthService service)
    {
        this.service=service;
    }
    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request)
    {
        return service.Register(request);
    }
    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request)
    {
        return service.Login(request);
    }




}
