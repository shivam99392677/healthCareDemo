const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Mock DB
const users = {
  "UI123": {
    name: "Shivam",
    mobile: "9999999999",
    policies: [
      { provider: "Govt Scheme", coverage: 500000 },
      { provider: "Private Insurance", coverage: 300000 }
    ]
  }
};

// APIs

app.post("/api/verify-uiid", (req, res) => {
  const { uiid } = req.body;
  res.json({ valid: !!users[uiid] });
});

app.get("/api/insurance/:uiid", (req, res) => {
  res.json({ policies: users[req.params.uiid]?.policies || [] });
});

app.post("/api/send-otp", (req, res) => {
  res.json({ message: "OTP sent (123456)" });
});

app.post("/api/verify-otp", (req, res) => {
  res.json({ consent: req.body.otp === "123456" });
});

app.post("/api/preauth", (req, res) => {
  const policies = users[req.body.uiid]?.policies || [];
  const best = policies.sort((a,b)=>b.coverage-a.coverage)[0];

  res.json({ approved: true, amount: best.coverage });
});

app.listen(5000, () => console.log("Server running"));