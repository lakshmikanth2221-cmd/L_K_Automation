import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PimPage } from '../pages/PimPage';

test('verify login and add employee', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage = new PimPage(page);

  await loginPage.open();
  await loginPage.login('Admin', 'admin123');

  await expect(dashboardPage.dashboardHeading).toBeVisible();

  await dashboardPage.openPim();
  await pimPage.openAddEmployee();

  await pimPage.addEmployee('lakhmi', 'kanth');
  await expect(pimPage.successMessage).toBeVisible();

  await pimPage.openEmployeeList();
  await expect(pimPage.employeeListLink).toBeVisible();
});