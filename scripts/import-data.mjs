#!/usr/bin/env node
/*
  Import an official open-data CSV (hospitals, schools, skill centres, Jan Aushadhi Kendras, CSCs, ...)
  into src/data/real-services.json so the app shows real listings with their source.

  Example:
    node scripts/import-data.mjs --file data-sources/hospitals.csv --cat health --type Hospital \
      --source "Hospital Directory, National Health Portal (NIHFW)" \
      --url https://aikosh.indiaai.gov.in/home/datasets/details/hospital_directory_as_on_july_2015.html \
      --license "GODL-India" --asof 2015-07 --max 20

  Options: --cat health|education|civic|jobs|transport   --type "label shown on the card"
           --max N (per state, default 20)   --map name=Col,state=Col,district=Col,address=Col,phone=Col,pincode=Col
           --out path (default src/data/real-services.json)
  Re-running with the same --source replaces that source's earlier rows.
*/
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = {}
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i].startsWith('--')) args[process.argv[i].slice(2)] = process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] === undefined ? true : process.argv[++i]
}
const need = (k) => { if (!args[k] || args[k] === true) { console.error(`Missing --${k}. See the comment at the top of this file.`); process.exit(1) } return args[k] }
const file = need('file'), cat = need('cat'), source = need('source')
const type = args.type || 'Facility', max = Number(args.max) || 20
const outPath = args.out || path.join(root, 'src/data/real-services.json')
if (!['health', 'education', 'civic', 'jobs', 'transport'].includes(cat)) { console.error('--cat must be health, education, civic, jobs or transport'); process.exit(1) }

function parseCSV(text) {
  text = text.replace(/^\uFEFF/, '')
  const rows = []; let row = [], cur = '', q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++ } else q = false } else cur += c }
    else if (c === '"') q = true
    else if (c === ',') { row.push(cur); cur = '' }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = '' }
    else if (c !== '\r') cur += c
  }
  if (cur || row.length) { row.push(cur); rows.push(row) }
  return rows.filter((r) => r.some((x) => x.trim() !== ''))
}
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
const ALIAS = {
  name: ['hospital_name', 'facility_name', 'name', 'institute_name', 'institution_name', 'centre_name', 'center_name', 'kendra_name', 'school_name', 'training_centre_name', 'establishment_name', 'office_name', 'shop_name', 'facility'],
  state: ['state', 'state_name', 'state_ut', 'state_ut_name'],
  district: ['district', 'district_name', 'city', 'district_city'],
  address: ['address', 'address_original_first_line', 'address_line', 'full_address', 'location', 'locality', 'street'],
  pincode: ['pincode', 'pin_code', 'pin'],
  phone: ['telephone', 'phone', 'phone_number', 'mobile_number', 'contact_number', 'contact_no', 'landline_number', 'mobile', 'emergency_num'],
}

const rows = parseCSV(fs.readFileSync(file, 'utf8'))
const header = rows.shift().map(norm)
const override = Object.fromEntries(String(args.map || '').split(',').filter(Boolean).map((p) => p.split('=')).map(([k, v]) => [k, header.indexOf(norm(v))]))
const col = {}
for (const k of Object.keys(ALIAS)) {
  col[k] = override[k] >= 0 && override[k] !== undefined ? override[k] : header.findIndex((h) => ALIAS[k].includes(h))
}
console.log('Detected columns:', Object.fromEntries(Object.entries(col).map(([k, i]) => [k, i >= 0 ? header[i] : '(not found)'])))
if (col.name < 0 || col.state < 0) { console.error('\nCould not find the name or state column. Headers in your file:\n ', header.join(', '), '\nUse --map name=ColumnName,state=ColumnName'); process.exit(1) }

const { REGIONS } = await import(pathToFileURL(path.join(root, 'src/data/regions.js')).href)
const clean = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim()
const SA = { 'nct of delhi': 'DL', delhi: 'DL', 'national capital territory of delhi': 'DL', orissa: 'OD', uttaranchal: 'UK', pondicherry: 'PY', 'andaman and nicobar': 'AN', 'dadra and nagar haveli': 'DD', 'daman and diu': 'DD', 'dadra and nagar haveli and daman and diu': 'DD', chattisgarh: 'CG', telengana: 'TS', 'jammu and kashmir': 'JK', ladakh: 'LA' }
const byName = Object.fromEntries(REGIONS.map((r) => [clean(r.state), r.code]))
const stateCode = (s) => SA[clean(s)] || byName[clean(s)] || null
const title = (s) => (s === s.toUpperCase() || s === s.toLowerCase() ? s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : s).trim()

const TPL = {
  health: { docs: ['Aadhaar card or any photo ID', 'Past prescriptions or reports (if any)'], elig: ['Do you live near this facility?', 'Do you need medical care?'], desc: 'Health facility listed in an official government directory.' },
  education: { docs: ['Aadhaar card (student and parent)', 'Birth certificate', 'Previous school or marks certificate'], elig: ['Is the student of school-going age?', 'Do you have address proof?'], desc: 'Education facility listed in an official government directory.' },
  civic: { docs: ['Aadhaar card', 'Address proof', 'Ration card (for ration services)'], elig: ['Are you a resident of this area?', 'Do you have address proof?'], desc: 'Civic service listed in an official government directory.' },
  jobs: { docs: ['Aadhaar card', 'Education certificates', 'Passport photo', 'Active mobile number'], elig: ['Are you 18 or older?', 'Do you have a mobile number?'], desc: 'Training or employment facility listed in an official government directory.' },
  transport: { docs: ['Disability certificate or UDID card (for concession)', 'Aadhaar card', 'Passport photo'], elig: ['Do you need a travel concession?', 'Do you have a disability certificate?'], desc: 'Transport facility listed in an official government directory.' },
}

let existing = []
try { existing = JSON.parse(fs.readFileSync(outPath, 'utf8')) } catch { /* first import */ }
existing = existing.filter((s) => s.source !== source)
let nextId = Math.max(100000, ...existing.map((s) => s.id)) + 1
const perState = {}, seen = new Set(), unknown = new Set(), added = []
for (const r of rows) {
  const g = (k) => (col[k] >= 0 ? (r[col[k]] || '').trim() : '')
  const name = g('name'), st = g('state')
  if (!name || !st) continue
  const code = stateCode(st)
  if (!code) { unknown.add(st); continue }
  const district = title(g('district'))
  const key = `${code}|${district}|${name.toLowerCase()}`
  if (seen.has(key)) continue
  seen.add(key)
  perState[code] = (perState[code] || 0) + 1
  if (perState[code] > max) continue
  const t = TPL[cat]
  added.push({
    id: nextId++, name: title(name), cat, type, area: district || REGIONS.find((x) => x.code === code).state, dist: null,
    hours: 'Check with the facility', cost: 'Check with the facility', acc: [], docs: t.docs, elig: t.elig, bus: { stop: '', routes: [] },
    phone: g('phone'), address: [g('address'), district, g('pincode')].filter(Boolean).join(', '), desc: t.desc,
    state: code, city: district, real: true, source, sourceUrl: args.url || '', license: args.license || '', asOf: args.asof || '',
  })
}
fs.writeFileSync(outPath, JSON.stringify([...existing, ...added]))
console.log(`\nImported ${added.length} listings from ${rows.length} rows into ${path.relative(root, outPath)}`)
console.log('Per state:', Object.fromEntries(Object.entries(perState).map(([k, v]) => [k, Math.min(v, max)])))
if (unknown.size) console.log('Skipped unknown state names:', [...unknown].join(' | '))
