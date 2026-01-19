package com.example.fooddelivery.repository;



import com.example.fooddelivery.models.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
}
