/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("examConfigurations");

  const record0 = new Record(collection);
    record0.set("examName", "UPSC");
    record0.set("photoMinSize", 20480);
    record0.set("photoMaxSize", 307200);
    record0.set("photoMinWidth", 350);
    record0.set("photoMinHeight", 350);
    record0.set("signatureMinSize", 10240);
    record0.set("signatureMaxSize", 102400);
    record0.set("thumbMinSize", 5120);
    record0.set("thumbMaxSize", 51200);
    record0.set("documentMinSize", 51200);
    record0.set("documentMaxSize", 5242880);
    record0.set("fileFormat", "JPG/JPEG");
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
    record1.set("examName", "BPSC");
    record1.set("photoMinSize", 25600);
    record1.set("photoMaxSize", 256000);
    record1.set("photoMinWidth", 300);
    record1.set("photoMinHeight", 300);
    record1.set("signatureMinSize", 10240);
    record1.set("signatureMaxSize", 102400);
    record1.set("thumbMinSize", 5120);
    record1.set("thumbMaxSize", 51200);
    record1.set("documentMinSize", 51200);
    record1.set("documentMaxSize", 5242880);
    record1.set("fileFormat", "JPG/JPEG");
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
    record2.set("examName", "SSC");
    record2.set("photoMinSize", 20480);
    record2.set("photoMaxSize", 204800);
    record2.set("photoMinWidth", 320);
    record2.set("photoMinHeight", 320);
    record2.set("signatureMinSize", 10240);
    record2.set("signatureMaxSize", 102400);
    record2.set("thumbMinSize", 5120);
    record2.set("thumbMaxSize", 51200);
    record2.set("documentMinSize", 51200);
    record2.set("documentMaxSize", 5242880);
    record2.set("fileFormat", "JPG/JPEG");
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("examName", "Railway");
    record3.set("photoMinSize", 30720);
    record3.set("photoMaxSize", 245760);
    record3.set("photoMinWidth", 350);
    record3.set("photoMinHeight", 350);
    record3.set("signatureMinSize", 10240);
    record3.set("signatureMaxSize", 102400);
    record3.set("thumbMinSize", 5120);
    record3.set("thumbMaxSize", 51200);
    record3.set("documentMinSize", 51200);
    record3.set("documentMaxSize", 5242880);
    record3.set("fileFormat", "JPG/JPEG");
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.set("examName", "Bihar Police");
    record4.set("photoMinSize", 20480);
    record4.set("photoMaxSize", 153600);
    record4.set("photoMinWidth", 300);
    record4.set("photoMinHeight", 300);
    record4.set("signatureMinSize", 10240);
    record4.set("signatureMaxSize", 102400);
    record4.set("thumbMinSize", 5120);
    record4.set("thumbMaxSize", 51200);
    record4.set("documentMinSize", 51200);
    record4.set("documentMaxSize", 5242880);
    record4.set("fileFormat", "JPG/JPEG");
  try {
    app.save(record4);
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