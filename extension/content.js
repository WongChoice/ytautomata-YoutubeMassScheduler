/** @format */

window.startOneClickFlow = async () => {
  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

  async function waitForXPath(xpath, timeout = 10000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const el = document.evaluate(
        xpath,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      ).singleNodeValue;
      if (el) return el;
      await delay(500);
    }
    return null;
  }

  function getButtons(xpath) {
    const results = [];
    const snapshot = document.evaluate(
      xpath,
      document,
      null,
      XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
      null
    );
    for (let i = 0; i < snapshot.snapshotLength; i++) {
      results.push(snapshot.snapshotItem(i));
    }
    return results;
  }

  // Format date as "Aug 11, 2025"
  function formatDate(date) {
    const options = { month: "short", day: "numeric", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  }

  const buttonsXPath =
    "/html/body/ytcp-app/ytcp-entity-page/div/div/main/div/ytcp-animatable[4]/ytcp-content-section/ytcp-video-section/ytcp-video-section-content/div/ytcp-video-row/div/div[8]/ytcp-video-list-cell-actions/div/ytcp-button[3]/ytcp-button-shape/button/yt-touch-feedback-shape/div/div[2]";
  const buttons = getButtons(buttonsXPath);

  if (!buttons.length) {
    console.warn("❌ No action buttons found");
    return;
  }

  console.log(`ℹ️ Found ${buttons.length} action buttons`);

  const maxCount = 30;
  const baseDate = new Date();
  baseDate.setDate(baseDate.getDate() + 7); // move to tomorrow

  for (let index = 0; index < Math.min(buttons.length, maxCount); index++) {
    const currentButton = buttons[index];

    console.log(`\n▶️ Starting flow for button #${index + 1}`);

    currentButton.click();
    console.log("✅ Clicked first action button");

    // Step 2
    const secondButtonXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[1]/ytcp-ve/ytcp-video-metadata-editor/div/div/ytcp-button/ytcp-button-shape/button/yt-touch-feedback-shape/div/div[2]";
    const secondButton = await waitForXPath(secondButtonXPath);
    if (secondButton) {
      secondButton.click();
      console.log("✅ Clicked second button");
      await delay(1500);
    } else {
      console.warn("❌ Second button not found");
      continue;
    }

    // Step 3
    const thirdButtonXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[2]/div/div[2]/ytcp-button[2]/ytcp-button-shape/button/yt-touch-feedback-shape/div/div[2]";
    const thirdButton = await waitForXPath(thirdButtonXPath);
    if (thirdButton) {
      thirdButton.click();
      console.log("✅ Clicked third button");
      await delay(1500);
    } else {
      console.warn("❌ Third button not found");
      continue;
    }

    // Step 4
    const fourthButtonXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[1]/ytcp-uploads-video-elements/ytcp-shorts-content-links-picker/div/ytcp-button/ytcp-button-shape/button/yt-touch-feedback-shape/div/div[2]";
    const fourthButton = await waitForXPath(fourthButtonXPath);
    if (fourthButton) {
      fourthButton.click();
      console.log("✅ Clicked fourth button (Shorts content picker)");
      await delay(1000);
    } else {
      console.warn("❌ Fourth button not found");
      continue;
    }

    // Step 5
    const inputXPath =
      "/html/body/ytcp-video-pick-dialog/ytcp-dialog/tp-yt-paper-dialog/div[1]/div[2]/div/tp-yt-paper-tabs/div/div/tp-yt-paper-tab[1]/div/input";
    const inputBox = await waitForXPath(inputXPath, 10000);
    if (inputBox) {
      inputBox.focus();
      inputBox.value = "https://www.youtube.com/watch?v=dnc8KrItYOo";
      inputBox.dispatchEvent(new Event("input", { bubbles: true }));
      console.log("✅ Typed YouTube link into textbox");
      await delay(1500);
    } else {
      console.warn("❌ Text input box not found");
      continue;
    }

    // Step 6
    const resultXPath =
      "/html/body/ytcp-video-pick-dialog/ytcp-dialog/tp-yt-paper-dialog/div[2]/div/ytcp-video-pick-dialog-contents/div/div/div/ytcp-entity-card/div/div[1]";
    const resultCard = await waitForXPath(resultXPath, 10000);
    if (resultCard) {
      resultCard.click();
      console.log("✅ Clicked first result card");
      await delay(1000);
    } else {
      console.warn("❌ First result card not found");
      continue;
    }

    // Step 7
    const finalButtonXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[2]/div/div[2]/ytcp-button[2]/ytcp-button-shape/button/yt-touch-feedback-shape/div/div[2]";
    const finalButton = await waitForXPath(finalButtonXPath);
    if (finalButton) {
      finalButton.click();
      console.log("✅ Final button clicked (1st time)");
      await delay(1000);
      finalButton.click();
      console.log("✅ Final button clicked (2nd time)");
      await delay(1000);
    } else {
      console.warn("❌ Final confirmation button not found");
      continue;
    }

    // Step 8
    const visibilityButtonXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[1]/ytcp-uploads-review/div[2]/div[1]/ytcp-video-visibility-select/div[3]/div[1]/div";
    const visibilityButton = await waitForXPath(visibilityButtonXPath);
    if (visibilityButton) {
      visibilityButton.click();
      console.log("✅ Clicked visibility select button");
    } else {
      console.warn("❌ Visibility select button not found");
    }

    // Step 9
    const scheduleDropdownXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[1]/ytcp-uploads-review/div[2]/div[1]/ytcp-video-visibility-select/div[3]/div[2]/ytcp-visibility-scheduler/div/ytcp-datetime-picker/div/div[1]/ytcp-text-dropdown-trigger/ytcp-dropdown-trigger/div/div[2]/span";
    const scheduleDropdown = await waitForXPath(scheduleDropdownXPath);
    if (scheduleDropdown) {
      scheduleDropdown.click();
      console.log("✅ Clicked visibility schedule dropdown");
    } else {
      console.warn("❌ Visibility schedule dropdown not found");
    }

    // Step 10 - dynamic date
    const dateInputXPath =
      "/html/body/ytcp-date-picker/tp-yt-paper-dialog/div/form/tp-yt-paper-input/tp-yt-paper-input-container/div[2]/div/tp-yt-iron-input/input";
    const dateInput = await waitForXPath(dateInputXPath);
    if (dateInput) {
      dateInput.focus();
      dateInput.select();
      await delay(300);
      // Calculate date offset based on index, 5 videos per date
      const daysToAdd = Math.floor(index / 5);
      const scheduleDate = new Date(baseDate);
      scheduleDate.setDate(baseDate.getDate() + daysToAdd);
      const formattedDate = formatDate(scheduleDate);
      dateInput.value = formattedDate;
      dateInput.dispatchEvent(new Event("input", { bubbles: true }));
      console.log(`✅ Replaced date input with '${formattedDate}'`);
    } else {
      console.warn("❌ Date input field not found");
    }

    // Step 11 - time input and select 6:30 PM
    const timeInputXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[1]/ytcp-uploads-review/div[2]/div[1]/ytcp-video-visibility-select/div[3]/div[2]/ytcp-visibility-scheduler/div/ytcp-datetime-picker/div/div[2]/form/ytcp-form-input-container/div[1]/div/tp-yt-paper-input/tp-yt-paper-input-container/div[2]/div/tp-yt-iron-input/input";
    const timeInput = await waitForXPath(timeInputXPath);
    if (timeInput) {
      timeInput.click();
      console.log("🕒 Clicked time input");
      await delay(500);
    } else {
      console.warn("❌ Time input not found");
    }

    const timeOptionXPath =
      "/html/body/ytcp-time-of-day-picker/tp-yt-paper-dialog/tp-yt-paper-listbox/tp-yt-paper-item[75]";
    const timeOption = await waitForXPath(timeOptionXPath);
    if (timeOption) {
      timeOption.click();
      console.log("✅ Selected 6:30 PM");
      await delay(500);
    } else {
      console.warn("❌ Time option 6:30 PM not found");
    }

    // Uncomment if you want to click next button
    const nextButtonXPath =
      "/html/body/ytcp-uploads-dialog/tp-yt-paper-dialog/div/ytcp-animatable[2]/div/div[2]/ytcp-button[3]/ytcp-button-shape/button/yt-touch-feedback-shape/div/div[2]";
    const nextButton = await waitForXPath(nextButtonXPath);
    if (nextButton) {
      nextButton.click();
      console.log("✅ Clicked next button");
    } else {
      console.warn("❌ Next button not found");
    }
    const closeButtonXPath =
      "/html/body/ytcp-video-share-dialog/ytcp-dialog/tp-yt-paper-dialog/div[3]/ytcp-button/ytcp-button-shape/button/yt-touch-feedback-shape/div/div[2]";
    const closeButton = await waitForXPath(closeButtonXPath, 5000);
    if (closeButton) {
      closeButton.click();
      console.log("✅ Clicked close dialog button");
      await delay(1000);
    } else {
      console.warn("❌ Close dialog button not found");
    }

    console.log(`✅ Completed flow for button #${index + 1}`);

    await delay(2000);
  }

  console.log("🎉 All flows completed");
};
