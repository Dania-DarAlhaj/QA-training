describe('Click button on Google', () => {
  it('Visits Google and clicks the search button', () => {
    // Go to Google
    cy.visit('https://www.google.com')

    // Type something in the search box
    cy.get('textarea[name="q"]').type('Cypress.io{enter}')

  })
})
