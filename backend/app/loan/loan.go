package loan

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
