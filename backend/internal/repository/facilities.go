package repository

import (
	"context"
	"fmt"

	"even-backend/internal/config"
	"even-backend/internal/model"
)

func ListFacilities() ([]model.Facility, error) {
	query := `
		SELECT id, name, COALESCE(address,''), COALESCE(city,''),
		       COALESCE(pincode,''), COALESCE(lat,0), COALESCE(lng,0),
		       COALESCE(phone,''), COALESCE(maps_url,''),
		       COALESCE(photos, ARRAY[]::text[]),
		       active, created_at
		FROM facilities
		WHERE active = true
		ORDER BY name
	`
	rows, err := config.DB.Query(context.Background(), query)
	if err != nil {
		return nil, fmt.Errorf("query facilities: %w", err)
	}
	defer rows.Close()

	var facilities []model.Facility
	for rows.Next() {
		var f model.Facility
		err := rows.Scan(
			&f.ID, &f.Name, &f.Address, &f.City, &f.Pincode,
			&f.Lat, &f.Lng, &f.Phone, &f.MapsURL,
			&f.Photos, &f.Active, &f.CreatedAt,
		)
		if err != nil {
			return nil, fmt.Errorf("scan facility: %w", err)
		}
		if f.Photos == nil {
			f.Photos = []string{}
		}
		facilities = append(facilities, f)
	}
	return facilities, rows.Err()
}