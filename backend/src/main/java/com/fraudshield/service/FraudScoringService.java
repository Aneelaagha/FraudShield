package com.fraudshield.service;

import com.fraudshield.dto.FraudResult;
import com.fraudshield.dto.TransactionRequest;
import com.fraudshield.model.TransactionRecord;
import com.fraudshield.repository.TransactionRecordRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class FraudScoringService {

    private final TransactionRecordRepository transactionRecordRepository;

    public FraudScoringService(TransactionRecordRepository transactionRecordRepository) {
        this.transactionRecordRepository = transactionRecordRepository;
    }

    public FraudResult evaluate(TransactionRequest tx) {
        double score = 0.0;
        List<String> reasons = new ArrayList<>();

        if (tx.getAmount() != null && tx.getAmount() > 1000) {
            score += 40;
            reasons.add("High transaction amount");
        }

        if (tx.getLocation() != null && !tx.getLocation().equalsIgnoreCase("US")) {
            score += 30;
            reasons.add("Foreign location");
        }

        if (tx.getMerchant() != null && tx.getMerchant().toLowerCase().contains("crypto")) {
            score += 20;
            reasons.add("High-risk merchant category (crypto)");
        }

        if (reasons.isEmpty()) {
            reasons.add("No obvious risk factors detected");
        }

        String level;
        if (score < 30) {
            level = "LOW";
        } else if (score < 70) {
            level = "MEDIUM";
        } else {
            level = "HIGH";
        }

        FraudResult result = new FraudResult(score, level, reasons);

        // 🔹 Save this transaction + result into the database
        TransactionRecord record = new TransactionRecord();
        record.setAmount(tx.getAmount() != null ? tx.getAmount() : 0.0);
        record.setMerchant(tx.getMerchant());
        record.setLocation(tx.getLocation());
        record.setCardLast4(tx.getCardLast4());
        record.setRiskScore(score);
        record.setRiskLevel(level);
        record.setReasons(String.join("; ", reasons));

        transactionRecordRepository.save(record);

        return result;
    }
}
