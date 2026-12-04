class LoginPage {
  // Selectors
  elements = {
    usernameInput: () => cy.get('input[name="username"]'),
    passwordInput: () => cy.get('input[name="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
    alertError: () => cy.get("div.oxd-alert--error"),
    fieldErrorMessages: () => cy.get("span.oxd-input-field-error-message"),
    forgotPasswordLink: () => cy.get("p.orangehrm-login-forgot-header"),
    loginTitle: () => cy.get("h5.orangehrm-login-title"),
    forgotPasswordTitle: () => cy.get("h6.orangehrm-forgot-password-title"),
    topbarModuleTitle: () => cy.get("h6.oxd-topbar-header-breadcrumb-module"),
    userDropdown: () => cy.get("li.oxd-userdropdown"),
    logoutMenuItem: () => cy.contains("a.oxd-userdropdown-link", "Logout"),
  };

  // Intercepts
  interceptLoginRequest() {
    cy.intercept("POST", "**/auth/validate").as("loginRequest");
  }

  interceptDashboardWidgets() {
    cy.intercept("GET", "**/api/v2/dashboard/employees/**").as("dashboardApi");
  }

  // Actions
  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );
    this.elements.loginTitle().should("be.visible");
  }

  typeUsername(username) {
    if (username) {
      this.elements.usernameInput().should("be.visible").clear().type(username);
    }
  }

  typePassword(password) {
    if (password) {
      this.elements.passwordInput().clear().type(password);
    }
  }

  clickLogin() {
    this.elements.loginButton().click();
  }

  login(username, password) {
    this.typeUsername(username);
    this.typePassword(password);
    this.clickLogin();
  }

  clickForgotPassword() {
    this.elements.forgotPasswordLink().click();
  }

  logout() {
    this.elements.userDropdown().click();
    this.elements.logoutMenuItem().click();
  }

  // Assertions
  verifyLoginSuccess(expectedTitle) {
    cy.wait("@loginRequest").its("response.statusCode").should("eq", 302);
    cy.url().should("include", "/web/index.php/dashboard/index");
    this.elements.topbarModuleTitle().should("have.text", expectedTitle);
  }

  verifyInvalidCredentialsError(expectedMessage) {
    cy.wait("@loginRequest").its("response.statusCode").should("eq", 302);
    this.elements
      .alertError()
      .should("be.visible")
      .and("contain", expectedMessage);
  }

  verifySingleRequiredError(expectedMessage) {
    this.elements
      .fieldErrorMessages()
      .should("be.visible")
      .and("have.text", expectedMessage);
  }

  verifyDoubleRequiredError(expectedMessage) {
    this.elements.fieldErrorMessages().should("have.length", 2);
    this.elements
      .fieldErrorMessages()
      .eq(0)
      .should("have.text", expectedMessage);
    this.elements
      .fieldErrorMessages()
      .eq(1)
      .should("have.text", expectedMessage);
  }

  verifyPasswordMasked(expectedValue) {
    this.elements
      .passwordInput()
      .should("have.attr", "type", "password")
      .and("have.value", expectedValue);
  }

  verifyResetPasswordPage(expectedTitle) {
    cy.url().should("include", "/web/index.php/auth/requestPasswordResetCode");
    this.elements.forgotPasswordTitle().should("contain", expectedTitle);
  }

  verifyLoggedOutState() {
    cy.url().should("include", "/web/index.php/auth/login");
    this.elements.loginTitle().should("have.text", "Login");
  }
}

export default new LoginPage();
