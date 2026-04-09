const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Profile = require('./models/Profile');
const Project = require('./models/Project');
const Skill   = require('./models/Skill');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  // Clear existing data
  await Profile.deleteMany();
  await Project.deleteMany();
  await Skill.deleteMany();

  // Seed Profile
  await Profile.create({
    name: 'Ashwini S',
    bio: 'Full Stack Developer skilled in React, Node.js, MongoDB. Built real-world apps like Expense Tracker with authentication and charts. Focused on building scalable, clean, and user-friendly applications.',
    email: 'ashwinishashi2206@gmail.com',
    github: 'https://github.com/Ashwini-0622',
    linkedin: 'https://linkedin.com/in/ashwini-s',
  });

  // Seed Projects
  await Project.insertMany([
    {
      title: 'Expense Tracker',
      description: 'Track income and expenses with charts, authentication, and real-time updates.',
      link: 'https://your-expense-tracker-demo.com',
      github: 'https://github.com/Ashwini-0622/Expense-Tracker',
      image: 'images/project1.png',
      tags: ['React', 'Node.js', 'MongoDB'],
    },
    {
      title: 'Service Provider Website',
      description: 'Platform to connect users with services, featuring booking and responsive UI.',
      link: 'https://your-service-provider-demo.com',
      github: 'https://github.com/Ashwini-0622/Service-Provider-Website',
      image: 'images/Project2.jpeg',
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
  ]);

  // Seed Skills
  await Skill.insertMany([
    { name: 'React.js', level: 85, category: 'Frontend' },
    { name: 'Node.js', level: 80, category: 'Backend' },
    { name: 'MongoDB', level: 75, category: 'Database' },
    { name: 'JavaScript', level: 90, category: 'Frontend' },
    { name: 'REST API', level: 80, category: 'Backend' },
  ]);

  console.log('Database seeded successfully!');
  process.exit();
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
