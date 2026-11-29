/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const news = app.findCollectionByNameOrId("news");

  if (!news.fields.getByName("created")) {
    news.fields.add(
      new AutodateField({
        name: "created",
        onCreate: true,
        onUpdate: false,
      })
    );
  }

  if (!news.fields.getByName("updated")) {
    news.fields.add(
      new AutodateField({
        name: "updated",
        onCreate: true,
        onUpdate: true,
      })
    );
  }

  app.save(news);
}, (app) => {});
