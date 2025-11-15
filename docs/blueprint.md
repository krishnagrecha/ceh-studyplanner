# **App Name**: Ethical Hacking Hub

## Core Features:

- Firebase Authentication: Enable user sign-up, sign-in, and sign-out with email/password and Google Sign-In, integrated with Firebase Authentication.
- Firestore Integration: Store and retrieve study progress data in Firestore, replacing localStorage with user-specific documents under /userProgress/{userId}.
- Real-time Progress Sync: Utilize onSnapshot listener to load and synchronize user's progress data across devices in real-time.
- Study Schedule Display: Display a 30-day ethical hacking study schedule, generated based on chapters mapped into dedicated slots.
- Progress Tracking: Enable users to track their study progress by marking slots as complete, updating Firestore in real time.
- Progress Summary: Provide a summary of the user's progress, including total slots completed and chapters finished, dynamically updated from Firestore.

## Style Guidelines:

- Primary color: Teal (#26A69A), for a focused yet approachable learning environment.
- Background color: Light teal (#E0F2F1), to maintain a calm and study-friendly atmosphere.
- Accent color: Cyan (#26C6DA) to provide emphasis and vibrancy, for example to call out active days or actionable controls.
- Headline font: 'Space Grotesk', a proportional sans-serif font with a tech-oriented, slightly futuristic vibe
- Body font: 'Inter', a grotesque-style sans-serif font with a clean, modern look that will complement the Grotesk headline.
- Use simple, line-based icons to represent different study modules and topics.
- Employ a card-based layout to present daily schedules and progress summaries.
- Incorporate subtle transition animations when toggling completion status and updating progress bars.