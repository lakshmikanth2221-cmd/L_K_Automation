import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PimPage } from '../pages/PimPage';
import testData from '../test-data/login.json';

test('verify login and add employee', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage = new PimPage(page);

  await loginPage.open();
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  await expect(dashboardPage.dashboardHeading).toBeVisible();

  await dashboardPage.openPim();
  await pimPage.openAddEmployee();

  await pimPage.addEmployee(testData.employee.firstName, testData.employee.lastName);
  await expect(pimPage.successMessage).toBeVisible();

  await pimPage.openEmployeeList();
  await expect(pimPage.employeeListLink).toBeVisible();
});