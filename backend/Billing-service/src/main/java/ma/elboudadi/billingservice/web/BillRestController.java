package ma.elboudadi.billingservice.web;

import ma.elboudadi.billingservice.entities.Bill;
import ma.elboudadi.billingservice.events.PageEvent;
import ma.elboudadi.billingservice.feign.CustomerRestClient;
import ma.elboudadi.billingservice.feign.ProductRestClient;
import ma.elboudadi.billingservice.repositorie.BillRepository;
import ma.elboudadi.billingservice.repositorie.ProductItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.cloud.stream.function.StreamBridge;
import org.springframework.cloud.stream.function.StreamBridge;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.Date;
import java.util.Random;

@RestController
public class BillRestController {
    @Autowired
    private BillRepository billRepository;
    @Autowired
    private ProductItemRepository productItemRepository;
    @Autowired
    private CustomerRestClient customerRestClient;
    @Autowired
    private ProductRestClient productRestClient;
    @Autowired
    private StreamBridge streamBridge;


    @GetMapping(path = "/bills/{id}")
    public Bill getBill(@PathVariable Long id){
        Bill bill = billRepository.findById(id).get();
        bill.setCustomer(customerRestClient.getCustomerById(bill.getCustomerId()));
        bill.getProductItems().forEach(productItem -> {
            productItem.setProduct(productRestClient.getProductById(productItem.getProductId()));
        });

        PageEvent event = new PageEvent("P1", "Reel bills user", new Date(), 99+new Random().nextInt(1000));
        streamBridge.send("T3", event);
        return bill;
    }
}
