// Creates the tables and stores the guide PDF in the database. Run it again to replace the PDF.
// node --env-file=.env.local scripts/setup-guide.mjs "/path/to/Ichimoku_in_One_Glance_Itto-ryu.pdf"
import { readFile } from 'node:fs/promises';
import { neon } from '@neondatabase/serverless';

const pdf = await readFile(process.argv[2]);
if (pdf.subarray(0, 5).toString() !== '%PDF-') throw new Error('Not a PDF file');

const sql = neon(process.env.DATABASE_URL);
const schema = (await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8')).replace(/--.*$/gm, '');
for (const statement of schema.split(';').filter((s) => s.trim())) await sql.query(statement);
await sql`insert into files (name, data) values ('guide', decode(${pdf.toString('base64')}, 'base64'))
  on conflict (name) do update set data = excluded.data`;
console.log(`Tables ready, guide stored (${pdf.length} bytes).`);
