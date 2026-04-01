import { test, expect,BrowserContext,Page} from '@playwright/test';
test.describe("Royal Caribbean Cruise",()=> {
    let context:BrowserContext;
    let page:Page;
    test.beforeAll(async ({browser})=>{
        context = await browser.newContext({
        recordVideo:{
        dir:'videos/',
        size:{width:1920,height:1080}
    }
    

    });

    page=await context.newPage();
});

test.afterAll(async ()=>{
    await context.close();
});


test('Royal Caribbean Cruise Search', async ({ browser }) => {

const currentDate = new Date().toISOString().split('T')[0];
const screenshotDir = `screenshots/${currentDate}`;
 


//const page = await context.newPage();
await page.goto('https://www.royalcaribbean.com/alaska-cruises');
await page.screenshot({ path: `${screenshotDir}/home-${Date.now()}.png` });

 
//Check the presence of search option

const searchOption = page.locator("//a[@class='nav-icon-link']//img[@alt='Site Search Magnifying Glass Icon']");
await expect(searchOption).toBeVisible();
await searchOption.click();

// Search for "Rhapsody of the Seas"

await page.locator('.siteSearchBox__input').fill("Rhapsody of the Seas");
await page.locator('.siteSearchBox__input').click();

// Click on the first search result (Rhapsody of the Seas | Cruise Ships | Royal Caribbean Cruises)

await page.getByRole('link', {name: /Rhapsody of the Seas/i }).nth(3);
await page.screenshot({ path: `${screenshotDir}/seas_page-${Date.now()}.png` });

await page.locator('.siteSearchBox__icon').click();

await page.getByText('Rhapsody of the Seas | Cruise Ships | Royal Caribbean Cruises').click();
await page.screenshot({ path: `${screenshotDir}/rhapsody-${Date.now()}.png` });

//Click on book now

await page.locator("//a[@id='navigationMenuComponent-117388165-5']").click();

//Filter on cruise dates

await page.locator("//span[contains(text(),'Cruise dates')]").click();
await page.screenshot({ path: `${screenshotDir}/dates-${Date.now()}.png` });

//Select months, filter any four months

await page.getByTestId('month-pill-button').nth(4).click();
await page.getByTestId('month-pill-button').nth(5).click();
await page.getByTestId('month-pill-button').nth(6).click();
await page.getByTestId('month-pill-button').nth(7).click();
await page.screenshot({ path: `${screenshotDir}/month-${Date.now()}.png` });
await page.locator('//*[@id="filters_modal"]/div[1]/header/div/button[1]/span').click();

// //departure

await page.locator('//*[@id="filters_modal"]/div[1]/div/menu/li[2]/div').click();
await page.screenshot({ path: `${screenshotDir}/departure-${Date.now()}.png` });

await page.locator("//span[@class='PillButton_content__xc1jc2'][normalize-space()='Tampa, Florida']").click();
await page.screenshot({ path: `${screenshotDir}/select-${Date.now()}.png` });

await page.locator('//*[@id="filters_modal"]/div[1]/header/div/button[1]/span').click();

// // destination

await page.locator('//*[@id="filters_modal"]/div[1]/div/menu/li[3]/div').click();
await page.screenshot({ path: `${screenshotDir}/destination-${Date.now()}.png` });

await page.locator("//span[normalize-space()='Repositioning']").click();
await page.screenshot({ path: `${screenshotDir}/repositioning-${Date.now()}.png` });
await page.locator('//*[@id="filters_modal"]/div[1]/header/div/button[1]/span').click();

// // Select number of nights

await page.locator("//li[@data-testid='mobile-number-of-nights-filter-button']//div[@class='AllFiltersList_label__hh652x3']").click();
await page.screenshot({ path: `${screenshotDir}/night-${Date.now()}.png` });
await page.locator("//span[normalize-space()='6 - 8 Nights']").click();
await page.screenshot({ path: `${screenshotDir}/six_nights-${Date.now()}.png` });
await page.locator("//span[normalize-space()='Apply']").click();

//Sort the results from prices lowest to highest

await page.locator('//*[@id="results-dropdown-sort"]/p/span').click();
await page.screenshot({ path: `${screenshotDir}/sort-${Date.now()}.png` });
await page.getByRole('button', { name: 'Recommended' }).click();
await page.screenshot({ path: `${screenshotDir}/recommended-${Date.now()}.png` });
await page.waitForTimeout(1000);
const low=await page.waitForSelector('text=Price lowest to highest');
await low.click();

//Display the number of Cruise Search Results

expect(page.url()).toContain("cruises");
await page.waitForTimeout(2000);
await page.screenshot({ path: `${screenshotDir}/result-${Date.now()}.png` });

});
});