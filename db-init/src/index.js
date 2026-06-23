const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

require("dotenv").config({ quiet: true });

const client = new Client({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
});

(async () => {
  try {
    await client.connect();

    const forceInit = process.env.DB_FORCE_INIT === "true";
    if (forceInit) {
      console.log("Force init flag is set, resetting the database..");
    } else {
      const result = await client.query(
        `
        SELECT EXISTS (
          SELECT 1 
          FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = '_init'
        )
        `,
      );

      if (result.rows[0].exists) {
        console.log("Database already initialized. Skipping.");
        return;
      }
    }

    await client.query("BEGIN");

    try {
      console.log("Applying DB schema..");

      const schema = readFile("./schema.sql");
      await client.query(schema);

      console.log("Inserting states data..");

      const states = JSON.parse(readFile("./seed/usa-states/USA-states.json"));

      for (const state of states) {
        const stateResult = await client.query(
          `
        INSERT INTO states (state, counties, population)
        VALUES ($1, $2, $3)
        RETURNING id
      `,
          [state.state, state.counties, state.population],
        );

        const stateId = stateResult.rows[0].id;

        const counties = JSON.parse(
          readFile(`./seed/states/${state.state}.json`),
        );

        for (const county of counties) {
          await client.query(
            `
          INSERT INTO counties (state_id, county, population)
          VALUES ($1, $2, $3)
        `,
            [stateId, county.county, county.population],
          );
        }

        console.log(`Inserted ${state.state} ${counties.length} counties.`);
      }

      await client.query(`CREATE TABLE IF NOT EXISTS _init ()`);

      await client.query("COMMIT");

      console.log("Initalization complete");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    }
  } catch (err) {
    console.log(err);
  } finally {
    client.end();
  }
})();

function readFile(file) {
  return fs.readFileSync(path.join(__dirname, file), "utf8");
}
