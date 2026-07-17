import LoginPage from "../pages/LoginPage";

describe("OrangeHRM Login Using POM", () => {

    let data;

    before(() => {
        cy.fixture("loginData").then((loginData) => {
            data = loginData;
        });
    });

    beforeEach(() => {
        LoginPage.visit();
    });

    it("TC001 Login Success", () => {

        LoginPage.login(
            data.validUser.username,
            data.validUser.password
        );

        cy.url().should("include","dashboard");

        cy.contains("Dashboard").should("be.visible");

    });

    it("TC002 Invalid Username",()=>{

        LoginPage.login(
            data.invalidUsername.username,
            data.invalidUsername.password
        );

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC003 Invalid Password",()=>{

        LoginPage.login(
            data.invalidPassword.username,
            data.invalidPassword.password
        );

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC004 Invalid Username & Password",()=>{

        LoginPage.login(
            data.invalidCredential.username,
            data.invalidCredential.password
        );

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC005 Empty Username",()=>{

        LoginPage.inputPassword(
            data.validUser.password
        );

        LoginPage.clickLogin();

        cy.contains("Required").should("be.visible");

    });

    it("TC006 Empty Password",()=>{

        LoginPage.inputUsername(
            data.validUser.username
        );

        LoginPage.clickLogin();

        cy.contains("Required").should("be.visible");

    });

    it("TC007 Username Uppercase",()=>{

        LoginPage.login(
            data.uppercaseUsername.username,
            data.uppercaseUsername.password
        );

        cy.contains("Invalid credentials").should("be.visible");

    });

    it("TC008 Username With Space",()=>{

        LoginPage.login(
            data.spaceUsername.username,
            data.spaceUsername.password
        );

        cy.contains("Invalid credentials").should("be.visible");

    });

});