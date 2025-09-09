describe('Simple Cypress Test', () => {
  it('Visits example website and checks a heading', () => {
  
    cy.visit('https://example.cypress.io')

    cy.get('h1').contains('Kitchen Sink')
  })
})

