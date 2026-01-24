package net.voltaire.inventory_service;

import net.voltaire.inventory_service.entities.Product;
import net.voltaire.inventory_service.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.UUID;

@SpringBootApplication
public class InventoryServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(InventoryServiceApplication.class, args);

	}

	@Bean
	CommandLineRunner commandLineRunner(ProductRepository productRepository){
		return args -> {
			productRepository.save(Product.builder().id("P01")
							.name("Computer")
							.price(4300)
							.quantity(25)
					.build());
			productRepository.save(Product.builder().id("P02")
					.name("Printer")
					.price(2700)
					.quantity(40)
					.build());
			productRepository.save(Product.builder().id("P03")
					.name("Smart phone")
					.price(6500)
					.quantity(12)
					.build());
		};
	}

}
