package net.voltaire.order_service.restclients;

import net.voltaire.order_service.model.Product;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
@FeignClient(url = "http://localhost:8087", name = "inventory-service")
public interface InventoryRestClient {
    @GetMapping("/api/product")
    List<Product> getAllProduct();

    @GetMapping("/api/product/{id}")
    Product findProductById(@PathVariable String id);
}
