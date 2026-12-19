# Export steps to give the owner

Give one path at a time, as where to click and what to attach. Never ask for passwords, keys, connection strings or `.env` files in chat; protected values go through the input card.

## Code

| Tool | Steps |
| --- | --- |
| Lovable | Open the **Code** tab and choose **Download codebase** at the bottom of the file panel. This needs a paid plan; otherwise connect GitHub under **More → Developer → Git** and download the repository from GitHub as a ZIP |
| Replit | Open the file tree, open the **⋯** menu at its top and choose **Download as zip** |
| Bolt | Select the project title in the top-left, then **Download**. This works on a computer, not on a phone |
| Base44 | Open the **⋯** menu in the top-right of the editor and choose **Export project as ZIP**, then **Download ZIP**. This needs the Builder plan or higher |
| v0 | Open the **⋯** menu in the top-right toolbar and choose **Download ZIP** |
| Anything else | Export the code with the tool's own option, or download the repository as a ZIP, without dependency folders and build output |

## Records, accounts and files

| Tool | Steps |
| --- | --- |
| Lovable | **More → Database**, open each table, **Export CSV**. Accounts come only with the full export: **More → Database → Manage → Settings → Export project data**, a PostgreSQL archive readable with `pg_restore` 16 or later. Uploaded files: **More → Storage** |
| Replit | **Tools → Database → Production Database → My Data**, open each table, **⋯ → Export all to .csv**. Files in App Storage download one at a time |
| Bolt | Database icon at the top, open each table, select all rows, **Export → CSV**. With the owner's own Supabase project, export each table from its Table Editor. Accounts have no export |
| Base44 | **Dashboard → Data**, on each table **⋯ → Export**. Users: **Dashboard → App Users → ⋯ → Export to CSV** |
| v0 | From the database provider the project is connected to |

## Database access

Request these through the input card, each with a description that says where the owner finds the value.

| Old database | Values | Where the owner finds them |
| --- | --- | --- |
| A Supabase project the owner controls | `IMPORT_SOURCE_SUPABASE_URL`, `IMPORT_SOURCE_SUPABASE_SECRET_KEY` | Supabase dashboard: the project URL from the **Connect** dialog, and from **Settings → API Keys** a secret key (`sb_secret_…`) or the legacy `service_role` key |
| Replit production database | `IMPORT_SOURCE_DATABASE_URL` | **Tools → Database**, the production database's settings, the connection string |
| Another Postgres or MySQL the owner controls (Neon and similar) | `IMPORT_SOURCE_DATABASE_URL` | The provider's connection string |

No outside access exists for the built-in backend of Lovable, for Bolt Database until the owner claims it into their own Supabase account (**Database → Advanced → Claim**, on paid plans), or for Base44. A URL on `lovable.cloud` is Lovable's built-in backend: request nothing and go to the exported files. A `supabase.co` URL in a Lovable or Bolt export may be the platform's or the owner's: say in the card description that an owner without their own Supabase dashboard should cancel, then use the exported files.
