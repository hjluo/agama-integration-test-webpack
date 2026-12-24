import { it, page, getTextContent } from "../lib/helpers";
import { OverviewPage } from "../pages/overview_page";
import { EncryptionSettingsPage } from "../pages/encryption_settings_page";
import { SidebarPage } from "../pages/sidebar_page";
import { StorageSettingsPage } from "../pages/storage_settings_page";
import assert from "node:assert/strict";
import { HeaderPage } from "../pages/header_page";

export function enableEncryption(password: string) {
  it("should enable encryption", async function () {
    const storageSettings = new StorageSettingsPage(page);
    const encryptionSettings = new EncryptionSettingsPage(page);
    const overview = new OverviewPage(page);
    const header = new HeaderPage(page);

    await overview.goToStorage();
    await storageSettings.editEncryption();
    await encryptionSettings.selectEncryptionMode();
    await encryptionSettings.enableEncryptTheSystem();
    await encryptionSettings.fillPassword(password);
    await encryptionSettings.fillPasswordConfirmation(password);
    await encryptionSettings.accept();
    await storageSettings.encryptionIsEnabledLink().wait();
    await header.goToInstallation();
  });
}

export function enableEncryptionWithSidebar(password: string) {
  it("should enable encryption", async function () {
    const storageSettings = new StorageSettingsPage(page);
    const encryptionSettings = new EncryptionSettingsPage(page);
    const sidebar = new SidebarPage(page);

    await sidebar.goToStorage();
    await storageSettings.editEncryption();
    await encryptionSettings.markEncryptTheSystem();
    await encryptionSettings.fillPassword(password);
    await encryptionSettings.fillPasswordConfirmation(password);
    await encryptionSettings.accept();
    await storageSettings.encryptionIsEnabledText().wait();
  });
}

export function verifyEncryptionEnabled() {
  it("should verify that encryption is enabled", async function () {
    const overview = new OverviewPage(page);
    const header = new HeaderPage(page);
    const storageSettings = new StorageSettingsPage(page);

    await overview.goToStorage();
    const elementText = await getTextContent(storageSettings.encryptionIsEnabledLink());
    console.log("222222222222222");
    assert.deepEqual(elementText, "Encryption: enabled");
    await header.goToInstallation();
  });
}

export function verifyEncryptionEnabledWithSidebar() {
  it("should verify that encryption is enabled", async function () {
    const sidebar = new SidebarPage(page);
    const storageSettings = new StorageSettingsPage(page);

    await sidebar.goToStorage();
    await storageSettings.selectEncryption();
    const elementText = await getTextContent(storageSettings.encryptionIsEnabledText());
    assert.deepEqual(elementText, "Encryption is enabled");
  });
}

export function disableEncryption() {
  it("should disable encryption", async function () {
    const storageSettings = new StorageSettingsPage(page);
    const encryptionSettings = new EncryptionSettingsPage(page);
    const overview = new OverviewPage(page);
    const header = new HeaderPage(page);

    await overview.goToStorage();
    console.log("aa1");
    await storageSettings.editEncryption();
    console.log("aa3");
    await encryptionSettings.selectEncryptionMode();
    console.log("aa4");
    await encryptionSettings.disableEncryptTheSystem();
    console.log("aa5");
    await encryptionSettings.accept();
    console.log("aa6");

    const elementText = await getTextContent(storageSettings.encryptionDisabledLink());
    assert.deepEqual(elementText, "Encryption: disabled");
    console.log("disabled 333333333333333");
    await header.goToInstallation();
  });
}

export function disableEncryptionWithSidebar() {
  it("should disable encryption", async function () {
    const storageSettings = new StorageSettingsPage(page);
    const encryptionSettings = new EncryptionSettingsPage(page);
    const sidebar = new SidebarPage(page);

    await sidebar.goToStorage();
    await storageSettings.editEncryption();
    await encryptionSettings.unmarkEncryptTheSystem();
    await encryptionSettings.accept();

    const elementText = await getTextContent(storageSettings.encryptionIsDisabledText());
    assert.deepEqual(elementText, "Encryption is disabled");
  });
}
