package net.voltaire.inventory_service.web;

import net.voltaire.inventory_service.entities.Product;
import net.voltaire.inventory_service.repository.ProductRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductRestController {
    private ProductRepository productRepository;

    public ProductRestController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @GetMapping("/product")
   // @PreAuthorize("hasAuthority('ADMIN')")
    public List<Product> getAllProduct(){
        return productRepository.findAll();
    }

    @GetMapping("/product/{id}")
    //@PreAuthorize("hasAuthority('USER')")
    public Product findById(@PathVariable String id){
        return productRepository.findById(id).get();
    }

    @GetMapping("/auth")
    public Authentication authentication(Authentication authentication){
        return authentication;
    }
}
