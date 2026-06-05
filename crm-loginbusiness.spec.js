const {test,expect} = require('@playwright/test');
//TESTCASE: 1 LOGIN WITH VALID CREDENTIAL
test('Valid Login test',async({page})=>{

    //Open CRM Login Page
    await page.goto('https://crm.internalcreatics.com/login');

    //Validate Login Page Opened
    await expect(page).toHaveURL(/login/);

    // Select Business
    await page.locator('select').selectOption({ label: 'Torus' });

    //Enter Email
    await page.locator('input[name="email"]').fill('admin@admin.com');

    //Enter Password
    await page.locator('input[name="password"]').fill('123456789');

    //Click on Login button
    await page.locator('button[type="submit"]').click();

    //Assertion
    await expect(page.getByRole('heading',{name:'Dashboard'})).toBeVisible();

});

//TESTCASE: 2 INVALID EMAIL AND VALID PASSWORD
test('Invalid email and valid password test', async({page})=>{
    //Open CRM Login page
    await page.goto('https://crm.internalcreatics.com/login');
    //Select Business
    await page.locator('select').selectOption({label:'Torus'});
    //Enter Invalid Email
    await page.locator('input[name="email"]').fill('aleenaiqbal@gmail.com');
    //Enter Valid Password
    await page.locator('input[name="password"]').fill('123456789');
    //Click on Login button
    await page.locator('button[type="submit"]').click();
    //Assertion: User should stay on login page
    await expect(page).toHaveURL(/login/);
});

//TESTCASE: 3 VALID EMAIL AND INVALID PASSWORD
test('Valid email and Invalid password test', async({page})=>{
    //Open CRM Login page
    await page.goto('https://crm.internalcreatics.com/login');
    //Select Business
    await page.locator('select').selectOption({label:'Torus'});
    //Enter Invalid Email
    await page.locator('input[name="email"]').fill('admin@admin.com');
    //Enter Valid Password
    await page.locator('input[name="password"]').fill('12345');
    //Click on Login button
    await page.locator('button[type="submit"]').click();
    //Assertion: User should stay on login page
    await expect(page).toHaveURL(/login/);
});

//TESTCASE: 4 EMPTY FIELDS
test('test empty fields', async ({ page }) => {

    // Open CRM Login page
    await page.goto('https://crm.internalcreatics.com/login');

    // Select Business dropdown
    await page.locator('select').selectOption({ label: 'Torus' });

    // Click on Login button
    await page.locator('button[type="submit"]').click();

    // Assertion: user should stay on login page
    await expect(page).toHaveURL(/login/);

    // Get Email Field
    const emailField = page.locator('input[name="email"]');

    // Verify browser validation message
    const validationMessage = await emailField.evaluate(
        el => el.validationMessage
    );

    expect(validationMessage).toBe('Please fill out this field.');
});

//TESTCASE: 5 PASSWORD FIELD MASKS
test('password field masks test', async ({ page }) => {

    // Open CRM Login Page
    await page.goto('https://crm.internalcreatics.com/login');

    // Password Field
    const passwordField = page.locator('input[name="password"]');

    // Enter Password
    await passwordField.fill('123456789');

    // Verify field type is password
    await expect(passwordField).toHaveAttribute('type', 'password');
});

//TESTCASE: 6 EMAIL FIELD VALIDATION
test('Email field validation', async ({ page }) => {
    await page.goto('https://crm.internalcreatics.com/login');
    await page.locator('select').selectOption({ label: 'Torus' });
    await page.locator('input[name="password"]').fill("123456789");
    await page.locator('button[type="submit"]').click();
    const emailField = page.locator('input[name="email"]');
    const validationMessage = await emailField.evaluate(el => el.validationMessage);
    expect(validationMessage.toLowerCase()).toContain('fill out this field');
});

//TESTCASE: 7 PASSWORD FIELD VALIDATION
test('Password field validation', async ({ page }) => {
    await page.goto('https://crm.internalcreatics.com/login');
    await page.locator('select').selectOption({ label: 'Torus' });
    await page.locator('input[name="email"]').fill("admin@admin.com");
    await page.locator('button[type="submit"]').click();
    const passwordField = page.locator('input[name="password"]');
    const validationMessage = await passwordField.evaluate(el => el.validationMessage);
    expect(validationMessage.toLowerCase()).toContain('fill out this field');
});

//TESTCASE: 8 Business not selected
test('Business not selected', async ({ page }) => {
  await page.goto('https://crm.internalcreatics.com/login');

  await page.locator('input[name="email"]').fill('admin@admin.com');
  await page.locator('input[name="password"]').fill('123456789');

  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/login/);
});

//TESTCASE: 9 INVALID EMAIL FORMAT
test('Invalid email format', async ({ page }) => {
  await page.goto('https://crm.internalcreatics.com/login');

  await page.locator('select').selectOption({ label: 'Torus' });
  await page.locator('input[name="email"]').fill('admin');
  await page.locator('input[name="password"]').fill('123456789');

  await page.locator('button[type="submit"]').click();

  const emailField = page.locator('input[name="email"]');
  const validationMessage = await emailField.evaluate(
    el => el.validationMessage
  );

  expect(validationMessage.length).toBeGreaterThan(0);
});

//TESTCASE: 10 LOGIN BUTTON VISIBILITY
test('Login button visibility', async({page})=>{
    await page.goto('https://crm.internalcreatics.com/login');
    await expect(page.locator('button[type="submit"]')).toBeVisible();
});

//TESTCASE: 11 VERIFY PASSWORD FIELD EXISTS
test('Password field visible',async({page})=>{
    await page.goto('https://crm.internalcreatics.com/login');
    await expect(page.locator('input[name="password"]')).toBeVisible();
});

//TESTCASE: 12 VERIFY EMAIL FIELD EXISTS
test('Email field visible',async({page})=>{
    await page.goto('https://crm.internalcreatics.com/login');
    await expect(page.locator('input[name="email"]')).toBeVisible();
});