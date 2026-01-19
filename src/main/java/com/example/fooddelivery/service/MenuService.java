package com.example.fooddelivery.service;

import com.example.fooddelivery.dto.MenuRequest;
import com.example.fooddelivery.models.Menu;
import com.example.fooddelivery.repository.MenuRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuService {

    private final MenuRepository menuRepository;

    public MenuService(MenuRepository menuRepository)
    {
        this.menuRepository=menuRepository;
    }

    public List<Menu> getAllMenu(){
        return menuRepository.findAll();

    }
    public Menu addMenu(MenuRequest request)
    {
        Menu menu = new Menu();
        menu.setName(request.getName());
        menu.setPrice(request.getPrice());
        menu.setCategory(request.getCategory());
        menu.setIs_available(request.getIs_available());
        return menuRepository.save(menu);
    }

    public Menu updateMenu(Long id,MenuRequest request)
    {
        Menu menu=menuRepository.findById(id).orElseThrow(()-> new RuntimeException("id not found"));

        menu.setName(request.getName());
        menu.setPrice(request.getPrice());
        menu.setCategory(request.getCategory());
        menu.setIs_available(request.getIs_available());

        return menuRepository.save(menu);
    }

    public void deleteMenu(Long id)
    {
        Menu menu=menuRepository.findById(id).orElseThrow(()->new RuntimeException("id not found"));

         menuRepository.delete(menu);
    }



}
