import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideHttpClient } from "@angular/common/http";
import { provideRouter, RouterOutlet } from "@angular/router";
import { routes } from "./app/app.routes";
import { Navbar } from "./app/navbar/navbar";
@Component({
  selector: "app-root",
  imports: [Navbar, RouterOutlet],
  template: "<store-nav/><main><router-outlet/></main>",
})
class App {}
bootstrapApplication(App, {
  providers: [provideHttpClient(), provideRouter(routes)],
});
