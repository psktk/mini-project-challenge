package loan

import "time"

const uuidrx = "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-4[a-fA-F0-9]{3}-[89abAB][a-fA-F0-9]{3}-[a-fA-F0-9]{12}$"

var bkk *time.Location

func init() {
	var err error
	bkk, err = time.LoadLocation("Asia/Bangkok")
	if err != nil {
		panic("Failed to load Asia/Bangkok timezone: " + err.Error())
	}
}

type Error struct {
	Message string `json:"message"`
	Reason  string `json:"reason"`
}

func badRequest(err error) Error {
	return Error{
		Message: "Invalid request body",
		Reason:  err.Error(),
	}
}

func internalErr(err error) Error {
	return Error{
		Message: "Internal server error",
		Reason:  err.Error(),
	}
}

type LoanResult struct {
	ApplicationID string `json:"applicationId"`
	Eligible      bool   `json:"eligible"`
	Reason        string `json:"reason"`
	Timestamp     string `json:"timestamp"`
}

type handler struct {
	storage storager
}

func NewHandler(storage storager) *handler {
	return &handler{
		storage: storage,
	}
}
