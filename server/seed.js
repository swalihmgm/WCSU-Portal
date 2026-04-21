require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Committee = require('./models/Committee');
const Event = require('./models/Event');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany();
        await Committee.deleteMany();
        await Event.deleteMany();
        console.log('Existing data cleared.');

        // 1. Create Subcommittees
        const subcommitteesData = [
            { name: 'Fine Arts', slug: 'fine-arts', type: 'subcommittee', description: 'Unleashing creativity through music, drama, and visual arts.' },
            { name: 'Literary Club', slug: 'literary', type: 'subcommittee', description: 'Fostering excellence in speech, debate, and creative writing.' },
            { name: 'Research Cell', slug: 'research', type: 'subcommittee', description: 'Promoting academic inquiry and scientific exploration.' },
            { name: 'Garden Committee', slug: 'garden', type: 'subcommittee', description: 'Maintaining a green and sustainable campus environment.' },
            { name: 'Health Department', slug: 'health', type: 'subcommittee', description: 'Ensuring student wellness and medical awareness.' },
            { name: 'Store Board', slug: 'store', type: 'subcommittee', description: 'Managing student supplies and campus cooperative store.' },
            { name: 'IT & PR', slug: 'it-pr', type: 'subcommittee', description: 'Leading the digital administration and public relations of WCSU.' },
            { name: 'Auditing Board', slug: 'auditing-board', type: 'subcommittee', description: 'Ensuring financial transparency and organizational integrity.' }
        ];

        const subcommittees = await Committee.insertMany(subcommitteesData);
        console.log('Subcommittees seeded.');

        // 2. Create Departments
        const departmentsData = [
            { name: 'Usooludheen', slug: 'theology', type: 'department', description: 'Exploring the depths of spiritual wisdom and divine principles.' },
            { name: 'Language and Civilization', slug: 'language', type: 'department', description: 'Mastering classical and modern literature across global languages.' },
            { name: 'Jurisprudence', slug: 'jurisprudence', type: 'department', description: 'Studying the framework of law and ethical governance.' }
        ];

        const departments = await Committee.insertMany(departmentsData);
        console.log('Departments seeded.');

        // 3. Create Main Union
        const mainUnion = await Committee.create({
            name: 'Executive Committee',
            slug: 'main-union',
            type: 'main_union',
            description: 'The central governing body of the Wafy Campus students.',
            members: [
                {
                    name: 'Muhammad Ashiq',
                    role: 'General Secretary',
                    tier: 1,
                    photoUrl: 'https://res.cloudinary.com/dd0jbof0g/image/upload/v1736615024/profile_pics/zcykxqf1p1p1p1p1p1p1.jpg'
                },
                {
                    name: 'Ahmed Fawaz',
                    role: 'President',
                    tier: 2,
                    photoUrl: 'https://res.cloudinary.com/dd0jbof0g/image/upload/v1736615024/profile_pics/zcykxqf1p1p1p1p1p1p1.jpg'
                },
                {
                    name: 'Salmanul Faris',
                    role: 'Joint Secretary',
                    tier: 2,
                    photoUrl: 'https://res.cloudinary.com/dd0jbof0g/image/upload/v1736615024/profile_pics/zcykxqf1p1p1p1p1p1p1.jpg'
                },
                {
                    name: 'Ibrahim Khalil',
                    role: 'Treasurer',
                    tier: 3,
                    photoUrl: 'https://res.cloudinary.com/dd0jbof0g/image/upload/v1736615024/profile_pics/zcykxqf1p1p1p1p1p1p1.jpg'
                }
            ]
        });

        // 4. Create Users
        // Super Admin
        const superAdmin = await User.create({
            username: 'WCSU_PRO',
            password: 'adminpassword123',
            role: 'super_admin'
        });

        // Committee Admins (e.g. Fine Arts)
        const fineArts = subcommittees.find(s => s.slug === 'fine-arts');
        await User.create({
            username: 'finearts_sec',
            password: 'fineartspassword',
            role: 'committee_admin',
            assignedCommittee: fineArts._id
        });

        console.log('Users seeded.');

        // 5. Create Sample Event for Fine Arts
        await Event.create({
            title: 'Wafy Fest 2026',
            date: new Date('2026-01-20'),
            venue: 'Main Auditorium',
            description: 'The biggest cultural extravaganza of the year. Music, Drama, and Arts!',
            posterUrl: 'https://res.cloudinary.com/dd0jbof0g/image/upload/v1768151337/wcsu_platform/uik5jm57wycqnpcvgg3g.jpg',
            organizer: fineArts._id,
            status: 'upcoming'
        });

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
