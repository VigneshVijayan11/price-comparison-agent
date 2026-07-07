package com.pricecomparison.agent.services;

import com.pricecomparison.agent.models.Product;
import org.springframework.stereotype.Service;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class ScraperService {

    public List<Product.StoreOffer> scrapeOffers(String productName) {

        List<Product.StoreOffer> offers = new ArrayList<>();

        String query = productName.toLowerCase();
        String encoded = URLEncoder.encode(productName, StandardCharsets.UTF_8);

        String amazon = "https://www.amazon.in/s?k=" + encoded;
        String flipkart = "https://www.flipkart.com/search?q=" + encoded;
        String croma = "https://www.croma.com/searchB?q=" + encoded;
        String reliance = "https://www.reliancedigital.in/search?q=" + encoded;
        String apple = "https://www.apple.com/in/search/" + encoded;
        String sony = "https://shopatsc.com/search?q=" + encoded;

        if (query.contains("iphone")) {

            offers.add(Product.StoreOffer.builder()
                    .storeName("Amazon")
                    .price(58999.0)
                    .currency("₹")
                    .availability("In Stock")
                    .deliveryTime("Tomorrow")
                    .rating(4.6)
                    .productUrl(amazon)
                    .build());

            offers.add(Product.StoreOffer.builder()
                    .storeName("Flipkart")
                    .price(57499.0)
                    .currency("₹")
                    .availability("In Stock")
                    .deliveryTime("2-3 Days")
                    .rating(4.5)
                    .productUrl(flipkart)
                    .build());

            offers.add(Product.StoreOffer.builder()
                    .storeName("Croma")
                    .price(58200.0)
                    .currency("₹")
                    .availability("In Stock")
                    .deliveryTime("Today")
                    .rating(4.4)
                    .productUrl(croma)
                    .build());

        } else if (query.contains("macbook")) {

            offers.add(Product.StoreOffer.builder()
                    .storeName("Apple Store")
                    .price(114900.0)
                    .currency("₹")
                    .availability("In Stock")
                    .deliveryTime("2 Days")
                    .rating(4.9)
                    .productUrl(apple)
                    .build());

            offers.add(Product.StoreOffer.builder()
                    .storeName("Amazon")
                    .price(109990.0)
                    .currency("₹")
                    .availability("In Stock")
                    .deliveryTime("Tomorrow")
                    .rating(4.7)
                    .productUrl(amazon)
                    .build());

            offers.add(Product.StoreOffer.builder()
                    .storeName("Reliance Digital")
                    .price(112000.0)
                    .currency("₹")
                    .availability("In Stock")
                    .deliveryTime("Today")
                    .rating(4.5)
                    .productUrl(reliance)
                    .build());

        } else if (query.contains("sony") || query.contains("wh-1000xm5")) {
            offers.add(Product.StoreOffer.builder().storeName("Sony Center").price(29990.0).currency("₹").availability("In Stock").deliveryTime("Today").rating(4.8).productUrl(sony).build());
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(26990.0).currency("₹").availability("In Stock").deliveryTime("Tomorrow").rating(4.7).productUrl(amazon).build());
            offers.add(Product.StoreOffer.builder().storeName("Croma").price(28500.0).currency("₹").availability("In Stock").deliveryTime("2 Days").rating(4.5).productUrl(croma).build());

        } else if (query.contains("samsung") || query.contains("galaxy")) {
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(74999.0).currency("₹").availability("In Stock").deliveryTime("Tomorrow").rating(4.6).productUrl(amazon).build());
            offers.add(Product.StoreOffer.builder().storeName("Flipkart").price(72999.0).currency("₹").availability("In Stock").deliveryTime("2-3 Days").rating(4.5).productUrl(flipkart).build());
            offers.add(Product.StoreOffer.builder().storeName("Samsung Shop").price(79999.0).currency("₹").availability("In Stock").deliveryTime("Today").rating(4.7).productUrl("https://www.samsung.com/in/").build());

        } else if (query.contains("dell") || query.contains("xps")) {
            offers.add(Product.StoreOffer.builder().storeName("Dell Store").price(139990.0).currency("₹").availability("In Stock").deliveryTime("3-5 Days").rating(4.6).productUrl("https://www.dell.com/en-in").build());
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(134990.0).currency("₹").availability("In Stock").deliveryTime("2 Days").rating(4.5).productUrl(amazon).build());
            offers.add(Product.StoreOffer.builder().storeName("Reliance Digital").price(136500.0).currency("₹").availability("Limited").deliveryTime("4-6 Days").rating(4.3).productUrl(reliance).build());

        } else if (query.contains("ipad")) {
            offers.add(Product.StoreOffer.builder().storeName("Apple Store").price(109900.0).currency("₹").availability("In Stock").deliveryTime("2 Days").rating(4.9).productUrl(apple).build());
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(105990.0).currency("₹").availability("In Stock").deliveryTime("Tomorrow").rating(4.7).productUrl(amazon).build());
            offers.add(Product.StoreOffer.builder().storeName("Croma").price(108000.0).currency("₹").availability("In Stock").deliveryTime("Today").rating(4.5).productUrl(croma).build());

        } else if (query.contains("ps5") || query.contains("playstation")) {
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(54990.0).currency("₹").availability("In Stock").deliveryTime("Tomorrow").rating(4.8).productUrl(amazon).build());
            offers.add(Product.StoreOffer.builder().storeName("Flipkart").price(53999.0).currency("₹").availability("Limited").deliveryTime("3-5 Days").rating(4.7).productUrl(flipkart).build());
            offers.add(Product.StoreOffer.builder().storeName("Croma").price(55500.0).currency("₹").availability("In Stock").deliveryTime("Today").rating(4.6).productUrl(croma).build());

        } else if (query.contains("pixel")) {
            offers.add(Product.StoreOffer.builder().storeName("Google Store").price(79900.0).currency("₹").availability("In Stock").deliveryTime("2-3 Days").rating(4.7).productUrl("https://store.google.com/in/").build());
            offers.add(Product.StoreOffer.builder().storeName("Flipkart").price(76999.0).currency("₹").availability("In Stock").deliveryTime("Tomorrow").rating(4.5).productUrl(flipkart).build());

        } else if (query.contains("xbox")) {
            offers.add(Product.StoreOffer.builder().storeName("Microsoft Store").price(49990.0).currency("₹").availability("In Stock").deliveryTime("3-5 Days").rating(4.8).productUrl("https://www.xbox.com/en-IN/").build());
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(45990.0).currency("₹").availability("Limited").deliveryTime("2 Days").rating(4.7).productUrl(amazon).build());

        } else if (query.contains("kindle")) {
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(13999.0).currency("₹").availability("In Stock").deliveryTime("Tomorrow").rating(4.8).productUrl(amazon).build());

        } else if (query.contains("nikon") || query.contains("camera")) {
            offers.add(Product.StoreOffer.builder().storeName("Nikon Store").price(215000.0).currency("₹").availability("In Stock").deliveryTime("3 Days").rating(4.9).productUrl("https://www.nikon.co.in/").build());
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(208000.0).currency("₹").availability("Limited").deliveryTime("Tomorrow").rating(4.8).productUrl(amazon).build());

        } else {
            offers.add(Product.StoreOffer.builder().storeName("Amazon").price(15000.0 + (Math.random() * 500)).currency("₹").availability("Limited").deliveryTime("5-7 Days").rating(3.8).productUrl(amazon).build());
            offers.add(Product.StoreOffer.builder().storeName("Flipkart").price(14950.0 + (Math.random() * 500)).currency("₹").availability("Limited").deliveryTime("4-6 Days").rating(3.9).productUrl(flipkart).build());
        }

        // Add some random flux to all prices to simulate real-time market changes
        for (Product.StoreOffer offer : offers) {
            double flux = (Math.random() - 0.5) * (offer.getPrice() * 0.01); // 1% flux
           offer.setPrice((double) Math.round(offer.getPrice() + flux));
        }

        return offers;
    }

    public Map<String, String> getSpecs(String productName) {
        String q = productName.toLowerCase();
        if (q.contains("iphone"))       return Map.of("Display","6.1-inch Super Retina XDR","Processor","A18 Bionic","Camera","48MP Main | 12MP Ultra Wide","Battery","22 hours video playback");
        if (q.contains("macbook"))      return Map.of("Display","13.6-inch Liquid Retina","Processor","Apple M3","Memory","8GB Unified Memory","Storage","256GB SSD");
        if (q.contains("sony"))         return Map.of("Type","Wireless Noise Cancelling","Battery","30 Hours","Bluetooth","5.2","Weight","250 g");
        if (q.contains("samsung") || q.contains("galaxy")) return Map.of("Display","6.8-inch Dynamic AMOLED","Processor","Snapdragon 8 Gen 3","Camera","200MP", "Battery","5000 mAh");
        if (q.contains("dell") || q.contains("xps"))       return Map.of("Display","15.6-inch OLED","Processor","Intel Core Ultra 9","Memory","32GB DDR5","Storage","1TB NVMe SSD");
        if (q.contains("ipad"))         return Map.of("Display","13-inch Ultra Retina XDR","Processor","Apple M4","Memory","8GB","Storage","256GB");
        if (q.contains("ps5") || q.contains("playstation")) return Map.of("CPU","AMD Zen 2 8-core","GPU","10.3 TFLOPS RDNA 2","Storage","825GB SSD","Resolution","4K @ 120fps");
        if (q.contains("pixel"))         return Map.of("Display","6.3-inch Actua Display","Processor","Google Tensor G3","Camera","50MP Wide | 12MP Ultra Wide","Battery","24+ hours");
        if (q.contains("xbox"))          return Map.of("CPU","8X Cores @ 3.8 GHz Zen 2","GPU","12 TFLOPS RDNA 2","Storage","1TB Custom NVMe SSD","Resolution","True 4K @ 120fps");
        if (q.contains("kindle"))        return Map.of("Display","6.8-inch Paperwhite","Resolution","300 ppi","Battery","Up to 10 weeks","Waterproof","IPX8 Rated");
        if (q.contains("nikon") || q.contains("camera")) return Map.of("Sensor","24.5MP Full-Frame","Video","4K/120p","Stabilization","Internal VR","ISO Range","100-64,000");
        if (q.contains("apple watch"))  return Map.of("Display","Always-On Retina","Processor","S10","Health","ECG, Blood Oxygen","Battery","18 Hours");
        return Map.of("General","Information not available for this product yet.");
    }
}