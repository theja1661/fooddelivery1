package com.example.fooddelivery.controllers;

import com.example.fooddelivery.dto.MenuRequest;
import com.example.fooddelivery.models.Menu;
import com.example.fooddelivery.service.MenuService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/menu")
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService)
    {
        this.menuService=menuService;
    }
    @GetMapping
    public List<Menu> getAllMenu()
    {
        return menuService.getAllMenu();
    }

    @PostMapping
    public Menu addMenu(@RequestBody MenuRequest request)
    {
        return menuService.addMenu(request);
    }

    @PutMapping("/{id}")
    public Menu updateMenu(@PathVariable Long id,@RequestBody MenuRequest request)
    {
        return menuService.updateMenu(id,request);
    }

    @DeleteMapping("/{id}")
    public String deleteMenu(@PathVariable Long id)
    {
        menuService.deleteMenu(id);
        return "Menu with ID " + id + " deleted successfully";
    }

}
