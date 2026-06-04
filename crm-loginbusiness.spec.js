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