package main

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestPgConnStr(t *testing.T) {
	user := "testuser"
	password := "testpass"
	host := "localhost"
	port := "5432"
	dbname := "testdb"
	sslmode := "disable"
	expected := "postgres://testuser:testpass@localhost:5432/testdb?sslmode=disable"

	result := pgConnStr(user, password, host, port, dbname, sslmode)

	assert.Equal(t, expected, result)
}
