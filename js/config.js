// Everything that changes from one gift to the next lives here.
// Link previews don't run JavaScript, so the description and og: tags
// in the <head> of index.html have to be edited by hand.
const GIFT = {
    name: 'Trisha',
    pageTitle: 'Happy Girlfriend\'s Day!',
    tunnelLabel: 'Hold to Start 💖',

    // Cut-out portrait on a transparent background.
    heroPhoto: 'assets/images/model/hero.webp',

    // Used in the tunnel, around the letter and in the finale slideshow. At least one.
    photos: [
        'assets/images/model/img1.webp',
        'assets/images/model/img2.webp',
        'assets/images/model/img3.webp',
        'assets/images/model/img4.webp',
        'assets/images/model/img5.webp',
        'assets/images/model/img6.webp'
    ],

    noPhrases: [
        'You really think so?',
        'Are you sure?',
        'Think again!',
        'Last chance!',
        'Nope!'
    ],

    letter: {
        greeting: 'My Love,',
        heading: "Happy Girlfriend's Day, my beautiful girl. ❤️",
        paragraphs: [
            'I just wanted to remind you how much I love you. You make my life brighter, my heart happier, and every day so much more special. Thank you for being the amazing, kind, and wonderful person you are.',
            "No matter what happens, I'll always choose you, care for you, and love you with all my heart. You're my favourite person, my biggest smile, and my greatest blessing.",
            'I love you more than words can ever say.'
        ],
        signature: 'Forever yours, ❤️'
    },

    // One wheel slice per prize. Six or so short labels look best.
    prizes: [
        'Unlimited Kisses 💋',
        'Date Night 🍝',
        'Shopping Spree 🛍️',
        'Endless Cuddles 🧸',
        'Spa & Massage 💆‍♀️',
        'Wish Granted ✨'
    ],

    finale: {
        quote: 'You are my favourite notification 🔔',
        tagline: '"And suddenly, all the love songs were about you."'
    },

    song: {
        file: 'assets/audio/song.mp3',
        title: 'Music Box for You',
        artist: 'Original'
    },

    // The "Built by Shaurya" line on the last screen. Turn it off for a gift you give away.
    showCredit: true
};
