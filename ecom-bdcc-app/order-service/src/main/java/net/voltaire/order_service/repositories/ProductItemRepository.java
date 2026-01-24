package net.voltaire.order_service.repositories;

import net.voltaire.order_service.entities.Order;
import net.voltaire.order_service.entities.ProductItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductItemRepository extends JpaRepository<ProductItem, Long> {
}
