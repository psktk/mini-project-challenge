import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import Home from './page'

describe('Home Page', () => {
  it('renders the loan application form', () => {
    const queryClient = new QueryClient()
    render(<QueryClientProvider client={queryClient}>{<Home />}</QueryClientProvider>)

    const heading = screen.getByRole('heading', {
      name: /loan pre-qualification application/i,
    })

    expect(heading).toBeInTheDocument()
  })
})
