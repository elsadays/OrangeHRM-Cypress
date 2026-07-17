describe("Reqres API Automation", () => {

    const baseUrl = "https://reqres.in/api";

    // TC001
    it("TC001 - GET List Users", () => {

        cy.request("GET", `${baseUrl}/users?page=2`)
            .then((response) => {

                expect(response.status).to.eq(200);
                expect(response.body.page).to.eq(2);

            });

    });

    // TC002
    it("TC002 - GET Single User", () => {

        cy.request("GET", `${baseUrl}/users/2`)
            .then((response) => {

                expect(response.status).to.eq(200);
                expect(response.body.data.id).to.eq(2);

            });

    });

    // TC003
    it("TC003 - GET User Not Found", () => {

        cy.request({
            method: "GET",
            url: `${baseUrl}/users/23`,
            failOnStatusCode: false
        }).then((response) => {

            expect(response.status).to.eq(404);
            expect(response.body).to.deep.equal({});

        });

    });

    // TC004
    it("TC004 - POST Create User", () => {

        cy.request("POST", `${baseUrl}/users`, {

            name: "Elsa",
            job: "QA Engineer"

        }).then((response) => {

            expect(response.status).to.eq(201);
            expect(response.body.name).to.eq("Elsa");

        });

    });

    // TC005
    it("TC005 - PUT Update User", () => {

        cy.request("PUT", `${baseUrl}/users/2`, {

            name: "Elsa",
            job: "Senior QA"

        }).then((response) => {

            expect(response.status).to.eq(200);
            expect(response.body.job).to.eq("Senior QA");

        });

    });

    // TC006
    it("TC006 - PATCH Update User", () => {

        cy.request("PATCH", `${baseUrl}/users/2`, {

            job: "Automation QA"

        }).then((response) => {

            expect(response.status).to.eq(200);
            expect(response.body.job).to.eq("Automation QA");

        });

    });

    // TC007
    it("TC007 - DELETE User", () => {

        cy.request("DELETE", `${baseUrl}/users/2`)
            .then((response) => {

                expect(response.status).to.eq(204);

            });

    });

    // TC008
    it("TC008 - GET List Resource", () => {

        cy.request("GET", `${baseUrl}/unknown`)
            .then((response) => {

                expect(response.status).to.eq(200);
                expect(response.body.data[0].name).to.exist;

            });

    });

    // TC009
    it("TC009 - GET Single Resource", () => {

        cy.request("GET", `${baseUrl}/unknown/2`)
            .then((response) => {

                expect(response.status).to.eq(200);
                expect(response.body.data.id).to.eq(2);

            });

    });

    // TC010
    it("TC010 - Resource Not Found", () => {

        cy.request({

            method: "GET",
            url: `${baseUrl}/unknown/23`,
            failOnStatusCode: false

        }).then((response) => {

            expect(response.status).to.eq(404);
            expect(response.body).to.deep.equal({});

        });

    });

    // TC011
    it("TC011 - Login Successful", () => {

        cy.request("POST", `${baseUrl}/login`, {

            email: "eve.holt@reqres.in",
            password: "cityslicka"

        }).then((response) => {

            expect(response.status).to.eq(200);
            expect(response.body.token).to.exist;

        });

    });

    // TC012
    it("TC012 - Login Unsuccessful", () => {

        cy.request({

            method: "POST",
            url: `${baseUrl}/login`,
            failOnStatusCode: false,

            body: {

                email: "peter@klaven"

            }

        }).then((response) => {

            expect(response.status).to.eq(400);
            expect(response.body.error).to.eq("Missing password");

        });

    });

});