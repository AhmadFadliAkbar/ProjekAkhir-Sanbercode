class DirectoryPage {
  // Selectors
  elements = {
    directoryMenuLink: () => cy.contains('a.oxd-main-menu-item', 'Directory'),
    topbarModuleTitle: () => cy.get('h6.oxd-topbar-header-breadcrumb-module'),
    employeeNameInput: () => cy.get('.oxd-autocomplete-text-input input'),
    autocompleteDropdown: () => cy.get('.oxd-autocomplete-dropdown'),
    autocompleteOptions: () => cy.get('.oxd-autocomplete-option'),
    jobTitleDropdown: () => cy.get('.oxd-select-text').eq(0),
    locationDropdown: () => cy.get('.oxd-select-text').eq(1),
    selectDropdownOptions: () => cy.get('.oxd-select-dropdown .oxd-select-option'),
    searchButton: () => cy.get('button[type="submit"]'),
    resetButton: () => cy.get('button[type="reset"]'),
    fieldErrorMessage: () => cy.get('span.oxd-input-field-error-message'),
    recordsFoundText: () => cy.get('span.oxd-text--span'),
    employeeCards: () => cy.get('.orangehrm-directory-card'),
    employeeCardHeader: () => cy.get('.orangehrm-directory-card-header'),
    employeeDetailDrawer: () => cy.get('.orangehrm-corporate-directory-sidebar'),
    closeDrawerButton: () => cy.get('.orangehrm-corporate-directory-sidebar i.bi-arrow-right'),
    collapseFilterButton: () => cy.get('.oxd-table-filter-header-options button'),
    filterFormArea: () => cy.get('.oxd-table-filter-area'),
  };

  // Intercepts
  interceptDirectoryEmployees() {
    cy.intercept('GET', '**/api/v2/directory/employees*').as('getDirectoryEmployees');
  }

  // Actions
  navigateToDirectory() {
    this.elements.directoryMenuLink().click();
  }

  typeEmployeeName(name) {
    this.elements.employeeNameInput().clear().type(name);
  }

  selectFirstAutocompleteEmployee() {
    this.elements.autocompleteOptions().should('be.visible');
    cy.wait(1000);
    this.elements.autocompleteOptions().not(':contains("Searching")').first().click();
  }

  selectJobTitleByIndex(index = 1) {
    this.elements.jobTitleDropdown().click();
    this.elements.selectDropdownOptions().eq(index).click();
  }

  selectLocationByIndex(index = 1) {
    this.elements.locationDropdown().click();
    this.elements.selectDropdownOptions().eq(index).click();
  }

  clickSearch() {
    this.elements.searchButton().click();
  }

  clickReset() {
    this.elements.resetButton().click();
  }

  clickFirstEmployeeCard() {
    this.elements.employeeCards().first().click();
  }

  closeDetailDrawer() {
    this.elements.closeDrawerButton().click({ force: true });
  }

  toggleFilterPanel() {
    this.elements.collapseFilterButton().click();
  }

  // Assertions
  verifyDirectoryPageLoaded(expectedTitle) {
    cy.wait('@getDirectoryEmployees').its('response.statusCode').should('eq', 200);
    cy.url().should('include', '/web/index.php/directory/viewDirectory');
    this.elements.topbarModuleTitle().should('have.text', expectedTitle);
    this.elements.employeeCards().should('have.length.greaterThan', 0);
  }

  verifySearchResultsReturned() {
    cy.wait('@getDirectoryEmployees').its('response.statusCode').should('eq', 200);
    this.elements.employeeCards().should('have.length.greaterThan', 0);
  }

  verifyInvalidEmployeeError(expectedMessage) {
    this.elements.fieldErrorMessage().should('be.visible').and('have.text', expectedMessage);
  }

  verifyNoRecordsAutocomplete(expectedMessage) {
    this.elements.autocompleteDropdown().should('be.visible').and('contain', expectedMessage);
  }

  verifyFilterReset() {
    cy.wait('@getDirectoryEmployees').its('response.statusCode').should('eq', 200);
    this.elements.employeeNameInput().should('have.value', '');
    this.elements.jobTitleDropdown().should('contain', '-- Select --');
    this.elements.locationDropdown().should('contain', '-- Select --');
  }

  verifyDetailDrawerOpened() {
    this.elements.employeeDetailDrawer().should('be.visible');
  }

  verifyDetailDrawerClosed() {
    this.elements.employeeDetailDrawer().should('not.exist');
  }

  verifyFilterPanelCollapsed() {
    this.elements.filterFormArea().should('not.be.visible');
  }

  verifyFilterPanelExpanded() {
    this.elements.filterFormArea().should('be.visible');
  }
}

export default new DirectoryPage();
