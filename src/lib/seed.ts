import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch } from 'firebase/firestore';
import { faker } from '@faker-js/faker';
import { firebaseConfig } from '../firebase/config'; // Adjust path as needed

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const newsImages = [
    { url: 'https://picsum.photos/seed/news1/600/400', hint: 'student robotics' },
    { url: 'https://picsum.photos/seed/news2/600/400', hint: 'soccer team' },
    { url: 'https://picsum.photos/seed/news3/600/400', hint: 'student orchestra' },
];

const seedNewsArticles = async (count: number = 3) => {
    const newsCollectionRef = collection(db, 'newsArticles');
    const batch = writeBatch(db);

    console.log(`Generating ${count} news articles...`);

    for (let i = 0; i < count; i++) {
        const docRef = collection(db, 'newsArticles').doc(); // Auto-generates ID
        const image = newsImages[i % newsImages.length];
        const article = {
            title: faker.lorem.sentence({ min: 5, max: 8 }),
            excerpt: faker.lorem.paragraph(3),
            publishedAt: faker.date.past().toISOString(),
            imageUrl: image.url,
            category: faker.helpers.arrayElement(['Academics', 'Athletics', 'Arts & Culture', 'Community']),
            content: faker.lorem.paragraphs(5),
        };
        batch.set(docRef, article);
    }

    try {
        await batch.commit();
        console.log('Successfully seeded news articles collection.');
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};

const main = async () => {
    console.log('Starting database seed...');
    await seedNewsArticles(3);
    console.log('Database seeding complete. Exiting.');
    // The script will hang without explicitly exiting because of the open DB connection.
    process.exit(0);
};

main();
