describe("Todo App E2E", () => {
  beforeEach(() => {
    cy.intercept(
      "GET",
      "https://jsonplaceholder.typicode.com/todos?_limit=10"
    ).as("getTodos");

    cy.visit("http://localhost:5173");

    cy.wait("@getTodos"); // tunggu fetch selesai
  });

  it("app loads successfully", () => {
    cy.get("input").should("be.visible");
  });

  it("can add new todo", () => {
    cy.get("input").type("Belajar Cypress{enter}");
    cy.contains("Belajar Cypress").should("exist");
  });

  it("can toggle todo status", () => {
    cy.get("input").type("Belajar Cypress{enter}");
    cy.contains("Belajar Cypress").click();
    cy.contains("Belajar Cypress")
      .should("have.class", "line-through");
  });

  it("can delete todo with confirmation", () => {
    cy.get("input").type("Belajar Cypress{enter}");

    cy.get("button").last().click();

    cy.contains("Yakin ingin menghapus todo ini?").should("exist");

    cy.contains("Ya").click();

    cy.contains("Yakin ingin menghapus todo ini?")
      .should("not.exist");
  });
});