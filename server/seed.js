/**
 * DarshanEase – Seed Script
 * Seeds sample Temples and Darshan Slots into MongoDB
 * Run: node seed.js
 */

const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const Temple = require("./models/Temple");
const DarshanSlot = require("./models/DarshanSlot");

const temples = [
    {
        templeName: "Tirupati Balaji Temple",
        location: "Tirupati, Andhra Pradesh",
        darshanStartTime: "04:00 AM",
        darshanEndTime: "09:00 PM",
        description: "One of the most visited religious sites in the world, dedicated to Lord Venkateswara. Nestled in the hills of Tirumala.",
        image: ""
    },
    {
        templeName: "Kashi Vishwanath Temple",
        location: "Varanasi, Uttar Pradesh",
        darshanStartTime: "03:00 AM",
        darshanEndTime: "11:00 PM",
        description: "The holiest of all Shiva temples, situated on the western bank of the sacred Ganges river in Varanasi.",
        image: ""
    },
    {
        templeName: "Siddhivinayak Temple",
        location: "Mumbai, Maharashtra",
        darshanStartTime: "05:30 AM",
        darshanEndTime: "09:50 PM",
        description: "Dedicated to Lord Ganesha, this magnificent temple is one of Mumbai's most beloved spiritual landmarks.",
        image: ""
    },
    {
        templeName: "Golden Temple (Harmandir Sahib)",
        location: "Amritsar, Punjab",
        darshanStartTime: "02:00 AM",
        darshanEndTime: "11:00 PM",
        description: "The holiest shrine in Sikhism, its golden exterior reflects in the sacred sarovar (holy water tank).",
        image: ""
    },
    {
        templeName: "Meenakshi Amman Temple",
        location: "Madurai, Tamil Nadu",
        darshanStartTime: "05:00 AM",
        darshanEndTime: "09:30 PM",
        description: "A magnificent Dravidian-style temple dedicated to Goddess Meenakshi, adorned with thousands of colorful sculptures.",
        image: ""
    },
    {
        templeName: "Vaishno Devi Temple",
        location: "Katra, Jammu & Kashmir",
        darshanStartTime: "04:00 AM",
        darshanEndTime: "10:00 PM",
        description: "Located in the Trikuta Mountains, this cave shrine dedicated to Maa Vaishno Devi attracts millions of pilgrims each year.",
        image: ""
    }
];

// Generate slots for each temple — 5 slots over the next 5 days
function generateSlots(templeId) {
    const slotTemplates = [
        { startTime: "06:00 AM", endTime: "08:00 AM", price: 50, seats: 100 },
        { startTime: "09:00 AM", endTime: "11:00 AM", price: 75, seats: 80 },
        { startTime: "12:00 PM", endTime: "02:00 PM", price: 100, seats: 60 },
        { startTime: "03:00 PM", endTime: "05:00 PM", price: 75, seats: 80 },
        { startTime: "06:00 PM", endTime: "08:00 PM", price: 50, seats: 120 },
    ];

    const slots = [];
    const today = new Date();

    for (let day = 0; day < 7; day++) {
        const date = new Date(today);
        date.setDate(today.getDate() + day);
        date.setHours(0, 0, 0, 0);

        for (const tmpl of slotTemplates) {
            slots.push({
                temple: templeId,
                date,
                startTime: tmpl.startTime,
                endTime: tmpl.endTime,
                availableSeats: tmpl.seats,
                price: tmpl.price,
            });
        }
    }

    return slots;
}

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB Connected");

        // Clear existing data
        await Temple.deleteMany({});
        await DarshanSlot.deleteMany({});
        console.log("🗑  Cleared existing temples and slots");

        // Insert temples
        const createdTemples = await Temple.insertMany(temples);
        console.log(`🛕 Inserted ${createdTemples.length} temples`);

        // Insert slots for each temple
        let totalSlots = 0;
        for (const temple of createdTemples) {
            const slots = generateSlots(temple._id);
            await DarshanSlot.insertMany(slots);
            totalSlots += slots.length;
            console.log(`  📅 Added ${slots.length} slots for: ${temple.templeName}`);
        }

        console.log(`\n✅ Seeding complete!`);
        console.log(`   → ${createdTemples.length} temples`);
        console.log(`   → ${totalSlots} darshan slots`);
        console.log(`\nVisit http://localhost:3000/temples to see them live 🚀`);
    } catch (err) {
        console.error("❌ Seed failed:", err.message);
    } finally {
        await mongoose.disconnect();
        console.log("🔌 Disconnected from MongoDB");
    }
}

seed();
