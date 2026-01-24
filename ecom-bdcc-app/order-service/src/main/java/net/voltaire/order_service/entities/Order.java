package net.voltaire.order_service.entities;

import jakarta.persistence.*;
import lombok.*;
import net.voltaire.order_service.model.Product;

import java.time.LocalDate;
import java.util.List;

@Entity
@NoArgsConstructor @AllArgsConstructor @Getter @Setter @Builder @ToString
@Table(name="ORDERS")
public class Order {
    @Id
    private String id;
    private LocalDate date;
    @Enumerated(value = EnumType.STRING)
    private OrderState state;
    @OneToMany(mappedBy = "order")
    private List<ProductItem> productItems;

}
