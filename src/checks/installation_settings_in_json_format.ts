import { it, page, waitOnNewFile, waitOnFile } from "../lib/helpers";
import { ToolbarPage } from "../pages/toolbar_page";
import { InstallationSettingsInJsonFormatPage } from "../pages/installation_settings_in_json_format_page";
import fs from "fs";
import assert from "node:assert/strict";

export function showConfiguration() {
  it("should show JSON configuration", async function () {
    const agamaConfiguration = new ToolbarPage(page);
    const installationSettingsInJsonFormat = new InstallationSettingsInJsonFormatPage(page);

    await agamaConfiguration.openMoreOptions();
    await agamaConfiguration.clickShowConfiguration();

    const content = await installationSettingsInJsonFormat.displayedConfiguration();
    assert(content.trim().length > 0, "The displayed configuration is empty.");
  });
}

export function downloadConfiguration() {
  it("should download the installation configuration", async function () {
    const downloadFolder = "/root/Downloads";
    const installation = new InstallationSettingsInJsonFormatPage(page);

    const downloadedFile = await waitOnNewFile(
      () => installation.downloadConfiguration(),
      downloadFolder,
      "agama-config-",
    );

    await waitOnFile(downloadedFile);
    const fileSize = fs.statSync(downloadedFile).size;
    assert(fileSize > 0, `Agama configuration file is empty: ${downloadedFile}`);

    const downloadedConfiguration = fs.readFileSync(downloadedFile, "utf8");
    assert(
      downloadedConfiguration.includes('"product"'),
      `Downloaded configuration has no product section: ${downloadedConfiguration}`,
    );

    await installation.close();
  });
}
