import { it, page } from "../lib/helpers";
import { StorageSettingsPage } from "../pages/storage_settings_page";
import { DasdPage } from "../pages/dasd_page";
import { OverviewPage } from "../pages/overview_page";
import { HeaderPage } from "../pages/header_page";

export function prepareDasdStorage() {
  it(
    "should prepare DASD storage",
    async function () {
      const storage = new StorageSettingsPage(page);
      const dasd = new DasdPage(page);
      const overview = new OverviewPage(page);
      const header = new HeaderPage(page);

      await overview.goToStorage();
      await storage.manageDasd();
      await dasd.selectDevice();
      console.log("100");
      await dasd.activateDevice();
      console.log("101");
      await dasd.waitDASDProgressDone();
      console.log("222");
      await dasd.selectDeviceToFormat();
      console.log("333");
      await dasd.formatNowDevice();
      console.log("444");
      await dasd.waitDASDProgressDone();
      console.log("555");
      await header.goToInstallation();
      console.log("-DONE-");
    },
    7 * 60 * 1000,
  );
}
