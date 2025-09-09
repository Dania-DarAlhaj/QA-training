describe('Parametrize test inputs with fixture values', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions')
  })

  it('Fills form using multiple fixture values', () => {
    cy.fixture('users').then((users) => {
      users.forEach((user) => {
        // Type email
        cy.get('.action-email').clear().type(user.email)

        // Assertion
        cy.get('.action-email').should('have.value', user.email)

        cy.wait(500) // optional
      })
    })
  })
})
