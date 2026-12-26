# Mini Store QA

Tested on 26 December 2026 with PostgreSQL, the .NET 10 API and Angular 22 in Chromium. Each suite used a fresh database created by the included migration. The Postman CLI collection passed 13 assertions across 8 requests.

| ID | Feature | Test scenario | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC01 | Products | Open the catalog | Show products from the API | GET returned 200 and six cards appeared | Passed |
| TC02 | Products | Save a valid product | Create and display it | POST returned 201 and Cable appeared in the browser test | Passed |
| TC03 | Validation | Submit an empty name | Reject invalid data | Form showed a name error and the API returned 400 | Passed |
| TC04 | Products | Rename Cable to Adapter | Show the new name | Adapter appeared and the API update test returned 200 | Passed |
| TC05 | Products | Confirm deletion of the new product | Remove the card | Card disappeared and DELETE returned 204 | Passed |
| TC06 | Cart | Add mouse and keyboard, increase mouse quantity, remove keyboard | Recalculate the amount | Two mice and one keyboard cost 69 JD, then two mice cost 30 JD | Passed |
| TC07 | Checkout | Add keyboard again and submit valid delivery details | Save order, show confirmation and clear cart | API returned 201. Browser showed success and an empty cart. SQL confirmed two lines and 69 JD | Passed |
| TC08 | Validation | Submit without a customer name | Block checkout | Browser showed a required field error and API returned 400 | Passed |

The API also rejected an empty item list. Simulated empty and failed catalog responses displayed separate messages. Catalog widths of 370, 1280 and 1366 pixels showed no horizontal overflow.

## Postman CLI screenshots

![GET products](Catalog.png)

![POST product](Create.png)

![Invalid product](Validation.png)

![POST order](Checkout.png)
