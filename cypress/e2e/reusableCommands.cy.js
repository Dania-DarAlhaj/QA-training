describe('Using Login and Logout Custom Commands', () => {
  beforeEach(() => {
    cy.login('tomsmith', 'SuperSecretPassword!')
  })

  it('Verifies user is logged in', () => {
    cy.contains('You logged into a secure area!').should('be.visible')
  })

  it('Logs out successfully', () => {
    cy.logout()
    cy.contains('You logged out of the secure area!').should('be.visible')
  })

  it('Logs in and out in one flow', () => {
    cy.contains('Secure Area').should('be.visible')
    cy.logout()
    cy.contains('You logged out of the secure area!').should('be.visible')
  })
})
