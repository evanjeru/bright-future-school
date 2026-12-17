const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
let admissions = [];
let messages = [];
function page(title, body) {
  return `<body style="font-family:Arial;margin:0;background:#f8fafc">
  <div style="background:#1e40af;color:white;padding:15px;text-align:center">
  <h1 style="margin:0">🏫 Bright Future School</h1>
  <p style="margin:5px">Learning Today, Leading Tomorrow</p>
  <a href="/" style="color:white;margin:8px">Home</a>
  <a href="/about" style="color:white;margin:8px">About</a>
  <a href="/admissions" style="color:white;margin:8px">Admissions</a>
  <a href="/results" style="color:white;margin:8px">Results</a>
  <a href="/contact" style="color:white;margin:8px">Contact</a>
  </div><div style="max-width:700px;margin:auto;padding:20px;background:white;min-height:400px">
  <h2 style="color:#1e40af">${title}</h2>${body}</div>
  <div style="text-align:center;padding:15px;color:#666">© 2026 Bright Future School | Rongai, Kenya | 0712 345 678</div></body>`;
}
app.get("/", (req, res) => {
  res.send(page("Welcome to Bright Future School", `
 <img src="https://images.unsplash.com/photo-158058293207aed93b7b?w=900"style="width:100;border-radius:15px"> <p>We offer CBC classes from Playgroup to Grade 9. Safe, caring teachers, computer lab, sports and talent nurturing.</p>
  <h3>📢 Latest News</h3>
  <p>✅ Admissions for January 2027 Now Open!<br>✅ End Term Exams start next week<br>✅ Sports Day - Every Friday</p>
  <a href="/admissions" style="background:#1e40af;color:white;padding:12px 20px;text-decoration:none;border-radius:8px;display:inline-block">Apply Now</a>
  <a href="/results" style="background:#16a34a;color:white;padding:12px 20px;text-decoration:none;border-radius:8px;display:inline-block;margin-left:10px">Check Results</a>
  `));
});
app.get("/about", (req, res) => {
  res.send(page("About Us", `<p><b>Mission:</b> To nurture confident, disciplined and digital-ready learners.</p><p><b>We Offer:</b><br>• CBC - Playgroup to Grade 9<br>• Computer Studies & Coding<br>• Sports, Music & Art<br>• Lunch & Transport Available</p><p><b>School Hours:</b> Mon - Fri, 7:30am - 4:00pm</p>`));
});
app.get("/admissions", (req, res) => {
  res.send(page("Admissions Form", `
  <form action="/admissions" method="POST">
  <input name="parent" placeholder="Parent Name" required style="padding:10px;width:90%;margin:5px"><br>
  <input name="child" placeholder="Child Name" required style="padding:10px;width:90%;margin:5px"><br>
  <input name="grade" placeholder="Class e.g Grade 4" required style="padding:10px;width:90%;margin:5px"><br>
  <input name="phone" placeholder="Parent Phone e.g 0712345678" required style="padding:10px;width:90%;margin:5px"><br>
  <button style="background:#16a34a;color:white;padding:12px 25px;border:none;border-radius:8px">Submit Application</button>
  </form><p>Total Applications: ${admissions.length}</p>`));
});
app.post("/admissions", (req, res) => {
  admissions.push(req.body);
  res.send(page("Application Received! ✅", `<h3>Thank you ${req.body.parent}!</h3><p>Application for <b>${req.body.child}</b> to join <b>${req.body.grade}</b> received.</p><p>We will call you on ${req.body.phone} soon.</p><a href="/">Go Home</a>`));
});
app.get("/results", (req, res) => {
  res.send(page("Check Results", `
  <form action="/results" method="POST">
  <input name="name" placeholder="Student Name" required style="padding:10px;width:90%;margin:5px"><br>
  <input name="adm" placeholder="Admission No e.g 123" required style="padding:10px;width:90%;margin:5px"><br>
  <button style="background:#1e40af;color:white;padding:12px 25px;border:none;border-radius:8px">Check Results</button>
  </form><p>Try: Any name + Any number - demo results will show!</p>`));
});
app.post("/results", (req, res) => {
  res.send(page("Results for " + req.body.name, `<p>Admission No: ${req.body.adm}</p><p>Maths: 78 - B+<br>English: 82 - A-<br>Science: 75 - B+<br>Kiswahili: 80 - A-<br><b>Mean: 78.7 - B+</b></p><p>Teacher Comment: Good work! Keep it up! 🌟</p><a href="/results">Check Another</a>`));
});
app.get("/contact", (req, res) => {
  res.send(page("Contact Us", `
  <p>📍 Rongai, Kajiado County<br>📞 0712 345 678<br>📧 info@brightfuture.ac.ke</p>
  <form action="/contact" method="POST">
  <input name="name" placeholder="Your Name" required style="padding:10px;width:90%;margin:5px"><br>
  <textarea name="msg" placeholder="Your Message" required style="padding:10px;width:90%;height:80px;margin:5px"></textarea><br>
  <button style="background:#1e40af;color:white;padding:12px 25px;border:none;border-radius:8px">Send Message</button>
  </form>`));
});
app.post("/contact", (req, res) => {
  messages.push(req.body);
  res.send(page("Message Sent! ✅", `<p>Thank you ${req.body.name}! We have received your message and will reply soon.</p><a href="/">Go Home</a>`));
});
const PORT =process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on " + PORT));
