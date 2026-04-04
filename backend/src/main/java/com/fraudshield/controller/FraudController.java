package com.fraudshield.controller;

import com.fraudshield.dto.FraudResult;
import com.fraudshield.dto.TransactionRequest;
import com.fraudshield.model.TransactionRecord;
import com.fraudshield.repository.TransactionRecordRepository;
import com.fraudshield.service.FraudScoringService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
@CrossOrigin(origins = "https://fraudshield-1-3h3r.onrender.com")
@RestController
@RequestMapping("/api/fraud")
public class FraudController {

    private final FraudScoringService fraudScoringService;
    private final TransactionRecordRepository transactionRecordRepository;

    public FraudController(FraudScoringService fraudScoringService,
                           TransactionRecordRepository transactionRecordRepository) {
        this.fraudScoringService = fraudScoringService;
        this.transactionRecordRepository = transactionRecordRepository;
    }

    @PostMapping("/evaluate")
    public FraudResult evaluate(@Valid @RequestBody TransactionRequest request) {
        return fraudScoringService.evaluate(request);
    }

    @GetMapping("/sample-transactions")
    public List<Map<String, Object>> sampleTransactions() {
        return List.of(
                Map.of("amount", 50, "merchant", "Coffee Shop", "location", "US"),
                Map.of("amount", 2500, "merchant", "CryptoExchange", "location", "DE"),
                Map.of("amount", 120, "merchant", "Online Store", "location", "US")
        );
    }

    // ⭐ New: history endpoint backed by the DB

    @GetMapping("/history")
    public List<TransactionRecord> history() {
        try {
            return transactionRecordRepository.findAll();
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>(); // fallback instead of crash
        }
    }
}
