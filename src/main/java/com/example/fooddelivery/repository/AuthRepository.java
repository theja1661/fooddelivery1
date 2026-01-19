package com.example.fooddelivery.repository;

import com.example.fooddelivery.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;


    public interface AuthRepository extends JpaRepository<User,Long>
    {
        Optional<User> findByEmail(String email);
    }



