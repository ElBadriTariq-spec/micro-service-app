package net.elbadri;

import net.elbadri.entities.Customer;
import net.elbadri.repository.CustomerRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CustomerServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CustomerServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner Start( CustomerRepository customerRepository) {
        return args -> {

            customerRepository.save(Customer.builder()
                    .name("Tariq").email("Tariq@gmail.com").build());

            customerRepository.save(Customer.builder()
                    .name("Yassine").email("Yassine@gmail.com").build());

            customerRepository.save(Customer.builder()
                    .name("Imane").email("Imane@gmail.com").build());
        };
    }

}
