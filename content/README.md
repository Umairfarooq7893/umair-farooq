# Legacy local writing content

`writings.json` is retained for components that explicitly import the local content helper. The public homepage, journal archive, and individual writing pages read published rows from Supabase; create and publish those writings from the admin dashboard. Entries added to this JSON file do not appear in those database-backed pages.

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

This shape is for legacy local-content consumers only. `featured` and the other fields do not affect the Supabase-backed public pages.
