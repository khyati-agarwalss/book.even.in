package repository

import (
	"context"
	"fmt"
	"strings"

	"even-backend/internal/config"
	"even-backend/internal/model"
)

func ListDoctors(speciality, consultType, city string) ([]model.Doctor, error) {
	args := []any{}
	where := []string{"d.active = true"}
	argN := 1

	if speciality != "" {
		where = append(where, fmt.Sprintf("d.speciality ILIKE $%d", argN))
		args = append(args, "%"+speciality+"%")
		argN++
	}
	if consultType == "video" {
		where = append(where, "d.accepts_video = true")
	} else if consultType == "inperson" {
		where = append(where, "d.accepts_inperson = true")
	}
	if city != "" {
		where = append(where, fmt.Sprintf("f.city ILIKE $%d", argN))
		args = append(args, "%"+city+"%")
		argN++
	}

	query := fmt.Sprintf(`
		SELECT d.id, d.name, COALESCE(d.photo_url,''), d.speciality,
		       COALESCE(d.qualifications,''), COALESCE(d.experience_yrs,0),
		       COALESCE(d.languages, ARRAY[]::text[]),
		       COALESCE(d.bio,''),
		       COALESCE(d.fee_video,0), COALESCE(d.fee_inperson,0),
		       COALESCE(d.facility_id::text,''),
		       COALESCE(f.name,''),
		       d.accepts_video, d.accepts_inperson
		FROM doctors d
		LEFT JOIN facilities f ON f.id = d.facility_id
		WHERE %s
		ORDER BY d.experience_yrs DESC NULLS LAST
	`, strings.Join(where, " AND "))

	rows, err := config.DB.Query(context.Background(), query, args...)
	if err != nil {
		return nil, fmt.Errorf("query doctors: %w", err)
	}
	defer rows.Close()

	var doctors []model.Doctor
	for rows.Next() {
		var d model.Doctor
		err := rows.Scan(
			&d.ID, &d.Name, &d.PhotoURL, &d.Speciality,
			&d.Qualifications, &d.ExperienceYrs, &d.Languages,
			&d.Bio, &d.FeeVideo, &d.FeeInPerson,
			&d.FacilityID, &d.FacilityName,
			&d.AcceptsVideo, &d.AcceptsInPerson,
		)
		if err != nil {
			return nil, fmt.Errorf("scan doctor: %w", err)
		}
		if d.Languages == nil {
			d.Languages = []string{}
		}
		doctors = append(doctors, d)
	}
	return doctors, rows.Err()
}

func GetDoctorByID(id string) (*model.Doctor, error) {
	query := `
		SELECT d.id, d.name, COALESCE(d.photo_url,''), d.speciality,
		       COALESCE(d.qualifications,''), COALESCE(d.experience_yrs,0),
		       COALESCE(d.languages, ARRAY[]::text[]),
		       COALESCE(d.bio,''),
		       COALESCE(d.fee_video,0), COALESCE(d.fee_inperson,0),
		       COALESCE(d.facility_id::text,''),
		       COALESCE(f.name,''),
		       d.accepts_video, d.accepts_inperson
		FROM doctors d
		LEFT JOIN facilities f ON f.id = d.facility_id
		WHERE d.id = $1 AND d.active = true
	`
	var d model.Doctor
	err := config.DB.QueryRow(context.Background(), query, id).Scan(
		&d.ID, &d.Name, &d.PhotoURL, &d.Speciality,
		&d.Qualifications, &d.ExperienceYrs, &d.Languages,
		&d.Bio, &d.FeeVideo, &d.FeeInPerson,
		&d.FacilityID, &d.FacilityName,
		&d.AcceptsVideo, &d.AcceptsInPerson,
	)
	if err != nil {
		return nil, err
	}
	if d.Languages == nil {
		d.Languages = []string{}
	}
	return &d, nil
}

func GetDoctorSlots(doctorID, slotType string, limit int) ([]model.Slot, error) {
	args := []any{doctorID}
	where := []string{
		"doctor_id = $1",
		"status = 'available'",
		"start_time > NOW()",
	}
	argN := 2

	if slotType != "" {
		where = append(where, fmt.Sprintf("type = $%d", argN))
		args = append(args, slotType)
		argN++
	}
	if limit <= 0 {
		limit = 20
	}
	args = append(args, limit)

	query := fmt.Sprintf(`
		SELECT id, doctor_id, start_time, end_time, type, status
		FROM slots
		WHERE %s
		ORDER BY start_time ASC
		LIMIT $%d
	`, strings.Join(where, " AND "), argN)

	rows, err := config.DB.Query(context.Background(), query, args...)
	if err != nil {
		return nil, fmt.Errorf("query slots: %w", err)
	}
	defer rows.Close()

	var slots []model.Slot
	for rows.Next() {
		var s model.Slot
		if err := rows.Scan(&s.ID, &s.DoctorID, &s.StartTime, &s.EndTime, &s.Type, &s.Status); err != nil {
			return nil, err
		}
		slots = append(slots, s)
	}
	return slots, rows.Err()
}

func ListSpecialities() ([]string, error) {
	rows, err := config.DB.Query(context.Background(),
		"SELECT DISTINCT speciality FROM doctors WHERE active=true ORDER BY speciality")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var specs []string
	for rows.Next() {
		var s string
		rows.Scan(&s)
		specs = append(specs, s)
	}
	return specs, rows.Err()
}