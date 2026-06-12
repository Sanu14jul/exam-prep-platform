/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("magazines");

  const record0 = new Record(collection);
    record0.set("title", "Current Affairs");
    record0.set("edition", "June 2026");
    record0.set("month", 6);
    record0.set("year", 2026);
    record0.set("description", "Comprehensive coverage of current affairs and important events for June 2026. Includes analysis of national and international news, government policies, and key developments relevant to competitive exams.");
    record0.set("price", 99);
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("title", "Current Affairs");
    record1.set("edition", "May 2026");
    record1.set("month", 5);
    record1.set("year", 2026);
    record1.set("description", "Comprehensive coverage of current affairs and important events for May 2026. Includes analysis of national and international news, government policies, and key developments relevant to competitive exams.");
    record1.set("price", 99);
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("title", "Current Affairs");
    record2.set("edition", "April 2026");
    record2.set("month", 4);
    record2.set("year", 2026);
    record2.set("description", "Comprehensive coverage of current affairs and important events for April 2026. Includes analysis of national and international news, government policies, and key developments relevant to competitive exams.");
    record2.set("price", 99);
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})