/**
 * Spiritual Data Utility
 * Provides simulated heartbeat data for the global discipleship ecosystem.
 */

export interface SpiritualMetrics {
    amens: number;
    prayers: number;
    nations: number;
    soulsJoined: number;
}

export const getHeartbeatMetrics = (): SpiritualMetrics => {
    // These numbers are simulated to feel alive and growing
    const baseAmens = 127402;
    const basePrayers = 84210;
    const baseNations = 192;
    const baseSouls = 48293;

    // Use time-based increments for a "real-time" feel
    const secondsSinceStartOfDay = Math.floor((Date.now() % (24 * 60 * 60 * 1000)) / 1000);

    return {
        amens: baseAmens + Math.floor(secondsSinceStartOfDay * 0.5),
        prayers: basePrayers + Math.floor(secondsSinceStartOfDay * 0.3),
        nations: baseNations,
        soulsJoined: baseSouls + Math.floor(secondsSinceStartOfDay * 0.05)
    };
};

export const getTrekProgress = (): number => {
    // Simulated trek progress based on local storage or default
    if (typeof window !== "undefined") {
        const xp = parseInt(localStorage.getItem("academy_xp") || "0");
        return Math.min(xp / 1000, 1); // 1000 XP for full 40 days
    }
    return 0.25; // Default for SSR
};

export const MOOD_RESPONSES: Record<string, { scripture: string; ref: string; atmosphere: string; message: string }> = {
    anxious: {
        scripture: "Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God.",
        ref: "Philippians 4:6",
        atmosphere: "Calm",
        message: "I feel your heart is troubled. Let's enter a moment of calm."
    },
    seeking: {
        scripture: "You will seek me and find me when you seek me with all your heart.",
        ref: "Jeremiah 29:13",
        atmosphere: "Deep",
        message: "Your hunger for truth is a gift. He is closer than you think."
    },
    heavy: {
        scripture: "Come to me, all who labor and are heavy laden, and I will give you rest.",
        ref: "Matthew 11:28",
        atmosphere: "Peace",
        message: "Lay your burden down. His yoke is easy and His burden is light."
    },
    joyous: {
        scripture: "The joy of the Lord is your strength.",
        ref: "Nehemiah 8:10",
        atmosphere: "Vibrant",
        message: "Let your light shine! Your joy is a testament to His grace."
    }
};

export const SOUNDSCAPES = [
    {
        id: "s1",
        title: "Celestial Peace",
        focus: "Rest",
        color: "#FFFFFF",
        audio: "/audio/peace.mp3",
        duration: "15:00",
        desc: "A soft, evolving pad for deep meditation."
    },
    {
        id: "s2",
        title: "Holy Fire",
        focus: "Strength",
        color: "#F6CF4B",
        audio: "/audio/fire.mp3",
        duration: "10:00",
        desc: "Stirring orchestral swells for intercession."
    },
    {
        id: "s3",
        title: "Living Water",
        focus: "Clarity",
        color: "#F6CF4B",
        audio: "/audio/water.mp3",
        duration: "20:00",
        desc: "Ambient flows for scripture reading."
    }
];

export const MEDIA_VAULT = [
    {
        id: "m1",
        title: "The Prodigal Return",
        category: "parables",
        focus: "Forgiveness",
        duration: "4:20",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
        description: "A visually stunning retelling of Jesus' most famous parable.",
        foundation: "Luke 15:11-32",
        reveal: "The father's run was more than a greeting; it was a restoration of honor. In the ancient world, a patriarch would never run. Forgiveness is active, undignified, and absolute.",
        featured: true
    },
    {
        id: "m2",
        title: "The Nature of Grace",
        category: "teachings",
        focus: "Theology",
        duration: "12:45",
        image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02",
        description: "An in-depth exploration of what grace at its core truly means.",
        foundation: "Ephesians 2:8-9",
        reveal: "Grace is not just 'unmerited favor'—it is the dynamic energy of God entering the human story to do what man could not.",
        featured: false
    },
    {
        id: "m3",
        title: "Selah: Midnight Prayer",
        category: "worship",
        focus: "Peace",
        duration: "30:00",
        image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3",
        description: "A continuous flow of scripture and ambient music.",
        foundation: "Psalm 46:10",
        reveal: "Selah is a liturgical pause. In a world of noise, the pause is where the power resides.",
        featured: false
    },
    {
        id: "m4",
        title: "The Architecture of Grace",
        category: "teachings",
        focus: "Foundation",
        duration: "18:30",
        image: "https://images.unsplash.com/photo-1517554558066-6b22b10931eb",
        description: "Discover how the structural integrity of grace holds the entire universe together.",
        foundation: "Colossians 1:17",
        reveal: "Grace is not merely a reactive pardon; it is the proactive fabric that God used to weave the cosmos. It was established before sin ever existed.",
        featured: true
    }
];

export const PILLAR_ANCHORS = {
    truth: [
        { key: "Immutable", value: "Psalm 119:160" },
        { key: "Living", value: "Hebrews 4:12" },
        { key: "Eternal", value: "1 Peter 1:25" }
    ],
    grace: [
        { key: "Sufficient", value: "2 Cor 12:9" },
        { key: "Abundant", value: "Romans 5:20" },
        { key: "Saving", value: "Ephesians 2:8" }
    ],
    power: [
        { key: "Creative", value: "Genesis 1:1" },
        { key: "Resurrecting", value: "Phil 3:10" },
        { key: "Authority", value: "Matthew 28:18" }
    ],
    life: [
        { key: "Vine", value: "John 15:5" },
        { key: "Resurrection", value: "John 11:25" },
        { key: "Abundant", value: "John 10:10" }
    ]
};

export interface Lesson {
    id: string;
    day: number;
    title: string;
    description: string;
    scripture: { text: string; ref: string; };
    content: string;
    action: string;
}

export interface Plan {
    slug: string;
    title: string;
    shortDesc: string;
    durationDays: number;
    color: string;
    colorHex: string;
    category: "prayer" | "scripture" | "foundations" | "peace";
    lessons: Lesson[];
}

export const PLANS_DATA: Record<string, Plan> = {
    "7-days-prayer": {
        slug: "7-days-prayer",
        title: "7 Days of Prayer",
        shortDesc: "Transform your prayer life from ritual into conversation.",
        durationDays: 7,
        color: "from-[#F6CF4B]/20 to-transparent",
        colorHex: "#F6CF4B",
        category: "prayer",
        lessons: [
            {
                id: "day-1", day: 1, title: "The Heart of Prayer", description: "Moving from ritual to relationship.",
                scripture: { text: "But when you pray, go into your room and shut the door...", ref: "Matthew 6:6" },
                content: "Prayer is not a performance for others or a ritual to appease God. It is a conversation with a Father who already loves you. Today, we focus on the posture of our hearts—coming to Him just as we are.",
                action: "Find a quiet place for 5 minutes and tell God one thing you are truly feeling right now, without trying to sound 'religious'."
            },
            {
                id: "day-2", day: 2, title: "Confidence in Grace", description: "Why we can approach God without fear.",
                scripture: { text: "Let us then with confidence draw near to the throne of grace...", ref: "Hebrews 4:16" },
                content: "Because of Jesus, the barrier between us and God has been removed. We don't come to a throne of judgment, but a throne of grace. You are welcome there.",
                action: "Acknowledge a mistake you've made recently, and instead of hiding, 'draw near' to God and ask for His mercy."
            },
            {
                id: "day-3", day: 3, title: "The Power of Persistance", description: "Trusting God's timing and goodness.",
                scripture: { text: "Ask, and it will be given to you; seek, and you will find...", ref: "Matthew 7:7" },
                content: "Perspective matters. God is not a reluctant giver; He is a generous Father. Persistence in prayer isn't about wearing God down, but about building our trust in Him.",
                action: "Choose one situation you've almost given up on praying for. Ask, seek, and knock one more time today."
            },
            {
                id: "day-4", day: 4, title: "Praying for Others", description: "The selfless strength of intercession.",
                scripture: { text: "Therefore confess your sins to each other and pray for each other...", ref: "James 5:16" },
                content: "When we pray for others, we participate in God's work in their lives. It shifts our focus from our own needs to the needs of the world around us.",
                action: "Go to the Prayer Wall and choose three requests. Pray for those individuals by name."
            },
            {
                id: "day-5", day: 5, title: "Listening in Silence", description: "Hearing the still, small voice.",
                scripture: { text: "Be still, and know that I am God.", ref: "Psalm 46:10" },
                content: "Prayer is a two-way conversation. Sometimes the most powerful part of prayer is not what we say to God, but what we allow Him to say to us in the silence.",
                action: "Spend 2 minutes in complete silence. Don't ask for anything. Just be still and listen to what the Holy Spirit might be whispering to your heart."
            },
            {
                id: "day-6", day: 6, title: "The Prayer of Forgiveness", description: "Releasing the weight of bitterness.",
                scripture: { text: "And whenever you stand praying, forgive, if you have anything against anyone...", ref: "Mark 11:25" },
                content: "Unforgiveness is a weight that hinders our connection with God. Prayer is the place where we find the strength to release those who have hurt us, just as God has released us.",
                action: "Pray for someone who has wronged you. Ask God to bless them and give you the strength to truly forgive."
            },
            {
                id: "day-7", day: 7, title: "A Lifestyle of Prayer", description: "Walking with God every hour.",
                scripture: { text: "Pray without ceasing.", ref: "1 Thessalonians 5:17" },
                content: "Prayer doesn't end when you say 'Amen'. It is meant to be the atmosphere of your whole life—a constant awareness that God is with you in every moment.",
                action: "Set a reminder on your phone for every 2 hours today. When it goes off, simply say: 'Thank you, Jesus, for being with me right now.'"
            }
        ]
    },
    "finding-peace": {
        slug: "finding-peace",
        title: "Finding Peace",
        shortDesc: "Biblical wisdom for overcoming anxiety and fear.",
        durationDays: 3,
        color: "from-white/20 to-transparent",
        colorHex: "#FFFFFF",
        category: "peace",
        lessons: [
            {
                id: "p-day-1", day: 1, title: "The Source of Peace", description: "Peace is a person, not a circumstance.",
                scripture: { text: "Peace I leave with you; my peace I give to you. Not as the world gives do I give to you.", ref: "John 14:27" },
                content: "The world's peace depends on everything going perfectly around you. Jesus offers a peace that thrives in the middle of a storm, because it is tethered to His unchanging nature.",
                action: "Identify the biggest 'storm' in your life right now. Instead of praying for the storm to end, pray for Jesus' presence inside it."
            },
            {
                id: "p-day-2", day: 2, title: "Trading Anxiety", description: "Exchange your worries for His stillness.",
                scripture: { text: "Cast all your anxiety on him because he cares for you.", ref: "1 Peter 5:7" },
                content: "Anxiety is carrying what you were never designed to hold. God actually invites you to throw your worries onto Him. He is strong enough to bear them.",
                action: "Write down 3 things that are making you anxious. Physically cross them out and write: 'God is holding this.'"
            },
            {
                id: "p-day-3", day: 3, title: "Guarded Hearts", description: "The supernatural protection of peace.",
                scripture: { text: "And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.", ref: "Philippians 4:7" },
                content: "Peace is not passive; it is an active guard standing sentry over your heart and mind to prevent fear from taking root.",
                action: "When a fearful thought enters your mind today, visualize Jesus standing at the door of your heart and refusing to let it in."
            }
        ]
    },
    "gospel-john": {
        slug: "gospel-john",
        title: "The Gospel of John",
        shortDesc: "Walk with Jesus through the eyes of His beloved disciple. The most beautiful book ever written.",
        durationDays: 21,
        color: "from-[#F6CF4B]/20 to-transparent",
        colorHex: "#F6CF4B",
        category: "scripture",
        lessons: [
            {
                id: "j-day-1", day: 1, title: "The Word Became Flesh", description: "In the beginning was the Word.",
                scripture: { text: "In the beginning was the Word, and the Word was with God, and the Word was God.", ref: "John 1:1" },
                content: "John does not begin his gospel with a manger in Bethlehem. He begins it in eternity past. Before the universe was breathed into existence, Jesus was there. The Creator stepped into His own creation.",
                action: "Read John 1:1-18 aloud. Dwell on the majesty of the Creator becoming a man."
            },
            {
                id: "j-day-2", day: 2, title: "Water to Wine", description: "The beginning of miracles.",
                scripture: { text: "This, the first of his signs, Jesus did at Cana in Galilee, and manifested his glory.", ref: "John 2:11" },
                content: "Jesus didn't just meet a need; He provided an extravagance. The new wine of His Kingdom replaces the exhausted rituals of the old. He brings joy to the wedding feast.",
                action: "Where in your life do you feel like you've 'run out of wine'? Ask Jesus to step into that exact place."
            },
            {
                id: "j-day-3", day: 3, title: "Born Again", description: "A late-night conversation with Nicodemus.",
                scripture: { text: "Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God.", ref: "John 3:3" },
                content: "Nicodemus had all the religious credentials, but Jesus said it wasn't enough. Spiritual life requires a completely new birth from above—the work of the Spirit.",
                action: "Thank God today that your salvation depends on His regenerative work, not your flawless performance."
            }
        ]
    },
    "new-believers": {
        slug: "new-believers",
        title: "New Believer's Path",
        shortDesc: "Just made a decision? Walk gently into your new life with Jesus.",
        durationDays: 40,
        color: "from-white/10 to-transparent",
        colorHex: "#E2E8F0",
        category: "foundations",
        lessons: [
            {
                id: "nb-day-1", day: 1, title: "You Are a New Creation", description: "The old has gone, the new is here.",
                scripture: { text: "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.", ref: "2 Corinthians 5:17" },
                content: "God didn't just clean up the old you; He completely recreated you. Your past failures do not dictate your future identity. You are defined by Christ's history, not your own.",
                action: "Write down three negative labels you used to wear, and cross them out. Write 'NEW CREATION' over them."
            },
            {
                id: "nb-day-2", day: 2, title: "Justified by Faith", description: "Standing declared innocent before God.",
                scripture: { text: "Therefore, since we have been justified by faith, we have peace with God through our Lord Jesus Christ.", ref: "Romans 5:1" },
                content: "To be justified means the gavel has already dropped in the courtroom of heaven, and God has declared you 'Not Guilty' on account of Jesus' blood. It is finished.",
                action: "If the enemy tries to remind you of your past sins today, reply out loud: 'I have peace with God.'"
            }
        ]
    }
};
