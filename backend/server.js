const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json({ limit: '10kb' }));

// Reject malformed JSON bodies instead of letting them crash the process.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ message: 'Invalid request body.' });
  }
  next(err);
});

// Allow-list: letters, numbers, spaces, underscore, hyphen, 1-50 chars.
// Mirrors the frontend check, but enforced independently since client-side
// validation can be bypassed (OWASP Proactive Controls 2024, C3).
const SEARCH_TERM_REGEX = /^[A-Za-z0-9 _-]{1,50}$/;

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.post('/api/search', async (req, res) => {
  const search = req.body && typeof req.body.search === 'string' ? req.body.search.trim() : '';

  if (!SEARCH_TERM_REGEX.test(search)) {
    return res.status(400).json({ message: 'Invalid search term.' });
  }

  try {
    // Table name is all-digits so it must stay backtick-quoted; the value
    // itself is parameterized to avoid SQL injection regardless.
    await pool.execute(
      'INSERT INTO `2401628` (search_query, query_time) VALUES (?, NOW())',
      [search]
    );
  } catch (err) {
    console.error('Failed to log search query:', err.message);
  }

  res.status(200).json({ message: `Showing results for: ${search}` });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Backend listening on port ${port}`));
