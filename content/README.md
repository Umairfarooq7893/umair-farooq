# Writing content

Add published writing entries to `writings.json`. Each entry becomes available in the journal archive and at `/writings/<slug>`.

Use this shape for each entry:

```json
{
  "slug": "a-unique-lowercase-slug",
  "title": "Your article title",
  "summary": "A short introduction shown in the journal archive.",
  "publishedAt": "YYYY-MM-DD",
  "tags": ["Philosophy", "Free will"],
  "featured": false,
  "language": "en",
  "sections": [
    { "content": "First paragraph of your writing." },
    { "content": "Second paragraph of your writing." }
  ]
}
```

Set `featured` to `true` for the single piece highlighted at the top of the journal. Use the `tags` field to group subjects such as social impact, philosophy, free will, society, or human emotion. Only add pieces that are ready to publish; entries in this file are public site content. Changes made in code are included on the next development refresh or production build and deployment.
