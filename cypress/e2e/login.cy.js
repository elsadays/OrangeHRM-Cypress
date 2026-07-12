import LoginPage from "../pages/LoginPage";

describe("OrangeHRM Login Feature", () => {

    beforeEach(() => {
        LoginPage.visit();
    });

    it("TC001 - Login with valid username and password", () => {

        LoginPage.login("Admin","admin123");

        cy.url().should("include","dashboard");

        cy.contains("Dashboard").should("be.visible");

    });

    it("TC002 - Invalid username", () => {

        LoginPage.login("admin","admin123");

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC003 - Invalid password", () => {

        LoginPage.login("Admin","wrongpassword");

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC004 - Invalid username and password", () => {

        LoginPage.login("wrong","wrong");

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC005 - Empty username", () => {

        LoginPage.enterPassword("admin123");

        LoginPage.clickLogin();

        cy.contains("Required").should("be.visible");

    });

    it("TC006 - Empty password", () => {

        LoginPage.enterUsername("Admin");

        LoginPage.clickLogin();

        cy.contains("Required").should("be.visible");

    });

    it("TC007 - Empty username and password", () => {

        LoginPage.clickLogin();

        cy.contains("Required").should("be.visible");

    });

    it("TC008 - Username uppercase", () => {

        LoginPage.login("ADMIN","admin123");

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC009 - Password uppercase", () => {

        LoginPage.login("Admin","ADMIN123");

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC010 - Username with spaces", () => {

        LoginPage.login(" Admin ","admin123");

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC011 - Verify username textbox displayed", () => {

        cy.get(LoginPage.usernameInput).should("be.visible");

    });

    it("TC012 - Verify login button displayed", () => {

        cy.get(LoginPage.loginButton).should("be.visible");

    });

});