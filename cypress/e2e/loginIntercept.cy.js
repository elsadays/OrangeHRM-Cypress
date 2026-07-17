import LoginPage from "../pages/LoginPage";

describe("OrangeHRM Login with Cypress Intercept", () => {

    beforeEach(() => {
        LoginPage.visit();
    });

    it("TC001 - Verify Action Summary API", () => {

        cy.intercept(
            "GET",
            "**/dashboard/employees/action-summary"
        ).as("actionSummary");

        LoginPage.login("Admin", "admin123");

        cy.wait("@actionSummary")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
        cy.contains("Dashboard").should("be.visible");
    });

    it("TC002 - Verify Shortcuts API", () => {

        cy.intercept(
            "GET",
            "**/dashboard/shortcuts"
        ).as("shortcuts");

        LoginPage.login("Admin", "admin123");

        cy.wait("@shortcuts")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
    });

    it("TC003 - Verify Subunit API", () => {

        cy.intercept(
            "GET",
            "**/dashboard/employees/subunit"
        ).as("subunit");

        LoginPage.login("Admin", "admin123");

        cy.wait("@subunit")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
    });

    it("TC004 - Verify Locations API", () => {

        cy.intercept(
            "GET",
            "**/dashboard/employees/locations"
        ).as("locations");

        LoginPage.login("Admin", "admin123");

        cy.wait("@locations")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
    });

    it("TC005 - Verify Leaves API", () => {

        cy.intercept(
            "GET",
            "**/dashboard/employees/leaves*"
        ).as("leaves");

        LoginPage.login("Admin", "admin123");

        cy.wait("@leaves")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
    });

    it("TC006 - Verify Buzz Feed API", () => {

        cy.intercept(
            "GET",
            "**/buzz/feed*"
        ).as("feed");

        LoginPage.login("Admin", "admin123");

        cy.wait("@feed")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
    });

    it("TC007 - Verify Time at Work API", () => {

        cy.intercept(
            "GET",
            "**/dashboard/employees/time-at-work*"
        ).as("timeAtWork");

        LoginPage.login("Admin", "admin123");

        cy.wait("@timeAtWork")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
    });

    it("TC008 - Verify Messages API", () => {

        cy.intercept(
            "GET",
            "**/core/i18n/messages"
        ).as("messages");

        LoginPage.login("Admin", "admin123");

        cy.wait("@messages")
            .its("response.statusCode")
            .should("eq", 200);

        cy.url().should("include", "dashboard");
    });

});