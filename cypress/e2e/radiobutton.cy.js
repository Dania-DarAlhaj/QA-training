describe('Check checkboxes & radio buttons with .check()', () => {
  it('Checks checkboxes and radio buttons', () => {
    cy.visit('https://example.cypress.io/commands/actions')

    // Check a single checkbox
    cy.get('.action-checkboxes [type="checkbox"]').first()
      .check()
      .should('be.checked')

    // Check only the enabled checkbox
    cy.get('.action-checkboxes [type="checkbox"]')
      .check(['checkbox1'])
      .should('be.checked')

    // Or: force check even if disabled (not recommended in real apps)
    // cy.get('.action-checkboxes [type="checkbox"]')
    //   .check(['checkbox1', 'checkbox2'], { force: true })
    //   .should('be.checked')

    // Check a radio button
    cy.get('.action-radios [type="radio"]').check('radio1')
      .should('be.checked')
  })
})
