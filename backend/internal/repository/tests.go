package repository

import (
	"context"
	"fmt"
	"strings"

	"even-backend/internal/config"
	"even-backend/internal/model"
)

func ListTests(concern, search, sortBy string) ([]model.Test, error) {
	args := []any{}
	where := []string{"active = true"}
	argN := 1

	if concern != "" {
		where = append(where, fmt.Sprintf("$%d = ANY(concern_tags)", argN))
		args = append(args, concern)
		argN++
	}

	if search != "" {
		where = append(where, fmt.Sprintf("name ILIKE $%d", argN))
		args = append(args, "%"+search+"%")
		argN++
	}

	orderBy := "sort_weight DESC, name ASC"
	switch sortBy {
	case "price_asc":
		orderBy = "price ASC"
	case "price_desc":
		orderBy = "price DESC"
	case "tat_asc":
		orderBy = "tat_hours ASC"
	}

	query := fmt.Sprintf(`
		SELECT id, slug, name, description, preparation, sample_type,
		       tat_hours, price, mrp, is_package, concern_tags,
		       home_collection, active, sort_weight, created_at
		FROM tests
		WHERE %s
		ORDER BY %s
	`, strings.Join(where, " AND "), orderBy)

	rows, err := config.DB.Query(context.Background(), query, args...)
	if err != nil {
		return nil, fmt.Errorf("query tests: %w", err)
	}
	defer rows.Close()

	var tests []model.Test
	for rows.Next() {
		var t model.Test
		err := rows.Scan(
			&t.ID, &t.Slug, &t.Name, &t.Description, &t.Preparation,
			&t.SampleType, &t.TATHours, &t.Price, &t.MRP, &t.IsPackage,
			&t.ConcernTags, &t.HomeCollection, &t.Active, &t.SortWeight, &t.CreatedAt,
		)
		if err != nil {
			return nil, fmt.Errorf("scan test: %w", err)
		}
		if t.ConcernTags == nil {
			t.ConcernTags = []string{}
		}
		tests = append(tests, t)
	}
	return tests, rows.Err()
}

func GetTestBySlug(slug string) (*model.Test, error) {
	query := `
		SELECT id, slug, name, description, preparation, sample_type,
		       tat_hours, price, mrp, is_package, concern_tags,
		       home_collection, active, sort_weight, created_at
		FROM tests
		WHERE slug = $1 AND active = true
	`
	var t model.Test
	err := config.DB.QueryRow(context.Background(), query, slug).Scan(
		&t.ID, &t.Slug, &t.Name, &t.Description, &t.Preparation,
		&t.SampleType, &t.TATHours, &t.Price, &t.MRP, &t.IsPackage,
		&t.ConcernTags, &t.HomeCollection, &t.Active, &t.SortWeight, &t.CreatedAt,
	)
	if err != nil {
		return nil, err
	}
	if t.ConcernTags == nil {
		t.ConcernTags = []string{}
	}
	return &t, nil
}

func GetTestsByIDs(ids []string) ([]model.Test, error) {
	if len(ids) == 0 {
		return []model.Test{}, nil
	}
	query := `
		SELECT id, slug, name, description, preparation, sample_type,
		       tat_hours, price, mrp, is_package, concern_tags,
		       home_collection, active, sort_weight, created_at
		FROM tests
		WHERE id = ANY($1)
	`
	rows, err := config.DB.Query(context.Background(), query, ids)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var tests []model.Test
	for rows.Next() {
		var t model.Test
		if err := rows.Scan(
			&t.ID, &t.Slug, &t.Name, &t.Description, &t.Preparation,
			&t.SampleType, &t.TATHours, &t.Price, &t.MRP, &t.IsPackage,
			&t.ConcernTags, &t.HomeCollection, &t.Active, &t.SortWeight, &t.CreatedAt,
		); err != nil {
			return nil, err
		}
		if t.ConcernTags == nil {
			t.ConcernTags = []string{}
		}
		tests = append(tests, t)
	}
	return tests, rows.Err()
}

// Returns unique concern tags with the count of tests for each
func ListConcerns() ([]model.ConcernTag, error) {
	query := `
		SELECT tag, COUNT(*) as cnt
		FROM tests, UNNEST(concern_tags) AS tag
		WHERE active = true
		GROUP BY tag
		ORDER BY cnt DESC
	`
	rows, err := config.DB.Query(context.Background(), query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	// Human-readable labels for known concern slugs
	labels := map[string]string{
		"thyroid":          "Thyroid",
		"diabetes":         "Diabetes",
		"heart-health":     "Heart Health",
		"vitamin-deficiency": "Vitamin Deficiency",
		"fever-infections": "Fever & Infections",
		"pcos-hormonal":    "PCOS & Hormonal Issues",
		"liver-function":   "Liver Function",
		"kidney-health":    "Kidney Health",
		"cancer-screening": "Cancer Screening",
		"hair-fall":        "Hair Fall",
		"vitamin":          "Vitamins",
		"emergency":        "Emergency",
	}

	var concerns []model.ConcernTag
	for rows.Next() {
		var c model.ConcernTag
		if err := rows.Scan(&c.Slug, &c.Count); err != nil {
			return nil, err
		}
		if label, ok := labels[c.Slug]; ok {
			c.Label = label
		} else {
			c.Label = strings.Title(strings.ReplaceAll(c.Slug, "-", " "))
		}
		concerns = append(concerns, c)
	}
	return concerns, rows.Err()
}