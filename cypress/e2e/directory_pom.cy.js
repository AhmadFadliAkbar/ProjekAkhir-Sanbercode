import LoginPage from "../pages/LoginPage";
import DirectoryPage from "../pages/DirectoryPage";

describe("OrangeHRM - Directory Menu (POM - 8 Test Cases)", () => {
  let loginData;
  let directoryData;

  before(() => {
    cy.fixture("loginData").then((data) => {
      loginData = data;
    });
    cy.fixture("directoryData").then((data) => {
      directoryData = data;
    });
  });

  beforeEach(() => {
    DirectoryPage.interceptDirectoryEmployees();
    cy.session("adminSession", () => {
      LoginPage.visit();
      LoginPage.login(
        loginData.validUser.username,
        loginData.validUser.password,
      );
      cy.url().should("include", "/web/index.php/dashboard/index");
    });
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory",
    );
  });

  it("TC-DIR-001 - Akses halaman menu Directory dari sidebar navigasi utama", () => {
    DirectoryPage.verifyDirectoryPageLoaded(
      directoryData.messages.directoryTitle,
    );
  });

  it("TC-DIR-002 - Pencarian karyawan menggunakan fitur autocomplete Employee Name yang valid", () => {
    DirectoryPage.typeEmployeeName("a");
    DirectoryPage.selectFirstAutocompleteEmployee();
    DirectoryPage.clickSearch();
    DirectoryPage.verifySearchResultsReturned();
  });

  it("TC-DIR-003 - Pencarian karyawan gagal dengan teks nama yang tidak dipilih dari autocomplete", () => {
    DirectoryPage.typeEmployeeName(directoryData.invalidEmployeeName);
    DirectoryPage.clickSearch();
    DirectoryPage.verifyInvalidEmployeeError(directoryData.messages.invalid);
  });

  it("TC-DIR-004 - Pencarian dengan nama karyawan yang tidak ada menampilkan No Records Found", () => {
    DirectoryPage.typeEmployeeName(directoryData.nonExistentEmployeeName);
    DirectoryPage.verifyNoRecordsAutocomplete(
      directoryData.messages.noRecordsFound,
    );
  });

  it("TC-DIR-005 - Filter daftar karyawan berdasarkan dropdown Job Title", () => {
    DirectoryPage.selectJobTitleByIndex(1);
    DirectoryPage.clickSearch();
    DirectoryPage.verifySearchResultsReturned();
  });

  it("TC-DIR-006 - Filter daftar karyawan berdasarkan dropdown Location", () => {
    DirectoryPage.selectLocationByIndex(1);
    DirectoryPage.clickSearch();
    DirectoryPage.verifySearchResultsReturned();
  });

  it("TC-DIR-007 - Mengatur ulang semua kriteria pencarian menggunakan tombol Reset", () => {
    DirectoryPage.selectJobTitleByIndex(1);
    DirectoryPage.clickSearch();
    DirectoryPage.clickReset();
    DirectoryPage.verifyFilterReset();
  });

  it("TC-DIR-008 - Membuka panel detail informasi karyawan dengan mengklik kartu karyawan", () => {
    DirectoryPage.clickFirstEmployeeCard();
    DirectoryPage.verifyDetailDrawerOpened();
  });
});
