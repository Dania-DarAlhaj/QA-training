describe('Type into input fields', () => {
  it('Types text into an input field', () => {
    // Open Cypress example page
    cy.visit('https://example.cypress.io/commands/actions')

    // Select an input field (here the one with class="action-email")
    cy.get('.action-email')
      .type('daniadaralhaj@gmail.com')   // Type text into the input
      .should('have.value', 'daniadaralhaj@gmail.com') // Assert value is correct
  })
})
