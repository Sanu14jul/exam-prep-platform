/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("uploadedFiles");
  const field = collection.fields.getByName("validationStatus");
  field.values = ["success", "failed"];
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("uploadedFiles");
  const field = collection.fields.getByName("validationStatus");
  if (!field) { console.log("Field not found, skipping revert"); return; }
  field.values = ["valid", "invalid"];
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection or field not found, skipping revert");
      return;
    }
    throw e;
  }
})
