/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const news = new Collection({
    type: "base",
    name: "news",
    listRule: "published = true",
    viewRule: "published = true",
    createRule: null,
    updateRule: null,
    deleteRule: null,
    fields: [
      { name: "title", type: "text", required: true },
      { name: "slug", type: "text", required: true },
      { name: "summary", type: "text" },
      { name: "content", type: "editor" },
      {
        name: "category",
        type: "select",
        maxSelect: 1,
        values: ["noticia", "actividad", "taller", "comunidad"],
      },
      { name: "event_date", type: "date" },
      { name: "location", type: "text" },
      { name: "published", type: "bool" },
    ],
  });
  app.save(news);

  const photos = new Collection({
    type: "base",
    name: "photos",
    listRule: "published = true",
    viewRule: "published = true",
    createRule: null,
    updateRule: null,
    deleteRule: null,
    fields: [
      { name: "title", type: "text", required: true },
      { name: "caption", type: "text" },
      {
        name: "image",
        type: "file",
        required: true,
        maxSelect: 1,
        maxSize: 5242880,
        mimeTypes: ["image/webp", "image/jpeg", "image/png", "image/avif"],
        thumbs: ["400x300", "800x600", "1200x0"],
      },
      {
        name: "source",
        type: "select",
        maxSelect: 1,
        values: ["galeria", "noticia"],
      },
      {
        name: "news_item",
        type: "relation",
        collectionId: news.id,
        maxSelect: 1,
        cascadeDelete: false,
      },
      { name: "clicks", type: "number", min: 0, onlyInt: true },
      { name: "published", type: "bool" },
    ],
  });
  app.save(photos);
}, (app) => {
  try {
    const photos = app.findCollectionByNameOrId("photos");
    app.delete(photos);
  } catch (_) {}

  try {
    const news = app.findCollectionByNameOrId("news");
    app.delete(news);
  } catch (_) {}
});
