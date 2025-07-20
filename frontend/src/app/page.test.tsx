import { render, screen } from '@testing-library/react'
import Home from './page'

describe('Home Page', () => {
  it('renders the loan application form', () => {
    render(<Home />)

    const heading = screen.getByRole('heading', {
      name: /loan pre-qualification application/i,
    })

    expect(heading).toBeInTheDocument()
  })
})
