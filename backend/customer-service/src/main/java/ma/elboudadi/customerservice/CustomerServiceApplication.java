package ma.elboudadi.customerservice;

import ma.elboudadi.customerservice.entities.Customer;
import ma.elboudadi.customerservice.repositories.CustomerRepository;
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
    CommandLineRunner commandLineRunner(CustomerRepository customerRepository ){
        return args -> {
            customerRepository.save(Customer.builder()
                    .name("Amine").email("amine@gmail.com")
                    .build());
            customerRepository.save(Customer.builder()
                    .name("Lina El Boudadi").email("elboudadilina2@gmail.com")
                    .build());
            customerRepository.save(Customer.builder()
                    .name("Alaa").email("alaa@gmail.com")
                    .build());
            customerRepository.findAll().forEach(c->{
                System.out.println("======================");
                System.out.println(c.getId());
                System.out.println(c.getName());
                System.out.println(c.getEmail());
                System.out.println("=======================");
            });
        };
    }
}
