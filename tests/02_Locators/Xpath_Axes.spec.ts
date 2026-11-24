import { test, expect, Locator } from '@playwright/test';


test('Xpath Axes', async ({ page }) => {
    await page.goto("https://www.w3schools.com/html/html_tables.asp")

    //self
    const germanyCell: Locator = await page.locator("//td[text()='Germany']/self::td")

    await expect(germanyCell).toHaveText('Germany');

    //parent
    const parentRow: Locator = await page.locator("//td[text()='Germany']/parent::tr")
    await expect(parentRow).toContainText("Maria Anders");

    //child- get all <td> children of the second <tr> in the table.
    const childRow: Locator = await page.locator("//table[@id='customers']//tr[2]/child::td")
    await expect(childRow).toHaveCount(3);

    //ancestor- get ancestor <table> of the "Germany" cell.  
    const ancestorRow: Locator = page.locator("//td[text()='Germany']/ancestor::table")
    await expect(ancestorRow).toHaveAttribute('id', 'customers');


    //descendants- get all tds under the table element
    const descendantsRow: Locator = page.locator("//table[@id='customers']/descendant::td")
    await expect(descendantsRow).toHaveCount(18);


    //following axis-Get the <td> that comes after "Germany" in doc order.
    const germanyFollowing = page.locator("//td[normalize-space()='Germany']/following::td[1]");
    await expect(germanyFollowing).toHaveText("Centro comercial Moctezuma");


    //following-sibling
    const germanyFollowingSibling = page.locator("//td[normalize-space()='Germany']/following-sibling::td");
    await expect(germanyFollowingSibling).toHaveCount(0);

    //preceding: Selects all nodes that appear before the current node in the document, except ancestors, attribute nodes and namespace nodes 
    // const allPrecedingNodes: Locator=page.locator("//td[normalize-space()='Germany']/preceding::*")
    // await expect(allPrecedingNodes).toHaveCount(2305);

    //preceding-sibling: Selects all siblings before the current node
    const PrecedingSibling: Locator=page.locator("//td[normalize-space()='Germany']/preceding::td")
    await expect(PrecedingSibling).toHaveCount(2);
})