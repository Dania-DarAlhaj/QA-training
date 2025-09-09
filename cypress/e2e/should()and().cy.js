describe('Use .should() and .and() for assertions', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions')
  })

  it('Check input field with should and and', () => {
    cy.get('.action-email')
      .should('be.visible')             // Verify element is visible
      .and('have.value', '')            // Verify initial value is empty
      .and('have.attr', 'type', 'email') // Verify input type is email
  })

  it('Check checkbox and radio button', () => {
    cy.get('.action-checkboxes [type="checkbox"]').first()
      .check()
      .should('be.checked')             // Verify checkbox is checked
      .and('have.value', 'checkbox1')   // Verify its value

    cy.get('.action-radios [type="radio"]').check('radio1')
      .should('be.checked')             // Verify radio is checked
      .and('have.value', 'radio1')      // Verify its value
  })
})
