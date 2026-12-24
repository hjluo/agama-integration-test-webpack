import { type Page } from "puppeteer-core";

export class StorageSettingsPage {
  private readonly page: Page;

  private readonly selectMoreDevicesButton = () =>
    this.page.locator("::-p-aria(More devices[role='button'])");

  private readonly selectAddMoreDevicesButton = () =>
    this.page.locator("::-p-aria(Add more devices[role='button'])");

  private readonly useDiskButton = () => this.page.locator("::-p-aria(Use disk[role='button'])");

  private readonly settingsHeading = () => this.page.locator("::-p-aria(Storage[role='heading'])");

  private readonly selectDeviceToInstallButton = () =>
    this.page.locator("::-p-aria(Change the device to install the system[role='button'])");

  private readonly selectDiskToInstallButton = () =>
    this.page.locator("::-p-aria(Change the disk to install the system[role='button'])");

  private readonly editEncryptionLink = () =>
    this.page.locator("a[href='#/storage/encryption/edit']");

  private readonly installationDevicesTab = () =>
    this.page.locator("::-p-aria(Installation devices[role='tab'])");

  private readonly encryptionTab = () =>
    this.page.locator("::-p-aria(Encryption[role='tab']), ::-p-aria(Encryption[role='heading'])");

  private readonly changeEncryptionLink = () =>
    this.page.locator('::-p-aria([name="Change"][role="link"])');

  public readonly encryptionIsEnabledText = () =>
    this.page.locator("::-p-text(Encryption is enabled)");

  public readonly encryptionIsDisabledText = () =>
    this.page.locator("::-p-text(Encryption is disabled)");

  public readonly encryptionIsEnabledLink = () =>
    this.page.locator("::-p-text(Encryption: enabled)");

  public readonly encryptionDisabledLink = () =>
    this.page.locator("::-p-text(Encryption: disabled)");

  private readonly manageDasdLink = () =>
    this.page.locator("::-p-aria(Manage DASD devices[role='link'])");

  private readonly ActivateZfcpLink = () =>
    this.page.locator("::-p-aria(Activate zFCP disks[role='link'])");

  private readonly addLvmVolumeMenuitem = () =>
    this.page.locator(
      "::-p-aria(Add LVM volume group Define a new LVM on top of one or several disks[role='menuitem'])",
    );

  // investigate: aria cannot be used
  private readonly expandPartitionsButton = () =>
    this.page.locator("::-p-text(New partitions will be created)");

  private readonly optionsForPartitionRootListitem = () =>
    this.page.locator("::-p-aria(Options for partition /)");

  // 3-dots button for the drive row (matches vda, sda, etc.)
  private readonly driveActionsButton = () =>
    this.page.locator("td[data-entry-menu^='drives.'] button[aria-haspopup='menu']");

  // "Details" menu item inside the opened menu
  private readonly detailsMenuitem = () =>
    this.page.locator(
      '::-p-aria([name="Details Customize how the disk will be used"][role="menuitem"])',
    );

  private readonly changeTargetDiskMenuitem = () =>
    this.page.locator(
      '::-p-aria([name="Change target disk Choose a different device to install the system"][role="menuitem"])',
    );

  // Attribute selector matching the button's aria-label and menu trigger
  private readonly rootActionsButton = () =>
    this.page.locator('button[aria-label="Actions for /"][aria-haspopup="menu"]');

  private readonly editRootPartitionMenuitem = () =>
    this.page.locator('::-p-aria([name="Edit"][role="menuitem"])');

  private readonly threeDotsButton = () =>
    this.page.locator('::-p-aria([role="button"]):not([aria-label]):has(svg.agm-three-dots-icon)');

  // actionThreeDotsButton
  private readonly actionForThisConfigurationButton = () =>
    this.page.locator('::-p-aria([name="Actions for this configuration"][role="button"])');

  public readonly storageAllocationWarningAlert = () =>
    this.page.locator(".pf-v6-c-alert.pf-m-warning ::-p-text(The configuration cannot be applied)");

  public readonly showStorageAllocationWarningDetailsButton = () =>
    this.page.locator("button[aria-label='Show details about the failed storage calculation.']");

  private readonly resetToDefaultsMenuitem = () =>
    this.page.locator("button[role='menuitem'] ::-p-text(Reset to defaults)");

  private readonly notConfiguredYetButton = () =>
    this.page.locator("::-p-aria(Not configured yet[role='button'])");

  private readonly useTheDiskWithoutPartitionsMenuitem = () =>
    this.page.locator(
      "::-p-aria(Use the disk without partitions Format the whole device or mount an existing file system[role='menuitem'])",
    );

  private readonly bootOptionsTab = () => this.page.locator("::-p-aria(Boot options[role='tab'])");
  private readonly bootDiskLink = () => this.page.locator("a[href='#/storage/boot-device/edit']");

  private readonly changeBootOptionsButton = () =>
    this.page.locator("a[href='#/storage/boot-device/edit']");

  private readonly addDeviceMenuitem = () =>
    this.page.locator("::-p-aria(Add device menu[role='menuitem'])");

  private readonly previewResultButton = () =>
    this.page.locator("::-p-aria(Preview result…[role='button'])");

  constructor(page: Page) {
    this.page = page;
  }

  async ensureStorageSettingsPresent() {
    console.log("in ensureStorageSettingsPresent");
    await this.settingsHeading().wait();
  }

  async selectUsedDisk() {
    await this.useDiskButton().click();
  }

  async changeTheDeviceToInstallTheSystem() {
    const element = await Promise.any([
      this.selectDeviceToInstallButton().waitHandle(),
      this.selectDiskToInstallButton().waitHandle(),
    ]);
    await element.click();
  }

  async selectMoreDevices() {
    await this.selectMoreDevicesButton().click();
  }

  async selectActionForThisConfiguration() {
    // await this.actionForThisConfigurationButton().click();
    console.log("Before actionForThisConfiguration");
    const button = await this.page.waitForSelector(
      "button[aria-label='Actions for this configuration']",
      { visible: true },
    );
    await button?.click();
    console.log("clicked actionForThisConfiguration");
  }

  async selectAddMoreDevices() {
    await this.selectAddMoreDevicesButton().click();
  }

  async editEncryption() {
    await this.editEncryptionLink().click();
  }

  async selectInstallationDevices() {
    await this.installationDevicesTab().click();
  }

  async selectEncryption() {
    await this.encryptionTab().click();
  }

  async changeEncryption() {
    await this.changeEncryptionLink().click();
  }

  async manageDasd() {
    await this.manageDasdLink().click();
  }

  async activateZfcpDisks() {
    await this.ActivateZfcpLink().click();
  }

  async addLvmVolumeGroup() {
    await this.addLvmVolumeMenuitem().click();
  }

  async waitForElement(element, timeout) {
    await this.page.locator(element).setTimeout(timeout).wait();
  }

  async expandPartitions() {
    await this.expandPartitionsButton().click();
  }

  async clickOptionForRoot() {
    await this.optionsForPartitionRootListitem().click();
  }

  async editRootPartition() {
    await this.editRootPartitionMenuitem().click();
  }

  async moreOptions() {
    console.log("Before threeDotsButton");
    await this.threeDotsButton().click();
    console.log("clicked threeDotsButton");
  }

  async resetToDefault(timeout: number = 30 * 1000) {
    console.log("begin resetToDefault");
    await this.resetToDefaultsMenuitem().setTimeout(timeout).click();
    console.log("after resetToDefaultsMenuitem");
  }

  async selectAnotherDisk() {
    await this.addDeviceMenuitem().click();
  }

  async selectDiskNotConfiguredYet() {
    await this.notConfiguredYetButton().click();
  }

  async useTheDiskWithoutPartitions() {
    await this.useTheDiskWithoutPartitionsMenuitem().click();
  }

  async selectBootOptions() {
    await this.bootOptionsTab().click();
  }

  async selectBootLink() {
    await this.bootOptionsTab().click();
  }

  async changeBootOptions() {
    await this.changeBootOptionsButton().click();
  }

  async selectDriveActions() {
    await this.driveActionsButton().click();
  }

  async selectDriverDetails() {
    await this.detailsMenuitem().click();
  }

  async selectRootActions() {
    await this.rootActionsButton().click();
  }

  async selectPreviewResult() {
    await this.previewResultButton().click();
  }

  async changeTargetDisk() {
    await this.changeTargetDiskMenuitem().click();
  }

  async showAllocationWarningDetails() {
    await this.showStorageAllocationWarningDetailsButton().click();
  }
}
