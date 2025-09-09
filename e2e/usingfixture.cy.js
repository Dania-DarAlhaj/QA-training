describe('Use JSON fixture data inside a test', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions') // open page
  })

  it('Fills form using JSON fixture', () => {
    // Load fixture data
    cy.fixture('user').then((user) => {
      // Type data from fixture into input fields
      cy.get('.action-name').type(user.name)
      cy.get('.action-email').type(user.email)
      cy.get('.action-password').type(user.password)
      
      // Assertions
      cy.get('.action-name').should('have.value', user.name)
      cy.get('.action-email').should('have.value', user.email)
      cy.get('.action-password').should('have.value', user.password)
    })
  })
})
