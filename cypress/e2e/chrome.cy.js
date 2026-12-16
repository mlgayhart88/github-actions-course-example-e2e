describe("Chrome browser", () => {
  it("runs Cypress in Chrome", () => {
    cy.window().its("navigator.userAgent").should("include", "Chrome");
  });
});
