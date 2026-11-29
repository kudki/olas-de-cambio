/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  // 1. Actualizar `news`: hacer `slug` opcional y agregar campo `images` (hasta 20 fotos juntas)
  const news = app.findCollectionByNameOrId("news");
  const slugField = news.fields.getByName("slug");
  if (slugField) {
    slugField.required = false;
  }

  if (!news.fields.getByName("images")) {
    news.fields.add(
      new FileField({
        name: "images",
        maxSelect: 20,
        maxSize: 5242880,
        mimeTypes: ["image/webp", "image/jpeg", "image/png", "image/avif"],
        thumbs: ["400x300", "800x600", "1200x0"],
      })
    );
  }
  app.save(news);

  // 2. Crear colección `gallery` para subir hasta 30 fotos de una sola vez (tipo álbum)
  let gallery;
  try {
    gallery = app.findCollectionByNameOrId("gallery");
  } catch (_) {
    gallery = new Collection({
      type: "base",
      name: "gallery",
      listRule: "published = true",
      viewRule: "published = true",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: "title", type: "text", required: false },
        { name: "description", type: "text", required: false },
        {
          name: "images",
          type: "file",
          required: true,
          maxSelect: 30,
          maxSize: 5242880,
          mimeTypes: ["image/webp", "image/jpeg", "image/png", "image/avif"],
          thumbs: ["400x300", "800x600", "1200x0"],
        },
        { name: "published", type: "bool" },
      ],
    });
    app.save(gallery);
  }

  // 3. Actualizar `photos` para que sirva como índice automático de ranking sin duplicar archivos
  const photos = app.findCollectionByNameOrId("photos");
  const titleField = photos.fields.getByName("title");
  if (titleField) titleField.required = false;

  const imageField = photos.fields.getByName("image");
  if (imageField) imageField.required = false;

  if (!photos.fields.getByName("source_collection_id")) {
    photos.fields.add(new TextField({ name: "source_collection_id" }));
  }
  if (!photos.fields.getByName("source_record_id")) {
    photos.fields.add(new TextField({ name: "source_record_id" }));
  }
  if (!photos.fields.getByName("filename")) {
    photos.fields.add(new TextField({ name: "filename" }));
  }
  app.save(photos);
}, (app) => {
  try {
    const gallery = app.findCollectionByNameOrId("gallery");
    app.delete(gallery);
  } catch (_) {}
});
