import { type Page } from "puppeteer-core";

export class HeaderPage {
  protected readonly page: Page;
  private readonly installationLink = () => this.page.locator("a[href='#/']");
  private readonly storageLink = () => this.page.locator("a[href='#/storage']");

  constructor(page: Page) {
    this.page = page;
  }

  async goToInstallation() {
    console.log(`page.url=${this.page.url()}`);
    if (this.page.url().endsWith("#/")) return;

    try {
      await this.installationLink().click();
      console.log("installationLink click");
    } catch (err) {
      if (this.page.url().endsWith("#/")) {
        console.log("already navigated to #/");
        return;
      }
      throw err;
    }
  }

  async goToStorage() {
    await this.storageLink().click();
  }
}
