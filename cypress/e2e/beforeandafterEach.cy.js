describe('Checkboxes and Radio Buttons with hooks', () => {

  // Runs before each test
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions') // Open the page before each test
  })

  // Runs after each test
  afterEach(() => {
    cy.log('Test finished') // Can be used for cleanup or logging
  })

  it('Checks a single checkbox', () => {
    cy.get('.action-checkboxes [type="checkbox"]').first()
      .check()                // Check the checkbox
      .should('be.checked')   // Assert it is checked
  })

  it('Checks a radio button', () => {
    cy.get('.action-radios [type="radio"]').check('radio1') // Check the radio button
      .should('be.checked')   // Assert it is checked
  })

})
