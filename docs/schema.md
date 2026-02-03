# MongoDB Schema

Database: `indeed_profile` (recommended name)
Collection: `profiles`

## Collection: profiles
Single document that represents the candidate profile.

### Fields
- `name` (string, required)
- `email` (string, required, unique, indexed)
- `education` (array of objects)
  - `degree` (string, required)
  - `school` (string, required)
  - `year` (string, required)
- `skills` (array of strings)
- `projects` (array of objects)
  - `title` (string, required)
  - `description` (string, required)
  - `links` (array of strings)
  - `skills` (array of strings)
- `work` (array of objects)
  - `role` (string, required)
  - `company` (string, required)
  - `start` (string, required)
  - `end` (string, required)
  - `highlights` (array of strings)
- `links` (object, required)
  - `github` (string, required)
  - `linkedin` (string, required)
  - `portfolio` (string, required)
  - `resume` (string, required)
- `createdAt` / `updatedAt` (timestamps)

### Indexes
- Unique index on `email`

Notes: The app stores only one profile document for simplicity; `GET /profile` returns the single record.