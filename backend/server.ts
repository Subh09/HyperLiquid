import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config(); // Load variables from .env

const app = express();
const PORT = process.env.APP_PORT ?? 8000;

const HLNAMES_API_KEY = process.env.HLNAMES_API_KEY!;
const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_KEY = process.env.SUPABASE_KEY!;

// CORS middleware to allow cross-origin requests
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());

async function getHLNameDetails(domain: string) {
  const hashRes = await fetch(
    `https://api.hlnames.xyz/utils/namehash/${encodeURIComponent(domain)}`,
    {
      headers: {
        accept: "application/json",
        "X-API-Key": HLNAMES_API_KEY,
      },
    }
  );

  if (!hashRes.ok) throw new Error(`NameHash API error ${hashRes.status}`);

  const { nameHash } = (await hashRes.json()) as { nameHash: string };

  const detailsRes = await fetch(
    `${SUPABASE_URL}/rest/v1/mainnet_names?select=*&namehash=eq.${encodeURIComponent(nameHash)}`,
    {
      headers: {
        accept: "application/vnd.pgrst.object+json",
        apikey: SUPABASE_KEY,
        authorization: `Bearer ${SUPABASE_KEY}`,
        "accept-profile": "public",
      },
    }
  );

  if (!detailsRes.ok) throw new Error(`Supabase API error ${detailsRes.status}`);
  return detailsRes.json();
}

app.get("/hlname/:domain", async (req, res) => {
  try {
    const info = await getHLNameDetails(req.params.domain);
    res.json(info);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch HLName details" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
    




// import express, { Request, Response } from "express";
// import dotenv from "dotenv";
// import fetch from "node-fetch";

// dotenv.config(); // Load variables from .env file

// /**
//  * A type-safe function to load and validate environment variables.
//  * It ensures that the returned configuration object has only strings,
//  * satisfying TypeScript's type checker.
//  */
// function getAppConfig() {
//   const { HLNAMES_API_KEY, SUPABASE_URL, SUPABASE_KEY, PORT } = process.env;

//   if (!HLNAMES_API_KEY || !SUPABASE_URL || !SUPABASE_KEY) {
//     console.error(
//       "FATAL ERROR: Missing required environment variables (HLNAMES_API_KEY, SUPABASE_URL, SUPABASE_KEY)."
//     );
//     console.error("Please ensure you have a .env file with all required values.");
//     process.exit(1);
//   }

//   return {
//     port:PORT || "8000",
//     hlnamesApiKey: HLNAMES_API_KEY,
//     supabaseUrl: SUPABASE_URL,
//     supabaseKey: SUPABASE_KEY,
//   };
// }

// const config = getAppConfig();

// // --- Helper Function ---
// async function getHLNameDetails(domain: string) {
//   const hashRes = await fetch(
//     `https://api.hlnames.xyz/utils/namehash/${encodeURIComponent(domain)}`,
//     {
//       headers: {
//         accept: "application/json",
//         "X-API-Key": config.hlnamesApiKey,
//       },
//     }
//   );

//   if (!hashRes.ok) {
//     const errorBody = await hashRes.text();
//     throw new Error(
//       `NameHash API error: ${hashRes.status} ${hashRes.statusText} - ${errorBody}`
//     );
//   }

//   const { nameHash } = (await hashRes.json()) as { nameHash: string };

//   // Validate that we actually received a nameHash from the first API call.
//   if (typeof nameHash !== 'string' || nameHash.length === 0) {
//     throw new Error('NameHash API did not return a valid nameHash.');
//   }

//   const detailsRes = await fetch(
//     `${config.supabaseUrl}/rest/v1/mainnet_names?select=*&namehash=eq.${encodeURIComponent(
//       nameHash
//     )}`,
//     {
//       headers: {
//         accept: "application/vnd.pgrst.object+json",
//         apikey: config.supabaseKey,
//         authorization: `Bearer ${config.supabaseKey}`,
//         "accept-profile": "public",
//       },
//     }
//   );

//   if (!detailsRes.ok) {
//     const errorBody = await detailsRes.text();
//     throw new Error(
//       `Supabase API error: ${detailsRes.status} ${detailsRes.statusText} - ${errorBody}`
//     );
//   }
//   return detailsRes.json();
// }

// // --- Express App Setup ---
// const app = express();
// app.use(express.json());

// // --- API Routes ---

// // Add a root route to confirm the server is running and provide usage info.
// app.get("/", (req: Request, res: Response) => {
//   res.status(200).json({
//     status: "ok",
//     message: "Server is running. Try accessing /hlname/:domain",
//     example: "/hlname/example.hns",
//   });
// });

// // --- API Routes ---
// app.get("/hlname/:domain", async (req: Request, res: Response) => {
//   try {
//     const { domain } = req.params;
//     // Add input validation for the domain parameter.
//     if (!domain || domain.trim() === "") {
//       return res.status(400).json({ error: "Domain parameter cannot be empty." });
//     }
//     const info = await getHLNameDetails(domain);
//     res.json(info);
//   } catch (err) {
//     const error = err as Error;
//     console.error(
//       `Error fetching details for ${req.params.domain}:`,
//       error.message
//     );
//     res
//       .status(500)
//       .json({ error: "Failed to fetch HLName details", details: error.message });
//   }
// });

// // --- Server Start ---
// app.listen(config.port, () => {
//   console.log(`🚀 Server running at http://localhost:${config.port}`);
// });
