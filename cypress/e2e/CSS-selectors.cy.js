describe('CSS Selectors Practice', () => {
  it('Selects elements using different selectors', () => {
    // Visit a simple example page provided by Cypress for testing
    cy.visit('https://example.cypress.io/commands/querying')

    // Select elements by tag name
    // This will select all <h1> elements on the page
    cy.get('h1')

    // Select element by ID
    // This will select the element with id="query-btn"
    cy.get('#query-btn')

    // Select elements by class
    // This will select all elements with the class "query-btn"
    cy.get('.query-btn')

    // Select elements using attribute selectors
    // This will select the input element with placeholder="Email"
    cy.get('input[placeholder="Email"]')

    // Select a child element inside a parent element
    // Here, it selects input inside the element with class "query-form"
    cy.get('.query-form input')

    // Select element by text content
    // This will select a <button> element that contains the text "Button"
    cy.get('button').contains('Button')
  })
})
