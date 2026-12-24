import type { Page } from "puppeteer-core";

export class FailedToPlanStorageChangesPage {
  constructor(private readonly page: Page) {}

  private readonly dialog = () => this.page.locator("div[role='dialog'][aria-modal='true']");

  public readonly message = () =>
    this.page.locator("div[role='dialog'] .pf-v6-c-modal-box__body p:first-of-type");

  private readonly closeButton = () =>
    this.page.locator('::-p-aria([name="Close"][role="button"])');

  async waitForDialog() {
    await this.dialog().wait();
  }

  async close() {
    await this.closeButton().click();
  }
}
