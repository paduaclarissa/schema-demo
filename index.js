const mongoose = require('mongoose');

const dbURI = 'mongodb://127.0.0.1:27017/schema-demo';

mongoose.connect(dbURI)
    .then(() => console.log("✅ Database Connected"))
    .catch((err) => console.log("❌ Connection Error:", err));

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    age: Number
});

const User = mongoose.model('User', userSchema);

const runLab = async () => {
    try {
        
        const newUser = new User({
            name: "Juan Dela Cruz",
            email: "juan@example.ph",
            age: 21
        });

        const savedUser = await newUser.save();
        console.log("💾 Data Inserted Successfully:", savedUser);

        const allUsers = await User.find();
        console.log("🔍 All Records in Database:", allUsers);

        mongoose.connection.close();
    } catch (error) {
        console.error("🔥 Error:", error);
    }
};

runLab();