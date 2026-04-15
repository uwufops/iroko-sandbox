'use strict';

require('dotenv').config({ quiet: true });
const crypto = require('crypto');
const https = require('https');
const readline = require('readline');

const SECRET = process.env.NODE_ENV === 'production' ? process.env.SECRET_PROD : process.env.SECRET_DEV;
const ENDPOINT_HOST = 'api.irokoai.ng';
const ENDPOINT_PATH = '/api/v1/channels/viamo';
const SUBSCRIBER_PHONE = process.env.SUBSCRIBER_PHONE;

const session_id = `viamo-sess-${Date.now()}`;

function sendMessage(input_text) {
  return new Promise((resolve, reject) => {
    const payload = {
      session_id,
      subscriber_phone: SUBSCRIBER_PHONE,
      channel: 'ivrs',
      input_text,
    };

    const body = JSON.stringify(payload);
    const signature = crypto.createHmac('sha256', SECRET).update(body, 'utf8').digest('hex');

    const options = {
      hostname: ENDPOINT_HOST,
      path: ENDPOINT_PATH,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'X-Viamo-Signature': signature,
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body: data, request: payload }));
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log(`Session ID: ${session_id}\nEnvironment: ${process.env.NODE_ENV}\n----\n`);

  const ask = () => {
    rl.question('User: ', async (input) => {
      input = input.trim();
      if (!input) return ask();

      try {
        const { status, body, request } = await sendMessage(input);
        console.log(`Request: ${JSON.stringify(request)}`);

        if (status === 200) {
          try {
            const parsed = JSON.parse(body);
            const reply = parsed.response ?? parsed.message ?? parsed.text ?? JSON.stringify(parsed, null, 2);
            console.log(`AI: ${reply}\n`);
          } catch {
            console.log(`AI: ${body}\n`);
          }
        } else {
          console.log(`[HTTP ${status}] ${body}\n`);
        }
      } catch (err) {
        console.error(`Error: ${err.message}\n`);
      }

      ask();
    });
  };

  rl.on('close', () => { console.log('\nSession ended.'); process.exit(0); });
  ask();
}

main();
