const {test,expect} = require('@playwright/test');
//TESTCASE 1: LOGIN WITH VALID CREDENTIALS
test('Valid Login test', async({page}) => {
    
    //Open CRM Login Page
    await page.goto('https://crm.internalcreatics.com/login');

    //Validate Login Page Opened
    await expect(page).toHaveURL(/login/);

    //Enter Email
    await page.locator('input[name="email"]').fill('superadmin@gmail.com');

    //Enter Password
    await page.locator('input[name="password"]').fill("123456789");

    //Click Login button
    await page.locator('button[type="submit"]').click();

    //Wait for Dashboard 
    await page.waitForLoadState('networkidle');

    //Assertion
    await expect(page.getByRole('heading',{name:'Dashboard'})).toBeVisible();
});

//TESTCASE: 2 INVALID EMAIL AND VALID PASSWORD
test('Invalid email and Valid password', async({page})=>{

    // Open CRM Login Page
    await page.goto('https://crm.internalcreatics.com/login');

    //Enter Invalid Email
    await page.locator('input[name="email"]').fill('aleena@gmail.com');

    //Enter Valid Password
    await page.locator('input[name="password"]').fill('123456789');

    //Click on Login button
    await page.locator('button[type="submit"]').click();

    //Assertion: User should not go to Dashboard
    await expect(page).toHaveURL(/login/);
});

//TESTCASE: 3 VALID EMAIL AND INVALID PASSWORD
test('Valid email and invalid password test', async({page})=>{

    //Open CRM Login Page
    await page.goto('https://crm.internalcreatics.com/login');

    //Enter Valid Email
    await page.locator('input[name="email"]').fill('superadmin@gmail.com');

    //Enter Invalid Password
    await page.locator('input[name="password"]').fill('123456');

    //Click on Login button
    await page.locator('button[type="submit"]').click();

    //Assertion: User should not go to dashboard
    await expect(page).toHaveURL(/login/);
});

//TESTCASE: 4 EMPTY FIELDS
test('Empty fields test', async({page})=>{

    //Open CRM Login page
    await page.goto('https://crm.internalcreatics.com/login')

    //Click on Login button
    await page.locator('button[type="submit"]').click();

    //Assertion: User should stay on login page
    await expect(page).toHaveURL(/login/);

    //Validation: Check required message
    await expect(page.locator('//*[@id="Password-toggle1"]/label')).toBeVisible();

});

//TESTCASE: 5 PASSWORD FIELD MASKS
test('Password field mask', async({page})=>{

    //Open CRM Login page
    await page.goto('https://crm.internalcreatics.com/login')

    //Enter password 
    const passwordField = page.locator('input[name="password"]');
    await passwordField.fill('123456789');

    //Assertion: Check input type is password
    await expect(passwordField).toHaveAttribute('type','password');
});

//TESTCASE: 6 EMAIL FIELD VALIDATION
test('Email field validation', async({page})=>{

    //Open CRM Login page
    await page.goto('https://crm.internalcreatics.com/login');

    //Enter Password
    await page.locator('input[name="password"]').fill('123456789');

    //Click on Login button
    await page.locator('button[type="submit"]').click();

    //Get Email Field
    const emailField = page.locator('input[name="email"]');

    //Verify browser validation message 
    const validationMessage = await emailField.evaluate(el => el.validationMessage);

    expect(validationMessage).toBe('Please fill out this field.');
    
});

//TESTCASE: 7 PASSWORD FIELD VALIDATION

test('Password Field validation', async({page})=>{

    //Open CRM Login page 
    await page.goto('https://crm.internalcreatics.com/login');

    //Enter Email
    await page.locator('input[name="email"]').fill('superadmin@gmail.com');

    //Click on Login button 
    await page.locator('button[type="submit"]').click();

    //Get Password Field 
    const passField = page.locator('input[name="password"]');

    //Verify validation message
    const validationMessage = await passField.evaluate(el => el.validationMessage);

    expect(validationMessage).toBe('Please fill out this field.');
});



