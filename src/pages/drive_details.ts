import { Page } from "puppeteer-core";

export class DriveDetails {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private readonly addPartitionLink = () =>
    this.page.locator("section.agm-side-panel a[href$='/partitions/add']");

  private readonly formatDeviceLink = () =>
    this.page.locator("section.agm-side-panel a[href$='/format']");

  private readonly closeButton = () =>
    this.page.locator("section.agm-side-panel button[aria-label='Close']");

  async addPartition() {
    await this.addPartitionLink().click();
  }

  async formatDevice() {
    await this.formatDeviceLink().click();
  }

  async close() {
    await this.closeButton().click();
  }
}
