package com.pricecomparison.agent.services;

import com.pricecomparison.agent.models.PriceAlert;
import com.pricecomparison.agent.models.Product;
import com.pricecomparison.agent.repositories.PriceAlertRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Runs every 30 minutes.  Checks current price for each untriggered alert
 * and marks it triggered if the price has dropped below the target.
 *
 * In production you would send an email here; for now we log the event.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class PriceAlertScheduler {

    private final PriceAlertRepository alertRepository;
    private final ScraperService scraperService;
    private final MailService mailService;

    @Scheduled(fixedRate = 1_800_000)          // every 30 minutes
    public void checkAlerts() {
        List<PriceAlert> openAlerts = alertRepository.findAllByTriggeredFalse();
        log.info("Price-alert scheduler running — {} open alerts", openAlerts.size());

        for (PriceAlert alert : openAlerts) {
            try {
                List<Product.StoreOffer> offers = scraperService.scrapeOffers(alert.getProductName());
                double lowestPrice = offers.stream()
                        .mapToDouble(Product.StoreOffer::getPrice)
                        .min()
                        .orElse(Double.MAX_VALUE);

                alert.setLastCheckedPrice(lowestPrice);

                if (lowestPrice <= alert.getTargetPrice()) {
                    alert.setTriggered(true);
                    log.info("ALERT TRIGGERED for user={} product='{}' — price dropped to ₹{}",
                            alert.getUserId(), alert.getProductName(), lowestPrice);
                    
                    mailService.sendPriceAlert(alert.getEmail(), alert.getProductName(), lowestPrice);
                }
                alertRepository.save(alert);
            } catch (Exception e) {
                log.error("Failed to check alert id={}: {}", alert.getId(), e.getMessage());
            }
        }
    }
}
