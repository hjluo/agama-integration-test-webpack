import { type Page } from "puppeteer-core";

export class StorageActivateMultipathPage {
  protected readonly page: Page;

  public readonly multipathText = () =>
    this.page.locator("::-p-text(The system seems to have multipath hardware)");

  private readonly yesButton = () =>
    this.page.locator("div[role='dialog'] #question-primary-action");

  constructor(page: Page) {
    this.page = page;
  }

  async yes() {
    console.log("answer yes for multipath hardware");
    await this.yesButton().setTimeout(40_000).click();
    console.log("Answered yes ...");
  }
}
