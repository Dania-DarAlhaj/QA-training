describe("Form Submission and Success Message Validation", () => {
  it("Submits form for Male student and validates message", () => {
    cy.fillFormAndValidate("Ali", "Haj", "ali.haj@example.com", "Male", "0591234567")
  })

  it("Submits form for Female student and validates message", () => {
    cy.fillFormAndValidate("Farah", "Khalil", "farah.khalil@example.com", "Female", "0597654321")
  })
})
