describe('Work with dropdowns using .select()', () => {
  it('Selects options from a dropdown', () => {
    cy.visit('https://example.cypress.io/commands/actions#selecting-options')

    // Select by label and check actual value
    cy.get('.action-select')
      .select('apples')
      .should('have.value', 'fr-apples')

    // Select by label and check actual value
    cy.get('.action-select')
      .select('oranges')
      .should('have.value', 'fr-oranges')

    // Select by value directly
    cy.get('.action-select')
      .select('fr-bananas')
      .should('have.value', 'fr-bananas')
  })
})
