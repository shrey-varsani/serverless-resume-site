const fs = require('fs');
const path = require('path');

const COUNT_FILE = path.join(__dirname, 'count.json');

const HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
};

async function handler() {
  try {
    const raw = await fs.promises.readFile(COUNT_FILE, 'utf8');
    const data = JSON.parse(raw);

    if (typeof data.count !== 'number') {
      throw new Error('count.json must contain a numeric "count" field');
    }

    const updated = { count: data.count + 1 };

    await fs.promises.writeFile(
      COUNT_FILE,
      JSON.stringify(updated, null, 2) + '\n',
      'utf8'
    );

    return {
      statusCode: 200,
      headers: HEADERS,
      body: JSON.stringify(updated),
    };
  } catch (err) {
    console.error('Failed to update visitor count:', err.message);

    return {
      statusCode: 500,
      headers: HEADERS,
      body: JSON.stringify({ error: 'Internal server error: unable to update visitor count' }),
    };
  }
}

module.exports = { handler };
