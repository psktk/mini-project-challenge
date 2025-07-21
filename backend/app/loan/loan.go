package loan

type Loan struct {
	LoanResponse
	FullName      string  `json:"fullName" binding:"required,min=2,max=100"`
	MonthlyIncome float64 `json:"monthlyIncome" binding:"required,min=5000,max=5000000"`
	LoanAmount    float64 `json:"loanAmount" binding:"required,min=1000,max=5000000"`
	LoanPurpose   string  `json:"loanPurpose" binding:"required"`
	Age           int     `json:"age" binding:"required,min=1"`
	PhoneNumber   string  `json:"phoneNumber" binding:"required,len=10"`
	Email         string  `json:"email" binding:"required,email"`
}

type LoanResponse struct {
	ApplicationID string `json:"applicationId"`
	Eligible      bool   `json:"eligible"`
	Reason        string `json:"reason"`
	Timestamp     string `json:"timestamp"`
}

type handler struct{}

func NewHandler() *handler {
	return &handler{}
}
