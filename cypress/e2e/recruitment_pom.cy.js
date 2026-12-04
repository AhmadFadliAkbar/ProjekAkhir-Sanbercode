import LoginPage from "../pages/LoginPage";
import RecruitmentPage from "../pages/RecruitmentPage";

describe("OrangeHRM - Recruitment Menu (POM - 8 Test Cases)", () => {
  let loginData;
  let recruitmentData;

  before(() => {
    cy.fixture("loginData").then((data) => {
      loginData = data;
    });
    cy.fixture("recruitmentData").then((data) => {
      recruitmentData = data;
    });
  });

  beforeEach(() => {
    LoginPage.interceptLoginRequest();
    RecruitmentPage.interceptCandidatesList();
    RecruitmentPage.interceptVacanciesList();

    cy.session("orangehrmAdminSession", () => {
      LoginPage.visit();
      LoginPage.login(
        loginData.validUser.username,
        loginData.validUser.password,
      );
      cy.url().should("include", "/web/index.php/dashboard/index");
    });

    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates",
    );
  });

  it("TC-REC-001 - Akses halaman menu Recruitment (tab Candidates) dari sidebar navigasi", () => {
    RecruitmentPage.verifyCandidatesPageLoaded(
      recruitmentData.messages.recruitmentTitle,
    );
  });

  it("TC-REC-002 - Menambahkan kandidat baru dengan data wajib yang valid", () => {
    RecruitmentPage.interceptSaveCandidate();
    RecruitmentPage.clickAdd();
    RecruitmentPage.fillCandidateForm(
      recruitmentData.validCandidate.firstName,
      recruitmentData.validCandidate.lastName,
      recruitmentData.validCandidate.email,
    );
    RecruitmentPage.clickSave();
    RecruitmentPage.verifyCandidateSaved();
  });

  it("TC-REC-003 - Gagal menyimpan kandidat baru ketika field wajib dikosongkan", () => {
    RecruitmentPage.clickAdd();
    RecruitmentPage.clickSave();
    RecruitmentPage.verifyRequiredFieldsError(
      recruitmentData.messages.required,
    );
  });

  it("TC-REC-004 - Gagal menyimpan kandidat baru dengan format alamat Email tidak valid", () => {
    RecruitmentPage.clickAdd();
    RecruitmentPage.fillCandidateForm(
      recruitmentData.invalidEmailCandidate.firstName,
      recruitmentData.invalidEmailCandidate.lastName,
      recruitmentData.invalidEmailCandidate.email,
    );
    RecruitmentPage.clickSave();
    RecruitmentPage.verifyInvalidEmailError(
      recruitmentData.messages.invalidEmailFormat,
    );
  });

  it("TC-REC-005 - Memproses tahap lamaran kandidat dari Application Initiated menjadi Shortlisted", () => {
    RecruitmentPage.interceptSaveCandidate();
    RecruitmentPage.interceptShortlistCandidate();
    RecruitmentPage.clickAdd();
    RecruitmentPage.fillCandidateForm(
      recruitmentData.validCandidate.firstName,
      recruitmentData.validCandidate.lastName,
      recruitmentData.validCandidate.email,
    );
    RecruitmentPage.selectCandidateVacancy(1);
    RecruitmentPage.clickSave();
    RecruitmentPage.verifyCandidateSaved();
    RecruitmentPage.shortlistCurrentCandidate(
      recruitmentData.validCandidate.notes,
    );
    RecruitmentPage.verifyCandidateShortlisted();
  });

  it("TC-REC-006 - Menghapus data kandidat dari daftar menggunakan ikon Delete", () => {
    RecruitmentPage.interceptDeleteCandidate();
    RecruitmentPage.deleteFirstCandidate();
    RecruitmentPage.verifyCandidateDeleted();
  });

  it("TC-REC-007 - Navigasi ke tab Vacancies dan menampilkan daftar lowongan pekerjaan", () => {
    RecruitmentPage.navigateToVacanciesTab();
    RecruitmentPage.verifyVacanciesPageLoaded();
  });

  it("TC-REC-008 - Gagal menyimpan Vacancy baru apabila Hiring Manager tidak dipilih dari autocomplete", () => {
    RecruitmentPage.navigateToVacanciesTab();
    RecruitmentPage.clickAdd();
    RecruitmentPage.fillVacancyFormWithInvalidManager(
      recruitmentData.invalidVacancy.name,
      recruitmentData.invalidVacancy.invalidManager,
    );
    RecruitmentPage.clickSave();
    RecruitmentPage.verifyInvalidHiringManagerError(
      recruitmentData.messages.invalid,
    );
  });
});
