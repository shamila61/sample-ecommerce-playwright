import {test,expect} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage";   //import page object
import {loginData} from "../testdata/loginData";  //import test data

test("Verify the login page", async({page})=>
{
  const loginpage=new LoginPage(page);   //creating an object

  await loginpage.navigateToLoginPage(); //call the method

  await expect(page).toHaveURL("https://shop.qaautomationlabs.com/"); //pw assertion

  await expect(loginpage.signInText).toBeVisible(); //pw assertion

  await loginpage.enterLoginCredentials(loginData.validUser.email,loginData.validUser.password); ;
});

