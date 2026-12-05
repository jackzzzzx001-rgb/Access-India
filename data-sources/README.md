# Real data for Access India

The app ships with sample data. Replace it with official open data in a few minutes:

1. Download an official CSV (free, no key). Good places to look:
   - **data.gov.in** (Open Government Data Platform India)
   - **aikosh.indiaai.gov.in** (IndiaAI datasets, many under the Government Open Data License - India)
   - **janaushadhi.gov.in** (Jan Aushadhi Kendra lists)
   - **udiseplus.gov.in** (schools), **scholarships.gov.in**, **nsdcindia.org** / **skillindiadigital.gov.in** (training centres)
2. Save the CSV in this folder, for example `data-sources/hospitals.csv`. (CSV files are not committed to Git.)
3. Run the importer from the project folder:

```
node scripts/import-data.mjs --file data-sources/hospitals.csv --cat health --type Hospital --source "Hospital Directory, National Health Portal (NIHFW)" --url https://aikosh.indiaai.gov.in/home/datasets/details/hospital_directory_as_on_july_2015.html --license "GODL-India" --asof 2015-07 --max 20
```

   It detects the name, state, district, address, pincode and phone columns. If it cannot, it lists your headers; then add for example `--map name=Hospital_Name,state=State`.
4. Run it again for other datasets (`--cat education`, `civic`, `jobs`, `transport`). Each run adds to `src/data/real-services.json`; re-running the same `--source` replaces its earlier rows.
5. `npm run dev` to check, then `git add .`, `git commit`, `git push`. Vercel updates automatically.

Notes
- Real listings show an "Official dataset" tag, the source, licence and data date. Timings, cost and accessibility are usually not in these datasets, so the app says to ask the facility.
- Always check the dataset's licence and date (some directories are years old).
- For a state and category with real data, real listings replace the sample ones.
