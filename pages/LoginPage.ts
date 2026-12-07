import { Page } from "@playwright/test";

export class LoginPage {

    readonly page: Page;
    readonly signInText;
    readonly emailInput;
    readonly passwordInput;

    constructor(page: Page) 
    {
        this.page = page;

        this.signInText = page.locator('.qa-login-formside').getByText("Sign in");
        this.emailInput=page.getByPlaceholder("Email");
        this.passwordInput=page.getByPlaceholder("Password");
    }

    async navigateToLoginPage() 
    {
        await this.page.goto("https://shop.qaautomationlabs.com/");
    }

        async enterLoginCredentials(email:string,password:string)
        {
            await this.emailInput.fill(email);
            await this.passwordInput.fill(password);
        }
}