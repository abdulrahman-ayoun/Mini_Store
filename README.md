# Mini Store

A small training store with six illustrated products. Add, edit or delete a product, adjust quantities in the cart and place an order with a name, phone and delivery address. No payment is collected. This local exercise has no login or access restrictions. Use sample data only.

Angular 22 uses standalone components, routing, reactive forms, signals and HttpClient with RxJS. ASP.NET Core 10 controllers receive DTOs and query PostgreSQL through EF Core and Npgsql. The API reads prices from the database, calculates totals in JD and saves the order and its lines together. Products on saved orders cannot be deleted.

## Windows quick start

Install the .NET 10 SDK, Node.js 24 LTS or 26 with npm and PostgreSQL. Start PostgreSQL and leave ports 5096 and 4200 free. Extract the entire archive or clone the repository. Run Start.cmd in the root folder. Enter the password for your local postgres account when prompted. The first run downloads dependencies, applies migrations and opens the browser. Keep both windows open. Stop each server with Ctrl+C.

## Manual setup

Open PowerShell in the repository root. In MiniStore.Api/appsettings.json the Store connection defaults to Host=localhost;Port=5432;Database=MiniStoreDb;Username=postgres. Adjust these values if needed. Use a fresh database name and an account that can create the database or an empty database owned by your account. Supply the password only to the API process through the environment.

~~~powershell
cd MiniStore.Api
dotnet restore
dotnet tool install dotnet-ef --version 10.0.15 --tool-path ../.tools
$env:MINISTORE_DB_PASSWORD = [System.Net.NetworkCredential]::new('',(Read-Host 'PostgreSQL password' -AsSecureString)).Password
../.tools/dotnet-ef.exe database update
dotnet run
~~~

Skip tool installation if already installed locally. On Linux or macOS use the same .NET commands without the .exe suffix and export MINISTORE_DB_PASSWORD in your shell. The InitialCreate migration is included. Apply it once without creating another initial migration.

Check [products](http://localhost:5096/api/products) and the [OpenAPI document](http://localhost:5096/openapi/v1.json). In a second terminal from the repository root run

~~~sh
cd mini-store-client
npm ci
npm start
~~~

Visit [Mini Store](http://localhost:4200). If you change ports, align AngularOrigin and Urls in appsettings.json with src/app/services/api.ts and the browser origin. Run npm run build to create a production bundle.

## QA

See [test results](QA/QA-Report.md). Import QA/MiniStore.postman_collection.json into Postman and run the full collection in order on a clean local test database with the API running. It writes a sample order. Keep the six sample products for these tests.
