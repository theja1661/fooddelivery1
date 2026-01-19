package com.example.fooddelivery.repository;

import com.example.fooddelivery.models.Menu;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuRepository extends JpaRepository<Menu,Long> {
}