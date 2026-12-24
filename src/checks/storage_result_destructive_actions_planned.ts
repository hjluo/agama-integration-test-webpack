import { it, page } from "../lib/helpers";
import { OverviewPage } from "../pages/overview_page";
import { SidebarPage } from "../pages/sidebar_page";
import { StorageResultPage } from "../pages/storage_result_page";
import { StorageSettingsPage } from "../pages/storage_settings_page";
import { HeaderPage } from "../pages/header_page";

export function verifyDecryptDestructiveActions() {
  it("should display a list of destructive actions", async function () {
    await new OverviewPage(page).goToStorage();
    const storageResult = new StorageResultPage(page);
    const storageSettings = new StorageSettingsPage(page);
    const header = new HeaderPage(page);

    await storageSettings.selectPreviewResult();
    await storageResult.scrollToDestructiveActionsList();
    for (const action of [
      "btrfs on /dev/system/lv",
      "logical volume lv",
      "swap on /dev/system/lv0",
      "logical volume lv0",
      "volume group system",
      "partition /dev/vda1",
      "partition /dev/vda2",
      "GPT",
    ]) {
      await storageResult.destructiveActionText(action).wait();
    }
    await storageResult.close();
    await header.goToInstallation();
  });
}

export function verifyDecryptDestructiveActionsWithSidebar() {
  it("should display a list of destructive actions", async function () {
    await new SidebarPage(page).goToStorage();
    const storage = new StorageResultPage(page);
    await storage.expandDestructiveActionsList();
    for (const action of [
      "btrfs on /dev/system/lv",
      "logical volume lv",
      "swap on /dev/system/lv0",
      "logical volume lv0",
      "volume group system",
      "partition /dev/vda1",
      "partition /dev/vda2",
      "GPT",
    ]) {
      await storage.destructiveActionText(action).wait();
    }
  });
}
