package repository

import (
	"context"
	"fmt"

	"even-backend/internal/config"
	"even-backend/internal/model"
)

func GetUpsellSuggestions(cartTestIDs []string) ([]model.UpsellBundle, error) {
	if len(cartTestIDs) == 0 {
		return []model.UpsellBundle{}, nil
	}

	// Find rules where any trigger_test_id is in the cart
	query := `
		SELECT id, trigger_test_ids, bundle_test_ids, label, discount_pct, priority
		FROM upsell_rules
		WHERE active = true
		  AND trigger_test_ids && $1::uuid[]
		ORDER BY priority DESC
		LIMIT 3
	`
	rows, err := config.DB.Query(context.Background(), query, cartTestIDs)
	if err != nil {
		return nil, fmt.Errorf("query upsell rules: %w", err)
	}
	defer rows.Close()

	var rules []model.UpsellRule
	for rows.Next() {
		var r model.UpsellRule
		if err := rows.Scan(
			&r.ID, &r.TriggerTestIDs, &r.BundleTestIDs, &r.Label, &r.DiscountPct, &r.Priority,
		); err != nil {
			return nil, err
		}
		rules = append(rules, r)
	}

	// For each rule, load bundle tests and compute prices
	var bundles []model.UpsellBundle
	for _, rule := range rules {
		// Filter out tests already in cart
		var needIDs []string
		for _, id := range rule.BundleTestIDs {
			already := false
			for _, cartID := range cartTestIDs {
				if id == cartID {
					already = true
					break
				}
			}
			if !already {
				needIDs = append(needIDs, id)
			}
		}
		if len(needIDs) == 0 {
			continue
		}

		tests, err := GetTestsByIDs(rule.BundleTestIDs)
		if err != nil {
			continue
		}

		var total float64
		for _, t := range tests {
			total += t.Price
		}
		discounted := total * (1 - float64(rule.DiscountPct)/100)

		bundles = append(bundles, model.UpsellBundle{
			RuleID:          rule.ID,
			Label:           rule.Label,
			DiscountPct:     rule.DiscountPct,
			Tests:           tests,
			TotalPrice:      total,
			DiscountedPrice: discounted,
		})
	}
	return bundles, nil
}