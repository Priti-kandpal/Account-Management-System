router.post("/signup", async (req, res) => {

const { name, email, password } = req.body;

if (!name || !email || !password) {
return res.status(400).json({ message: "All fields required" });
}

try {

const { data: existingUser } = await supabase
.from("users")
.select("*")
.eq("email", email)
.single();

if (existingUser) {
return res.status(400).json({ message: "Email already exists" });
}

const { data, error } = await supabase
.from("users")
.insert([{ name, email, password, balance: 0 }]);

if (error) throw error;

res.json({ message: "Signup successful" });

} catch (error) {

res.status(500).json({ message: error.message });

}

});