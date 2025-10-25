package com.cakeshop.backend.config;

import com.cakeshop.backend.entity.Product;
import com.cakeshop.backend.entity.Role;
import com.cakeshop.backend.entity.User;
import com.cakeshop.backend.repository.ProductRepository;
import com.cakeshop.backend.repository.RoleRepository;
import com.cakeshop.backend.repository.UserRepository;
import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ProductRepository productRepository;

    public DataInitializer(RoleRepository roleRepository,
                           UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           ProductRepository productRepository) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {
        Role userRole = roleRepository.findByName("ROLE_USER").orElseGet(() -> roleRepository.save(new Role("ROLE_USER")));
        Role adminRole = roleRepository.findByName("ROLE_ADMIN").orElseGet(() -> roleRepository.save(new Role("ROLE_ADMIN")));

        userRepository.findByEmail("admin@cakeshop.com").ifPresentOrElse(
                user -> log.info("Admin user already exists"),
                () -> {
                    User admin = new User();
                    admin.setFirstName("Site");
                    admin.setLastName("Administrator");
                    admin.setEmail("admin@cakeshop.com");
                    admin.setPassword(passwordEncoder.encode("ChangeMe123!"));
                    admin.setRoles(Set.of(adminRole, userRole));
                    userRepository.save(admin);
                    log.warn("Default admin user created with email admin@cakeshop.com. Please change the password.");
                }
        );

        if (productRepository.count() == 0) {
            List<Product> samples = List.of(
                    createProduct("Strawberry Champagne Cake", "strawberry-champagne-cake",
                            "A luxurious sponge layered with strawberry compote and champagne-infused buttercream.",
                            new BigDecimal("79.99"),
                            "https://images.unsplash.com/photo-1542826438-07b27cf79bbb",
                            "Celebration"),
                    createProduct("Lavender Lemon Drizzle", "lavender-lemon-drizzle",
                            "Light lemon sponge with lavender infusion, topped with a citrus glaze.",
                            new BigDecimal("54.99"),
                            "https://images.unsplash.com/photo-1486427944299-d1955d23e34d",
                            "Signature"),
                    createProduct("Hazelnut Praline Delight", "hazelnut-praline-delight",
                            "Decadent chocolate layers with hazelnut praline crunch and silky ganache.",
                            new BigDecimal("69.99"),
                            "https://images.unsplash.com/photo-1488477181946-6428a0291777",
                            "Chocolate"),
                    createProduct("Rose Pistachio Dream", "rose-pistachio-dream",
                            "Fragrant rose sponge with pistachio cream and candied petals.",
                            new BigDecimal("64.99"),
                            "https://images.unsplash.com/photo-1430163393927-3dab9af7ea38",
                            "Signature"),
                    createProduct("Vanilla Bean Classic", "vanilla-bean-classic",
                            "Madagascar vanilla bean cake with whipped mascarpone frosting.",
                            new BigDecimal("44.99"),
                            "https://images.unsplash.com/photo-1464349153735-7db50ed83c84",
                            "Classic"),
                    createProduct("Salted Caramel Crunch", "salted-caramel-crunch",
                            "Caramel sponge with salted caramel filling and crunchy praline topping.",
                            new BigDecimal("59.99"),
                            "https://images.unsplash.com/photo-1470337458703-46ad1756a187",
                            "Chocolate")
            );
            productRepository.saveAll(samples);
            log.info("Sample products initialized");
        }
    }

    private Product createProduct(String name, String slug, String description, BigDecimal price, String imageUrl, String category) {
        Product product = new Product();
        product.setName(name);
        product.setSlug(slug);
        product.setDescription(description);
        product.setPrice(price);
        product.setImageUrl(imageUrl);
        product.setCategory(category);
        product.setStock(25);
        product.setFeatured(Boolean.TRUE);
        product.setActive(Boolean.TRUE);
        return product;
    }
}
