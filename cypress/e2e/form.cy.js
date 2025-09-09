describe("Reusable fillForm Command", () => {
  it("Fills and submits the form with valid data", () => {
    cy.fillForm("Ali", "Haj", "ali.haj@example.com", "Male", "0591234567")

    cy.get(".modal-content").should("be.visible")
    cy.get("#example-modal-sizes-title-lg").should("contain.text", "Thanks for submitting the form")
  })

  it("Fills and submits the form as Female", () => {
    cy.fillForm("Farah", "Khalil", "farah.khalil@example.com", "Female", "0597654321")

    cy.get(".modal-content").should("be.visible")
    cy.get("#example-modal-sizes-title-lg").should("contain.text", "Thanks for submitting the form")
  })
})
