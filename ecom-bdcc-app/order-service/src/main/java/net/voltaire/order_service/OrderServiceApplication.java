package net.voltaire.order_service;

import net.voltaire.order_service.entities.Order;
import net.voltaire.order_service.entities.OrderState;
import net.voltaire.order_service.entities.ProductItem;
import net.voltaire.order_service.model.Product;
import net.voltaire.order_service.repositories.OrderRepository;
import net.voltaire.order_service.repositories.ProductItemRepository;
import net.voltaire.order_service.restclients.InventoryRestClient;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;
import java.util.List;
import java.util.Random;
import java.util.UUID;

@SpringBootApplication
@EnableFeignClients
public class OrderServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(OrderServiceApplication.class, args);

	}

	@Bean
	CommandLineRunner start(OrderRepository orderRepository,
							ProductItemRepository productItemRepository,
							InventoryRestClient inventoryRestClient){
		return args -> {
			List<String> productIds = List.of("P01", "P02", "P03");

			for (int i=0; i<5; i++){
				Order order = Order.builder()
						.id(UUID.randomUUID().toString())
						.date(LocalDate.now())
						.state(OrderState.PENDING)
						.build();
				Order orderSaved = orderRepository.save(order);

				productIds.forEach(pId->{
					ProductItem productItem = ProductItem.builder()
							.productId(pId)
							.price(Math.random()*1000)
							.quantity(1+new Random().nextInt(20))
							.order(orderSaved)
							.build();
					productItemRepository.save(productItem);
				});

			}
		};
	}

}
