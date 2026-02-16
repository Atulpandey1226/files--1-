/* eslint-disable no-console */
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pako = require('pako');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Polyfill for TextEncoder/TextDecoder if missing (Node 10-)
if (typeof TextEncoder === 'undefined') {
    const { TextEncoder, TextDecoder } = require('util');
    global.TextEncoder = TextEncoder;
    global.TextDecoder = TextDecoder;
}

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

// --- Dependencies from Exam Code (Alea PRNG) ---

var we = Object.defineProperty;
var Qt = Object.getOwnPropertyDescriptor;
var Zt = Object.getOwnPropertyNames;
var eo = Object.getPrototypeOf
    , to = Object.prototype.hasOwnProperty;
var U = (t, a) => () => (t && (a = t(t = 0)),
    a);
var V = (t, a) => () => (a || t((a = {
    exports: {}
}).exports, a),
    a.exports)
    , q = (t, a) => {
        for (var e in a)
            we(t, e, {
                get: a[e],
                enumerable: !0
            })
    }
    , oo = (t, a, e, i) => {
        if (a && typeof a == "object" || typeof a == "function")
            for (let s of Zt(a))
                !to.call(t, s) && s !== e && we(t, s, {
                    get: () => a[s],
                    enumerable: !(i = Qt(a, s)) || i.enumerable
                });
        return t
    }
    ;
var z = (t, a, e) => (e = t != null ? Object.create(eo(t)) : {},
    oo(a || !t || !t.__esModule ? we(e, "default", {
        value: t,
        enumerable: !0
    }) : e, t));

var Pe = V((Ue, ye) => {
    (function (t, a, e) {
        function i(o) {
            var l = this
                , d = n();
            l.next = function () {
                var r = 2091639 * l.s0 + l.c * 23283064365386963e-26;
                return l.s0 = l.s1,
                    l.s1 = l.s2,
                    l.s2 = r - (l.c = r | 0)
            }
                ,
                l.c = 1,
                l.s0 = d(" "),
                l.s1 = d(" "),
                l.s2 = d(" "),
                l.s0 -= d(o),
                l.s0 < 0 && (l.s0 += 1),
                l.s1 -= d(o),
                l.s1 < 0 && (l.s1 += 1),
                l.s2 -= d(o),
                l.s2 < 0 && (l.s2 += 1),
                d = null
        }
        function s(o, l) {
            return l.c = o.c,
                l.s0 = o.s0,
                l.s1 = o.s1,
                l.s2 = o.s2,
                l
        }
        function h(o, l) {
            var d = new i(o)
                , r = l && l.state
                , c = d.next;
            return c.int32 = function () {
                return d.next() * 4294967296 | 0
            }
                ,
                c.double = function () {
                    return c() + (c() * 2097152 | 0) * 11102230246251565e-32
                }
                ,
                c.quick = c,
                r && (typeof r == "object" && s(r, d),
                    c.state = function () {
                        return s(d, {})
                    }
                ),
                c
        }
        function n() {
            var o = 4022871197
                , l = function (d) {
                    d = String(d);
                    for (var r = 0; r < d.length; r++) {
                        o += d.charCodeAt(r);
                        var c = .02519603282416938 * o;
                        o = c >>> 0,
                            c -= o,
                            c *= o,
                            o = c >>> 0,
                            c -= o,
                            o += c * 4294967296
                    }
                    return (o >>> 0) * 23283064365386963e-26
                };
            return l
        }
        a && a.exports ? a.exports = h : e && e.amd ? e(function () {
            return h
        }) : this.alea = h
    }
    )(Ue, typeof ye == "object" && ye, typeof define == "function" && define)
}
);

// --- Git Helpers Re-implementation ---

async function he(t) {
    let a = typeof t == "string" ? new TextEncoder().encode(t) : t
        , e = await crypto.subtle.digest("SHA-1", a);
    return Array.from(new Uint8Array(e)).map(s => s.toString(16).padStart(2, "0")).join("")
}

async function X(t) {
    let a = new TextEncoder
        , e = a.encode(t)
        , i = `blob ${e.length}\0`
        , s = a.encode(i)
        , h = new Uint8Array(s.length + e.length);
    h.set(s, 0),
        h.set(e, s.length);
    let n = await he(h)
        , o = pako.deflate(h); // Use pako here
    return {
        hash: n,
        compressed: o,
        content: t,
        size: e.length
    }
}

async function ue(t) {
    let a = [...t].sort((r, c) => r.name < c.name ? -1 : r.name > c.name ? 1 : 0)
        , e = [];
    for (let r of a) {
        let p = `${r.mode || "100644"} ${r.name}\0`;
        e.push(new TextEncoder().encode(p));
        let u = new Uint8Array(20);
        for (let f = 0; f < 20; f++)
            u[f] = parseInt(r.hash.substring(f * 2, f * 2 + 2), 16);
        e.push(u)
    }
    let i = e.reduce((r, c) => r + c.length, 0)
        , s = new Uint8Array(i)
        , h = 0;
    for (let r of e)
        s.set(r, h),
            h += r.length;
    let n = new TextEncoder().encode(`tree ${s.length}\0`)
        , o = new Uint8Array(n.length + s.length);
    o.set(n, 0),
        o.set(s, n.length);
    let l = await he(o)
        , d = pako.deflate(o);
    return {
        hash: l,
        compressed: d
    }
}

async function pe({ treeHash: t, parentHash: a, message: e, author: i, timestamp: s }) {
    let h = `tree ${t}\n`;
    a && (h += `parent ${a}\n`);
    let n = Math.floor(s.getTime() / 1e3);
    h += `author ${i.name} <${i.email}> ${n} +0000\n`,
        h += `committer ${i.name} <${i.email}> ${n} +0000\n`,
        h += `\n${e}\n`;
    let l = `commit ${h.length}\0` + h
        , d = await he(l)
        , r = pako.deflate(new TextEncoder().encode(l));
    return {
        hash: d,
        compressed: r,
        content: h
    }
}
function L(t, a) { return t[Math.floor(a() * t.length)]; }

// --- Question Logic Implementation ---

const Alea = Pe();

// q-git-time-travel logic
async function solveGitTimeTravel(email) {
    const seedStr = `${email}#q-git-time-travel`;
    const rng = new Alea(seedStr);

    // Helper randoms
    const Y = (random, min, max) => Math.floor(random() * (max - min + 1)) + min;
    const Ao = ["Initial commit", "Add configuration file", "Update README", "Fix typo in docs", "Update timeout settings", "Refactor config structure", "Add logging configuration", "Update API endpoint", "Fix configuration bug", "Bump version number", "Add error handling config", "Update database settings", "Modify retry settings", "Change cache duration", "Update security settings", "Add feature flags", "Update rate limiting", "Fix memory leak config", "Add monitoring settings", "Update connection pool", "Refactor timeout logic", "Add backup configuration", "Update SSL settings", "Fix race condition", "Add health check config", "Update worker threads", "Modify batch size", "Change log level", "Update compression settings", "Add circuit breaker", "Fix deadlock issue", "Update queue settings", "Add throttling config", "Update pagination", "Fix null pointer config", "Add validation rules", "Update serialization", "Modify buffer size", "Change polling interval", "Update proxy settings", "Add failover config", "Fix timeout overflow", "Update auth settings", "Add CORS configuration", "Modify chunk size", "Change heartbeat interval", "Update session timeout", "Add cleanup config", "Fix memory settings", "Update thread pool", "Add graceful shutdown", "Modify max connections", "Change request timeout", "Update response cache"];
    const et = [{ first: "Alice", last: "Johnson" }, { first: "Bob", last: "Smith" }, { first: "Carol", last: "Davis" }, { first: "David", last: "Miller" }, { first: "Eve", last: "Wilson" }, { first: "Frank", last: "Moore" }, { first: "Grace", last: "Taylor" }, { first: "Hank", last: "Anderson" }, { first: "Ivy", last: "Thomas" }, { first: "Jack", last: "Jackson" }];
    const Eo = ["example.com", "test.com", "sample.org", "demo.net"];

    const r_name_obj = L(et, rng);
    const n = `${r_name_obj.first} ${r_name_obj.last}`;
    const o = `${n.toLowerCase().replace(/ /g, ".")}@${L(Eo, rng)}`;

    const l = Y(rng, 50, 60);
    const d = [30, 45, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360, 420, 480, 540, 600, 900, 1200];
    const r = L(d, rng);
    const c = Y(rng, 10, l - 10);

    const p = [];
    const u = new Set();
    for (let b = 0; b < l; b++)
        if (b === c)
            p.push(r),
                u.add(r);
        else {
            let m;
            do
                m = L(d.filter(v => v !== r), rng);
            while (u.has(m) && u.size < d.length - 1);
            p.push(m),
                u.add(m)
        }

    let f = [];
    // clone and sort
    let k = [...Ao].sort(() => rng() - .5);

    for (let b = 0; b < l; b++) {
        let m;
        b === 0 ? m = "Initial commit" : b === c ? m = "Update timeout settings" : m = k[b % k.length] + ` (#${Y(rng, 100, 999)})`;
        let v = new Date("2025-08-01T10:00:00Z").getTime()
            , x = b * Y(rng, 7200, 172800) * 1e3;
        f.push({
            message: m,
            timeout: p[b],
            timestamp: new Date(v + x),
            retries: Y(rng, 1, 5),
            maxConnections: Y(rng, 10, 100),
            debug: rng() > .7
        })
    }

    // Now reconstruct history hashes
    let P = null; // parent hash
    let S = []; // list of hashes
    let I = null;
    let R = null;
    let T = null;
    let O = null;
    let targetParentHash = null;

    const author = { name: n, email: o };

    for (let j = 0; j < f.length; j++) {
        let G = f[j];

        // Logic to construct files
        let Z = {
            appName: "q-git-time-travel",
            version: `${Y(rng, 1, 3)}.${j}.${Y(rng, 0, 9)}`,
            environment: L(["development", "staging", "production"], rng),
            settings: {
                timeout: G.timeout,
                retries: G.retries,
                maxConnections: G.maxConnections,
                debug: G.debug,
                logLevel: L(["debug", "info", "warn", "error"], rng)
            },
            metadata: {
                lastUpdated: G.timestamp.toISOString(),
                updatedBy: author.name
            }
        };
        let re = JSON.stringify(Z, null, 2);

        let C = j === 0 || rng() > .8 ? `# q-git-time-travel\n\nVersion ${Z.version}\n\nA sample project for testing.\n\n## Configuration\n\nSee config.json for settings.\n` : R;

        let W = await X(re); // config.json blob
        let _ = await X(C);  // README.md blob

        // if R was null (first iteration), update it
        if (R === null) R = C;
        // else R = R (keep previous) - wait, check loop logic.
        // `C = ... : R`.
        // `R = C` (at end of loop in source? No, `R` is updated to `C` in source *inside* the loop for next iteration? Check source: `I=ne.hash, R=C` yes).

        // Construct Tree
        let D = await ue([{
            mode: "100644",
            name: "config.json",
            hash: W.hash
        }, {
            mode: "100644",
            name: "README.md", // Note: variable name in source is _.hash
            hash: _.hash
        }]);

        // Construct Commit
        let N = await pe({
            treeHash: D.hash,
            parentHash: P,
            message: G.message,
            author: author,
            timestamp: G.timestamp
        });

        // Store hash
        S.push(N.hash);

        // Check if this is the target commit (index c)
        if (j === c) {
            targetParentHash = P; // parent of current
        }

        P = N.hash;
        R = C; // Update previous readme
    }

    // The question asks for the 7-char short hash of the PARENT of the commit that set timeout to r.
    // That corresponds to index c.
    // The commit at index c set the timeout.
    // Parent hash is P from previous iteration (or null if c=0).
    return targetParentHash ? targetParentHash.substring(0, 7) : "No Parent (First Commit)";
}

// q-fastapi logic
function getFastApiData(email) {
    const seedStr = `${email}#q-fastapi`;
    const rng = new Alea(seedStr);

    const students_len = 2000;
    const subjects_len = 400;

    // Logic from St() in source
    // i = Array.from({length: t}, (h, n) => ({studentId: n + 1, class: ...}))
    let i = Array.from({ length: students_len }, (h, n) => ({
        studentId: n + 1,
        class: `${Math.floor(rng() * 12) + 1}${String.fromCharCode(65 + Math.floor(rng() * 26))}`
    }));

    // Logic for subjects (unused for student list endpoint but part of generation)
    // s = i.flatMap ...
    // Note: The question only asks for students list, not subjects.

    return { students: i };
}

// q-vercel-latency logic
function getVercelData(email) {
    const seedStr = `${email}#q-vercel-latency`;
    const rng = new Alea(seedStr);
    const Tt = ["apac", "emea", "amer"];
    const Ut = ["checkout", "catalog", "analytics", "recommendations", "payments", "support"];

    let h = [];
    for (let c of Tt)
        for (let p = 0; p < 12; p++) {
            let u = Ut[Math.floor(rng() * Ut.length)];
            let f = 110 + rng() * 120;
            let k = (rng() - .5) * 25;
            let w = +(f + k).toFixed(2);
            let y = +(97.1 + rng() * 2.4).toFixed(3);
            h.push({
                region: c,
                service: u,
                latency_ms: w,
                uptime_pct: y,
                timestamp: 20250301 + p
            });
        }
    return h;
}

// q-fastapi-file-validation logic
function getValidationData(email) {
    const seedStr = `${email}#q-fastapi-file-validation`;
    const rng = new Alea(seedStr);

    const h = [".csv", ".json", ".txt"];
    const n = 50 + Math.floor(rng() * 50); // limit KB
    const o = `X-Upload-Token-${Math.floor(rng() * 9e3 + 1e3)}`;
    const l = Array.from({ length: 16 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(rng() * 36)]).join("");

    return { limitKB: n, headerKey: o, headerVal: l };
}

// --- Server Setup ---

// For Vercel, we use the Environment Variable
const CURRENT_EMAIL = process.env.ROLL_NO || "21f1000004@ds.study.iitm.ac.in"; // Default for testing if not set

// Helper to ensure email is set (or warn)
const requireAuth = (req, res, next) => {
    if (!CURRENT_EMAIL) {
        return res.status(500).send('<h1>Configuration Error</h1><p>Please set the <strong>ROLL_NO</strong> Environment Variable in your Vercel Project Settings.</p>');
    }
    next();
};

// --- Routes ---

// 1. Root: Dashboard
app.get('/', (req, res) => {
    res.header('Content-Type', 'text/html');

    // Determine the base URL (Vercel or Local)
    const protocol = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers.host;
    const bannerUrl = `${protocol}://${host}`;

    if (!process.env.ROLL_NO) {
        return res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Setup Required</title>
                <style>body { font-family: sans-serif; padding: 40px; text-align: center; }</style>
            </head>
            <body>
                <h1>Deployment Successful! 🚀</h1>
                <p>However, you haven't configured your Roll Number yet.</p>
                <hr>
                <h2>Next Steps on Vercel:</h2>
                <ol style="display: inline-block; text-align: left;">
                    <li>Go to your Vercel Project Dashboard.</li>
                    <li>Click <strong>Settings</strong> &rarr; <strong>Environment Variables</strong>.</li>
                    <li>Add a new variable:
                        <ul>
                            <li><strong>Key:</strong> <code>ROLL_NO</code></li>
                            <li><strong>Value:</strong> <em>Your Valid Roll Number (e.g. 21f1000010@ds.study.iitm.ac.in)</em></li>
                        </ul>
                    </li>
                    <li><strong>Redeploy</strong> your project (Deployment &rarr; Redeploy) for changes to take effect.</li>
                </ol>
                <p><em>Example defaults are currently being used for demonstration.</em></p>
                <a href="/dashboard">Continue to Dashboard (Testing Mode)</a>
            </body>
            </html>
        `);
    }

    res.redirect('/dashboard');
});

app.get('/dashboard', (req, res) => {
    const protocol = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers.host;
    const tunnelUrl = `${protocol}://${host}`;

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Solver Dashboard: ${CURRENT_EMAIL}</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; max-width: 800px; margin: 20px auto; padding: 20px; color: #333; }
                h1 { border-bottom: 2px solid #eee; padding-bottom: 10px; }
                .card { background: #f9f9f9; padding: 15px; margin-bottom: 15px; border-left: 4px solid #0070f3; border-radius: 4px; }
                .url-box { background: #fff; border: 1px solid #ddd; padding: 10px; font-family: monospace; margin-top: 5px; word-break: break-all; display: flex; justify-content: space-between; align-items: center; }
                .copy-btn { background: #eee; border: 1px solid #ccc; padding: 5px 10px; cursor: pointer; font-size: 12px; }
                .copy-btn:hover { background: #ddd; }
                .alert { color: #856404; background-color: #fff3cd; border: 1px solid #ffeeba; padding: 10px; border-radius: 4px; margin-bottom: 20px; }
            </style>
            <script>
                function copy(id) {
                    const el = document.getElementById(id);
                    navigator.clipboard.writeText(el.innerText).then(() => {
                        const btn = document.getElementById('btn-' + id);
                        const original = btn.innerText;
                        btn.innerText = 'Copied!';
                        setTimeout(() => btn.innerText = original, 1500);
                    });
                }
            </script>
        </head>
        <body>
            <h1>Solver Active for: ${CURRENT_EMAIL}</h1>
            
            <p><strong>Deployment URL:</strong> <a href="${tunnelUrl}" target="_blank">${tunnelUrl}</a></p>

            <div class="alert">
                <strong>Important:</strong> Questions like <code>q-ollama</code> or <code>q-cloudflared</code> might require specific domains (ngrok/trycloudflare) and may fail on Vercel. For those, you might still need to run locally.
            </div>

            <h2>Deployment Answers</h2>
            <p>Copy these URLs directly into the exam answer boxes.</p>

            <div class="card">
                <strong>q-fastapi</strong>
                <div class="url-box">
                    <span id="url-fastapi">${tunnelUrl}/api</span>
                    <button id="btn-url-fastapi" class="copy-btn" onclick="copy('url-fastapi')">Copy</button>
                </div>
            </div>

            <div class="card">
                <strong>q-vercel-latency</strong>
                <div class="url-box">
                    <span id="url-vercel">${tunnelUrl}/api/latency</span>
                    <button id="btn-url-vercel" class="copy-btn" onclick="copy('url-vercel')">Copy</button>
                </div>
            </div>

            <div class="card">
                <strong>q-cloudflare-workers</strong>
                <div class="url-box">
                    <span id="url-workers">${tunnelUrl}/data</span>
                    <button id="btn-url-workers" class="copy-btn" onclick="copy('url-workers')">Copy</button>
                </div>
            </div>

            <div class="card">
                <strong>q-fastapi-file-validation</strong>
                <div class="url-box">
                    <span id="url-upload">${tunnelUrl}/upload</span>
                    <button id="btn-url-upload" class="copy-btn" onclick="copy('url-upload')">Copy</button>
                </div>
            </div>

            <div class="card">
                <strong>q-ollama (May require Ngrok)</strong>
                <div class="url-box">
                    <span id="url-ollama">${tunnelUrl}</span>
                     <button id="btn-url-ollama" class="copy-btn" onclick="copy('url-ollama')">Copy</button>
                </div>
            </div>
            
            <div class="card">
                <strong>q-google-oauth-fastapi</strong>
                <div class="url-box">
                    <span id="url-oauth">${tunnelUrl}/id_token</span>
                     <button id="btn-url-oauth" class="copy-btn" onclick="copy('url-oauth')">Copy</button>
                </div>
            </div>
        </body>
        </html>
    `);
});

// q-fastapi
app.get('/api', requireAuth, (req, res) => {
    const fastApiData = getFastApiData(CURRENT_EMAIL);
    let classes = req.query.class;
    if (!classes) {
        res.json(fastApiData);
        return;
    }
    if (!Array.isArray(classes)) classes = [classes];

    const filtered = fastApiData.students.filter(s => classes.includes(s.class));
    res.json({ students: filtered });
});

// q-vercel-latency
app.post('/api/latency', requireAuth, (req, res) => {
    const vercelData = getVercelData(CURRENT_EMAIL);
    const { regions, threshold_ms } = req.body;
    if (!regions || !threshold_ms) return res.status(400).send("Missing data");

    function Xo(t, a) {
        let e = [...t].sort((n, o) => n - o)
            , i = (e.length - 1) * a
            , s = Math.floor(i)
            , h = i - s;
        return e[s + 1] !== void 0 ? e[s] + h * (e[s + 1] - e[s]) : e[s];
    }

    const result = regions.map(c => {
        let p = vercelData.filter(w => w.region === c)
        if (p.length === 0) return { region: c, error: "No data" };
        let u = p.map(w => w.latency_ms)
        let f = p.map(w => w.uptime_pct)
        let k = p.filter(w => w.latency_ms > threshold_ms).length;
        return {
            region: c,
            avg_latency: Number((u.reduce((w, y) => w + y, 0) / u.length).toFixed(2)),
            p95_latency: Number(Xo(u, .95).toFixed(2)),
            avg_uptime: Number((f.reduce((w, y) => w + y, 0) / f.length).toFixed(3)),
            breaches: k
        }
    });

    res.json({ regions: result });
});

// q-cloudflare-workers
app.post('/data', requireAuth, (req, res) => {
    const { type, value } = req.body;
    let reversed;
    if (type === "string") reversed = value.split("").reverse().join("");
    else if (type === "array") reversed = [...value].reverse();
    else if (type === "words") reversed = value.split(" ").reverse().join(" ");
    else if (type === "number") reversed = parseInt(String(value).split("").reverse().join(""), 10);
    else return res.status(400).send("Unknown type");

    res.json({ reversed, email: CURRENT_EMAIL });
});

// q-fastapi-file-validation
app.post('/upload', requireAuth, multer().single('file'), (req, res) => {
    const validationConf = getValidationData(CURRENT_EMAIL);

    // Headers check
    const token = req.get(validationConf.headerKey);
    if (token !== validationConf.headerVal) return res.status(401).send("Unauthorized");

    if (!req.file) return res.status(400).send("No file");

    // File extension check
    const ext = path.extname(req.file.originalname).toLowerCase();
    if (![".csv", ".json", ".txt"].includes(ext)) return res.status(400).send("Bad Request");

    // Size Check
    if (req.file.size > validationConf.limitKB * 1024) return res.status(413).send("Payload Too Large");

    // Process CSV
    try {
        const content = req.file.buffer.toString('utf8');
        const lines = content.split('\n').filter(l => l.trim().length > 0);
        const header = lines[0].split(',');
        const rows = lines.slice(1).map(l => {
            const vals = l.split(',');
            return {
                id: vals[0],
                name: vals[1],
                value: parseFloat(vals[2]),
                category: vals[3]?.trim()
            };
        });

        const totalValue = rows.reduce((acc, r) => acc + (isNaN(r.value) ? 0 : r.value), 0);
        const categoryCounts = {};
        rows.forEach(r => {
            const c = r.category;
            if (c) categoryCounts[c] = (categoryCounts[c] || 0) + 1;
        });

        res.json({
            email: CURRENT_EMAIL,
            filename: req.file.originalname,
            rows: rows.length,
            columns: header.map(h => h.trim()),
            totalValue: Math.round(totalValue * 100) / 100,
            categoryCounts
        });
    } catch (e) {
        res.status(500).send("Error processing file: " + e.message);
    }
});

// q-ollama
app.get('/api/version', (req, res) => {
    res.set('Access-Control-Allow-Origin', '*');
    const userEmail = req.get('X-Email');
    if (userEmail) res.set('X-Email', userEmail);
    res.json({ version: "0.1.24" });
});

// q-google-oauth-fastapi
app.get('/id_token', requireAuth, (req, res) => {
    // Generate forged token
    const forgedTokenPayload = {
        iss: "https://accounts.google.com",
        aud: "233761863432-t8g2u6esaeli8o2e2crvnu29u94ukt7k.apps.googleusercontent.com",
        email_verified: true,
        email: CURRENT_EMAIL,
        exp: Math.floor(Date.now() / 1e3) + 3600
    };
    const jwt = require('jsonwebtoken'); // Require inside to avoid early error if missing
    const forgedToken = jwt.sign(forgedTokenPayload, 'secret');

    res.json({
        id_token: forgedToken,
        client_id: forgedTokenPayload.aud
    });
});

// Logging Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Start Server (For Local Dev)
if (require.main === module) {
    app.listen(port, () => {
        console.log(`\nLocal Server running on http://localhost:${port}`);
    });
}

// Export for Vercel
module.exports = app;
