class RecruitmentPage {
  // Selectors
  elements = {
    recruitmentMenuLink: () =>
      cy.contains("a.oxd-main-menu-item", "Recruitment"),
    topbarModuleTitle: () => cy.get("h6.oxd-topbar-header-breadcrumb-module"),
    vacanciesTab: () =>
      cy.contains("a.oxd-topbar-body-nav-tab-item", "Vacancies"),
    addButton: () => cy.contains("button", "Add"),
    saveButton: () => cy.get('button[type="submit"]'),
    searchButton: () => cy.get('button[type="submit"]'),
    // Add Candidate Form
    firstNameInput: () => cy.get('input[name="firstName"]'),
    lastNameInput: () => cy.get('input[name="lastName"]'),
    emailInput: () => cy.get('input[placeholder="Type here"]').eq(0),
    fieldErrorMessages: () => cy.get("span.oxd-input-field-error-message"),
    toastSuccess: () => cy.get(".oxd-toast--success"),
    candidateProfileTitle: () => cy.contains("h6", "Application Stage"),
    shortlistButton: () => cy.contains("button", "Shortlist"),
    notesTextarea: () => cy.get('textarea[placeholder="Type here"]'),
    candidateStatusText: () => cy.get(".orangehrm-recruitment-status p"),
    // Filter & Table
    vacancyFilterDropdown: () => cy.get(".oxd-select-text").eq(1),
    selectDropdownOptions: () =>
      cy.get(".oxd-select-dropdown .oxd-select-option"),
    tableRows: () => cy.get(".oxd-table-body .oxd-table-card"),
    deleteIconButtons: () =>
      cy.get(".oxd-table-body .oxd-table-card button i.bi-trash"),
    confirmDeleteButton: () => cy.contains("button", "Yes, Delete"),
    // Add Vacancy Form
    vacancyNameInput: () => cy.get(".oxd-form .oxd-input").eq(1),
    jobTitleDropdown: () => cy.get(".oxd-select-text").eq(0),
    hiringManagerInput: () => cy.get(".oxd-autocomplete-text-input input"),
    autocompleteOptions: () => cy.get(".oxd-autocomplete-option"),
  };

  // Intercepts
  interceptCandidatesList() {
    cy.intercept("GET", "**/recruitment/candidates**").as("getCandidates");
  }

  interceptSaveCandidate() {
    cy.intercept("POST", "**/recruitment/candidates").as("saveCandidate");
  }

  interceptShortlistCandidate() {
    cy.intercept("PUT", "**/recruitment/candidates/*/shortlist").as(
      "shortlistCandidate",
    );
  }

  interceptDeleteCandidate() {
    cy.intercept("DELETE", "**/recruitment/candidates").as("deleteCandidate");
  }

  interceptVacanciesList() {
    cy.intercept("GET", "**/recruitment/vacancies**").as("getVacancies");
  }

  interceptSaveVacancy() {
    cy.intercept("POST", "**/recruitment/vacancies").as("saveVacancy");
  }

  // Actions
  navigateToRecruitment() {
    this.elements.recruitmentMenuLink().click();
  }

  navigateToVacanciesTab() {
    this.elements.vacanciesTab().should("be.visible").click();
  }

  clickAdd() {
    this.elements.addButton().should("be.visible").click();
  }

  fillCandidateForm(firstName, lastName, email) {
    if (firstName) this.elements.firstNameInput().clear().type(firstName);
    if (lastName) this.elements.lastNameInput().clear().type(lastName);
    if (email) this.elements.emailInput().clear().type(email);
  }

  clickSave() {
    this.elements.saveButton().click();
  }

  shortlistCurrentCandidate(notes) {
    cy.url().should("include", "/web/index.php/recruitment/addCandidate");
    this.elements.candidateProfileTitle().should("be.visible");
    cy.contains("button", "Shortlist", { timeout: 10000 })
      .should("be.visible")
      .click();
    if (notes) {
      this.elements.notesTextarea().should("be.visible").type(notes);
    }
    this.elements.saveButton().click();
  }

  filterCandidatesByVacancyIndex(index = 1) {
    this.elements.vacancyFilterDropdown().click();
    this.elements.selectDropdownOptions().eq(index).click();
    this.elements.searchButton().click();
  }

  deleteFirstCandidate() {
    this.elements.deleteIconButtons().first().click({ force: true });
    this.elements.confirmDeleteButton().click();
  }

  fillVacancyFormWithValidManager(vacancyName) {
    this.elements.vacancyNameInput().clear().type(vacancyName);
    this.elements.jobTitleDropdown().click();
    this.elements.selectDropdownOptions().eq(1).click();
    this.elements.hiringManagerInput().type("a");
    this.elements.autocompleteOptions().should("be.visible");
    cy.wait(1000);
    this.elements
      .autocompleteOptions()
      .not(':contains("Searching")')
      .first()
      .click();
  }

  fillVacancyFormWithInvalidManager(vacancyName, invalidManager) {
    this.elements.vacancyNameInput().clear().type(vacancyName);
    this.elements.jobTitleDropdown().click();
    this.elements.selectDropdownOptions().eq(1).click();
    this.elements.hiringManagerInput().clear().type(invalidManager);
  }

  // Assertions
  verifyCandidatesPageLoaded(expectedTitle) {
    cy.url().should("include", "/web/index.php/recruitment/viewCandidates");
    this.elements.topbarModuleTitle().should("have.text", expectedTitle);
  }

  verifyCandidateSaved() {
    cy.wait("@saveCandidate").its("response.statusCode").should("eq", 200);
    this.elements.toastSuccess().should("be.visible");
    this.elements.candidateProfileTitle().should("be.visible");
  }

  verifyRequiredFieldsError(expectedMessage) {
    this.elements.fieldErrorMessages().should("have.length.at.least", 3);
    this.elements
      .fieldErrorMessages()
      .first()
      .should("have.text", expectedMessage);
  }

  verifyInvalidEmailError(expectedMessage) {
    this.elements
      .fieldErrorMessages()
      .should("be.visible")
      .and("contain", expectedMessage);
  }

  verifyCandidateShortlisted() {
    cy.wait("@shortlistCandidate").its("response.statusCode").should("eq", 200);
    this.elements.toastSuccess().should("be.visible");
    this.elements.candidateStatusText().should("contain", "Shortlisted");
  }

  verifyCandidatesFiltered() {
    cy.url().should("include", "/web/index.php/recruitment/viewCandidates");
  }

  verifyCandidateDeleted() {
    cy.wait("@deleteCandidate").its("response.statusCode").should("eq", 200);
    this.elements.toastSuccess().should("be.visible");
  }

  verifyVacanciesPageLoaded() {
    cy.url().should("include", "/web/index.php/recruitment/viewJobVacancy");
    this.elements.addButton().should("be.visible");
  }

  verifyVacancySaved() {
    cy.wait("@saveVacancy").its("response.statusCode").should("eq", 200);
    this.elements.toastSuccess().should("be.visible");
  }

  verifyInvalidHiringManagerError(expectedMessage) {
    this.elements
      .fieldErrorMessages()
      .should("be.visible")
      .and("contain", expectedMessage);
  }
}

export default new RecruitmentPage();
