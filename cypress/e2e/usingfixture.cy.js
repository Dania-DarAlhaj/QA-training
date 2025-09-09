describe('Use JSON fixture data inside a test', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions')
  })

  it('Fills form using JSON fixture', () => {
    cy.fixture('user').then((user) => {
      cy.get('.action-email').type(user.email)
      cy.get('.action-email').should('have.value', user.email)
    })
  })
})
